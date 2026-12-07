/* مؤثرات الفيزياء/الكيمياء/الأحياء (العاشر): كلّ إجابة تُسجَّل عبر aPut (اختبار الدرس بمستوياته، اختبار الوحدة/الأقسام «Q»، أسئلة «S» العددية، تحدّي «أفكر»)
   فنُصدر نغمة الصواب/الخطأ مرة لكلّ إجابة جديدة (لا عند إعادة رسم إجابةٍ سابقة)، وعند الانتقال إلى شاشة النتيجة (V=="res") أو نتيجة المستوى (V=="lvr") فانفار (أو نغمة تشجيع إن لم ينجح). */
(function () {
  if (!window.Sfx || !Sfx.on) return;
  var tries = 0;
  (function hook() {
    if (typeof window.aPut !== "function" || typeof draw !== "function") { if (++tries < 100) setTimeout(hook, 100); return; }
    if (window.__sfxHooked) return; window.__sfxHooked = 1;
    var _put = window.aPut;
    window.aPut = function (ns, q, r) {
      var out = _put.apply(this, arguments);
      try { if (r && r.ok !== undefined) { if (r.ok) Sfx.good(); else Sfx.bad(); } } catch (e) {}
      return out;
    };
    var _draw = draw, lastV = null;
    draw = function () {
      var prev = lastV, out = _draw.apply(this, arguments);
      try {
        var v = window.V; lastV = v;
        if (v !== prev && (v === "res" || v === "lvr")) {
          if (v === "lvr") { var h = document.querySelector(".lvr h2"), L = window.LV, good = L && L.u && L.res && L.qs ? L.res.sc / L.qs.length >= 0.5 : !!(h && /^\s*أحسنت/.test(h.textContent)); if (good) Sfx.win(); else Sfx.ok(); }
          else Sfx.win();
        }
      } catch (e) {}
      return out;
    };
  })();
})();
