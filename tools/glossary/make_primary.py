"""يولّد قاموس المصطلحات للخامس والسادس (علوم ورياضيات) من أسطر التعريف في نصّ الدروس نفسه:
«- مصطلح: تعريفه» و«! مصطلح: تعريفه». لا تعريفات من خارج الكتاب.
الاستعمال: python3 tools/glossary/make_primary.py   (يكتب sci5/sci6/math5/math6 .json في هذا المجلّد)"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "content6"))
sys.path.insert(0, str(ROOT / "tools" / "content_sci6"))

STOP = ("مثال", "أمثلة", "نشاط", "ملاحظة", "تذكر", "تذكّر", "الخطوة", "خطوة", "الحل", "حل", "السؤال", "الجواب", "أولا", "أولاً", "ثانيا", "ثانياً",
        "ثالثا", "ثالثاً", "فكر", "فكّر", "تنبيه", "لاحظ", "طريقة", "الطريقة", "نتيجة", "الناتج", "المطلوب", "المعطيات", "المعطى", "الاستنتاج", "استنتاج",
        "تجربة", "الهدف", "الأدوات", "المواد", "خطأ", "صح", "الأولى", "الثانية", "الثالثة", "ثمّ", "ثم", "بالتالي", "إذن", "أي", "مهمة", "معلومة", "هل")
PRE = ("من ", "في ", "عند ", "لإيجاد", "للتأكد", "للتحقّق", "للتحقق", "لثلاثة", "جرّب", "اختبر", "أسجّل", "أناقش", "أتذكّر", "أتحقّق", "نتذكّر", "نبعد", "نرشّد",
       "نسمّي", "يتولد", "يتكوّن", "تُقسَم", "تكرار حدث", "عدّ ", "الأعمدة", "كأس", "الفرق", "تعريف", "الخطأ", "إنتاج", "المتبقّي", "للإنسان", "أثر", "ناتج", "مصادر الطاقة الكهربائية",
       "الطاقة الحركية تتحوّل", "أشكال الحركة", "تكوين مواد", "بالجمع", "بالضرب", "لرسم", "ضلعان", "زاويتان", "قطرا", "الأقواس", "الزكاة", "المتسابق", "العامل الثابت", "خارطة", "احتياط",
       "الطاقة والبيئة", "النحاس", "الماء مركّب", "الدعامة", "الحماية", "الشمس", "الرياح", "المياه الجارية", "الأمطار", "المياه الجوفية", "الينابيع", "البحار", "الأكسجين", "الحديد",
       "الألومنيوم", "عند ", "إنتاج", "نقيس", "نحسب", "نكتب", "نرسم", "الخصم", "الموضع الابتدائي", "القاعدة")
AR = re.compile(r"[ً-ٰۖ-ۭـ]")


def norm(s):
    return AR.sub("", s).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه").strip()


def ok_term(t):
    t = t.strip(" «»\"'*")
    if not (2 <= len(t) <= 30) or len(t.split()) > 4:
        return None
    if re.search(r"[0-9٠-٩=+×÷?؟:]", t):
        return None
    if any(t.startswith(x) for x in PRE):
        return None
    n = norm(t)
    if any(n.startswith(norm(s)) for s in STOP):
        return None
    return t


def clip(d):
    d = d.strip()
    if len(d) <= 260:
        return d
    cut = d[:260]
    i = max(cut.rfind("."), cut.rfind("؛"))
    return cut[:i + 1] if i > 80 else cut.rsplit(" ", 1)[0] + "…"


def extract(units):
    out, seen = [], set()
    for u, un in enumerate(units):
        for l, ls in enumerate(un["lessons"]):
            for ln in ls["e"]:
                m = re.match(r"^[-!]\s*([^:：]{2,40})[:：]\s*(.{14,})$", ln)
                if not m:
                    m = re.match(r"^[-!]\s*((?:ال)\S+(?:\s\S+){0,2}?)\s+(?:هو|هي|هما|هم)\s+(.{14,})$", ln)
                if not m:
                    continue
                t = ok_term(m.group(1))
                if not t:
                    continue
                k = norm(t)
                if k in seen:
                    continue
                seen.add(k)
                out.append({"t": t, "d": clip(m.group(2)), "u": u, "l": l})
    return out


def main():
    import make_pack8 as M
    if "math4" in sys.argv[1:]:   # python3 tools/glossary/make_primary.py math4: يولّد math4.json وحده
        g = extract(M.math4_units())
        (ROOT / "tools" / "glossary" / "math4.json").write_text(json.dumps(g, ensure_ascii=False, indent=0), encoding="utf-8")
        print("math4", len(g))
        return
    from parse import parse
    import make_sci6
    got = []
    make_sci6.build = lambda units: got.append(units)
    make_sci6.main()
    m6 = [{"lessons": parse(ROOT / "tools" / "content6" / f"u{i}.txt")["lessons"]} for i in range(1, 8)]
    srcs = {"sci5": M.science5_units()[0], "sci6": got[0], "math5": M.math5_units(), "math6": m6}
    for k, units in srcs.items():
        g = extract(units)
        (ROOT / "tools" / "glossary" / f"{k}.json").write_text(json.dumps(g, ensure_ascii=False, indent=0), encoding="utf-8")
        print(k, len(g))


if __name__ == "__main__":
    main()
