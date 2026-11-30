"""يفحص إعدادات درس الخلية: python3 tools/content_cell/check.py [cell-5.js]"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
f = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "tools/content_cell/cell-5.js"
js = "const window={};" + f.read_text(encoding="utf-8") + ";console.log(JSON.stringify(window.CELLCFG))"
C = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
IMGDIR = ROOT / "tools" / {"5": "content5/img", "6": "content_sci6/img_cell", "8": "content8/img_cell"}.get(re.sub(r"\D", "", f.stem), "content5/img")   # صور كلّ صف (قد تشير إلى مجلّد آخر نسبياً)
imgmap = json.loads((IMGDIR / "map.json").read_text(encoding="utf-8"))
err = []
def need(c, m):
    if not c: err.append(m)
used = set()
for k in C["kinds"]:
    need(k["img"] in imgmap and (IMGDIR / f"{imgmap[k['img']]}.webp").exists(), f"صورة النوع {k['id']} ناقصة")
    for p in k["parts"]:
        used.add(p); need(p in C["parts"], f"جزء بلا بيانات: {p}")
        need(k.get("hs") and p in k["hs"], f"{k['id']}: لا نقطة لمس للجزء {p}")
need(not C.get("diff") or all(len(r[1]) == len(C["kinds"]) for r in C["diff"]["rows"]), "أعمدة جدول المقارنة لا تطابق الأنواع")
seen = {}
for p, D in C["parts"].items():
    need(D["img"] in imgmap and (IMGDIR / f"{imgmap[D['img']]}.webp").exists(), f"{p}: صورة الجزء ناقصة")
    need(D.get("sum") and 3 <= len(D["sum"]) <= 4, f"{p}: sum يلزمه ٣–٤ نقاط")
    for t in ("funcs", "comp", "place"): need(len(D.get(t, [])) >= 3, f"{p}: {t} ناقص")
    qs = D["qs"]; need(len(qs) == 5, f"{p}: يلزم ٥ أسئلة ({len(qs)})")
    need(len({q["k"] for q in qs}) >= 3, f"{p}: أسئلة بأقلّ من ٣ أشكال")
    for q in qs:
        need(q.get("x"), f"{p}: سؤال بلا شرح: {q['q']}")
        need(0 <= q["a"] < len(q["o"]) and len(set(q["o"])) == len(q["o"]), f"{p}: خيارات/جواب غير سليم: {q['q']}")
        need(q["k"] != "tf" or q["o"] == ["صواب", "خطأ"], f"{p}: صيغة صواب/خطأ")
        need(q["k"] != "fill" or "..." in q["q"], f"{p}: سؤال إكمال بلا ...")
        key = re.sub(r"\s+", " ", q["q"]).strip()
        need(key not in seen, f"{p}: سؤال مكرّر مع {seen.get(key)}: {key}"); seen[key] = p
for p in C["parts"]: need(p in used, f"جزء غير مستعمل: {p}")
print("\n".join(err) if err else f"✔ سليم: {len(C['parts'])} جزءاً، {len(seen)} سؤالاً")
sys.exit(1 if err else 0)
