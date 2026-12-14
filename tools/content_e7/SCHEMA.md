# محتوى الإنجليزية للصف السابع (english/7)

يُولَّد التطبيق بـ`python3 tools/make_english7.py` من قالب `english/8` (Lexora) ومن ملفّات `tools/content_e7/u<N>.json`. المخطّط **مطابق تماماً** لمخطّط `tools/content_e5/SCHEMA.md` (درسٌ واحد لكلّ وحدة: vocab وreading وrules وmastery، ثم rulecards وworksheet وsummary). المدقّق: `python3 tools/content_e7/check_e7.py [ملفّات]` (بلا وسائط: كلّها؛ يمنع تكرار الأسئلة والمفردات بين الوحدات، فاجعل صياغة كلّ سؤالٍ خاصّةً بوحدته ولا تكتب «Which sentence is correct?» وحدها).

المصدر الوحيد: رزمة «انجليزي ٧ متمازجة غزة» (English Palestine, Pupil's Book 7, Learning Modules 2024)، Drive `1-c9wYAYQaAdFQb_tQ9bwZTKxhvBmcfGI` (١٧.٥ م.ب فلا تُنزَّل؛ نصّها المستخرج بـ`read_file_content` كاملٌ حتى الصفحة ٧٧، بلا صور). **لا كتابَ للصف السابع بعد** فزرّ «الكتب» يبقى «قريباً» (`LINKS.book={}` في المولِّد)، والرزمة في `tools/content8/links.json` بالمفتاح `english7`.

ترقيم الوحدات كما في الرزمة (الفصل الأول ١–٧، والثاني ٨–١٤): 1 Oh, hello! · 2 World languages · 3 Animal magic · 4 Keep in touch! · 5 Goal! · 6 The craft show · 7 The hike · 8 Technology · 9 Visiting a city · 10 The arts and crafts of Palestine · 11 Table manners · 12 Embroidery · 13 The talking world · 14 Let’s go for a picnic!

**المبنيّ:** الوحدات ١–١٠ و١٣ و١٤.
**قريباً (لم يصل نصّها):** الوحدة ١١ (Table manners) والوحدة ١٢ (Embroidery) غائبتان كلّياً من النصّ المستخرج (صفحات ٥٥–٦٤ صور). أضف `u11.json` و`u12.json` حين يصل نصّهما ثم أعد التوليد وعدّل `make_english7.py` (تجميع الاختبارات `t3/t4`) وأعد ربط الألعاب (`english7.json`: المجموعات ثلاثة دروس متتالية فتتغيّر حدودها).
**ملاحظات على الاستخراج:** الوحدة ١٠ بلا نصّ قراءة غير الحوار (صفحة النصّ صورة)، والوحدة ١٣ بلا قائمة مفرداتها ولا حوارها فمفرداتها من فقرة ورقة العمل وصفحة have to/must؛ ومفردات الوحدة ١٢ وبعض مفردات ١١ لم تصل. تباين في الرزمة: عدد ناطقي العربية ٤٠٠ مليون في الوحدة ٢ و٢٨٠ مليوناً في الاختبار النموذجي ١ (اعتُمد نصّ الوحدة ولم تُبنَ عليه أسئلة).
ألعاب المحطات: `tools/content_game/english7.json` (٤ مجموعات × ٣) ثم `python3 tools/content_game/wire_hub.py english7`.
اختبارات الرزمة: ١–٤ و٥–٧ و٨–١٠ و١٣–١٤ + نهائي.
