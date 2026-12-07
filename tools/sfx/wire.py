"""يربط مؤثرات الصف العاشر (shared/sfx10.js) بالتطبيقات: tools/sfx/<التطبيق>.js (إعدادات Sfx.watch الخاصّة بالتطبيق) ← <التطبيق>/10/sfx_cfg.js
ويحقن الوسمين (علامة <!--sfx10-->) في index.html ويضيفهما إلى sw.js (CORE) وprecache.json ويرفع V عند التغيير. آمنٌ للتكرار.
الاستعمال: python3 tools/sfx/wire.py [islamic arabic english physics chemistry biology]   (رياضيات العاشر تُحقن من math/10/تجهيز-النشر.py)
**شغّله بعد أيّ توليد** لتطبيقات الفيزياء والكيمياء والأحياء (make_pcb_apps.py يعيد كتابة index.html)."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--sfx10-->"
TAGS = MARK + '<script src="../../shared/sfx10.js" defer></script><script src="sfx_cfg.js" defer></script>'
FILES = ("./sfx_cfg.js", "../../shared/sfx10.js")


def wire(d):
    app = ROOT / d / "10"; src = ROOT / "tools" / "sfx" / f"{d}.js"
    if not app.exists() or not src.exists(): print("—", d, "لا ملف"); return
    js = src.read_text(encoding="utf-8")
    gp = app / "sfx_cfg.js"; changed = (not gp.exists()) or gp.read_text(encoding="utf-8") != js
    if changed: gp.write_text(js, encoding="utf-8")
    p = app / "index.html"; s = p.read_text(encoding="utf-8")
    if MARK not in s:
        assert s.count("</body>") == 1, d
        p.write_text(s.replace("</body>", TAGS + "\n</body>"), encoding="utf-8"); changed = True
    sw = app / "sw.js"; t = sw.read_text(encoding="utf-8")
    if '"./sfx_cfg.js"' not in t:
        assert "const CORE = [" in t, d
        t = t.replace("const CORE = [", "const CORE = [" + ", ".join('"%s"' % f for f in FILES) + ", ", 1); changed = True
    if changed:
        v = re.search(r'const V = P \+ "v(\d+)"', t); t = t.replace(v.group(0), 'const V = P + "v%d"' % (int(v.group(1)) + 1)); sw.write_text(t, encoding="utf-8")
    pc = app / "precache.json"; j = json.loads(pc.read_text(encoding="utf-8"))
    for f in FILES:
        if f not in j["files"]: j["files"].append(f)
    pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s/10: مؤثرات%s" % (d, " (محدَّث)" if changed else ""))


if __name__ == "__main__":
    for d in sys.argv[1:] or ["islamic", "arabic", "english", "physics", "chemistry", "biology"]: wire(d)
