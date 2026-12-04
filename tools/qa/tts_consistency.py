"""فحص اتّساق التشكيل: tashkeel-*.json ↔ units-*.json (بـ norm) ↔ نصوص المحتوى الحيّة ↔ <التطبيق>/tts-map.js.
يطبع سطراً لكلّ تطبيق ويخرج برمز 1 إن وُجد خلل بنيوي (مفتاح غير مطبَّع، أو تشكيل لا يطابق مفتاحه، أو tts-map ناقص).
النصوص الجديدة غير المشكَّلة تُعدّ «تحذيراً» (تُقرأ بلا تشكيل) وتُسجَّل في التقرير دون إفشال، إلا مع --strict."""
import json, glob, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
TD = os.path.join(ROOT, "tools", "tts_data")
sys.path.insert(0, TD)
from norm import norm          # noqa: E402
import extract                 # noqa: E402

STRICT = "--strict" in sys.argv
MAPDIR = {"math5": "math/5", "math6": "math/6", "math7": "math/7", "math8": "math/8", "math9": "math/9",
          "sci5": "science/5", "sci6": "science/6", "sci7": "science/7", "sci8": "science/8", "sci9": "science/9"}
bad = 0; warn = 0
for uf in sorted(glob.glob(os.path.join(TD, "units-*.json"))):
    app = os.path.basename(uf)[6:-5]
    tf = os.path.join(TD, f"tashkeel-{app}.json")
    if not os.path.exists(tf):
        print(f"✘ {app}: لا tashkeel-{app}.json"); bad += 1; continue
    t = json.load(open(tf, encoding="utf-8")); keys = set(t)
    units = json.load(open(uf, encoding="utf-8"))["units"]
    nk = [k for k in keys if norm(k) != k]
    nv = [k for k, v in t.items() if norm(v) != norm(k)]
    miss = [x for x in units if norm(x) not in keys]
    fresh_miss = []
    if app in extract.APPS:   # تطبيقات المحتوى النصّي: نستخرج من ملفات المحتوى الحيّة
        seen = set()
        for f in sorted(glob.glob(os.path.join(TD, extract.APPS[app]))):
            d = json.load(open(f, encoding="utf-8"))
            for un in d["units"]:
                for ls in un["lessons"]:
                    for x in extract.lesson_units(ls):
                        k = norm(re.sub(r"\*\*|==", "", str(x)).strip())
                        if k and extract.ARABIC.search(k) and k not in seen:
                            seen.add(k)
                            if k not in keys: fresh_miss.append(k)
    mp = os.path.join(ROOT, MAPDIR[app], "tts-map.js") if app in MAPDIR else None
    map_issue = ""
    if mp and os.path.exists(mp):
        s = open(mp, encoding="utf-8").read()
        m = re.search(r"=\s*(\[.*\]|\{.*\})\s*;?\s*$", s, re.S)
        try:
            arr = json.loads(m.group(1)) if m else None
        except Exception: arr = None
        if arr is None: map_issue = "tts-map.js غير مقروء"
        else:
            mk = {(norm(v) if isinstance(v, str) else v[0]) for v in arr}
            want = {k for k, v in t.items() if isinstance(v, str) and v.strip() and " ".join(v.split()) != norm(k)}   # كما يولّدها tts_gen.py: ما لا تشكيل فعلياً فيه يُحذف
            if mk != want: map_issue = f"tts-map.js ≠ tashkeel ({len(mk)} مقابل {len(want)}، ينقصه {len(want-mk)}، زائد {len(mk-want)})"
    elif mp: map_issue = "tts-map.js غير موجود"
    hard = len(nk) + len(nv) + (1 if map_issue else 0)
    soft = len(miss) + len(fresh_miss)
    bad += hard; warn += soft
    print(f"{'✔' if not hard and not soft else ('✘' if hard else '⚠')} {app}: مفاتيح {len(keys)} | غير مطبَّعة {len(nk)} | تشكيل لا يطابق {len(nv)} | وحدات ناقصة {len(miss)} | نصوص جديدة بلا تشكيل {len(fresh_miss)}" + (f" | {map_issue}" if map_issue else ""))
    for x in (fresh_miss or miss)[:3]: print("     ناقص:", x[:80])
sys.exit(1 if bad or (STRICT and warn) else 0)
