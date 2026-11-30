# إعدادات درس الخلية التفاعلي

المحرّك `tools/cell_lab.js` (يعرّف `WG.celllab`) لا يحوي بيانات. بيانات كلّ صفٍّ في `tools/content_cell/cell-<الصف>.js` ككائن `window.CELLCFG`،
ويحقنه `tools/make_pack8.py` تلقائياً حين يوجد الملف (الاسم من `grade` في تعريف المادة). صور الدرس تُوضع في `tools/content5/img/` وتُسجَّل في `map.json`.

```
CELLCFG = {
  store: "sci5:cell",           // مفتاح localStorage للتقدّم
  need: 3,                      // عدد الأجزاء المنجزة لاحتساب إنجاز الدرس
  kinds: [{ id, ar, sub, color, icon /*animal|plant|bact|diff|cell*/, img /*مفتاح في map.json*/,
            parts: ["مفاتيح الأجزاء"], hs: { جزء: [x%, y%] } }],      // نقاط اللمس على الصورة
  diff: { ar, sub, color, icon, title, rows: [["اسم الجزء", [1,0,1]]], facts: ["٣–٤ فروق"] },   // عمود لكل نوع بترتيب kinds
  parts: { جزء: { ar, img, funcs:[≥٣], comp:[≥٣], place:[≥٣], sum:[٣–٤],
                  qs:[٥ × { k:"mc|tf|fill|odd", q, o:[خيارات], a:فهرس الصحيح, x:"شرح قصير" }] } }
}
```

- `tf`: الخيارات بالضبط `["صواب","خطأ"]`؛ `fill`: نص السؤال فيه `...`. ثلاثة أشكال مختلفة على الأقل لكلّ جزء.
- الجزء يمكن أن يشترك فيه أكثر من نوع (الغشاء والسيتوبلازم والنواة بين الحيوانية والنباتية).
- المدقّق: `python3 tools/content_cell/check.py tools/content_cell/cell-5.js`.
- لإضافة صف: انسخ `cell-5.js` إلى `cell-<الصف>.js`، وأضف مفتاح الدرس في `WGK` لذلك الصف بحيث يربط عنوان الدرس بـ`celllab`.
