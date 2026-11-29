"""يتحقّق من ملفّات الإنجليزية للخامس: python3 tools/content_e5/check_e5.py [u1.json ...]  (بلا وسائط: كلّها)."""
import json
import re
import sys
from pathlib import Path

D = Path(__file__).resolve().parent
files = [Path(a) for a in sys.argv[1:]] or sorted(D.glob("u[0-9]*.json"), key=lambda p: int(re.sub(r"\D", "", p.stem)))
err, seen, vocab_seen = [], {}, {}


def need(c, m):
    if not c:
        err.append(m)


def norm(s):
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", str(s))).strip().lower()


def qkind(q):
    return q.get("type") or ("tf" if "tf" in q else "mc")


def chk_q(q, where, allow=("mc", "tf", "type", "order", "match")):
    k = qkind(q)
    need(k in allow, f"{where}: نوع {k}")
    need(bool(str(q.get("q", "")).strip()), f"{where}: سؤال فارغ")
    if k == "mc":
        o = q.get("o", [])
        need(len(o) == 3 and len(set(map(norm, o))) == 3 and isinstance(q.get("a"), int) and 0 <= q["a"] <= 2, f"{where}: mc خيارات/فهرس: {q.get('q','')[:40]}")
    if k == "tf":
        need(isinstance(q.get("tf"), bool), f"{where}: tf")
    if k == "type":
        need(isinstance(q.get("a"), list) and q["a"] and "___" in q.get("q", ""), f"{where}: type بلا ___ أو أجوبة")
    if k == "order":
        need(isinstance(q.get("words"), list) and len(q["words"]) >= 3, f"{where}: order")
    if k == "match":
        pr = q.get("pairs", [])
        need(3 <= len(pr) <= 5 and all(len(p) == 2 for p in pr) and len({p[0] for p in pr}) == len(pr) and len({p[1] for p in pr}) == len(pr), f"{where}: match")
    key = norm(q.get("q", "")) + ("|" + "|".join(q["words"]) if k == "order" else "") + ("|" + "|".join(p[0] for p in q.get("pairs", [])) if k == "match" else "")
    if k in ("mc", "type", "tf") or k in ("order", "match"):
        need(key not in seen, f"{where}: سؤال مكرّر مع {seen.get(key)}: {q.get('q','')[:50]}")
        seen[key] = where


for f in files:
    d = json.load(open(f, encoding="utf-8"))
    n = d["n"]; tag = f.name
    need(d.get("title") and d.get("titleEn") and f.stem == f"u{n}", f"{tag}: n/title")
    L = d["lesson"]
    need(L.get("id") == f"{n}-1" and L.get("title") and L.get("titleAr"), f"{tag}: lesson id/title")
    V = L.get("vocab", [])
    need(10 <= len(V) <= 16, f"{tag}: vocab {len(V)}")
    for v in V:
        need(all(str(v.get(x, "")).strip() for x in ("en", "ar", "em", "ex", "exAr")), f"{tag}: كلمة ناقصة {v.get('en')}")
        e = norm(v.get("en", ""))
        need(e not in vocab_seen or vocab_seen[e] == tag, f"{tag}: كلمة مكرّرة مع {vocab_seen.get(e)}: {v.get('en')}")
        vocab_seen.setdefault(e, tag)
    R = L.get("reading", {})
    need(R.get("title") and 3 <= len(R.get("paras", [])) <= 8 and all(p.get("en") and p.get("ar") for p in R.get("paras", [])), f"{tag}: reading paras")
    rq = R.get("questions", [])
    need(5 <= len(rq) <= 8 and sum(1 for q in rq if qkind(q) == "tf") <= 2, f"{tag}: reading questions {len(rq)}")
    for i, q in enumerate(rq):
        chk_q(q, f"{tag}.reading[{i}]", ("mc", "tf"))
    need(len({q.get("a") for q in rq if qkind(q) == "mc"}) >= 2, f"{tag}: مواضع إجابات القراءة")
    Rs = L.get("rules", [])
    need(1 <= len(Rs) <= 3, f"{tag}: rules {len(Rs)}")
    for ri, r in enumerate(Rs):
        need(all(r.get(x) for x in ("title", "titleAr", "explain", "form")) and len(r.get("examples", [])) >= 3 and all(e.get("en") and e.get("ar") for e in r.get("examples", [])), f"{tag}.rules[{ri}] ناقصة")
        need(len(r.get("questions", [])) >= 4, f"{tag}.rules[{ri}] أسئلة")
        for qi, q in enumerate(r.get("questions", [])):
            chk_q(q, f"{tag}.rules[{ri}].q[{qi}]", ("mc", "type", "order", "tf"))
        c = d["rulecards"].get(f"{n}-1#{ri}")
        need(bool(c) and c[0].get("k") == "intro" and c[0].get("useEn") and c[0].get("useAr") and c[0].get("signals"), f"{tag}: rulecards {n}-1#{ri} بلا intro")
        need(bool(c) and any(x.get("k") == "pos" for x in c), f"{tag}: rulecards {n}-1#{ri} بلا pos")
        for x in c or []:
            need(x.get("k") in ("intro", "pos", "neg", "q", "note"), f"{tag}: بطاقة {x.get('k')}")
            if x.get("k") in ("pos", "neg", "q"):
                need(x.get("label") and x.get("labelAr") and x.get("formula") and len(x.get("examples", [])) >= 1, f"{tag}: بطاقة {x.get('k')} ناقصة")
            for ex in x.get("examples", []):
                need(ex.get("en") and ex.get("ar"), f"{tag}: مثال بطاقة")
    need(set(d["rulecards"]) == {f"{n}-1#{i}" for i in range(len(Rs))}, f"{tag}: مفاتيح rulecards")
    M = L.get("mastery", [])
    need(14 <= len(M) <= 18, f"{tag}: mastery {len(M)}")
    kinds = {}
    lvs = {}
    for i, q in enumerate(M):
        chk_q(q, f"{tag}.mastery[{i}]")
        kinds[qkind(q)] = kinds.get(qkind(q), 0) + 1
        lvs[q.get("lv")] = lvs.get(q.get("lv"), 0) + 1
        need(q.get("lv") in ("easy", "medium", "hard"), f"{tag}.mastery[{i}] lv")
        if qkind(q) == "tf" and q["tf"] is False:
            need(bool(q.get("why")), f"{tag}.mastery[{i}] tf خطأ بلا why")
    need(all(lvs.get(x, 0) >= 4 for x in ("easy", "medium", "hard")), f"{tag}: مستويات mastery {lvs}")
    need(all(kinds.get(x, 0) >= 1 for x in ("mc", "tf", "match", "type", "order")), f"{tag}: أنواع mastery {kinds}")
    W = d["worksheet"]
    need(W.get("readingFrom") == n, f"{tag}: readingFrom")
    S = {s["k"]: s["questions"] for s in W.get("sections", [])}
    need(set(S) == {"vocab", "grammar", "reading"} and 5 <= len(S.get("vocab", [])) <= 6 and 5 <= len(S.get("grammar", [])) <= 7 and 4 <= len(S.get("reading", [])) <= 5, f"{tag}: worksheet أقسام/أعداد")
    for k, qs in S.items():
        for i, q in enumerate(qs):
            chk_q(q, f"{tag}.worksheet.{k}[{i}]", ("mc", "tf", "type", "order"))
    Sm = d["summary"]
    need(Sm.get("title") and Sm.get("titleEn") and len(Sm.get("intro", "")) > 20 and 8 <= len(Sm.get("qa", [])) <= 12, f"{tag}: summary")
    for i, x in enumerate(Sm.get("qa", [])):
        need(x.get("t") in ("vocab", "grammar", "reading", "writing", "speaking") and all(x.get(y) for y in ("q", "qAr", "a", "aAr")) and x.get("ex") and all(len(e) == 2 for e in x["ex"]), f"{tag}.summary.qa[{i}] ناقص")
    print(f"{tag}: كلمات {len(V)} | قراءة {len(rq)} | قواعد {len(Rs)} | إتقان {len(M)}")
print("أخطاء:", len(err))
for e in err[:60]:
    print(" ✗", e)
sys.exit(1 if err else 0)
