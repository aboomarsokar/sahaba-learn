# حزمة فحص الجودة الآلية (`tools/qa/`)

أمرٌ واحد من جذر المستودع:

```bash
node tools/qa/run.js            # الفحص الكامل (~٢ دقيقة)
node tools/qa/run.js --fast     # أسرع: يخفّف «بلا إنترنت» إلى ٥ تطبيقات ويتخطّى فحوص المحتوى الثقيلة (~١ دقيقة)
node tools/qa/run.js --only smoke,cache      # مراحل محدّدة (build size cache tts content unit smoke func quizdata swupdate offline)
node tools/qa/run.js --no-build --json out.json
```

رمز الخروج `0` عند نجاح كلّ شيء و`1` عند أيّ فشل. يتطلّب `node` و`playwright` (يُعثر عليه في `/opt/node-tools/node_modules` أو العامّ) و`python3`.

## المراحل

| المرحلة | الملف | ما تفحصه |
|---|---|---|
| `build`/`size` | `static.js` | `python3 tools/build_site.py` ينجح؛ حجم `_site` < ١ غ.ب مع أكبر المجلّدات |
| `cache` | `static.js` | لكلّ مجلّد فيه `sw.js`: بادئة ذاكرة `P` و`V` موجودان، لا `caches.match` العامّة، الحذف مقيَّد بالبادئة، كلّ ملفّ في `precache.json`/`CORE` موجود، كلّ ملفّ محلّي في `index.html` مخزَّن مسبقاً، لا تضارب بين البادئات ولا مع `DEAD` في `sw.js` الجذر |
| `tts` | `tts_consistency.py` | `tashkeel-*.json` مطابق لـ`units-*.json` بـ`norm` ولنصوص المحتوى الحيّة ولملفّ `<التطبيق>/tts-map.js` |
| `content`/`unit` | `run.js` | مدقّقات المحتوى الموجودة (`check_math5.py` و`check_e5.py` و`content_cell/check.py` و`content_i5/check.js` …) و`tts_data/test_fix.js` و`check_islamic.js` |
| `smoke` | `smoke.js` | كلّ تطبيقات `subjects.json` (٢٦): ملفٌّ شخصيّ تجريبيّ، تجاوز الغلاف والجولة والحكمة، الرئيسية ← أول وحدة ← أول درس؛ يفشل عند `pageerror` أو `console.error` أو 404 لملفٍّ محلّي |
| `func` | `func.js` | `math/5` و`science/8`: «التالي» مقفل في بطاقةٍ بعناصر تفاعلية ولا ينتقل عند الضغط؛ إجابة خاطئة في اختبار مستوى تُسجَّل في `S.mist` ولا يُمنح وسام الدرس |
| `quizdata` | `quizdata.js` | بيانات الأسئلة في تطبيقات القالب العشرة: ٤ خيارات مختلفة وغير فارغة، رقم جوابٍ صحيح، لا سؤال مكرّر بخياراته، ٣ مستويات لكلّ درسٍ مكتمل |
| `swupdate` | `swupdate.js` | رفع `V` في نسخة `sw.js` مؤقّتة (math5, english10, islamic10, physics10): العامل الجديد يتسلّم، تُحذف ذاكرة النسخة القديمة، وذاكرة مادةٍ أخرى بالبادئة المختلفة لا تُمسّ، وتُعاد الصفحة تلقائياً |
| `offline` | `offline.js` | تسجيل عامل الخدمة، انتظار `precache.json`، ثم `setOffline(true)` وإعادة التحميل وفتح وحدة ودرس واختبار **من غير زيارةٍ مسبقة** (زيارة باردة) |

## أدوات منفردة

```bash
node tools/qa/smoke.js math5 english10        # دخان تطبيقاتٍ بعينها
node tools/qa/func.js science8                # الوظيفي لتطبيق
node tools/qa/offline.js --all --cold         # كل التطبيقات بلا إنترنت
node tools/qa/offline.js math5                # مع زيارةٍ متّصلة تسخينية قبل الانقطاع
node tools/qa/perf.js math9 physics10 --json  # أداء هاتفٍ ضعيف: معالج ×4 أبطأ + 3G بطيئة + gzip
node tools/qa/static.js                       # فحص التخزين المؤقّت وحده
python3 tools/qa/tts_consistency.py [--strict]
```

## إضافة تطبيقٍ جديد

يدخل تلقائياً في `smoke` و`cache` و`offline` ما دام في `subjects.json` ويحوي `sw.js`. إن كان واجهته غير القوالب المعروفة أضف مهايئاً في `FAMILY` داخل `smoke.js` (خطواتٌ: [الاسم، دالة] ترمي استثناءً عند الفشل) وفي `QUIZ` داخل `offline.js`.

## ملاحظات

- الفحص يخدم المستودع نفسه (لا `_site`) على منفذٍ عشوائي؛ عامل الخدمة معطَّل في `smoke` و`func` ومفعَّل في `offline`.
- `console.error` المسموح: موارد خارجية (Drive/YouTube/خطوط) وأخطاء الشبكة (`lib.js` ← `ALLOW`).
- لا تُشغَّل `gen_precache.py` لتطبيقات الرزم؛ هذه الحزمة تقرأ فقط ولا تعدّل شيئاً سوى `_site/` (بناء).
- التقرير الأداء: `perf-report.md`.
