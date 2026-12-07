/* مهيّئ التحديات 🏆 للتربية الإسلامية (٥/٧/٨/٩/١٠): أسئلة اختيار/إكمال/صواب-خطأ من ISL_LESSONS (ch وms) بلا Math.random.
   يُحمَّل قبل challenges.js؛ يُقرأ ISL_LESSONS عند الطلب فيصحّ مهما كان ترتيب تحميل ملفّات الوحدات. المصدر الوحيد: tools/challenges/wire_ia.py */
(function () {
  var m = /(islamic)\/(\d+)/.exec(location.pathname), app = m ? m[0] : "islamic/10";
  var pool = null;
  function ok(o) { return !/ما سبق|كلّ ما|جميع|كلها|كلّها|لا شيء مما/.test(o.join(" ")); }
  function build() {
    var LS = window.ISL_LESSONS || {}, seen = {}, mc = [], tf = [];
    Object.keys(LS).sort(function (a, b) { var x = a.split("-"), y = b.split("-"); return (x[0] - y[0]) || (x[1] - y[1]); }).forEach(function (id) {
      ["ch", "ms"].forEach(function (k) {
        (LS[id][k] || []).forEach(function (it) {
          if (!it || !it.q || seen[it.q]) return;
          if ((it.t === "mc" || it.t === "fill") && it.o && it.o.length >= 3 && typeof it.a === "number" && it.o[it.a] != null && ok(it.o)) { seen[it.q] = 1; mc.push({ q: it.q.replace(/_{3,}/g, "____"), o: it.o, a: it.a, h: it.why }); }
          else if (it.t === "tf" && typeof it.a === "boolean") { seen[it.q] = 1; tf.push({ q: "صواب أم خطأ؟ " + it.q, o: ["صواب", "خطأ"], a: it.a ? 0 : 1, h: it.why }); }
        });
      });
    });
    pool = { mc: mc, tf: tf };
  }
  window.CH_ADAPTER = {
    app: app,
    questions: function (seed, n) {
      if (!pool) build();
      var r = CH.rng(seed);
      function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
      var nt = Math.min(Math.round(n * 0.2), pool.tf.length), nm = n - nt, A = sh(pool.mc).slice(0, nm), B = sh(pool.tf).slice(0, nt), out = [];
      sh(A.concat(B)).forEach(function (x) {
        var q = { q: x.q, o: x.o, a: x.a, h: x.h };
        if (x.o.length > 2) {                          /* حتى ٤ خيارات، بترتيب مخلوط حتميّ */
          var idx = sh(x.o.map(function (_, i) { return i; })).slice(0, 4);
          if (idx.indexOf(x.a) < 0) idx[0] = x.a;
          idx = sh(idx); q.o = idx.map(function (i) { return x.o[i]; }); q.a = idx.indexOf(x.a);
        }
        out.push(q);
      });
      return out;
    }
  };
})();
