import json, sys, importlib
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
ROOT = Path("/home/user/sahaba-learn")
OUT = ROOT / "math" / "7"
ICONS = ["frac", "cyl", "eq", "stat", "alg", "calc", "tri", "quick"]
units = []
for i in range(1, 9):
    m = importlib.import_module(f"u{i}")
    units.append({"title": m.TITLE, "ic": ICONS[i - 1], "color": "#cfe2b0", "uq": m.UQ, "lessons": m.L})
    json.dump({"subject": "math7", "units": [{"title": m.TITLE, "lessons": m.L, "unit_quiz_pool": m.UQ}]}, open(Path(__file__).parent / f"math7-{i}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
cfg = {"widgets": False, "name": "الرياضيات", "hello": "مرحباً", "unitsTitle": "الوحدات الدراسية",
       "unitsHint": "ثماني وحدات من رزمة الرياضيات: الأعداد الصحيحة والمستوى الديكارتي، والهرم الرباعي، والتناسب ومقياس الرسم، ومقاييس النزعة المركزية، والمجموعات، والمقادير الجبرية والمعادلات، والزوايا والمضلّعات، والاحتمال. اضغط وحدة لترى دروسها.",
       "theme": "math", "key": "math7:st", "wid": "math", "kxid": "math7", "student": "طالب الرياضيات", "packT": "رزمة الرياضيات",
       "dir": "math/7", "gradeName": "الصف السابع", "gradeFor": "للصف السابع", "tts": True}
data = {"cfg": cfg, "units": units, "pack": "", "books": [], "imgs": {}}
html = (ROOT / "tools" / "pack8_app.html").read_text(encoding="utf-8")
assert html.count("/*DATA*/") == 1
html = html.replace("/*W3MORE*/", "")
html = html.replace("/*PRIMARY*/", (ROOT / "tools" / "tts.js").read_text(encoding="utf-8") + "\n")   # القراءة الصوتية (وضع lite)
_d = ROOT / "tools" / "math_act"
html = html.replace("/*MATHACT*/", (_d / "math_act.js").read_text(encoding="utf-8") + "\n" + (_d / "map.js").read_text(encoding="utf-8"))
_g = ROOT / "tools" / "glossary" / "math7.json"
html = html.replace("/*GLOSS*/", ("window.GLOSS=" + json.dumps(json.load(open(_g, encoding="utf-8")), ensure_ascii=False, separators=(",", ":")) + ";") if _g.exists() else "")
html = html.replace("/*DATA*/", "window.SCI=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";").replace("__NAME__", "الرياضيات").replace("__GRADE__", "الصف السابع")
OUT.mkdir(parents=True, exist_ok=True)
(OUT / "index.html").write_text(html, encoding="utf-8")
(OUT / "manifest.webmanifest").write_text(json.dumps({
    "name": "الرياضيات — الصف السابع", "short_name": "الرياضيات", "lang": "ar", "dir": "rtl", "start_url": "./", "scope": "./", "display": "standalone",
    "background_color": "#FAF6EB", "theme_color": "#0a5230",
    "icons": [{"src": "../../shared/icons/portal-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable"},
              {"src": "../../shared/icons/portal-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]}, ensure_ascii=False, indent=2), encoding="utf-8")
sw = (ROOT / "math" / "9" / "sw.js").read_text(encoding="utf-8")
import re
sw = re.sub(r'P \+ "v\d+"', 'P + "v10"', sw.replace("math9-", "math7-")).replace("(الثامن)", "(السابع)")
assert 'const P = "math7-"' in sw and 'P + "v10"' in sw
(OUT / "sw.js").write_text(sw, encoding="utf-8")
sys.path.insert(0, str(ROOT / "tools"))
import tts_gen
tts_gen.write_map(OUT, "math7")
pre = json.load(open(ROOT / "math" / "9" / "precache.json", encoding="utf-8"))
if "./tts-map.js" not in pre["files"]:
    pre["files"].append("./tts-map.js")
(OUT / "precache.json").write_text(json.dumps(pre, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
print("lessons", sum(len(u["lessons"]) for u in units), "index KB", (OUT / "index.html").stat().st_size // 1024)
