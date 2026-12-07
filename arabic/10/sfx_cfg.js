/* مؤثرات العربية (العاشر): صواب/خطأ في runQuiz (اختبارات الدروس والوحدات والفصول)، وفانفار عند شاشة النتيجة/إنهاء أقسام الدرس.
   شاشات «هيا نصحّح أخطاءنا» (.ma-mute) لها أصواتها وقصاصاتها في shared/mistakes_ar.js فلا تُكرَّر هنا. */
(function () {
  if (!window.Sfx || !Sfx.on) return;
  var MA = "body:not(:has(.ma-mute))";
  Sfx.watch({
    good: [MA + ":not(:has(.qo.no)) .qo.ok"],
    bad: [MA + " .qo.no"]
  });
  /* شاشة النتيجة: ≥٥٠٪ فانفار، وإلا نغمة تشجيع؛ بطاقة «أحسنت 🎉» (إنهاء أقسام الدرس) فانفار */
  var seen = new WeakSet();
  function chk(n) {
    if (!n || n.nodeType != 1) return;
    var list = n.matches && n.matches(".qres") ? [n] : n.querySelectorAll ? n.querySelectorAll(".qres") : [];
    Array.prototype.forEach.call(list, function (el) {
      if (seen.has(el)) return; seen.add(el);
      var b = el.querySelector(".big"), m = b && /(\d+)\s*\/\s*(\d+)/.exec(b.textContent);
      if (m && +m[2] && +m[1] / +m[2] < 0.5) Sfx.ok(); else Sfx.win();
    });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(chk); }); })
    .observe(document.documentElement, { subtree: true, childList: true });
})();
