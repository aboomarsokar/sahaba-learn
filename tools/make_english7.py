"""يولّد تطبيق الإنجليزية للصف السابع (english/7) من تطبيق الثامن (english/8) ومحتوى tools/content_e7/u<N>.json.

الاستعمال:   python3 tools/make_english7.py
المصدر:      tools/content_e7/u1.json … (كلّ وحدة: n, title, titleEn, lesson, rulecards, worksheet, summary) — المخطّط في tools/content_e7/SCHEMA.md
              ترقيم الوحدات ١–١٤ كما في رزمة السابع «متمازجة غزة» 2024 (الفصل الأول ١–٧، والثاني ٨–١٤). الوحدات المبنية: ١–١٠ و١٣ و١٤. الوحدتان ١١ (Table manners) و١٢ (Embroidery) لم يصل نصّهما في الرزمة المستخرجة فتبقيان «قريباً» (يكفي إضافة u11.json وu12.json ثم إعادة التوليد). لا كتابَ للصف السابع بعد فزرّ الكتاب «قريباً».
بعد التوليد شغّل: python3 tools/glossary/wire_c.py english/7 && python3 tools/content_game/wire_hub.py english7 (المولِّد يعيد كتابة index.html وsw.js).
الناتج مولَّد في english/7/ ولا يُعدَّل يدوياً؛ غيّر ملفات المحتوى أو هذا المولِّد وأعد التوليد.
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
OUT = ROOT / "english" / "7"
CONTENT = ROOT / "tools" / "content_e7"
NU = 14
PACK = json.load(open(ROOT / "tools" / "content8" / "links.json", encoding="utf-8")).get("english7", "")  # لا كتابَ للسابع بعد: الرزمة فقط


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
        if f.exists():  # الوحدة التي لا ملفّ لها تبقى «قريباً»
            units[n] = json.load(open(f, encoding="utf-8"))
    assert units, "لا وحدات"
    have = sorted(units)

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
    for n in have:
        rc.update(units[n]["rulecards"])
    (D5 / "rulecards.js").write_text(s[:s.index("window.LEXORA_RULECARDS")] + "window.LEXORA_RULECARDS = " + dump(rc) + ";\n\n" + tail, encoding="utf-8")

    # ---------- أوراق المراجعة والاختبارات (وحدات الرزمة: ١–٤ و٥–٧ و٨–٩ و١٠–١١ و١٢–١٤) ----------
    pr, s, i = obj(D8 / "practice.js", "window.LEXORA_PRACTICE")
    ws = {str(n): units[n]["worksheet"] for n in have}

    def secq(n, k):
        for sec in ws[str(n)]["sections"]:
            if sec["k"] == k:
                return sec["questions"]
        return []

    rnd = random.Random(7)
    tests = []
    for tid, (a, b), rf in (("t1", (1, 4), 4), ("t2", (5, 7), 6), ("t3", (8, 10), 9), ("t4", (13, 14), 14)):
        vq = [q for n in range(a, b + 1) if n in units for q in secq(n, "vocab")]
        gq = [q for n in range(a, b + 1) if n in units for q in secq(n, "grammar")]
        rnd.shuffle(vq), rnd.shuffle(gq)
        tests.append({"id": tid, "title": f"اختبار شامل: الوحدات {a}–{b}", "titleEn": f"Comprehensive Test: Units {a}–{b}", "units": [a, b], "readingFrom": rf,
                      "sections": [{"k": "reading", "questions": secq(rf, "reading")[:4]}, {"k": "vocab", "questions": vq[:6]}, {"k": "grammar", "questions": gq[:8]}]})
    final = dict(pr["tests"][-1])
    final["units"] = [1, NU]
    tests.append(final)
    new = {"worksheets": ws, "tests": tests}
    (D5 / "practice.js").write_text(s[:s.index("window.LEXORA_PRACTICE")] + "window.LEXORA_PRACTICE = " + dump(new) + ";\n", encoding="utf-8")

    # ---------- التلخيصات ومعالم التلوين ----------
    for n in have:
        (D5 / f"summaries-u{n}.js").write_text("(window.LEXORA_SUM = window.LEXORA_SUM || {})[%d] = %s;\n" % (n, dump(units[n]["summary"])), encoding="utf-8")
    hl = (D8 / "highlights.js").read_text(encoding="utf-8").split("window.LEXORA_HL")[0]
    (D5 / "highlights.js").write_text(hl + "window.LEXORA_HL = {};\n", encoding="utf-8")

    # ---------- الواجهة ----------
    h = (SRC / "index.html").read_text(encoding="utf-8")
    for a, b in (("english/8", "english/7"), ("english8", "english7"), ("lex8-", "lex7-"), ("English for Palestine 8", "English for Palestine 7"), ("Grade 8", "Grade 7"), ("الصف الثامن", "الصف السابع"),
                 ("للصف الثامن", "للصف السابع"), ("Learn Grade 8", "Learn Grade 7")):
        h = h.replace(a, b)  # english/8 → english/7: مفتاح sahaba-ach وDurra.init يجب أن يطابقا مجلّد التطبيق
    old_links = re.search(r"var LINKS=\{.*?\n  \};", h, re.S)
    assert old_links
    h = h.replace(old_links.group(0), "var LINKS={\n    book:{},\n    pack:{all:'%s'}\n  };" % PACK)  # الكتب «قريباً» حتى يصل كتاب السابع
    assert h.count("var NU=12,TERMS={1:[1,6],2:[7,12]};") == 1
    h = h.replace("var NU=12,TERMS={1:[1,6],2:[7,12]};", "var NU=14,TERMS={1:[1,7],2:[8,14]};").replace("/* 12 وحدة: الفصل الأول 1–6، والفصل الثاني 7–12 */", "/* 14 وحدة: الفصل الأول 1–7، والفصل الثاني 8–14 */")
    h = h.replace("الوحدات 1–6، والثاني 7–12", "الوحدات 1–7، والثاني 8–14")
    # الوحدات التي لا محتوى لها تبقى «قريباً» ولا تُحتسب في النسب
    old = "var done=0,tot=LESSONS_PER_UNIT.length;for(var n=1;n<=tot;n++)if(unitDone(n))done++;"
    assert h.count(old) == 1
    h = h.replace(old, "var done=0,tot=0;for(var n=1;n<=LESSONS_PER_UNIT.length;n++){if(LESSONS_PER_UNIT[n-1])tot++;if(unitDone(n))done++}")
    old = "function termPct(t){var u=termUnits(t),s=0;u.forEach(function(n){s+=unitPct(n)});return Math.round(s/u.length)}"
    assert h.count(old) == 1
    h = h.replace(old, "function termPct(t){var u=termUnits(t).filter(function(n){return LESSONS_PER_UNIT[n-1]}),s=0;u.forEach(function(n){s+=unitPct(n)});return u.length?Math.round(s/u.length):0}")
    for n in range(1, 13):
        tag = '<script src="data/summaries-u%d.js"></script>' % n
        assert h.count(tag) == 1, tag
        if n not in units:
            h = h.replace(tag + "\n", "").replace(tag, "")
    tag12 = '<script src="data/summaries-u10.js"></script>'
    add = "\n".join('<script src="data/summaries-u%d.js"></script>' % n for n in (13, 14) if n in units)
    h = h.replace(tag12, tag12 + "\n" + add)
    h = re.sub(r"\{date:'2026-11-20',title:'إطلاق تطبيق اللغة الإنجليزية للصف السابع',items:\[.*?\]\}", "{date:'2026-11-20',title:'إطلاق تطبيق اللغة الإنجليزية للصف السابع',items:['%d وحدة من رزمة English Palestine 7 «متمازجة» (الفصل الأول: الوحدات 1–7، والثاني: 8–14)','كلّ وحدة: مفردات، وقراءة، وقواعد، وأسئلة إتقان، وشهادة','تلخيص لكلّ وحدة، وأوراق مراجعة، واختبارات شاملة']}" % len(units), h, count=1, flags=re.S)
    (OUT / "index.html").write_text(h, encoding="utf-8")

    sw = (SRC / "sw.js").read_text(encoding="utf-8")
    for a, b in (("lex8-", "lex7-"), ("upd-english8", "upd-english7"), ("(الثامن)", "(السابع)"), ("english/8", "english/7")):
        sw = sw.replace(a, b)
    for n in range(1, 13):  # CORE يسرد summaries-u1..u12 من الثامن: نُسقِط ما لا ملفّ له ونضيف 13 و14
        if n not in units:
            assert sw.count('"./data/summaries-u%d.js", ' % n) + sw.count(', "./data/summaries-u%d.js"' % n) >= 1, n
            sw = sw.replace('"./data/summaries-u%d.js", ' % n, "").replace(', "./data/summaries-u%d.js"' % n, "")
    sw = sw.replace('"./data/summaries-u10.js"', '"./data/summaries-u10.js", ' + ", ".join('"./data/summaries-u%d.js"' % n for n in (13, 14) if n in units), 1) if any(n in units for n in (13, 14)) else sw
    sw = re.sub(r'const V = P \+ "v\d+";', 'const V = P + "v1";', sw)
    (OUT / "sw.js").write_text(sw, encoding="utf-8")
    mf = (SRC / "manifest.webmanifest").read_text(encoding="utf-8").replace("الثامن", "السابع").replace("english/8", "english/7")
    (OUT / "manifest.webmanifest").write_text(mf, encoding="utf-8")
    subprocess.run(["python3", str(ROOT / "tools" / "gen_precache.py"), "english/7"], check=True, cwd=ROOT)
    print("▶ الإنجليزية (7): %d وحدة (%s)،" % (len(units), ",".join(map(str, have))), sum(len(u["lesson"]["vocab"]) for u in units.values()), "كلمة،", len(rc), "مجموعة بطاقات قواعد")


if __name__ == "__main__":
    main()
