"""يُخرج السكربتين الضخمين من index.html في الفيزياء/الكيمياء/الأحياء (العاشر) إلى ملفّاتٍ خارجية لتظهر الشاشة الأولى سريعاً.

الاستعمال:   python3 tools/pcb_split.py [physics chemistry biology]      (افتراضياً الثلاثة)
آمن للتكرار (إن كان index.html مفصولاً أصلاً لا يفعل شيئاً). يُستدعى آخر خطوةٍ من make_pcb_apps.py؛ ويمكن تشغيله مستقلّاً
على المخرجات الموجودة إن لم يتوفّر ملف المصدر (PCB-*.html). لا يغيّر أيّ محتوى ولا سلوكاً، يغيّر مكان التحميل فقط:

  1) قاموس الترجمة `window.EN_DICT` (≈ 870 ك.ب) ← `lib/en_dict.js`. لا يلزم إلا عند تفعيل الإنجليزية:
     - إن كانت اللغة المحفوظة إنجليزية يُحمَّل متزامناً في مكانه (كما كان) فلا وميض عربي؛
     - وإلا يُحمَّل عند أول تبديلٍ للإنجليزية (`I18N.setLang('en')`) أو وصول رسالة `pcb:lang=en`، ثم يُعاد تطبيق الترجمة.
  2) سكربت التطبيق (الشيفرة + بيانات الدروس ≈ 810 ك.ب) ← `lib/app.js` بـ`defer`، وكلّ سكربتٍ مضمَّن بعده يعتمد عليه
     (`FS` والكتب والإنجازات وأدوات الطالب وغيرها) ← `lib/<اسم>.js` بـ`defer` بالترتيب نفسه. التنفيذ المؤجَّل يحفظ الترتيب،
     وغلاف «حكمة اليوم» (يسبق التطبيق) يظهر فوراً بينما يُنزَّل التطبيق.
  3) يضيف الملفّات إلى `precache.json` ويرفع `V` في `sw.js` (عند أول تطبيقٍ فقط).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = re.compile(r"<script(\s[^>]*)?>(.*?)</script>", re.S)

LOADER = r"""<script>/* قاموس الترجمة الإنجليزية في lib/en_dict.js (يُحمَّل عند الحاجة): الصفحة العربية لا تدفع ثمنه */
(function(){var st=0,q=[],W=window;
function ld(cb){if(W.__dictOK){if(cb)cb();return}if(cb)q.push(cb);if(st)return;st=1;var e=document.createElement("script");e.src="lib/en_dict.js";
 e.onload=function(){var f=q;q=[];f.forEach(function(c){try{c()}catch(x){}})};e.onerror=function(){st=0};document.head.appendChild(e)}
W.PCB_LOAD_DICT=ld;
var l=W.PCB_LANG;if(!l){try{l=localStorage.getItem("pcbLang")}catch(e){}}
if(l==="en"){document.write('<script src="lib/en_dict.js"><\/script>');return}
function re(){try{if(W.I18N&&I18N.isEn())I18N.apply(document.body)}catch(e){}}
if(W.I18N){var sl=I18N.setLang;I18N.setLang=function(x){var r=sl.apply(this,arguments);if(x==="en")ld(re);return r}}
addEventListener("message",function(e){var d=e.data;if(d&&d.pcb==="lang"&&d.l==="en")ld(re)});
})();
</script>"""

NAMES = [("/*PCB-FS*/", "fs"), ("libGo=function", "libgo"), ("sahaba-ach:", "ach"), ("أدوات الطالب:", "tools"),
         ("l8css", "l8"), ("var CF=", "cf")]


def split(d: str) -> bool:
    out = ROOT / d / "10"
    f = out / "index.html"
    s = f.read_text(encoding="utf-8")
    (out / "lib").mkdir(exist_ok=True)
    changed = False

    # 1) القاموس
    m = re.search(r"<script>(window\.EN_DICT=Object\.assign.*?)</script>", s, re.S)
    if m:
        (out / "lib" / "en_dict.js").write_text(m.group(1).rstrip() + "\nwindow.__dictOK=1;\n", encoding="utf-8")
        s = s[: m.start()] + LOADER + s[m.end():]
        changed = True

    # 2) سكربت التطبيق وما بعده من السكربتات المضمَّنة (إن كان التطبيق مفصولاً أصلاً: ما أُعيد حقنه بعده فقط، مثل أدوات الطالب)
    TAG = '<script src="lib/app.js" defer></script>'
    if TAG in s:
        start = s.index(TAG) + len(TAG)
    else:
        app = next((m for m in SCRIPT.finditer(s) if not m.group(1) and len(m.group(2)) > 300000), None)
        assert app, "لم أجد سكربت التطبيق"
        assert "function LG(" in app.group(2)[:200]
        start = app.start()
    end = s.rindex("</body>")
    head, tail = s[:start], s[start:end]
    files = {}
    used = set()

    def conv(m: re.Match) -> str:
        attrs, body = m.group(1), m.group(2)
        if attrs or not body.strip() or (len(body) < 2000 and "serviceWorker" in body):
            return m.group(0)                       # خارجية/JSON/تسجيل عامل الخدمة: كما هي
        name = "app" if "function LG(" in body[:200] else next((n for k, n in NAMES if k in body), None)
        if name is None or name in used:
            name = f"post{len(used)}"
        used.add(name)
        files[name] = body
        return f'<script src="lib/{name}.js" defer></script>'

    tail = SCRIPT.sub(conv, tail)
    for n, body in files.items():
        (out / "lib" / f"{n}.js").write_text(body.strip("\n") + "\n", encoding="utf-8")
    s = head + tail + s[end:]
    changed = changed or bool(files)
    if not changed:
        print(f"   {d}/10: مفصول أصلاً")
        return False
    f.write_text(s, encoding="utf-8")

    # 3) precache.json وsw.js
    pj = out / "precache.json"
    pc = json.loads(pj.read_text(encoding="utf-8"))
    for n in ["en_dict"] + sorted(set(files) | {"app"}):
        p = f"./lib/{n}.js"
        if p not in pc["files"]:
            pc["files"].append(p)
    pj.write_text(json.dumps(pc, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    sw = out / "sw.js"
    t = sw.read_text(encoding="utf-8")
    t, n = re.subn(r'(const V = P \+ "v)(\d+)(")', lambda x: x.group(1) + str(int(x.group(2)) + 1) + x.group(3), t, count=1)
    assert n == 1
    sw.write_text(t, encoding="utf-8")
    print(f"   {d}/10: en_dict.js + {', '.join(sorted(files))}.js؛ index.html {len(s) / 1024:.0f} ك.ب")
    return True


if __name__ == "__main__":
    for d in (sys.argv[1:] or ["physics", "chemistry", "biology"]):
        split(d)
