"""يربط حلقة «هيا نصحّح أخطاءنا» (shared/mistakes_isl.js) بتطبيقات التربية الإسلامية.

الاستعمال (من جذر المستودع):   python3 tools/islamic_mist/wire.py [5 9 10]      (بلا وسائط = الثلاثة)
يفعل (آمنٌ للتكرار؛ العلامة /*isl-mist*/ في index.html):
  - يحقن وسم <script src="../../shared/mistakes_isl.js"> وتهيئة IslMist وتوجيه #mist و#fix و#review وبطاقات الرئيسية والتقدّم،
    ويقفل مكافآت الإتقان ووسام الدرس (award/eff) حتى يفرغ دفتر أخطاء الدرس، ويسجّل أخطاء التحدّي والإتقان في الدفتر.
  - يضيف الملفّ المشترك إلى sw.js (CORE) ويرفع V (عند أول حقن أو مع --bump) ثم يعيد precache.json (الملفّ في EXTRAS داخل gen_precache.py).
استدعه من المولِّدات بعد بناء التطبيق (make_islamic5.py وislamic9_wire.py)؛ القالب islamic/9 يحمل الحقن فينتقل إلى islamic/5 تلقائياً.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "/*isl-mist*/"
SHARED = "../../shared/mistakes_isl.js"

INIT = (MARK + ' IslMist.init({ getS: function () { return S; }, save: save, gain: gain, esc: esc, toAr: toAr, shuffle: shuffle, lessonMeta: lessonMeta, UNITS: UNITS });\n')


def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), n, a[:90])
    return s.replace(a, b)


def patch_html(s):
    s = rep(s, '<script src="../../shared/wisdom.js"></script>', '<script src="../../shared/wisdom.js"></script>\n<script src="' + SHARED + '"></script>')
    s = rep(s, '  var R = { v: "home"', '  ' + INIT + '  var R = { v: "home"')
    s = rep(s, 'var inLesson = R.v === "lesson"', 'var inLesson = R.v === "lesson" || R.v === "fix" || R.v === "review"')
    s = rep(s, 'settings: vSettings }[R.v]', 'settings: vSettings, mist: IslMist.vMist, fix: IslMist.vFix, review: IslMist.vReview }[R.v]')
    s = rep(s, '    h += wisdomCard();', '    h += wisdomCard();\n    h += IslMist.cards();')
    s = rep(s, 'm.n++; }); }', 'm.n++; }); IslMist.record(qs, mist); }')
    s = rep(s, '$("#ag").addEventListener("click", function () { challenge(body, id, data); });', 'IslMist.attach(body, id); $("#ag").addEventListener("click", function () { challenge(body, id, data); });')
    s = rep(s, '$("#ag").addEventListener("click", function () { mastery(body, id, data); });', 'IslMist.attach(body, id); $("#ag").addEventListener("click", function () { mastery(body, id, data); });')
    # مكافآت الإتقان ووسام الدرس وإتمام الوحدة: لا تُمنح والدفتر غير فارغ
    a = s.index('        if (pct >= 70 && !s.m70)')
    b = s.index('        save();', a)
    assert 'إنهاء وحدة' in s[a:b] and s[a:b].count('\n') == 4, s[a:b]
    s = s[:a] + '        IslMist.award(id);\n' + s[b:]
    s = rep(s, '(S.L[l.id] || {}).msBest >= 70', 'IslMist.eff(l.id) >= 70', 3)
    s = rep(s, 'var s = S.L[l.id]; if (s && s.msBest >= 90)', 'var s = S.L[l.id]; if (s && IslMist.eff(l.id) >= 90)')
    s = rep(s, 'var m = (S.L[l.id] || {}).msBest || 0;', 'var m = IslMist.eff(l.id);')
    s = rep(s, '"💎 رصيد دُرّة: " + S.coins,', '"💎 رصيد دُرّة: " + S.coins, "🛠️ أخطاء صحّحتُها: " + (S.fxn || 0),')
    s = rep(s, '    h += helloCard(overallPct(), userName(), "margin-top:12px;");', '    h += helloCard(overallPct(), userName(), "margin-top:12px;");\n    h += IslMist.cards();')
    return s


def patch_sw(t, bump):
    if SHARED not in t:
        t = rep(t, '"./images/durra.webp",', '"./images/durra.webp", "' + SHARED + '",')
        bump = True
    if bump:
        m = re.search(r'const V = P \+ "v(\d+)"', t)
        t = t.replace(m.group(0), 'const V = P + "v%d"' % (int(m.group(1)) + 1))
    return t


def wire(g, bump=False):
    d = ROOT / "islamic" / g
    p = d / "index.html"
    s = p.read_text(encoding="utf-8")
    changed = False
    if MARK not in s:
        s = patch_html(s); p.write_text(s, encoding="utf-8"); changed = True
    sw = d / "sw.js"
    t = sw.read_text(encoding="utf-8")
    t2 = patch_sw(t, bump or changed)
    if t2 != t:
        sw.write_text(t2, encoding="utf-8")
    subprocess.run(["python3", str(ROOT / "tools" / "gen_precache.py"), "islamic/" + g], check=True, cwd=ROOT)
    print("▶ islamic/%s: حلقة تصحيح الأخطاء %s" % (g, "رُبطت الآن" if changed else "مربوطة سابقاً"))


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    for g in args or ["5", "6", "7", "8", "9", "10"]:
        wire(g, "--bump" in sys.argv)
