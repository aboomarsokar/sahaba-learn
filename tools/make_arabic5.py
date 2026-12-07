"""يولّد تطبيق العربية للصف الخامس (arabic/5) من قالب arabic/9 ومحتوى tools/content_a5/u1..u6.json.

الاستعمال:   python3 tools/make_arabic5.py
المخطّط: tools/content_a5/SCHEMA.md ، والتحقّق: python3 tools/content_a5/check.py
لا تعدّل arabic/5 يدوياً: غيّر ملفّات المحتوى أو هذا المولِّد وأعد التوليد.
"""
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
C5 = ROOT / "tools" / "content_a5"
LINKS = {
    "book1": "https://drive.google.com/file/d/1i2BcT-kmZWg06a0wHUyVhM_I7DIGgGS_/view?usp=drivesdk",   # الكتاب: الفصل الأول
    "book2": "https://drive.google.com/file/d/1_FPL1iOGa3wLb6jBgGeD4Wd18-ibQ8hx/view?usp=drivesdk",   # الكتاب: الفصل الثاني
    "pack": "https://drive.google.com/file/d/1IiY-en5IowO3kxnixstnT0-OuNsxyHft/view?usp=drivesdk",    # الرزمة التعليمية
}


def rep(s: str, a: str, b: str) -> str:
    assert s.count(a) == 1, (s.count(a), a[:80])
    return s.replace(a, b)


def main() -> None:
    src, dst = ROOT / "arabic" / "9", ROOT / "arabic" / "5"
    units = [json.load(open(f, encoding="utf-8")) for f in sorted(C5.glob("u[0-9]*.json"), key=lambda p: int(re.sub(r"\D", "", p.stem)))]
    shutil.rmtree(dst, ignore_errors=True)
    shutil.copytree(src, dst)
    s = (dst / "index.html").read_text(encoding="utf-8")
    s = s.replace("arabic/9", "arabic/5").replace("ara9", "ara5").replace("التاسع", "الخامس").replace("تاسع", "خامس")
    s = rep(s, "var EX = { 1: 5, 2: 5 };", "var EX = { 1: 3, 2: 3 };")
    # لا تكرار: يُسقَط أيّ سؤالين بنصٍّ واحد (بعد حذف التشكيل) من مجموعة الاختبارات
    s = rep(s, "    return vocabQs(sem).concat(g);\n  }\n  function lessonQs",
            "    var seenQ = {};\n    return vocabQs(sem).concat(g).filter(function (x) { var k = String(x.q).replace(/[\\u064B-\\u065F\\u0670\\u0640]/g, \"\").replace(/\\s+/g, \" \").trim(); if (seenQ[k]) return false; seenQ[k] = 1; return true; });\n  }\n  function lessonQs")
    # لا تُعرَض تبويبات الدروس الفارغة (البلاغة والعروض لا درس لهما في الخامس)
    s = rep(s, '    groups.push(["qs", "اختبار الوحدة", []]);', '    groups.push(["qs", "اختبار الوحدة", []]);\n    groups = groups.filter(function (g) { return g[0] === "qs" || g[2].length; });')
    (dst / "index.html").write_text(s, encoding="utf-8")
    content, quiz, dic = {}, {1: [], 2: []}, {1: [], 2: []}
    sems = {1: [], 2: []}
    for d in units:
        u = d["unit"]; sem = u["sem"]
        its = []
        for it in d["items"]:
            key = f"{u['id']}|{it['t']}"
            c = {"x": it.get("x", "")}
            for f in ("sec", "ex", "rule", "jr"):
                if it.get(f) is not None:
                    c[f] = it[f]
            content[key] = c
            its.append([it["k"], it["t"]])
        sems[sem].append((u, its))
        for r in d["quiz"]:
            quiz[sem].append(r)
        for w in d["dict"]:
            dic[sem].append(w)
    ara = ['window.ARA = {', '  links: {']
    ara += [f'    book1: "{LINKS["book1"]}",', f'    book2: "{LINKS["book2"]}",', f'    pack: "{LINKS["pack"]}"', '  },', '  semesters: [']
    blocks = []
    for sid, name, book in ((1, "الفصل الأول", "book1"), (2, "الفصل الثاني", "book2")):
        us = ",\n".join(f'      U({json.dumps(u["id"])}, {json.dumps(u["n"], ensure_ascii=False)}, "", {json.dumps(its, ensure_ascii=False)})' for u, its in sems[sid])
        blocks.append(f'    {{ id: {sid}, name: "{name}", book: "{book}", units: [\n{us}\n    ] }}')
    ara.append(",\n".join(blocks)); ara += ['  ]', '};', '']
    cur = ('/* كتاب اللغة العربية (الخامس): مولَّد من tools/content_a5/*.json بـ tools/make_arabic5.py — لا يُعدَّل يدوياً.\n'
           '   الدرس: items = [نوع، عنوان] والأنواع: read مطالعة، poem نص شعري، gram قواعد، rhet بلاغة، expr تعبير، imla إملاء. */\n'
           'window.CONTENT = ' + json.dumps(content, ensure_ascii=False, indent=1) + ';\n'
           'function U(id, n, pg, items) {\n  return { id: id, n: n, pg: pg, items: items.map(function (i) { var c = CONTENT[id + "|" + i[1]] || {}; return { k: i[0], t: i[1], x: c.x || i[2] || "", ex: c.ex || [], sec: c.sec || null, rule: c.rule || null, jr: c.jr || null }; }) };\n}\n'
           + "\n".join(ara))
    (dst / "data" / "curriculum.js").write_text(cur, encoding="utf-8")
    rows = ",\n".join("[" + json.dumps(sem) + ", " + ", ".join(json.dumps(x, ensure_ascii=False) for x in r) + "]" for sem in (1, 2) for r in quiz[sem])
    (dst / "data" / "quiz.js").write_text("/* أسئلة الاختبارات (اختر / أكمل الفراغ / صواب أم خطأ) للخامس. الصيغة: [فصل، تصنيف، مفتاح الدرس، نوع, السؤال, الصواب, [خيارات خاطئة]]. مولَّد. */\nwindow.QUIZ = [\n" + rows + "\n];\n", encoding="utf-8")
    dd = "window.DICT = {\n" + ",\n".join(f"  {sem}: [\n" + ",\n".join("    " + json.dumps(w, ensure_ascii=False) for w in dic[sem]) + "\n  ]" for sem in (1, 2)) + "\n};\n"
    (dst / "data" / "dict.js").write_text("/* القاموس المعجمي للخامس: [الكلمة، معناها، مفتاح الدرس]. مولَّد. */\n" + dd, encoding="utf-8")
    sw = (dst / "sw.js").read_text(encoding="utf-8").replace("ara9-", "ara5-").replace("(التاسع)", "(الخامس)")
    sw = re.sub(r'(const V = P \+ ")v\d+"', r'\1v1"', sw)
    (dst / "sw.js").write_text(sw, encoding="utf-8")
    m = dst / "manifest.webmanifest"
    m.write_text(m.read_text(encoding="utf-8").replace("التاسع", "الخامس"), encoding="utf-8")
    import subprocess   # الأنشطة التفاعلية: تُنسخ مع قالب التاسع ثم تُستبدل ببيانات الخامس (tools/arabic_act/act-5.json)
    subprocess.run([sys.executable, str(ROOT / "tools" / "arabic_act" / "wire.py"), "5"], check=True)
    subprocess.run([sys.executable, str(ROOT / "tools" / "arabic_act" / "wire_mist.py"), "5"], check=True)   # هيا نصحّح أخطاءنا (shared/mistakes_ar.js)
    subprocess.run([sys.executable, str(ROOT / "tools" / "challenges" / "wire_ia.py"), "arabic/5"], check=True)   # التحديات 🏆
    nq = sum(len(v) for v in quiz.values())
    print(f"▶ arabic/5: {len(units)} وحدات، {sum(len(d['items']) for d in units)} درساً، {nq} سؤالاً")


if __name__ == "__main__":
    main()
