"""يربط «🏆 التحديات» (shared/challenges.js) بتطبيقات التربية الإسلامية (٥/٧/٨/٩/١٠) والعربية (٥/٦/٨/٩/١٠).

الاستعمال:  python3 tools/challenges/wire_ia.py [islamic/10 arabic/5 …]      (بلا وسائط = العشرة)
آمنٌ للتكرار (العلامة <!--challenges--> في index.html). يفعل:
  - يحقن قبل وسم offline.js: challenges_config.js ثم المهيّئ المشترك (ch_adapter_isl.js أو ch_adapter_ar.js، يقرأ ISL_LESSONS أو QUIZ/DICT عند الطلب) ثم challenges.js (defer).
  - يضيف الملفّات الثلاثة إلى CORE في sw.js وإلى precache.json ويرفع V عند أول حقن (أو مع --bump).
استدعه من المولِّدات بعد كتابة index.html (make_islamic5/7/8 وislamic9_wire وmake_arabic5 وbuild العربية ٦ وmake_grade8_arabic…).
لا يلمس challenges_config.js (مفاتيح Supabase تُضاف فيه لاحقاً من صاحب المشروع).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--challenges-->"
APPS = ["islamic/5", "islamic/6", "islamic/7", "islamic/8", "islamic/9", "islamic/10", "arabic/5", "arabic/6", "arabic/7", "arabic/8", "arabic/9", "arabic/10"]
OFF = '<script src="../../shared/offline.js" defer></script>'


def files_for(app):
    ad = "ch_adapter_isl.js" if app.startswith("islamic") else "ch_adapter_ar.js"
    return ["../../shared/challenges_config.js", "../../shared/" + ad, "../../shared/challenges.js"]


def wire(app, bump=False):
    d = ROOT / app
    fl = files_for(app)
    p = d / "index.html"
    s = p.read_text(encoding="utf-8")
    changed = False
    if MARK not in s:
        assert s.count(OFF) == 1, app
        tags = MARK + '<script src="%s"></script><script src="%s"></script><script src="%s" defer></script>\n' % tuple(fl)
        s = s.replace(OFF, tags + OFF)
        p.write_text(s, encoding="utf-8")
        changed = True
    sw = d / "sw.js"
    t = sw.read_text(encoding="utf-8")
    t2 = t
    if fl[2] not in t2:
        t2 = t2.replace("const CORE = [", "const CORE = [" + ", ".join('"%s"' % f for f in fl) + ", ", 1)
        changed = True
    if changed or bump:
        m = re.search(r'const V = P \+ "v(\d+)"', t2)
        t2 = t2.replace(m.group(0), 'const V = P + "v%d"' % (int(m.group(1)) + 1))
    if t2 != t:
        sw.write_text(t2, encoding="utf-8")
    pc = d / "precache.json"
    j = json.loads(pc.read_text(encoding="utf-8"))
    add = [f for f in fl if f not in j["files"]]
    if add:
        j["files"] += add
        pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s: التحديات %s" % (app, "رُبطت الآن" if changed else "مربوطة سابقاً"))


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    for a in args or APPS:
        wire(a, "--bump" in sys.argv)
