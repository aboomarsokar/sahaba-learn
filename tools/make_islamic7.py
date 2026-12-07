"""يولّد تطبيق التربية الإسلامية للصف السابع (islamic/7) من قالب islamic/9 ومحتوى tools/content_i7.

الاستعمال:   python3 tools/make_islamic7.py
المدخل:      tools/content_i7/structure.json (الفصلان والوحدات والدروس) و u<N>.js (محتوى كلّ وحدة) و links.json (كتابا الفصلين)
الوحدات التي لا ملفّ لها تظهر دروسها «قريباً». المخطّط: tools/content_i7/SCHEMA.md ، والتحقّق: node tools/content_i7/check.js
لا تعدّل islamic/7 يدوياً: غيّر المحتوى أو هذا المولِّد وأعد التوليد.
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
C7 = ROOT / "tools" / "content_i7"


def rep(s: str, a: str, b: str) -> str:
    assert s.count(a) == 1, (s.count(a), a[:80])
    return s.replace(a, b)


def q(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def main() -> None:
    src, dst = ROOT / "islamic" / "9", ROOT / "islamic" / "7"
    S = json.load(open(C7 / "structure.json", encoding="utf-8"))
    L = json.load(open(ROOT / "tools" / "content8" / "links.json", encoding="utf-8"))
    _m = re.search(r'const V = P \+ "v(\d+)"', (dst / "sw.js").read_text(encoding="utf-8")) if (dst / "sw.js").exists() else None
    PREV_V = int(_m.group(1)) if _m else 0
    shutil.rmtree(dst, ignore_errors=True)
    shutil.copytree(src, dst, ignore=shutil.ignore_patterns("u*.js", "u*.meta.json"))
    have = sorted((int(re.sub(r"\D", "", f.stem)) for f in C7.glob("u[0-9]*.js")))
    for n in have:
        shutil.copy(C7 / f"u{n}.js", dst / "data" / f"u{n}.js")
    terms = []
    for t in S["terms"]:
        us = []
        for u in t["units"]:
            ls = ",\n".join('          { id: %s, t: %s, p: %d }' % (q(l["id"]), q(l["t"]), l["p"]) for l in u["lessons"])
            us.append('        { id: %d, no: %d, t: %s, ic: %s, lessons: [\n%s] }' % (u["id"], u["no"], q(u["t"]), q(u["ic"]), ls))
        terms.append('    { id: %d, name: %s, book: %s, units: [\n%s\n      ] }' % (t["id"], q(t["name"]), q(L[t["bookKey"]]), ",\n".join(us)))
    cur = ('/* منهج التربية الإسلامية للصف السابع (فلسطين): فصلان بستّ وحدات لكلٍّ. مولَّد من tools/content_i7 بـ tools/make_islamic7.py — لا يُعدَّل يدوياً.\n'
           '   الوحدة: { id, no, t, ic, lessons: [{ id: "رقم-رقم", t, p }] } ومحتوى كلّ وحدة في data/uN.js؛ والدرس بلا محتوى يظهر «قريباً». */\n'
           'window.ISL_LESSONS = window.ISL_LESSONS || {};\nwindow.ISL = {\n  terms: [\n' + ",\n".join(terms) + '\n  ]\n};\n')
    (dst / "data" / "curriculum.js").write_text(cur, encoding="utf-8")
    s = (dst / "index.html").read_text(encoding="utf-8")
    s = s.replace("islamic9", "islamic7").replace("isl9", "isl7").replace("islamic/9", "islamic/7").replace("التاسع", "السابع")
    s = re.sub(r'<script src="data/u\d+\.js"></script>\n?', "", s)   # وسوم وحدات التاسع الموروثة من القالب
    tags = "".join('<script src="data/u%d.js"></script>\n' % n for n in have)
    s = rep(s, '<script src="data/curriculum.js"></script>\n', '<script src="data/curriculum.js"></script>\n' + tags)
    (dst / "index.html").write_text(s, encoding="utf-8")
    sw = (dst / "sw.js").read_text(encoding="utf-8").replace("isl9-", "isl7-").replace("(التاسع)", "(السابع)")
    sw = re.sub(r'"\./data/curriculum\.js"(?:, "\./data/u\d+\.js")*', '"./data/curriculum.js"' + "".join(', "./data/u%d.js"' % n for n in have), sw, count=1)
    sw = re.sub(r'(const V = P \+ ")v\d+"', r'\g<1>v%d"' % (PREV_V + 1), sw)
    (dst / "sw.js").write_text(sw, encoding="utf-8")
    m = dst / "manifest.webmanifest"
    m.write_text(m.read_text(encoding="utf-8").replace("التاسع", "السابع"), encoding="utf-8")
    subprocess.run(["python3", str(ROOT / "tools" / "gen_precache.py"), "islamic/7"], check=True, cwd=ROOT)
    subprocess.run(["python3", str(ROOT / "tools" / "islamic_mist" / "wire.py"), "7", "--bump"], check=True, cwd=ROOT)   # حلقة «هيا نصحّح أخطاءنا» (shared/mistakes_isl.js)
    subprocess.run(["python3", str(ROOT / "tools" / "challenges" / "wire_ia.py"), "islamic/7"], check=True, cwd=ROOT)   # التحديات 🏆
    nl = sum(len(u["lessons"]) for t in S["terms"] for u in t["units"])
    print(f"▶ islamic/7: {nl} درساً في {sum(len(t['units']) for t in S['terms'])} وحدات، المحتوى جاهز لـ{len(have)} وحدات")


if __name__ == "__main__":
    main()
