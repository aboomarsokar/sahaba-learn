"""يتحقّق من ملفّات محتوى العربية للخامس: python3 tools/content_a5/check.py [u1.json ...]  (بلا وسائط: كلّ u*.json).
يفحص المخطّط، وتنوّع الأسئلة، وعدم تكرارها داخل الوحدة وبين الوحدات."""
import json
import re
import sys
from pathlib import Path

D = Path(__file__).resolve().parent
files = [Path(a) for a in sys.argv[1:]] or sorted(D.glob("u[0-9]*.json"))
err, seen = [], {}
TASH = re.compile(r"[ً-ٰٟـ]")


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", TASH.sub("", s))).strip()


def need(c, m):
    if not c:
        err.append(m)


jrcodes = {}
for f in files:
    d = json.load(open(f, encoding="utf-8"))
    u = d["unit"]; uid = u["id"]; tag = f.name
    need(u.get("id") and u.get("n") and u.get("sem") in (1, 2), f"{tag}: unit")
    keys, kinds = {}, {}
    for it in d["items"]:
        k, t = it["k"], it["t"]
        key = f"{uid}|{t}"
        need(k in ("read", "poem", "gram", "rhet", "imla", "expr"), f"{tag}: نوع غير معروف {k}")
        need(key not in keys, f"{tag}: عنوان مكرّر {t}")
        keys[key] = k
        if k in ("read", "poem"):
            sec = it.get("sec") or []
            need(len(sec) >= 3, f"{key}: أقسام أقلّ من ٣")
            for i, s in enumerate(sec):
                need(s.get("t") and len(s.get("x", "")) > 40, f"{key}: قسم {i} بلا نصّ")
                need(len(s.get("vocab", [])) >= 1 and all(len(v) == 2 and v[0] and v[1] for v in s.get("vocab", [])), f"{key}: قسم {i} vocab")
                need(all(len(v) == 2 for v in s.get("styles", [])) and all(len(v) == 2 for v in s.get("lex", [])) and all(len(v) == 2 for v in s.get("mc", [])), f"{key}: قسم {i} صيغة styles/lex/mc")
            need(len(it.get("ex", [])) >= 4, f"{key}: ex قليل")
            if k == "read":
                need("بين يدي النص" in sec[0].get("x", "") or "بين يدي" in sec[0].get("t", ""), f"{key}: القسم الأول بلا «بين يدي النص»")
        else:
            need(len(it.get("x", "")) > 150 and it["x"].count("## ") >= 2, f"{key}: x قصير أو بلا كتل ##")
            need(it.get("rule", {}).get("n") and len(it.get("rule", {}).get("d", "")) > 20, f"{key}: rule")
            need(len(it.get("ex", [])) >= 1, f"{key}: ex")
            jr = it.get("jr")
            if k == "gram":
                need(bool(jr), f"{key}: gram بلا jr")
            if jr:
                need(jr.get("concept") and jr.get("roles") and 3 <= len(jr.get("examples", [])) <= 5 and 5 <= len(jr.get("parts", [])) <= 10, f"{key}: jr ناقص")
                for ex in jr.get("examples", []):
                    need(any(r for _, r in ex["w"]) and all(r == "" or r in jr["roles"] for _, r in ex["w"]) and ex.get("note"), f"{key}: مثال jr")
                need(all(p.get("t") and p.get("x") for p in jr.get("parts", [])), f"{key}: parts")
    per = {}
    for row in d["quiz"]:
        need(len(row) == 6, f"{tag}: صفّ أسئلة بطول {len(row)}")
        if len(row) != 6:
            continue
        cat, key, typ, q, ans, wr = row
        need(key in keys, f"{tag}: مفتاح درس غير موجود {key}")
        need(typ in ("mc", "fill", "tf") and q.strip() and ans.strip(), f"{tag}: نوع/سؤال {q[:30]}")
        if typ == "tf":
            need(ans in ("صواب", "خطأ") and wr == [("خطأ" if ans == "صواب" else "صواب")], f"{tag}: tf صيغة {q[:30]}")
            need(not q.strip().endswith((":", "؟")) or q.strip().endswith("؟"), f"{tag}: tf")
        else:
            need(len(wr) == 3 and len(set(wr + [ans])) == 4 and all(w.strip() for w in wr), f"{tag}: خيارات غير سليمة: {q[:40]}")
            if typ == "fill":
                need("____" in q, f"{tag}: fill بلا ____: {q[:40]}")
        m = re.match(r"^(n5u\d+)([rpgbie])$|^(jr5[a-z]{2})$", cat)
        need(bool(m), f"{tag}: تصنيف {cat}")
        if m and m.group(1):
            need(m.group(1) == "n5" + uid, f"{tag}: التصنيف {cat} لا يطابق الوحدة")
            need({"r": "read", "p": "poem", "g": "gram", "b": "rhet", "i": "imla", "e": "expr"}[m.group(2)] == keys.get(key), f"{tag}: حرف التصنيف لا يطابق نوع الدرس {key}")
        if m and m.group(3):
            need(keys.get(key) in ("gram", "rhet"), f"{tag}: jr لدرس غير نحوي {key}")
            need(jrcodes.setdefault(cat, key) == key, f"{tag}: رمز رحلة مكرّر {cat}")
        n = norm(q)
        need(n not in seen, f"{tag}: سؤال مكرّر مع {seen.get(n)}: {q[:50]}")
        seen[n] = tag
        per.setdefault(key, []).append(typ)
    mins = {"read": 14, "poem": 10, "gram": 10, "rhet": 10, "imla": 6, "expr": 4}
    for key, k in keys.items():
        n = sum(1 for r in d["quiz"] if r[1] == key and not r[0].startswith("jr"))
        need(n >= mins[k], f"{key}: أسئلة {n} < {mins[k]}")
        if k in ("read", "poem", "gram", "rhet"):
            ts = set(per.get(key, []))
            need(ts >= {"mc", "fill", "tf"}, f"{key}: ينقصه نوع من (mc, fill, tf): {sorted(ts)}")
        if k == "gram":
            need(sum(1 for r in d["quiz"] if r[1] == key and r[0].startswith("jr5")) >= 8, f"{key}: أسئلة رحلته < ٨")
    dw = d.get("dict", [])
    need(len(dw) >= 18 and all(len(w) == 3 and w[2] in keys for w in dw), f"{tag}: dict")
    for w in dw:
        n = norm(w[0])
        need(n not in seen or seen[n] == "dict:" + tag, f"{tag}: مفردة مكرّرة بين الوحدات {w[0]}")
        seen[n] = "dict:" + tag
    print(f"{tag}: دروس {len(d['items'])} | أسئلة {len(d['quiz'])} | مفردات {len(dw)}")
print("أخطاء:", len(err))
for e in err[:60]:
    print(" ✗", e)
sys.exit(1 if err else 0)
