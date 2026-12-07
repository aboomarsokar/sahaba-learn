"""يولّد تطبيق رياضيات السادس (math/6) من القالب tools/pack8_app.html عبر make_pack8.py.

الاستعمال:   python3 tools/make_math6.py
المصدر:      tools/content6/u1..u7.txt (صيغة مختصرة، انظر tools/content6/parse.py) من «رزمة الرياضيات للصف السادس ٢٠٢٤».
التحقّق:     python3 tools/content6/check_math6.py
المخرجات في math/6/ مولَّدة ولا تُعدَّل يدوياً.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "content6"))
import make_pack8 as M  # noqa: E402
from parse import parse  # noqa: E402

ICONS = ["root", "tri", "eq", "alg", "frac", "cyl", "quick"]

M.SUBJ["math6"] = {
    "dir": "math/6", "grade": "6", "gradeName": "الصف السادس", "gradeFor": "للصف السادس", "name": "الرياضيات", "short": "الرياضيات", "hello": "مرحباً",
    "unitsTitle": "الوحدات الدراسية", "theme": "math", "primary": True, "key": "math6:st", "wid": "math", "kxid": "math6", "student": "طالب الرياضيات", "packT": "رزمة الرياضيات",
    "pack": None, "pre": "math6-", "books": [],
    "unitsHint": "سبع وحدات من رزمة الرياضيات: الأسس والجذور وأولويات العمليات، والمثلثات، والأشكال الرباعية، والجبر، والنسبة والتناسب والنسبة المئوية، والمساحة والارتفاع، والدائرة. اضغط وحدة لترى دروسها.",
}


def math6_units():
    units = []
    for i in range(1, 8):
        u = parse(ROOT / "tools" / "content6" / f"u{i}.txt")
        units.append({"title": u["title"], "ic": ICONS[i - 1], "color": "#cfe2b0", "uq": u["unit_quiz"][:12],
                      "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {})} for l in u["lessons"]]})
    return units


M.math_units = math6_units
M.build("math6")
out = ROOT / "math" / "6"
sw = (out / "sw.js").read_text(encoding="utf-8").replace("(الثامن)", "(السادس)").replace('P + "v4"', 'P + "v19"')
(out / "sw.js").write_text(sw, encoding="utf-8")
(out / "index.html").write_text((out / "index.html").read_text(encoding="utf-8").replace("الرياضيات — الصف الثامن", "الرياضيات — الصف السادس"), encoding="utf-8")
