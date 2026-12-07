/* مهايئ التحديات 🏆 للإنجليزية (5 و8 و9 و10): أسئلة حتميّة بالبذرة من محتوى التطبيق نفسه (window.LEXORA_DATA):
   معاني المفردات (إنجليزي ← عربي وعربي ← إنجليزي) وأسئلة «أتقنتُ الدرس» (اختيار وصح/خطأ). يُحمَّل قبل challenges.js. */
(function () {
  "use strict";
  var m = (location.pathname.match(/english\/(\d+)/) || [])[1];
  var app = "english/" + (m || "8");
  function pool() {
    var D = window.LEXORA_DATA, voc = [], mc = [], seen = {}, us = D && D.units ? Object.keys(D.units).sort(function (a, b) { return a - b; }) : [];
    us.forEach(function (u) {
      (D.units[u].lessons || []).forEach(function (l) {
        (l.vocab || []).forEach(function (v) { if (v && v.en && v.ar && !seen[v.en.toLowerCase()]) { seen[v.en.toLowerCase()] = 1; var ar = String(v.ar).replace(/\s*[\(（][^\)）]*[\)）]/g, "").trim(); if (ar) voc.push({ en: v.en, ar: ar }); } });
        (l.mastery || []).forEach(function (q) {
          if (!q || !q.q || q.type) return;
          if (Array.isArray(q.o) && q.o.length >= 2 && typeof q.a === "number") mc.push({ q: q.q, o: q.o.slice(), a: q.a, h: q.why });
          else if (typeof q.tf === "boolean") mc.push({ q: "True or false? " + q.q, o: ["True", "False"], a: q.tf ? 0 : 1 });
        });
      });
    });
    return { voc: voc, mc: mc };
  }
  function clean(s) { return String(s).replace(/\*\*/g, ""); }
  window.CH_ADAPTER = {
    app: app,
    questions: function (seed, n) {
      var r = CH.rng(seed), P = pool(), out = [], used = {};
      function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
      function vq(v, toAr) {
        var other = toAr ? "ar" : "en", opts = [v[other]];
        var ds = sh(P.voc);
        for (var i = 0; i < ds.length && opts.length < 4; i++) if (ds[i][other] !== v[other] && opts.indexOf(ds[i][other]) < 0) opts.push(ds[i][other]);
        opts = sh(opts);
        return { q: toAr ? "“" + v.en + "” means:" : "How do you say “" + v.ar + "” in English?", o: opts, a: opts.indexOf(v[other]) };
      }
      var items = sh(P.voc.map(function (v, i) { return { k: "v" + i, v: v }; }).concat(P.mc.map(function (q, i) { return { k: "m" + i, q: q }; })));
      /* نمزج: نحو ٦٠٪ مفردات و٤٠٪ أسئلة الدروس لمّا يتوافران */
      var vi = items.filter(function (x) { return x.v; }), mi = items.filter(function (x) { return x.q; }), a = 0, b = 0;
      for (var k = 0; k < n && (a < vi.length || b < mi.length); k++) {
        var useV = b >= mi.length || (a < vi.length && r() < 0.6), it = useV ? vi[a++] : mi[b++];
        if (it.v) out.push(vq(it.v, r() < 0.5));
        else {
          var q = it.q, ord = sh(q.o.map(function (_, i) { return i; }));
          var qq = { q: clean(q.q), o: ord.map(function (i) { return clean(q.o[i]); }), a: ord.indexOf(q.a) };
          if (q.q.indexOf("True or false?") === 0) qq = { q: q.q, o: q.o, a: q.a };
          if (q.h) qq.h = clean(q.h);
          out.push(qq);
        }
      }
      return out;
    }
  };
})();
