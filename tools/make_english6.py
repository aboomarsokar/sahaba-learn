"""يولّد تطبيق الإنجليزية للصف السادس (english/6) من تطبيق الثامن (english/8) ومحتوى tools/content_e6/u<1..14>.json.

الاستعمال:   python3 tools/make_english6.py
المصدر:      tools/content_e6/u1.json … u14.json (كلّ وحدة: n, title, titleEn, lesson, rulecards, worksheet, summary) — المخطّط في tools/content_e6/SCHEMA.md
              ترقيم الوحدات ١–١٤ كما في رزمة السادس 2024 (الفصل الأول ١–٧ = كتاب 6A، والثاني ٨–١٤ = كتاب 6B). مطابقة كتاب الوحدات: ١–٤ = وحدات الكتاب ١–٤، ٥ = ٦، ٦ = ٧، ٧ = ٨، ٨ = ١٣ (دورة الماء)، ٩ = ١٠، ١٠ = ١١، ١١ = ١٢، ١٢ = ١٥، ١٣ = ١٦، ١٤ = ١٧؛ ووحدات المراجعة (٥ و٩ و١٤ و١٨ في الكتاب) خارج الرزمة فلم تُبنَ.
بعد التوليد شغّل: python3 tools/glossary/wire_c.py english/6 && python3 tools/content_game/wire_hub.py english6 (المولِّد يعيد كتابة index.html وsw.js).
الناتج مولَّد في english/6/ ولا يُعدَّل يدوياً؛ غيّر ملفات المحتوى أو هذا المولِّد وأعد التوليد.
"""
import json
import random
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "english" / "8"
OUT = ROOT / "english" / "6"
CONTENT = ROOT / "tools" / "content_e6"
NU = 14
LINKS = {
    "book1": "https://drive.google.com/file/d/1_nRyp1pYbpB_BXw5SqHn0pBmlD44ZLsW/view?usp=drivesdk",
    "book2": "https://drive.google.com/file/d/13HXdN1APy9LyDTGyabvjeCVbscEf0APW/view?usp=drivesdk",
    "pack": "https://drive.google.com/file/d/1Kv1ooQrLh7rGRwQHgfbXox67yp86bEPh/view?usp=drivesdk",
}


def obj(path: Path, var: str):
    s = path.read_text(encoding="utf-8")
    i = s.index(var + " = ") + len(var) + 3
    return json.JSONDecoder().raw_decode(s[i:])[0], s, i


def dump(x) -> str:
    return json.dumps(x, ensure_ascii=False, indent=1)


def main() -> None:
    units = {}
    for n in range(1, NU + 1):
        f = CONTENT / f"u{n}.json"
        if not f.exists():
            sys.exit(f"ينقص الملف {f.name}")
        units[n] = json.load(open(f, encoding="utf-8"))

    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(SRC, OUT)
    D8, D5 = SRC / "data", OUT / "data"
    for f in D5.glob("summaries-u*.js"):
        f.unlink()

    # ---------- بيانات الدروس ----------
    head = (D8 / "lessons.js").read_text(encoding="utf-8").split("window.LEXORA_DATA")[0]
    data = {"units": {str(n): {"title": u["title"], "titleEn": u["titleEn"], "lessons": [u["lesson"]]} for n, u in units.items()}}
    (D5 / "lessons.js").write_text(head + "window.LEXORA_DATA = " + dump(data) + ";\n", encoding="utf-8")

    # ---------- بطاقات القواعد (ونُبقي قاموس الكلمات الدالّة) ----------
    _, s, i = obj(D8 / "rulecards.js", "window.LEXORA_RULECARDS")
    tail = s[s.index("/* معاني الكلمات الدالّة"):]
    rc = {}
    for n in range(1, NU + 1):
        rc.update(units[n]["rulecards"])
    (D5 / "rulecards.js").write_text(s[:s.index("window.LEXORA_RULECARDS")] + "window.LEXORA_RULECARDS = " + dump(rc) + ";\n\n" + tail, encoding="utf-8")

    # ---------- أوراق المراجعة والاختبارات (وحدات الرزمة: ١–٤ و٥–٧ و٨–٩ و١٠–١١ و١٢–١٤) ----------
    pr, s, i = obj(D8 / "practice.js", "window.LEXORA_PRACTICE")
    ws = {str(n): units[n]["worksheet"] for n in range(1, NU + 1)}

    def secq(n, k):
        for sec in ws[str(n)]["sections"]:
            if sec["k"] == k:
                return sec["questions"]
        return []

    rnd = random.Random(6)
    tests = []
    for tid, (a, b), rf in (("t1", (1, 4), 4), ("t2", (5, 7), 6), ("t3", (8, 9), 9), ("t4", (10, 11), 11), ("t5", (12, 14), 12)):
        vq = [q for n in range(a, b + 1) for q in secq(n, "vocab")]
        gq = [q for n in range(a, b + 1) for q in secq(n, "grammar")]
        rnd.shuffle(vq), rnd.shuffle(gq)
        tests.append({"id": tid, "title": f"اختبار شامل: الوحدات {a}–{b}", "titleEn": f"Comprehensive Test: Units {a}–{b}", "units": [a, b], "readingFrom": rf,
                      "sections": [{"k": "reading", "questions": secq(rf, "reading")[:4]}, {"k": "vocab", "questions": vq[:6]}, {"k": "grammar", "questions": gq[:8]}]})
    final = dict(pr["tests"][-1])
    final["units"] = [1, NU]
    tests.append(final)
    new = {"worksheets": ws, "tests": tests}
    (D5 / "practice.js").write_text(s[:s.index("window.LEXORA_PRACTICE")] + "window.LEXORA_PRACTICE = " + dump(new) + ";\n", encoding="utf-8")

    # ---------- التلخيصات ومعالم التلوين ----------
    for n in range(1, NU + 1):
        (D5 / f"summaries-u{n}.js").write_text("(window.LEXORA_SUM = window.LEXORA_SUM || {})[%d] = %s;\n" % (n, dump(units[n]["summary"])), encoding="utf-8")
    hl = (D8 / "highlights.js").read_text(encoding="utf-8").split("window.LEXORA_HL")[0]
    (D5 / "highlights.js").write_text(hl + "window.LEXORA_HL = {};\n", encoding="utf-8")

    # ---------- الواجهة ----------
    h = (SRC / "index.html").read_text(encoding="utf-8")
    for a, b in (("english/8", "english/6"), ("english8", "english6"), ("lex8-", "lex6-"), ("English for Palestine 8", "English for Palestine 6"), ("Grade 8", "Grade 6"), ("الصف الثامن", "الصف السادس"),
                 ("للصف الثامن", "للصف السادس"), ("Learn Grade 8", "Learn Grade 6")):
        h = h.replace(a, b)
    old_links = re.search(r"var LINKS=\{.*?\n  \};", h, re.S)
    assert old_links
    h = h.replace(old_links.group(0), "var LINKS={\n    book:{1:'%s',2:'%s'},\n    pack:{all:'%s'}\n  };" % (LINKS["book1"], LINKS["book2"], LINKS["pack"]))
    assert h.count("var NU=12,TERMS={1:[1,6],2:[7,12]};") == 1
    h = h.replace("var NU=12,TERMS={1:[1,6],2:[7,12]};", "var NU=14,TERMS={1:[1,7],2:[8,14]};").replace("/* 12 وحدة: الفصل الأول 1–6، والفصل الثاني 7–12 */", "/* 14 وحدة: الفصل الأول 1–7، والفصل الثاني 8–14 */")
    h = h.replace("الوحدات 1–6، والثاني 7–12", "الوحدات 1–7، والثاني 8–14")
    tag12 = '<script src="data/summaries-u12.js"></script>'
    assert h.count(tag12) == 1
    h = h.replace(tag12, tag12 + "\n" + "\n".join('<script src="data/summaries-u%d.js"></script>' % n for n in (13, 14)))
    h = re.sub(r"\{date:'2026-11-20',title:'إطلاق تطبيق اللغة الإنجليزية للصف السادس',items:\[.*?\]\}", "{date:'2026-11-20',title:'إطلاق تطبيق اللغة الإنجليزية للصف السادس',items:['14 وحدة من كتاب English for Palestine 6 (الفصل الأول: الوحدات 1–7، والثاني: 8–14)','كلّ وحدة: مفردات، وقراءة، وقواعد، وأسئلة إتقان، وشهادة','تلخيص لكلّ وحدة، وأوراق مراجعة، واختبارات شاملة']}", h, count=1, flags=re.S)
    (OUT / "index.html").write_text(h, encoding="utf-8")

    sw = (SRC / "sw.js").read_text(encoding="utf-8")
    for a, b in (("lex8-", "lex6-"), ("upd-english8", "upd-english6"), ("(الثامن)", "(السادس)")):
        sw = sw.replace(a, b)
    sw = re.sub(r'const V = P \+ "v\d+";', 'const V = P + "v1";', sw)
    (OUT / "sw.js").write_text(sw, encoding="utf-8")
    mf = (SRC / "manifest.webmanifest").read_text(encoding="utf-8").replace("الثامن", "السادس").replace("english/8", "english/6")
    (OUT / "manifest.webmanifest").write_text(mf, encoding="utf-8")
    subprocess.run(["python3", str(ROOT / "tools" / "gen_precache.py"), "english/6"], check=True, cwd=ROOT)
    print("▶ الإنجليزية (6): 14 وحدة،", sum(len(u["lesson"]["vocab"]) for u in units.values()), "كلمة،", len(rc), "مجموعة بطاقات قواعد")


if __name__ == "__main__":
    main()
