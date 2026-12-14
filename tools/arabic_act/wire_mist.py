"""يربط «هيا نصحّح أخطاءنا» (shared/mistakes_ar.js) بتطبيقات العربية 5/6/8/9/10.

الاستعمال (من جذر المستودع):   python3 tools/arabic_act/wire_mist.py [5 6 8 9 10]
يجب أن يكون tools/arabic_act/wire.py قد حُقن قبله (يعتمد على علامة /*act-ar-end*/).
متكرّر الأمان: يحدّث الكتلة فقط إن كانت محقونة، ولا يرفع V في sw.js إلا إن تغيّر شيء.
ما يُحقن في index.html:
  • وسم <script src="../../shared/mistakes_ar.js">
  • كتلة /*mist-ar*/ تستدعي MistAr.init({...}) (الدليل والوسم من الصف)
  • runQuiz: يسجّل الأخطاء في الدفتر ويعرض بطاقة التصحيح مكان «مراجعة الأخطاء»
  • route: صفحات #mist و#review و#fix، وMistAr.afterRoute (بطاقات الرئيسية وشريط القفل في الوحدة)
  • عربي 6 (له pubAch خاصّ): تُقفل الشهادة والوسام بـ MistAr.award؛ وبقية الصفوف تنشر MistAr.publish الإنجاز.
لا يحذف شيئاً من الأنشطة. يُستدعى من make_arabic5.py بعد wire.py.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
GRADES = {"5": "الخامس", "6": "السادس", "7": "السابع", "8": "الثامن", "9": "التاسع", "10": "العاشر"}
MARK, MARK_END = "/*mist-ar*/", "/*mist-ar-end*/"
ACT_END = "/*act-ar-end*/"


def block(g):
    return (MARK + "\n  if (window.MistAr) MistAr.init({ S: S, save: save, h: h, toast: toast, app: app, top: top, nav: nav, findUnit: findUnit, "
            "DICT: window.DICT, ARA: window.ARA, EX: function () { return EX; }, dir: \"arabic/%s\", label: \"%s\", ach: %s%s });\n  " % (g, GRADES[g], "false" if g == "6" else "true", ", pubAch: function () { pubAch(); }" if g == "6" else "")
            + MARK_END)


def rep1(s, a, b, tag):
    assert s.count(a) == 1, (tag, s.count(a), a[:70])
    return s.replace(a, b)


def patch_html(g):
    p = ROOT / "arabic" / g / "index.html"
    s0 = s = p.read_text(encoding="utf-8")
    if "shared/mistakes_ar.js" not in s:
        s = rep1(s, '<script src="../../shared/activities_ar.js"></script>',
                 '<script src="../../shared/activities_ar.js"></script>\n<script src="../../shared/mistakes_ar.js"></script>', "script")
    if MARK in s:
        i, j = s.index(MARK), s.index(MARK_END) + len(MARK_END)
        s = s[:i] + block(g) + s[j:]
    else:
        assert ACT_END in s, "شغّل wire.py أولاً"
        s = s.replace(ACT_END, ACT_END + "\n" + block(g), 1)
    if "MistAr.afterQuiz" not in s:
        s = rep1(s, "      if (id) { S.q[id] = Math.max(S.q[id] || 0, score); save(); }\n",
                 "      if (id) { S.q[id] = Math.max(S.q[id] || 0, score); save(); }\n      var fxc = window.MistAr ? MistAr.afterQuiz(wrong, score, qs.length, id) : null;\n", "runQuiz-end")
        s = rep1(s, ".concat(\n        wrong.length ? [h(\"div\", { cls: \"card\" }, [h(\"h3\", { t: \"مراجعة الأخطاء\"",
                 ".concat(\n        fxc ? [fxc] : wrong.length ? [h(\"div\", { cls: \"card\" }, [h(\"h3\", { t: \"مراجعة الأخطاء\"", "runQuiz-card")
    if "MistAr.route(p)" not in s:
        s = rep1(s, 'if (p[0] === "unit") unit(p[1], p[2]);', 'if (window.MistAr && MistAr.route(p)) { } else if (p[0] === "unit") unit(p[1], p[2]);', "route")
    if "MistAr.afterRoute" not in s:
        s = _multi(s)
    if g == "6":
        s = s.replace("&& !(window.MistAr && MistAr.locked(u.id))", "&& (!window.MistAr || MistAr.award(u.id))")   # ترحيل من الصيغة الأولى
        if "MistAr.award" not in s:
            s = rep1(s, "if (b != null && b >= 10) { done++;", "if (b != null && b >= 10 && (!window.MistAr || MistAr.award(u.id))) { done++;", "ach-cert")
            s = rep1(s, "if (b != null && b >= 14) badges.push", "if (b != null && b >= 14 && (!window.MistAr || MistAr.award(u.id))) badges.push", "ach-badge")
    if s != s0:
        p.write_text(s, encoding="utf-8")
    return s != s0


def _multi(s):
    # route() هي الدالة الوحيدة التي تنتهي بـ scrollTo متبوعاً بـ pubAch أو بإغلاق الدالة
    m = list(re.finditer(r'    scrollTo\(0, 0\);\n(?=(?:    pubAch\(\);\n)?  \}\n  window\.addEventListener\("hashchange", route\);)', s))
    assert len(m) == 1, len(m)
    i = m[0].end()
    return s[:i] + "    if (window.MistAr) MistAr.afterRoute(p);\n" + s[i:]


def patch_sw(g, html_changed):
    swp = ROOT / "arabic" / g / "sw.js"
    sw = swp.read_text(encoding="utf-8")
    changed = html_changed
    if "mistakes_ar.js" not in sw:
        sw = rep1(sw, '"../../shared/activities_ar.js"]', '"../../shared/activities_ar.js", "../../shared/mistakes_ar.js"]', "sw")
        changed = True
    if changed:
        m = re.search(r'(const V = P \+ "v)(\d+)"', sw)
        sw = sw[:m.start()] + m.group(1) + str(int(m.group(2)) + 1) + '"' + sw[m.end():]
        swp.write_text(sw, encoding="utf-8")
    pp = ROOT / "arabic" / g / "precache.json"
    files = json.loads(pp.read_text(encoding="utf-8"))["files"]
    if "../../shared/mistakes_ar.js" not in files:
        files.append("../../shared/mistakes_ar.js")
        pp.write_text(json.dumps({"files": files}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
        changed = True
    return changed


def wire(g):
    shared = ROOT / "shared" / "mistakes_ar.js"
    ch = patch_html(g)
    # تغيّر الملف المشترك نفسه يستلزم رفع V أيضاً: نحفظ بصمته في sw.js على شكل تعليق
    import hashlib
    hs = hashlib.sha1(shared.read_bytes()).hexdigest()[:10]
    swp = ROOT / "arabic" / g / "sw.js"
    sw = swp.read_text(encoding="utf-8")
    m = re.search(r"/\*mist:([0-9a-f]{10})\*/", sw)
    if not m or m.group(1) != hs:
        sw = (re.sub(r"/\*mist:[0-9a-f]{10}\*/\n?", "", sw)).rstrip("\n") + "\n/*mist:%s*/\n" % hs
        swp.write_text(sw, encoding="utf-8")
        ch = True
    ch = patch_sw(g, ch)
    print(f"✔ arabic/{g}: هيا نصحّح أخطاءنا" + (" (رُفع V)" if ch else ""))


if __name__ == "__main__":
    for g in (sys.argv[1:] or list(GRADES)):
        wire(g)
