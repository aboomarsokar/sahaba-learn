/* محاكيات الدروس لتطبيقات العاشر: تُضاف كتلة «🧪 جرّب بنفسك» أسفل الدرس (قبل النشاط التفاعلي) لكل محاكاةٍ مسجَّلة بعنوان الدرس نفسه.
   المصدر tools/sims/<المادة>/*.js (SIMS.register) ← <المادة>/10/sims.js عبر tools/sims/wire.py، والمكتبة shared/sims.js. */
(function () {
  if (typeof draw !== "function" || !window.SIMS) return;
  var _d = draw;
  draw = function () {
    _d.apply(this, arguments);
    try {
      if (V !== "lesson") return; var x = DATA[si][ui][li], ids = SIMS.forLesson(x && x.t); if (!ids.length) return;
      var col = document.querySelector("#app .col"); if (!col || col.querySelector(".simw")) return;
      var w = document.createElement("div"); w.className = "simw"; ids.forEach(function (id) { var h = document.createElement("div"); w.appendChild(h); SIMS.mount(h, id); });
      var pa = col.querySelector(".pact"); if (pa) col.insertBefore(w, pa); else col.appendChild(w);
    } catch (e) { try { console.error(e); } catch (z) {} }
  };
})();
