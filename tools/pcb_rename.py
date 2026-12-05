"""يستبدل اسم «PCB» الظاهر للطالب باسم المادة في تطبيقات الفيزياء/الكيمياء/الأحياء (العاشر).
الاستعمال: python3 tools/pcb_rename.py physics|chemistry|biology ...   (آمنٌ للتكرار؛ يُستدعى من make_pcb_apps.py بعد pcb_split.py)
يغيّر: شاشة الترحيب والشريط العلوي ونصوص المشاركة ونتيجة الطالب وجولة كينيكس، ويضيف ترجماتها الإنجليزية إلى lib/en_dict.js.
لا يمسّ رموز البرمجة (PCB_LANG وPCB1. وPCB-App.html وأسماء الخطّ)."""
import re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAMES = {"physics": ("الفيزياء", "Physics"), "chemistry": ("الكيمياء", "Chemistry"), "biology": ("الأحياء", "Biology")}
MARK = "/*pcb-rename*/"


def run(d):
    ar, en = NAMES[d]
    app = ROOT / d / "10"
    f = app / "lib" / "app.js"
    s = f.read_text(encoding="utf-8")
    reps = [
        ("<h1>PCB</h1>", "<h1>'+(rtl()?\"%s\":\"%s\")+'</h1>" % (ar, en)),
        ("<span>PCB</span>", "<span>'+(rtl()?\"%s\":\"%s\")+'</span>" % (ar, en)),
        ("تطبيق PCB - علوم للصف العاشر", "تطبيق %s - علوم للصف العاشر" % ar),
        ('title:"PCB"', 'title:"%s"' % ar),
        ("title:\\'PCB\\'", "title:\\'%s\\'" % ar),
        ("تطبيق PCB للعلوم - مدرسة التابعين الشرعية أ", "تطبيق %s - مدرسة التابعين الشرعية أ" % ar),
        ('"PCB science app"', '"%s app"' % en),
        ("نتيجة طالب - تطبيق PCB", "نتيجة طالب - تطبيق %s" % ar),
        ("مساعدك الذكي في تطبيق PCB.", "مساعدك الذكي في تطبيق %s." % ar),
    ]
    old = s
    for a, b in reps:
        s = s.replace(a, b)
    if s != old:
        f.write_text(s, encoding="utf-8")
    h = app / "index.html"
    t = h.read_text(encoding="utf-8")
    t2 = t.replace('apple-mobile-web-app-title" content="PCB"', 'apple-mobile-web-app-title" content="%s"' % ar)
    if t2 != t:
        h.write_text(t2, encoding="utf-8")
    # ترجمات الجمل المعدَّلة
    dp = app / "lib" / "en_dict.js"
    ds = dp.read_text(encoding="utf-8")
    if MARK not in ds:
        add = {}
        for m in re.finditer(r'"((?:[^"\\]|\\.)*PCB(?:[^"\\]|\\.)*)":"((?:[^"\\]|\\.)*)"', ds):
            k, v = m.group(1), m.group(2)
            k2 = k.replace("PCB", ar)
            if k2 in s and k2 != k and "نسخة الطالب" not in k:
                add[k2] = v.replace("PCB", en)
        if add:
            body = ",".join('"%s":"%s"' % (k, v) for k, v in add.items())
            dp.write_text(ds.rstrip() + "\n" + MARK + "Object.assign(window.EN_DICT,{" + body + "});\n", encoding="utf-8")
    left = len(re.findall(r"PCB(?![_\-A-Za-z0-9])(?! Naskh)", s))
    print("▶ %s: بقي %d ذكراً لـPCB في app.js (رموز برمجية)" % (d, left))


if __name__ == "__main__":
    for d in sys.argv[1:] or list(NAMES):
        run(d)
