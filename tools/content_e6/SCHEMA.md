# محتوى الإنجليزية للصف السادس (english/6)

يُولَّد التطبيق بـ`python3 tools/make_english6.py` من قالب `english/8` (Lexora) ومن ١٤ ملفّاً `tools/content_e6/u1.json … u14.json`. المخطّط **مطابق تماماً** لمخطّط `tools/content_e5/SCHEMA.md` (درسٌ واحد لكلّ وحدة: vocab وreading وrules وmastery، ثم rulecards وworksheet وsummary). المدقّق: `python3 tools/content_e6/check_e6.py [ملفّات]` (بلا وسائط: كلّها؛ يمنع تكرار الأسئلة والمفردات بين الوحدات).

المصدر: كتاب English Palestine 6 (6A للفصل الأول، 6B للثاني) ورزمة السادس 2024 (ترقيم الوحدات ١–١٤). مطابقة الترقيم: ١–٤ = وحدات الكتاب ١–٤، ٥ = ٦ (Healthy food)، ٦ = ٧ (olive trees)، ٧ = ٨ (Signs)، ٨ = ١٣ (Where does rain come from?)، ٩ = ١٠ (Dead Sea)، ١٠ = ١١ (Exciting things)، ١١ = ١٢ (At the clinic)، ١٢ = ١٥ (Great explorers)، ١٣ = ١٦ (My friends)، ١٤ = ١٧ (Good manners). وحدات المراجعة (٥ و٩ و١٤ و١٨ في الكتاب) ليست في الرزمة فلم تُبنَ.
الأسئلة والتمارين كُتبت من نصّ الكتابين المستخرج (قراءة نصّية فقط؛ الصور لم تُقرأ)، فراجع أيّ تفصيلٍ تعتمد فيه على صورة (مثل جداول الأسئلة المصوَّرة) مع الكتاب الورقي.
اختبارات الرزمة: ١–٤ و٥–٧ و٨–٩ و١٠–١١ و١٢–١٤ + نهائي.
ألعاب المحطات: `tools/content_game/english6.json` (٥ مجموعات × ٣ ألعاب) ثم `python3 tools/content_game/wire_hub.py english6`.
