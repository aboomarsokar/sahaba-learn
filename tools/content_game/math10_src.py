"""يستخرج نصّ دروس رياضيات العاشر من math/10/نشر/lessons.js إلى tools/content_game/math10_src.json (مدخل ألعاب math10 ومدقّقها).
الاستعمال: python3 tools/content_game/math10_src.py   (بعد أيّ تغيير في الدروس)"""
import json, re, html
from pathlib import Path
R = Path(__file__).resolve().parent.parent.parent
UNITS = [("الوحدة الأولى: الاقترانات", [("trans", "الانسحاب والانعكاس"), ("sign", "إشارة الاقتران"), ("pw", "الاقترانات متعدّدة القاعدة"), ("abs", "اقتران القيمة المطلقة"), ("flr", "اقتران أكبر عدد صحيح")]),
         ("الوحدة الثانية", [("explog", "الأسس واللوغاريتمات"), ("expf", "الاقتران الأسّي"), ("logf", "الاقتران اللوغاريتمي"), ("corr", "الارتباط الخطي"), ("count", "مبدأ العدّ والتباديل والتوافيق"), ("binom", "نظرية ذات الحدين")]),
         ("الوحدة الثالثة: المثلثات", [("ang", "الزاوية وقياسها"), ("trig", "الاقترانات المثلثية"), ("tgr", "تمثيل الاقترانات المثلثية بيانياً"), ("tid", "المتطابقات والمعادلات المثلثية")]),
         ("الوحدة الرابعة", [("c41", "الإنشاءات الهندسية (1)"), ("c42", "الإنشاءات الهندسية (2)"), ("tri", "المثلث"), ("cong", "تكافؤ الأشكال الهندسية"), ("shr", "الأسهم"), ("ins", "التأمين")])]


def text(h):
    h = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", h)
    h = re.sub(r"(?i)</(p|div|li|h\d|tr|section|details|summary|button)>|<br\s*/?>", "\n", h)
    h = html.unescape(re.sub(r"<[^>]+>", " ", h))
    out = []
    for ln in h.split("\n"):
        ln = re.sub(r"\s+", " ", ln).strip()
        if len(ln) > 2 and ln not in out: out.append(ln)
    return out


def main():
    s = (R / "math/10/نشر/lessons.js").read_text(encoding="utf-8")
    d = json.loads(s[len("window.LESSONS="):].rstrip().rstrip(";"))
    res = [{"title": u, "lessons": [{"t": t, "e": text(d[k])} for k, t in ls]} for u, ls in UNITS]
    (R / "tools/content_game/math10_src.json").write_text(json.dumps(res, ensure_ascii=False), encoding="utf-8")
    print([[(l["t"], len(l["e"])) for l in u["lessons"]] for u in res])


if __name__ == "__main__":
    main()
