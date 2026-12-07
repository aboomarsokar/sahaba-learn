/* مهيّئ التحديات 🏆 للغة العربية (٥/٦/٨/٩/١٠): أسئلة QUIZ (اختر/أكمل/صواب-خطأ) + أسئلة المفردات من DICT، حتميّة بالبذرة (بلا Math.random).
   يُحمَّل قبل challenges.js؛ تُقرأ QUIZ وDICT عند الطلب. المصدر الوحيد: tools/challenges/wire_ia.py */
(function () {
  var m = /(arabic)\/(\d+)/.exec(location.pathname), app = m ? m[0] : "arabic/10";
  var pool = null;
  function bad(o) { return /ما سبق|جميع|كلها|كلّها|لا شيء مما/.test(o.join(" ")); }
  function build() {
    var seen = {}, mc = [], tf = [];
    (window.QUIZ || []).forEach(function (x) {
      var t = x[3], q = x[4], ans = x[5], wr = x[6] || [];
      if (!q || seen[q] || !ans) return;
      if (t === "tf") { if (ans !== "صواب" && ans !== "خطأ") return; seen[q] = 1; tf.push({ q: "صواب أم خطأ؟ " + q, o: ["صواب", "خطأ"], a: ans === "صواب" ? 0 : 1 }); return; }
      if (t !== "mc" && t !== "fill") return;
      var o = [ans].concat(wr.filter(function (w, i) { return w && w !== ans && wr.indexOf(w) === i; })).slice(0, 4);
      if (o.length < 3 || bad(o)) return;
      seen[q] = 1; mc.push({ q: q.replace(/_{3,}/g, "____"), o: o, a: 0 });
    });
    var D = window.DICT || {}, words = [];
    Object.keys(D).forEach(function (g) { (D[g] || []).forEach(function (w) { if (w[0] && w[1]) words.push(w); }); });
    words.forEach(function (w, i) {
      var qq = "ما معنى «" + w[0] + "» في الكتاب؟";
      if (seen[qq]) return; seen[qq] = 1;
      var o = [w[1]]; for (var k = 1; o.length < 4 && k < words.length; k++) { var c = words[(i * 7 + k * 13) % words.length][1]; if (c && o.indexOf(c) < 0 && c !== w[1]) o.push(c); }
      if (o.length >= 3) mc.push({ q: qq, o: o, a: 0 });
    });
    pool = { mc: mc, tf: tf };
  }
  window.CH_ADAPTER = {
    app: app,
    questions: function (seed, n) {
      if (!pool) build();
      var r = CH.rng(seed);
      function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
      var nt = Math.min(Math.round(n * 0.15), pool.tf.length), A = sh(pool.mc).slice(0, n - nt), B = sh(pool.tf).slice(0, nt);
      return sh(A.concat(B)).map(function (x) {
        if (x.o.length === 2) return x;
        var idx = sh(x.o.map(function (_, i) { return i; }));
        return { q: x.q, o: idx.map(function (i) { return x.o[i]; }), a: idx.indexOf(x.a) };
      });
    }
  };
})();
