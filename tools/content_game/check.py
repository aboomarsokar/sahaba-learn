"""يفحص ألعاب المحطات: python3 tools/content_game/check.py [المفاتيح]  (tools/content_game/<key>.json)
أخطاء: مجموعة غير موجودة/ناقصة، نوع مجهول، حقول ناقصة، جواب خارج الخيارات، تكرار نوع اللعبة في مجموعتين متتاليتين؛ تحذير: عنصرٌ لا يظهر في نصّ الدروس الثلاثة."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "tools")); sys.path.insert(0, str(ROOT / "tools" / "content_act"))
import check as ca
import make_pack8 as M

MINPER = 3 if len(sys.argv) > 1 and sys.argv[1][:3] in ("isl", "ara", "eng") else 1
TYPES = {"memory", "match", "sort", "order", "race", "cloze", "tf", "who"}


def items_of(g):
    t = g["type"]
    if t in ("memory", "match"): return [x for p in g["pairs"] for x in p]
    if t == "sort": return [x for c in g["cats"] for x in c["v"]]
    if t == "order": return g["steps"]
    if t == "race": return [x for q in g["qs"] for x in [q["o"][q["a"]]]]
    if t == "cloze": return [i["a"] for i in g["items"]]
    if t == "tf": return []
    if t == "who": return [c["o"][c["a"]] for c in g["cards"]]
    return []


def validate(g):
    e = []; t = g.get("type")
    if t not in TYPES: return ["نوع مجهول %r" % t]
    for k in ("title", "icon"):
        if not g.get(k): e.append("ينقص " + k)
    try:
        if t in ("memory", "match"):
            n = len(g["pairs"]); (5 <= n <= 8 if t == "memory" else 4 <= n <= 6) or e.append("عدد الأزواج %d" % n)
            if len({p[0] for p in g["pairs"]}) != n or len({p[1] for p in g["pairs"]}) != n: e.append("تكرار داخل الأزواج")
        if t == "sort":
            if not (2 <= len(g["cats"]) <= 4): e.append("عدد الفئات")
            if any(len(c["v"]) < 2 for c in g["cats"]): e.append("فئة بأقلّ من عنصرين")
            if sum(len(c["v"]) for c in g["cats"]) < 7: e.append("عناصر قليلة (<7)")
        if t == "order" and not (4 <= len(g["steps"]) <= 7): e.append("عدد الخطوات")
        if t == "race":
            if not (6 <= len(g["qs"]) <= 10): e.append("عدد الأسئلة 6–10")
            for q in g["qs"]:
                if len(q["o"]) != 4 or not (0 <= q["a"] < 4) or len(set(q["o"])) != 4: e.append("سؤال خياراته غير سليمة: " + q["q"][:20])
            if len({q["q"] for q in g["qs"]}) != len(g["qs"]): e.append("تكرار سؤال")
        if t == "cloze":
            if not (4 <= len(g["items"]) <= 6): e.append("عدد الجمل 4–6")
            for i in g["items"]:
                if i["s"].count("___") != 1: e.append("جملة بلا فراغ واحد: " + i["s"][:20])
                if i["a"] not in g["bank"]: e.append("الجواب غير في البنك: " + i["a"])
            if len(set(g["bank"])) != len(g["bank"]) or len(g["bank"]) <= len(g["items"]): e.append("بنك الكلمات يحتاج مشتّتات بلا تكرار")
        if t == "tf":
            n = len(g["items"]); 6 <= n <= 10 or e.append("عدد العبارات 6–10")
            ts = sum(1 for i in g["items"] if i["t"]); 2 <= ts <= n - 2 or e.append("وازن بين الصواب والخطأ")
            if any(not i.get("why") for i in g["items"]): e.append("ينقص تعليل")
        if t == "who":
            if not (4 <= len(g["cards"]) <= 6): e.append("عدد البطاقات 4–6")
            for c in g["cards"]:
                if len(c["clues"]) != 3 or len(c["o"]) != 4 or not (0 <= c["a"] < 4): e.append("بطاقة غير سليمة")
    except Exception as x:
        e.append("بنية خاطئة: %r" % x)
    return e


def main(keys):
    bad = 0
    for k in keys:
        fp = ROOT / "tools" / "content_game" / f"{k}.json"
        if not fp.exists(): print("—", k, "لا ملف"); continue
        games = json.load(open(fp, encoding="utf-8"))
        units = ca.units_of(k); fl = (k in ("physics", "chemistry", "biology") or k[:6] in ("arabic", "englis"))
        if fl: units = [{"lessons": [l for un in units for l in un["lessons"]]}]
        txt = {l["t"]: " ".join(l["e"]) for u in units for l in u["lessons"]}
        grp = {tuple(units[u]["lessons"][i]["t"] for i in ch) for u, ch in M.groups(units, fl)}
        have = {tuple(g["lessons"]) for g in games}
        errs, warns = [], []
        for m in grp - have:
            if sum(len(txt[t]) for t in m) < 400: continue   # دروس «قريباً»
            errs.append("مجموعة بلا لعبة: " + " | ".join(m))
        for g in games:
            if tuple(g["lessons"]) not in grp: errs.append("مجموعة غير موجودة: " + " | ".join(g["lessons"])); continue
            errs += [g["title"] + ": " + x for x in validate(g)]
            ws = {ca.stem(w) for t in g["lessons"] for w in ca.words(txt[t])}
            for it in items_of(g):
                if not any(ca.stem(w) in ws for w in ca.words(it)): warns.append(f"{g['title']}: «{it}» غير مبنيّ على النصّ")
        ty = [g["type"] for g in games]
        bykey = {}
        for g in games: bykey.setdefault(tuple(g["lessons"]), []).append(g["type"])
        for kk, v in bykey.items():
            if len(set(v)) != len(v): errs.append("نوعٌ مكرّر داخل المجموعة: " + " | ".join(kk))
            if len(v) < MINPER: warns.append("المجموعة فيها %d ألعاب فقط: %s" % (len(v), " | ".join(kk)))
        print(f"{k}: مجموعات {len(grp)} | ألعاب {len(games)} | أنواع {sorted(set(ty))} | أخطاء {len(errs)} | تحذيرات {len(warns)}")
        for e in errs: print("  ✘", e)
        for w in warns[:25]: print("  ⚠", w)
        bad += len(errs)
    return bad


if __name__ == "__main__":
    sys.exit(1 if main(sys.argv[1:] or ["arabic5", "arabic6", "arabic8", "arabic9", "arabic10", "english5", "english8", "english9", "english10", "islamic5", "islamic7", "islamic8", "islamic9", "islamic10", "science5", "science6", "science7", "science", "science9", "physics", "chemistry", "biology", "math5", "math6", "math7", "math", "math9"]) else 0)
