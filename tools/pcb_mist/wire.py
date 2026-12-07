"""يربط «هيا نصحّح أخطاءنا / دفتر أخطائي» (shared/mistakes_pcb.js) بتطبيقات الفيزياء والكيمياء والأحياء (العاشر).

الاستعمال (من جذر المستودع):   python3 tools/pcb_mist/wire.py [physics chemistry biology]      (بلا وسائط = الثلاثة)
آمنٌ للتكرار (علامة <!--pcb-mist--> في index.html و«MistPcb» في lib/app.js وlib/ach.js). يُستدعى من make_pcb_apps.py بعد كلّ توليد
(المولِّد يعيد كتابة الملفّات). المصدر الوحيد للمنطق: shared/mistakes_pcb.js؛ لا تعدّل الحقن في <المادة>/10 يدوياً بل غيّر هذا الملف.
يفعل:
  - lib/app.js: (١) قفل وسام الدرس في lvSync حتى يفرغ دفتر الدرس (ولا يُسحب وسامٌ سبق نيله لأن الشرط على !st.b)،
    (٢) تسجيل الإجابة الخاطئة في rPut (مستويات الدرس واختبار الوحدة و«أفكر»)، (٣) تصدير lvSync لمنح الوسام عند إفراغ الدفتر،
    (٤) نصّا لوحة المراجعة عند القفل. الاختبارات العامة تُسجَّل من التفاف qPick داخل الملفّ المشترك.
  - lib/ach.js: سطر «أخطاء صحّحتُها» في ملخّص الإنجاز للبوابة.
  - index.html: وسم الملفّ المشترك؛ sw.js: يضيفه إلى CORE ويرفع V؛ precache.json: يضيفه.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--pcb-mist-->"
SHARED = "../../shared/mistakes_pcb.js"
TAG = MARK + '<script src="' + SHARED + '" defer></script>'


def rep(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:90])
    return s.replace(a, b)


APP_PATCHES = [
    ("if(TT.fin&&TT.pass&&!st.b){st.b=Date.now();",
     "if(TT.fin&&TT.pass&&!st.b&&(!window.MistPcb||MistPcb.ok(key))){st.b=Date.now();"),
    ("function rPut(q,r){if(LV.u)LV.mem[q.q]=r;else aPut(LV.ns,q.q,r)}",
     "function rPut(q,r){if(LV.u)LV.mem[q.q]=r;else aPut(LV.ns,q.q,r);if(r&&!r.ok&&window.MistPcb){try{MistPcb.rec(LV,q,r.c)}catch(e){}}}"),
    ("window.lvFinish=lvFinish;window.lsGet=lsGet;",
     "window.lvFinish=lvFinish;window.lsGet=lsGet;window.lvSync=lvSync;"),
    ("(TT.fin?'لم تبلغ ٨٠٪ لنيل وسام هذا الدرس':'أكمل جميع الأسئلة بتقييم ٨٠٪ فأكثر لتنال وسام الدرس')",
     "(TT.fin?(TT.pass?'🔒 صحّح أخطاءك في «دفتر أخطائي» لتنال الوسام':'لم تبلغ ٨٠٪ لنيل وسام هذا الدرس'):'أكمل جميع الأسئلة بتقييم ٨٠٪ فأكثر لتنال وسام الدرس')"),
    ("(TT.pass?'بلغتَ ٨٠٪ فأكثر ونلتَ وسام الدرس 🎖️':",
     "(TT.pass?(st.b?'بلغتَ ٨٠٪ فأكثر ونلتَ وسام الدرس 🎖️':'بلغتَ ٨٠٪ فأكثر 👏 صحّح أخطاءك في «دفتر أخطائي» لتنال الوسام 🔒'):"),
]
ACH_OLD = 'extra:["👁️ دروس زرتَها: "+vis+" من "+tl]'
ACH_NEW = 'extra:["👁️ دروس زرتَها: "+vis+" من "+tl].concat(window.MistPcb&&MistPcb.fixedN()?["🛠️ أخطاء صحّحتُها: "+MistPcb.fixedN()]:[])'


def wire(d):
    app = ROOT / d / "10"
    changed = False
    p = app / "lib" / "app.js"
    s = p.read_text(encoding="utf-8")
    if "MistPcb" not in s:
        for a, b in APP_PATCHES:
            s = rep(s, a, b)
        p.write_text(s, encoding="utf-8"); changed = True
    p = app / "lib" / "ach.js"
    s = p.read_text(encoding="utf-8")
    if "MistPcb" not in s:
        p.write_text(rep(s, ACH_OLD, ACH_NEW), encoding="utf-8"); changed = True
    p = app / "index.html"
    s = p.read_text(encoding="utf-8")
    if MARK not in s:
        assert s.count("</body>") == 1
        p.write_text(s.replace("</body>", TAG + "\n</body>"), encoding="utf-8"); changed = True
    sw = app / "sw.js"
    t = sw.read_text(encoding="utf-8")
    if SHARED not in t:
        t = rep(t, "const CORE = [", 'const CORE = ["' + SHARED + '", ')
        changed = True
    if changed:
        v = re.search(r'const V = P \+ "v(\d+)"', t)
        t = t.replace(v.group(0), 'const V = P + "v%d"' % (int(v.group(1)) + 1))
    if t != sw.read_text(encoding="utf-8"):
        sw.write_text(t, encoding="utf-8")
    pc = app / "precache.json"
    j = json.loads(pc.read_text(encoding="utf-8"))
    if SHARED not in j["files"]:
        j["files"].append(SHARED)
        pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s/10: دفتر الأخطاء %s" % (d, "رُبط الآن" if changed else "مربوط سابقاً"))


if __name__ == "__main__":
    for d in sys.argv[1:] or ["physics", "chemistry", "biology"]:
        wire(d)
