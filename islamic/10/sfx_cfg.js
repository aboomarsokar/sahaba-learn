/* مؤثرات التربية الإسلامية (العاشر). حلقة «نصحّح أخطاءنا» لها أصواتها الخاصّة في mistakes_isl.js فلا تُراقَب هنا. */
(function () {
  if (!window.Sfx) return;
  // صواب/خطأ بعد كلّ سؤال في وضع التحدّي (.fb.ok/.fb.no يُضاف مرةً لكلّ سؤال) + خطأ توصيلة في المطابقة
  Sfx.watch({ good: ["#qa ~ #fb .fb.ok", "#fb .fb.ok"], bad: ["#fb .fb.no", "#qa .mi.bad"] });
  // شاشات النتيجة: إتمام التعلّم ← فانفار؛ نتيجة التحدّي/الإتقان ← فانفار إن ≥٧٠٪ وإلا نغمة تشجيع
  function pctOf(el) { var b = el.querySelector(".big"); if (!b) return -1; var s = b.textContent.replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); var m = s.match(/(\d+)/); return m ? +m[1] : -1; }
  function chk(n) {
    if (!n || n.nodeType != 1 || !n.matches || !n.classList.contains("res") || n.__sfx) return;
    if (n.querySelector("#gc")) { n.__sfx = 1; Sfx.win(); }
    else if (n.querySelector("#ag")) { n.__sfx = 1; var p = pctOf(n); if (p >= 70) Sfx.win(); else Sfx.ok(); }
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { chk(n); if (n.querySelectorAll) n.querySelectorAll(".card.res").forEach(chk); }); }); })
    .observe(document.documentElement, { subtree: true, childList: true });
})();
