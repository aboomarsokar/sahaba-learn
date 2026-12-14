"""يولّد tools/content4/math4-<N>.json (رياضيات الرابع) من وحدات u1.py..u9.py: النصّ المكتوب + أسئلة محسوبة بالشيفرة بذورٍ ثابتة.
الاستعمال:  python3 -I tools/content4/gen_math4.py      ثم:  python3 tools/content4/check_math4.py"""
import importlib
import json
import sys
from pathlib import Path

D = Path(__file__).resolve().parent
sys.path.insert(0, str(D))
from lib import Gen  # noqa: E402

MODS = ["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8", "u9"]


def main():
    g = Gen()
    built = []
    for i, name in enumerate(MODS, 1):
        if not (D / f"{name}.py").exists():
            continue
        u = importlib.import_module(name)
        built.append((i, u))
    out = {}
    for i, u in built:
        lessons, mk = [], {0: [], 1: [], 2: []}
        for L in u.LES:
            quiz, hints = g.lesson(L["t"], L["mk"])
            lessons.append({"t": L["t"], "e": L["e"], "q": L["q"], "quiz": quiz, "hints": hints})
            for lv, fn in L["mk"]:
                mk[lv].append(fn)
        out[i] = (u, lessons, mk)
    for i, (u, lessons, mk) in out.items():
        uq = g.unit_quiz(f"unit{i}", mk, 10)
        data = {"subject": "math", "units": [{"title": u.TITLE, "icon": u.ICON, "sym": u.SYM, "lessons": lessons, "unit_quiz": uq}]}
        (D / f"math4-{i}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"math4-{i}.json: {len(lessons)} دروس")
    games = D.parent / "content_game"
    try:
        import games4
        games4.write(out)
    except ImportError:
        pass


if __name__ == "__main__":
    main()
