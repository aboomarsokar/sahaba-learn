"""يحوّل ملفات tools/content6/u<N>.txt (صيغة مختصرة) إلى math6-<N>.json بمخطّط tools/content8/SCHEMA.md.
الصيغة:
  @unit عنوان الوحدة
  @lesson عنوان الدرس
  @e        (أسطر الشرح كما في المخطّط: # قسم، - نقطة، ! تنبيه، |جدول، ? مسألة || حلّ)
  @q        (أسئلة المراجعة: - سؤال)
  @quiz     (<مستوى 0-2><n|p>|السؤال|الصحيح|خطأ|خطأ|خطأ   ويليه اختيارياً سطر >تلميح)
  @uq       (<مستوى>|السؤال|الصحيح|خطأ|خطأ|خطأ)
مواضع الإجابة تُوزَّع آلياً بترتيبٍ ثابتٍ غير عشوائي الأثر."""
import json, random, sys, zlib
from pathlib import Path

D = Path(__file__).resolve().parent


def place(opts, pos):
    c, w = opts[0], opts[1:]
    o = w[:]
    o.insert(pos, c)
    return o


def positions(n, seed):
    base = [i % 4 for i in range(n)]
    random.Random(seed).shuffle(base)
    return base


def parse(fp):
    unit = {"title": "", "icon": "alg", "sym": "×", "lessons": [], "unit_quiz": []}
    cur, mode = None, None
    uqraw = []
    for raw in Path(fp).read_text(encoding="utf-8").splitlines():
        line = raw.rstrip()
        if not line.strip():
            continue
        if line.startswith("@unit"):
            unit["title"] = line[5:].strip(); continue
        if line.startswith("@sym"):
            unit["sym"] = line[4:].strip(); continue
        if line.startswith("@lesson"):
            cur = {"t": line[7:].strip(), "e": [], "q": [], "quiz": [], "hints": {}}; unit["lessons"].append(cur); mode = None; continue
        if line.strip() in ("@e", "@q", "@quiz", "@uq"):
            mode = line.strip()[1:]; continue
        if mode == "e": cur["e"].append(line.strip())
        elif mode == "q": cur["q"].append(line.strip())
        elif mode == "quiz":
            if line.startswith(">"):
                cur["hints"][cur["quiz"][-1]["q"]] = line[1:].strip(); continue
            p = [x.strip() for x in line.split("|")]
            assert len(p) == 6, f"{cur['t']}: {line[:60]}"
            cur["quiz"].append({"l": int(p[0][0]), "k": p[0][1], "q": p[1], "_o": p[2:]})
        elif mode == "uq":
            p = [x.strip() for x in line.split("|")]
            assert len(p) == 6, line[:60]
            uqraw.append(p)
    for l in unit["lessons"]:
        ps = positions(len(l["quiz"]), zlib.crc32(l["t"].encode()))
        for q, pos in zip(l["quiz"], ps):
            q["o"] = place(q.pop("_o"), pos); q["a"] = pos
        # ضمان ظهور المواضع الأربعة
        for need in range(4):
            if need not in {q["a"] for q in l["quiz"]}:
                q = l["quiz"][need]; o = q["o"]; c = o[q["a"]]; o.remove(c); o.insert(need, c); q["a"] = need
    ps = positions(len(uqraw), zlib.crc32(unit["title"].encode()))
    for p, pos in zip(uqraw, ps):
        unit["unit_quiz"].append([int(p[0]), p[1], place(p[2:], pos), pos])
    return unit


if __name__ == "__main__":
    for a in sys.argv[1:]:
        u = parse(a)
        out = Path(a).with_name("math6-" + Path(a).stem[1:] + ".json")
        json.dump({"subject": "math", "units": [u]}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
        print(out.name, len(u["lessons"]), "دروس")
