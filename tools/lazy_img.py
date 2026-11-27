"""يضيف loading="lazy" decoding="async" إلى كلّ وسم <img> لا يحملهما (التطبيقات ودروسها وقوالب المولِّدات).

الاستعمال:   python3 tools/lazy_img.py            (يطبّق)       python3 tools/lazy_img.py --dry
آمن للتكرار. يُستدعى من make_pcb_apps.py وmake_pack8.py بعد التوليد. لا يمسّ index.html الجذر (فيه لافتاته بقياساتها).

علامات الاقتباس تُنسخ من السمة التالية: داخل نصّ JavaScript تكون السمات `alt=\\"…\\"`، فإن أُدرج
`loading="lazy"` بعلامتين عاديتين انقطع النصّ وسقط السكربت كلّه (حدث في قاموس EN_DICT للفيزياء والكيمياء والأحياء).
لذلك لا يُمسّ وسمٌ لا سمةَ بعده، ويُصلَح ما أُدرج سابقاً بعلاماتٍ خاطئة.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# وسم <img> بلا loading، تليه سمةٌ نعرف منها نوع الاقتباس: " أو ' أو \" أو \'
RX = re.compile(r"""<img\b(?![^>]*\bloading=)(?=\s+[\w:-]+=(\\?["']))""", re.I)
# ما أدرجته النسخة السابقة بعلامتين عاديتين قبل سمةٍ مُهرَّبة
BAD = re.compile(r"""<img loading="lazy" decoding="async"(?=\s+[\w:-]+=(\\["']))""")


def fix(s: str) -> tuple[str, int]:
    n = 0

    def ins(m: re.Match) -> str:
        nonlocal n
        n += 1
        q = m.group(1)
        return f"<img loading={q}lazy{q} decoding={q}async{q}"

    s = BAD.sub(ins, s)
    s = RX.sub(ins, s)
    return s, n


SKIP = {".git", "_site", "node_modules", "content8"}


def files():
    for p in ROOT.rglob("*.html"):
        rel = p.relative_to(ROOT)
        if set(rel.parts) & SKIP or str(rel) == "index.html" or rel.parts[0] == "shared" or rel.parts[:2] == ("math", "10"):
            continue
        yield p
    yield ROOT / "tools" / "pack8_app.html"


def main() -> None:
    dry = "--dry" in sys.argv
    n = tot = 0
    for p in files():
        if not p.exists():
            continue
        try:
            s = p.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            print("تُرك (ليس UTF-8):", p.relative_to(ROOT))
            continue
        out, c = fix(s)
        if not c:
            continue
        n += 1
        tot += c
        if not dry:
            p.write_text(out, encoding="utf-8")
    print(("سيُعدَّل " if dry else "عُدِّل ") + f"{n} ملفّاً، {tot} وسماً")


if __name__ == "__main__":
    main()
