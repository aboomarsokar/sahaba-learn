"""يولّد تطبيقَي العلوم العامة والرياضيات للصف الثامن (science/8 و math/8) من القالب tools/pack8_app.html.

الاستعمال:   python3 tools/make_pack8.py [science] [math]
المصدر:      tools/content8/{biology,physics,chemistry}.json (محتوى رزمة «العلوم والحياة») + tools/content8/links.json
المخرجات مولَّدة في science/8/ ولا تُعدَّل يدوياً: غيّر القالب أو ملفّات المحتوى وأعد التوليد.
المخطّط: tools/content8/SCHEMA.md ، والتحقّق: tools/content8/check.py
"""
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
C8 = ROOT / "tools" / "content8"
LINKS = json.load(open(C8 / "links.json", encoding="utf-8"))

# ترتيب وحدات العلوم العامة: (المصدر، فهرس الوحدة، مفتاح الأيقونة، لون البطاقة)
SCI_ORDER = [("biology", 0, "cell", "#8fd3fb"), ("biology", 1, "split", "#f9b8d0"), ("physics", 0, "bolt", "#f7e18a"), ("chemistry", 0, "atom", "#b9bdf7"),
             ("chemistry", 1, "mol", "#8fe0cf"), ("chemistry", 2, "flask", "#fbc473"), ("physics", 1, "wave", "#a7c8f5"), ("biology", 2, "plant", "#b3df8c")]
MATH_ICONS = ["frac", "root", "alg", "tri", "stat", "eq", "cyl"]
# فهرس رزمة الرياضيات (لمعاينة الشكل قبل اكتمال المحتوى)
MATH_TOC = [("الأعداد النسبية", ["العدد النسبي", "الجذر التربيعي والجذر التكعيبي لعدد نسبي", "مقارنة الأعداد النسبية", "جمع الأعداد النسبية وطرحها", "ضرب الأعداد النسبية وقسمتها"]),
            ("الأعداد غير النسبية", ["العدد غير النسبي", "العمليات على الأعداد غير النسبية"]),
            ("المقادير الجبرية", ["جمع المقادير الجبرية وطرحها", "ضرب المقادير الجبرية", "تحليل المقادير الجبرية بإخراج العامل المشترك", "تحليل العبارة التربيعية", "تحليل الفرق بين مربعين", "قسمة المقادير الجبرية"]),
            ("فيثاغورس والتطابق والتشابه", ["نظرية فيثاغورس", "عكس نظرية فيثاغورس", "تطابق المثلثات", "تشابه المثلثات"]),
            ("الإحصاء", ["تمثيل البيانات بطريقة القطاعات الدائرية", "مقاييس التشتت"]),
            ("المعادلات", ["حل المعادلة التربيعية بالتحليل", "حل المعادلة التربيعية بإكمال المربع", "حل المعادلة التربيعية بالقانون العام", "تحليل الفرق بين مكعبين ومجموع مكعبين", "حل معادلتين خطيتين بمتغيرين"]),
            ("القياس والأشكال", ["متوازي الأضلاع", "القطاع الدائري والقطعة الدائرية", "الأسطوانة", "المخروط"])]

SUBJ = {
    "science": {"tts": True, "dir": "science/8", "name": "العلوم العامة", "short": "العلوم", "hello": "أهلاً يا بطل العلوم!", "unitsTitle": "وحدات العلوم", "theme": "sci", "primary": True, "key": "sci8:st", "wid": "science",
                "kxid": "science8", "student": "طالب العلوم", "packT": "رزمة العلوم والحياة", "widgets": True, "pack": LINKS["science"], "pre": "sci8-",
                "unitsHint": "ثماني وحدات تغطّي الخلية والطاقة والذرّة والكيمياء والأمواج وتصنيف الكائنات. اضغط وحدة لترى دروسها."},
    "science9": {"tts": True, "dir": "science/9", "grade": "9", "gradeName": "الصف التاسع", "gradeFor": "للصف التاسع", "name": "العلوم العامة", "short": "العلوم", "hello": "أهلاً يا بطل العلوم!", "unitsTitle": "وحدات العلوم",
                 "theme": "sci", "primary": True, "key": "sci9:st", "wid": "science", "kxid": "science9", "student": "طالب العلوم", "packT": "رزمة العلوم والحياة", "widgets": True, "pack": LINKS.get("science9"), "pre": "sci9-",
                 "books": [["كتاب العلوم والحياة — الفصل الأول", LINKS.get("science9_b1")], ["كتاب العلوم والحياة — الفصل الثاني", LINKS.get("science9_b2")]],
                 "unitsHint": "خمس وحدات من رزمة العلوم والحياة: أجهزة الجسم، والكهرباء، والعناصر والتفاعلات، والضوء، والنبات الزهري. اضغط وحدة لترى دروسها."},
    "science5": {"dir": "science/5", "grade": "5", "gradeName": "الصف الخامس", "gradeFor": "للصف الخامس", "name": "العلوم والحياة", "short": "العلوم", "hello": "أهلاً يا بطل العلوم!", "unitsTitle": "وحدات العلوم",
                 "theme": "sci", "primary": True, "key": "sci5:st", "wid": "science", "kxid": "science5", "student": "طالب العلوم", "packT": "رزمة العلوم والحياة", "widgets": True, "pack": LINKS.get("science5"), "pre": "sci5-",
                 "books": [["كتاب العلوم والحياة — الفصل الأول", LINKS.get("science5_b1")], ["كتاب العلوم والحياة — الفصل الثاني", LINKS.get("science5_b2")]],
                 "unitsHint": "أربع وحدات من رزمة العلوم والحياة: الخلية والمادة، والتغيّرات والطاقة، والجهاز الهيكلي والعضلي والجلد والتكهرب، والكهرباء السكونية والثروات الطبيعية. اضغط وحدة لترى دروسها."},
    "science7": {"tts": True, "dir": "science/7", "grade": "7", "gradeName": "الصف السابع", "gradeFor": "للصف السابع", "name": "العلوم العامة", "short": "العلوم", "hello": "أهلاً يا بطل العلوم!", "unitsTitle": "وحدات العلوم",
                 "theme": "sci", "primary": True, "key": "sci7:st", "wid": "science", "kxid": "science7", "student": "طالب العلوم", "packT": "رزمة العلوم والحياة", "widgets": True, "pack": LINKS.get("science7"), "pre": "sci7-",
                 "books": [["كتاب العلوم والحياة — الفصل الأول", LINKS.get("science7_b1")], ["كتاب العلوم والحياة — الفصل الثاني", LINKS.get("science7_b2")]],
                 "unitsHint": "خمس وحدات من رزمة العلوم والحياة: الكائنات الحية، والذرة والتفاعلات، والحركة وقوانين نيوتن، والكثافة والضغط والمحاليل، وأجهزة الجسم والحرارة. اضغط وحدة لترى دروسها."},
    "math4": {"dir": "math/4", "grade": "4", "gradeName": "الصف الرابع", "gradeFor": "للصف الرابع", "name": "الرياضيات", "short": "الرياضيات", "hello": "مرحباً", "unitsTitle": "الوحدات الدراسية", "theme": "math", "primary": True,
              "key": "math4:st", "wid": "math", "kxid": "math4", "student": "طالب الرياضيات", "packT": "رزمة الرياضيات", "pack": LINKS.get("math4"), "pre": "math4-"},
    "math5": {"dir": "math/5", "grade": "5", "gradeName": "الصف الخامس", "gradeFor": "للصف الخامس", "name": "الرياضيات", "short": "الرياضيات", "hello": "مرحباً", "unitsTitle": "الوحدات الدراسية", "theme": "math", "primary": True,
              "key": "math5:st", "wid": "math", "kxid": "math5", "student": "طالب الرياضيات", "packT": "رزمة الرياضيات", "pack": LINKS.get("math5"), "pre": "math5-",
              "books": [["كتاب الرياضيات — الفصل الأول", LINKS.get("math5_b1")], ["كتاب الرياضيات — الفصل الثاني", LINKS.get("math5_b2")]],
              "unitsHint": "ست وحدات من رزمة الرياضيات: العوامل والمضاعفات، وضرب الكسور العادية وقسمتها، وضرب الكسور العشرية وقسمتها، والمثلثات والمساحة، والأشكال الرباعية والحجم والقياس، والإحصاء. اضغط وحدة لترى دروسها."},
    "math9": {"tts": True, "dir": "math/9", "grade": "9", "gradeName": "الصف التاسع", "gradeFor": "للصف التاسع", "name": "الرياضيات", "short": "الرياضيات", "hello": "مرحباً", "unitsTitle": "الوحدات الدراسية", "theme": "math",
              "key": "math9:st", "wid": "math", "kxid": "math9", "student": "طالب الرياضيات", "packT": "رزمة الرياضيات", "pack": LINKS.get("math9"), "pre": "math9-",
              "books": [["كتاب الرياضيات — الفصل الأول", LINKS.get("math9_b1")], ["كتاب الرياضيات — الفصل الثاني", LINKS.get("math9_b2")]],
              "unitsHint": "أربع وحدات من رزمة الرياضيات: الأعداد الحقيقية والمستوى الديكارتي، والعلاقات والاقترانات والإحصاء، والمثلثات والمتباينات وكثيرات الحدود، والاقترانات والاحتمالات والدائرة. اضغط وحدة لترى دروسها."},
    "math": {"tts": True, "dir": "math/8", "name": "الرياضيات", "short": "الرياضيات", "hello": "مرحباً", "unitsTitle": "الوحدات الدراسية", "theme": "math", "key": "math8:st", "wid": "math",
             "kxid": "math8", "student": "طالب الرياضيات", "packT": "رزمة الرياضيات", "pack": LINKS["math"], "pre": "math8-",
             "unitsHint": "سبع وحدات: الأعداد، والجبر، والهندسة، والإحصاء، والمعادلات، والقياس. اضغط وحدة لترى دروسها."},
}


def science_units() -> list:
    src = {x: json.load(open(C8 / f"{x}.json", encoding="utf-8")) for x in ("physics", "chemistry", "biology")}
    out = []
    for s, i, ic, col in SCI_ORDER:
        u = src[s]["units"][i]
        out.append({"title": u["title"], "ic": ic, "color": col, "uq": u["unit_quiz"],
                    "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in u["lessons"]]})
    return out

SCI9_TOC = [("العناصر والتفاعلات الكيميائية في حياتنا", "🧪", "mol", ["الجدول الدوري الحديث", "الروابط الكيميائية وتمثيل لويس", "أنواع التفاعلات الكيميائية", "مفهوم التأكسد والاختزال"]),
            ("الضوء والحياة", "💡", "wave", ["خصائص الضوء", "انكسار الضوء", "المرايا", "انعكاس الضوء وتطبيقاته"]),
            ("النبات الزهري", "🌿", "plant", ["أنسجة النبات الزهري", "أجزاء النبات الزهري", "الهرمونات النباتية"])]


def science9_units() -> tuple:
    """الوحدتان 1 و2 من ملفات tools/content9 (الفصل الأول)، والباقي «قريباً» إلى أن يصل كتاب الفصل الثاني. يعيد (الوحدات، بنك الأسئلة)."""
    C9 = ROOT / "tools" / "content9"
    parts = {}
    for f in ("u1a", "u1b", "u2"):
        fp = C9 / f"{f}.json"
        if fp.exists():
            parts[f] = json.load(open(fp, encoding="utf-8"))
    units, bank = [], []
    for key, grp, ic, col in (("u1", ["u1a", "u1b"], "split", "#f9b8d0"), ("u2", ["u2"], "bolt", "#f7e18a")):
        ps = [parts[g] for g in grp if g in parts]
        if not ps:
            continue
        u0 = ps[0]["units"][0]
        lessons = [l for p in ps for l in p["units"][0]["lessons"]]
        uq = []
        for p in ps:
            uq += p["units"][0]["unit_quiz"][:12 // len(ps) if len(ps) > 1 else 12]
        units.append({"title": u0["title"], "ic": ic, "color": col, "uq": uq, "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in lessons]})
        for p in ps:
            bank += p.get("bank", [])
    for t, _e, ic, ls in SCI9_TOC:
        units.append({"title": t, "ic": ic, "color": "#cfe2b0", "uq": [],
                      "lessons": [{"t": l, "e": ["# قريباً", "سيُضاف شرح هذا الدرس وأنشطته بإذن الله."], "q": [], "quiz": [], "hints": {}} for l in ls]})
    return units, bank



SCI7_TOC = [("الكائنات الحية وعملياتها الحيوية", "plant", ["التغذية", "الأيض", "النمو", "الحركة", "الإخراج", "الاستجابة", "التكاثر"]),
            ("الذرة والتفاعلات الكيميائية", "atom", ["تركيب الذرّة", "هوية العنصر", "مركبات مهمة في حياتنا", "التفاعلات الكيميائية"]),
            ("الحركة وقوانين نيوتن والغلاف الجوي", "bolt", ["الحركة الانتقالية", "التسارع الثابت", "القانون الأول لنيوتن", "القانون الثاني لنيوتن", "القانون الثالث لنيوتن", "الغلاف الجوي", "الضغط الجوي"]),
            ("الكثافة والضغط والمحاليل", "flask", ["الكثافة", "الضغط", "الضغط في السوائل", "قاعدة أرخميدس", "المحاليل", "تركيز المحاليل", "الذائبية"]),
            ("أجهزة الجسم والحرارة", "cell", ["الجهاز العصبي", "جهاز الغدد الصماء", "المستقبلات الحسية", "الحرارة", "المواد الموصلة والمواد العازلة للحرارة"])]


def science7_units() -> tuple:
    """وحدات علوم السابع من tools/content7/sci7-<1|2|3a|3b|4a|4b|5a|5b>.json (الأنصاف تُدمَج بعنوان الوحدة)؛ ما لم يصل يظهر «قريباً»."""
    C7 = ROOT / "tools" / "content7"
    groups = [["1"], ["2"], ["3a", "3b"], ["4a", "4b"], ["5a", "5b"]]
    units, bank = [], []
    for gi, grp in enumerate(groups):
        ps = []
        for g in grp:
            fp = C7 / f"sci7-{g}.json"
            if fp.exists():
                ps.append(json.load(open(fp, encoding="utf-8")))
        title, ic, toc = SCI7_TOC[gi]
        if len(ps) != len(grp):
            units.append({"title": title, "ic": ic, "color": "#cfe2b0", "uq": [],
                          "lessons": [{"t": l, "e": ["# قريباً", "سيُضاف شرح هذا الدرس وأنشطته بإذن الله."], "q": [], "quiz": [], "hints": {}} for l in toc]})
            continue
        lessons = [l for p in ps for l in p["units"][0]["lessons"]]
        uq = []
        for p in ps:
            uq += p["units"][0]["unit_quiz"][:12 // len(ps)]
        units.append({"title": ps[0]["units"][0]["title"], "ic": ic, "color": "#cfe2b0", "uq": uq,
                      "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in lessons]})
    return units, bank


SCI5_TOC = [("الخلية والمادة", "cell", ["الخلية وأنواعها", "أنواع المواد وخصائصها", "طرائق فصل المواد"]),
            ("التغيّرات والطاقة", "bolt", ["التغيرات الفيزيائية والكيميائية", "الطاقة وأشكالها", "تحولات الطاقة", "الطاقة والبيئة"]),
            ("الجهاز الهيكلي والعضلي والجلد والتكهرب", "cell", ["الجهاز الهيكلي", "الجهاز العضلي", "الجلد", "التكهرب"]),
            ("الكهرباء السكونية والثروات الطبيعية", "bolt", ["الكشاف الكهربائي", "ظواهر مرتبطة بالكهرباء السكونية", "المياه في فلسطين", "النفط والغاز الطبيعي"])]


def science5_units() -> tuple:
    """وحدات علوم الخامس من tools/content5/sci5-<1|2|3|4>.json؛ ما لم يصل يظهر «قريباً»."""
    C5 = ROOT / "tools" / "content5"
    units = []
    for i, (title, ic, toc) in enumerate(SCI5_TOC):
        fp = C5 / f"sci5-{i + 1}.json"
        if not fp.exists():
            units.append({"title": title, "ic": ic, "color": "#cfe2b0", "uq": [],
                          "lessons": [{"t": l, "e": ["# قريباً", "سيُضاف شرح هذا الدرس وأنشطته بإذن الله."], "q": [], "quiz": [], "hints": {}} for l in toc]})
            continue
        u = json.load(open(fp, encoding="utf-8"))["units"][0]
        units.append({"title": u["title"], "ic": ic, "color": "#cfe2b0", "uq": u["unit_quiz"],
                      "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in u["lessons"]]})
    return units, []


MATH5_TOC = [("العوامل والمضاعفات", "alg", ["العدد الأولي", "التحليل إلى العوامل الأولية", "العامل المشترك الأكبر", "المضاعف المشترك الأصغر"]),
             ("ضرب الكسور العادية وقسمتها", "frac", ["ضرب الكسور العادية", "قسمة الكسور العادية", "ضرب الكسور والأعداد الكسرية", "قسمة الأعداد الكسرية"]),
             ("ضرب الكسور العشرية وقسمتها", "eq", ["ضرب الكسور العشرية", "قسمة الكسور العشرية", "ضرب الأعداد العشرية", "قسمة الأعداد العشرية"]),
             ("المثلثات والمساحة", "tri", ["أنواع المثلثات", "وحدات المساحة", "مساحة المستطيل والمربع"]),
             ("الأشكال الرباعية والحجم والقياس", "cyl", ["الأشكال الرباعية", "المستطيل والمربع", "المعين", "حجم متوازي المستطيلات والمكعب", "وحدات القياس"]),
             ("الإحصاء", "stat", ["الجداول التكرارية", "تمثيل البيانات بالأعمدة والخطوط"])]


def math5_units() -> list:
    """وحدات رياضيات الخامس من tools/content5/math5-<1..6>.json (ملفٌّ لكل وحدة)؛ ما لم يصل يظهر «قريباً»."""
    C5 = ROOT / "tools" / "content5"
    units = []
    for i, (title, ic, toc) in enumerate(MATH5_TOC):
        fp = C5 / f"math5-{i + 1}.json"
        if not fp.exists():
            units.append({"title": title, "ic": ic, "color": "#cfe2b0", "uq": [],
                          "lessons": [{"t": l, "e": ["# قريباً", "سيُضاف شرح هذا الدرس وأنشطته بإذن الله."], "q": [], "quiz": [], "hints": {}} for l in toc]})
            continue
        u = json.load(open(fp, encoding="utf-8"))["units"][0]
        units.append({"title": u["title"], "ic": ic, "color": "#cfe2b0", "uq": u["unit_quiz"],
                      "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in u["lessons"]]})
    return units


MATH4_SOON = [("المربّع والمستطيل (قريباً)", "tri", ["محيط المربع", "المستطيل وخواصه", "محيط المستطيل", "التحويل بين وحدات القياس"]),
              ("الاحتمالات (قريباً)", "stat", ["التجربة العشوائية"])]


def math4_units() -> list:
    """وحدات رياضيات الرابع من tools/content4/math4-<1..9>.json (يولّدها tools/content4/gen_math4.py)، ثم وحدتان «قريباً» لدروس ٣٤–٣٨ التي لم تُبنَ."""
    C4 = ROOT / "tools" / "content4"
    ICONS = {}
    units = []
    for i in range(1, 10):
        u = json.load(open(C4 / f"math4-{i}.json", encoding="utf-8"))["units"][0]
        units.append({"title": u["title"], "ic": u["icon"], "color": "#cfe2b0", "uq": u["unit_quiz"],
                      "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in u["lessons"]]})
    for title, ic, toc in MATH4_SOON:
        units.append({"title": title, "ic": ic, "color": "#cfe2b0", "uq": [],
                      "lessons": [{"t": l, "e": ["# قريباً", "سيُضاف شرح هذا الدرس وأنشطته بإذن الله."], "q": [], "quiz": [], "hints": {}} for l in toc]})
    return units


def math9_units() -> list:
    """وحدات رياضيات التاسع من tools/content9/math-<1a|1b|2a|2b|3a|3b|4a|4b>.json: كلّ وحدةٍ ملفّان يُدمجان، وتُبنى أسئلة الوحدة من «unit_quiz_pool» لكلٍّ منهما."""
    C9 = ROOT / "tools" / "content9"
    ICONS = {"1": ("frac", "#cfe2b0"), "2": ("alg", "#cfe2b0"), "3": ("tri", "#cfe2b0"), "4": ("cyl", "#cfe2b0")}
    units = []
    for n in "1234":
        ps = [json.load(open(C9 / f"math-{n}{x}.json", encoding="utf-8")) for x in "ab" if (C9 / f"math-{n}{x}.json").exists()]
        if not ps:
            continue
        u0 = ps[0]["units"][0]
        pool, seen = [], set()
        for p in ps:   # أسئلة الوحدة: من داخل الوحدة أو من جذر الملف (دون تكرار)
            for q in p["units"][0].get("unit_quiz_pool", []) + p.get("unit_quiz_pool", []):
                if q[1] not in seen:
                    seen.add(q[1]); pool.append(q)
        units.append({"title": u0["title"], "ic": ICONS[n][0], "color": ICONS[n][1], "uq": pool[:12],
                      "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for p in ps for l in p["units"][0]["lessons"]]})
    return units


def math_units() -> list:
    raw = []
    for part in "abcd":
        f = C8 / f"math-{part}.json"
        if f.exists():
            raw += json.load(open(f, encoding="utf-8"))["units"]
    if len(raw) == len(MATH_TOC):
        return [{"title": u["title"], "ic": MATH_ICONS[i], "color": "#cfe2b0", "uq": u["unit_quiz"],
                 "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {}), **({"words": l["words"]} if l.get("words") else {})} for l in u["lessons"]]} for i, u in enumerate(raw)]
    print("⚠ محتوى الرياضيات غير مكتمل: أستعمل الفهرس بمحتوى «قريباً» للمعاينة فقط")
    return [{"title": t, "ic": MATH_ICONS[i], "color": "#cfe2b0", "uq": [],
             "lessons": [{"t": l, "e": ["# قريباً", "سيُضاف شرح هذا الدرس وأنشطته بإذن الله."], "q": [], "quiz": [], "hints": {}} for l in ls]} for i, (t, ls) in enumerate(MATH_TOC)]


SW = '''/* عامل خدمة العلوم العامة (الثامن): يعمل بعد أول زيارة بلا إنترنت. يحذف ذاكرته وحدها (sci8-). */
const P = "sci8-";
const V = P + "v4";
const own = (q, o) => caches.open(V).then(c => c.match(q, o));   /* ذاكرة هذا التطبيق وحدها: caches.match يبحث في ذواكر كل المواد فيعيد نسخاً قديمة من shared/ */
const CORE = ["./", "./index.html", "./manifest.webmanifest", "../../shared/icons/portal-192.png", "../../shared/icons/portal-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.location.origin)) return;
  if (r.cache === "no-store") return;
  if (r.mode === "navigate" || r.destination === "document") {
    e.respondWith((async () => { const hit = await own(r, { ignoreSearch: true }), cached = hit && !hit.redirected ? hit : null; const net = fetch(r).then(x => { if (x.ok && !x.redirected) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }); if (!cached) return net.catch(() => own("./index.html")); return Promise.race([net.catch(() => cached), new Promise(res => setTimeout(() => res(cached), 2500))]); })());
    return;
  }
  e.respondWith(own(r).then(m => { const net = fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }).catch(() => m); return m || net; }));
});
async function precacheAll() {
  const c = await caches.open(V);
  let list = [];
  try { list = (await (await fetch("./precache.json", { cache: "no-store" })).json()).files; } catch (e) { return; }
  for (const u of list) { if (!(await c.match(u))) { try { const r = await fetch(u, { cache: "reload" }); if (r.ok) await c.put(u, r); } catch (e) {} } }
}
self.addEventListener("message", e => { if (e.data && e.data.type === "precache") e.waitUntil(precacheAll()); });
'''


def w3grade(d: str) -> str:
    """مجسّمات ثلاثية الأبعاد توضيحية لعلوم ٦–٩ (tools/sci3d/): المكتبة المشتركة + ملف الصف."""
    f = ROOT / "tools" / "sci3d" / f"w3_s{d.split('/')[-1]}.js"
    if not d.startswith("science/") or not f.exists():
        return ""
    return (ROOT / "tools" / "sci3d" / "w3_lib.js").read_text(encoding="utf-8") + "\n" + f.read_text(encoding="utf-8")


def mathact_js(sid: str) -> str:
    """أنشطة الرياضيات التفاعلية (tools/math_act): تُحقن في تطبيقات math/* فقط."""
    if not sid.startswith("math"):
        return ""
    d = ROOT / "tools" / "math_act"
    return (d / "math_act.js").read_text(encoding="utf-8") + "\n" + (d / "map.js").read_text(encoding="utf-8")


CELL_IMG = {"5": "content5/img", "6": "content_sci6/img_cell", "8": "content8/img_cell"}   # مجلّد صور درس الخلية لكلّ صف (map.json فيه؛ قيمه قد تشير نسبياً إلى مجلّدٍ آخر)


def cell_imgs(c: dict):
    """صور درس الخلية للتطبيق: ({مفتاح: اسم}, {اسم: ملف المصدر}) أو ({}, {}) إن لم يكن له درس خلية."""
    g = str(c.get("grade", "8"))
    d = ROOT / "tools" / CELL_IMG[g] if c["dir"].startswith("science/") and g in CELL_IMG else None
    if not d or not (d / "map.json").exists():
        return {}, {}
    imgs, src = {}, {}
    for k, v in json.loads((d / "map.json").read_text(encoding="utf-8")).items():
        p = (d / f"{v}.webp").resolve()
        imgs[k] = p.stem
        src[p.stem] = p
    return imgs, src


def cell_js(c: dict) -> str:
    """إعدادات درس الخلية للصف (tools/content_cell/cell-<الصف>.js) + المحرّك؛ يُحقن في علوم ٥ و٦ و٨ فقط."""
    f = ROOT / "tools" / "content_cell" / f"cell-{c.get('grade', '8')}.js"
    if not c["dir"].startswith("science/") or not f.exists():
        return ""
    return "\n" + f.read_text(encoding="utf-8") + "\n" + (ROOT / "tools" / "cell_lab.js").read_text(encoding="utf-8") + "\nif(window.CELLKEY&&WG.celllab)WG[CELLKEY]=WG.celllab;\n"


def primary_js(sid):
    """شيفرة «الأسلوب الابتدائي» (صور SVG + تفاعل + قراءة تدريجية + ألعاب) تُحقن مكان /*PRIMARY*/."""
    T = ROOT / "tools"
    rd = lambda n: (T / n).read_text(encoding="utf-8") + "\n"
    return rd("primary_art.js") + (rd("primary_bio.js") if sid == "science5" else "") + rd("primary_fx.js") + rd("primary.js")   # القراءة الصوتية (tts.js) أُزيلت من العربية/العلوم/الرياضيات


GLOSS_FILE = {"science5": "sci5", "science6": "sci6", "math4": "math4", "math5": "math5", "math6": "math6", "science7": "sci7", "science": "sci8", "science9": "sci9", "math": "math8", "math9": "math9"}


def gloss_js(sid: str) -> str:
    """قاموس المصطلحات: tools/glossary/<التطبيق>.json (الصفوف ٧–٩ فقط) يُحقن مضمَّناً في الصفحة."""
    f = GLOSS_FILE.get(sid)
    p = ROOT / "tools" / "glossary" / f"{f}.json" if f else None
    if not p or not p.exists():
        return ""
    return "window.GLOSS=" + json.dumps(json.load(open(p, encoding="utf-8")), ensure_ascii=False, separators=(",", ":")) + ";"


def tts_js():
    """القراءة الصوتية وحدها (الصفوف ٧–٩): tools/tts.js بوضع lite حين CFG.tts دون CFG.primary."""
    return ""   # أُزيل زرّ «اسمع» من هذه التطبيقات (يبقى للإنجليزية بمحرّكها الخاص)


ACTS_ON = False


def apply_acts(key: str, units: list) -> list:
    """أنشطة تفاعلية لكل درس (tools/content_act/<التطبيق>.json: عنوان الدرس ← أسطر @sort/@pick/@order) تُضاف بطاقةً أخيرة «🎯 نشاط تفاعلي»
    إلى شرح الدرس بلا مسّ نصّه. الأسطر مكتوبة من نصّ الدرس نفسه ويفحصها tools/content_act/check.py."""
    if not ACTS_ON:   # حُذفت بطاقة «نشاط تفاعلي» من الدروس بطلب صاحب المشروع (الألعاب بديلها)؛ المصدر tools/content_act يبقى محفوظاً
        return units
    fp = ROOT / "tools" / "content_act" / f"{key}.json"
    if not fp.exists():
        return units
    acts = json.load(open(fp, encoding="utf-8"))
    for u in units:
        for l in u["lessons"]:
            ln = acts.get(l["t"])
            if ln and "# 🎯 نشاط تفاعلي" not in l["e"]:
                l["e"] = list(l["e"]) + ["# 🎯 نشاط تفاعلي"] + ln
    return units


def groups(units, flat=False):
    """مجموعات الألعاب: كلّ ثلاثة دروس متتالية داخل الوحدة (الباقي درسٌ واحد يُضمّ إلى المجموعة الأخيرة، واثنان مجموعةٌ بذاتها). تُرجع [(u, [فهارس الدروس])]."""
    out = []
    if flat:   # الفيزياء والكيمياء والأحياء (العاشر): دروسٌ قليلة لكل وحدة فتُجمَّع عبر الوحدات
        units = [{"lessons": [l for un in units for l in un["lessons"]]}]
    for u, un in enumerate(units):
        n = len(un["lessons"])
        ch = [list(range(i, min(i + 3, n))) for i in range(0, n, 3)]
        if len(ch) > 1 and len(ch[-1]) == 1:
            last = ch.pop()
            ch[-1] += last
        out += [(u, c) for c in ch if len(c) >= 2]
    return out


def apply_games(key: str, units: list) -> list:
    """ألعاب المحطات (tools/content_game/<التطبيق>.json: [{lessons:[عناوين الدروس], title, icon, type, …}]) تُربط بالمجموعات في units[u]["games"]."""
    fp = ROOT / "tools" / "content_game" / f"{key}.json"
    if not fp.exists():
        return units
    gm = {}
    for g in json.load(open(fp, encoding="utf-8")): gm.setdefault(tuple(g["lessons"]), []).append(g)
    for u, ch in groups(units):
        for g in gm.get(tuple(units[u]["lessons"][i]["t"] for i in ch), []):
            units[u].setdefault("games", []).append({**g, "id": len(units[u].get("games", [])), "ls": ch, "last": ch[-1]})
    return units


def build(sid: str) -> None:
    c = SUBJ[sid]
    units = science_units() if sid == "science" else science7_units()[0] if sid == "science7" else science5_units()[0] if sid == "science5" else science9_units()[0] if sid == "science9" else math9_units() if sid == "math9" else math5_units() if sid == "math5" else math4_units() if sid == "math4" else math_units()
    cfg = {k: c.get(k, False) for k in ("widgets", "name", "hello", "unitsTitle", "unitsHint", "theme", "key", "wid", "kxid", "student", "packT", "dir", "gradeName", "gradeFor", "primary", "tts")}
    units = apply_games(sid, apply_acts(sid, units))
    imgs, imgsrc = cell_imgs(c)
    data = {"cfg": cfg, "units": units, "pack": c["pack"], "books": [b for b in c.get("books", []) if b[1]], "imgs": imgs}
    out = ROOT / c["dir"]
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)
    html = (ROOT / "tools" / "pack8_app.html").read_text(encoding="utf-8")
    assert html.count("/*DATA*/") == 1
    extra = (ROOT / "tools" / "w3_more.js").read_text(encoding="utf-8") if sid == "science5" else ""
    extra += cell_js(c)      # درس الخلية التفاعلي: إعدادات الصف + المحرّك (علوم ٥ و٦ و٨)
    html = html.replace("/*W3MORE*/", extra)
    # أسلوب «المرحلة الابتدائية» (tools/primary.js + primary_art.js): للصفوف ذات "primary": True فقط (تجريبي: علوم ٥ ورياضيات ٥)
    html = html.replace("/*PRIMARY*/", primary_js(sid) if c.get("primary") else (tts_js() if c.get("tts") else ""))
    html = html.replace("/*MATHACT*/", mathact_js(sid))
    html = html.replace("/*GLOSS*/", gloss_js(sid))
    html = html.replace("/*W3GRADE*/", w3grade(c["dir"]))
    html = html.replace("/*DATA*/", "window.SCI=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";").replace("__NAME__", c["name"]).replace("__GRADE__", c.get("gradeName", "الصف الثامن"))
    (out / "index.html").write_text(html, encoding="utf-8")
    if imgs:
        (out / "images").mkdir()
        for n in sorted(set(imgs.values())):
            shutil.copy(imgsrc[n], out / "images" / f"{n}.webp")
    (out / "manifest.webmanifest").write_text(json.dumps({
        "name": f"{c['name']} — {c.get('gradeName', 'الصف الثامن')}", "short_name": c["short"], "lang": "ar", "dir": "rtl", "start_url": "./", "scope": "./", "display": "standalone",
        "background_color": "#FAF6EB", "theme_color": "#0a5230",
        "icons": [{"src": "../../shared/icons/portal-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable"},
                  {"src": "../../shared/icons/portal-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]}, ensure_ascii=False, indent=2), encoding="utf-8")
    (out / "sw.js").write_text(SW.replace("sci8-", c["pre"]).replace("العلوم العامة", c["name"]).replace('P + "v4"', 'P + "%s"' % ({"science7": "v27", "science": "v28", "science9": "v28", "science5": "v27", "math5": "v24", "math4": "v1", "math": "v25", "math9": "v24"}.get(sid) or ("v7" if imgs else "v4"))), encoding="utf-8")
    files = ["./index.html", "./manifest.webmanifest", "../../shared/durra.js", "../../shared/wisdom.js", "../../shared/intro.js", "../../shared/kinex.jpg",
             "../../shared/update-notify.js", "../../shared/challenges_config.js", "../../shared/challenges.js", "../../shared/offline.js", "../../shared/motion.js", "../../shared/games.js", "../../shared/fonts/IBMPlexSansArabic-Regular.woff2", "../../shared/fonts/IBMPlexSansArabic-Bold.woff2",
             "../../shared/icons/portal-192.png", "../../shared/icons/portal-512.png"] + [] + [f"./images/{n}.webp" for n in sorted(set(imgs.values()))]
    (out / "precache.json").write_text(json.dumps({"files": files}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    n = sum(len(u["lessons"]) for u in units)
    print(f"▶ {c['name']} ({c.get('grade', 8)}): {len(units)} وحدات، {n} دروس، {(out / 'index.html').stat().st_size // 1024} ك.ب")


if __name__ == "__main__":
    for a in (sys.argv[1:] or ["science", "math"]):
        build(a)
