/* مولَّد بـtools/challenges/wire_pcb.py — لا تعدّله يدوياً. مهايئ التحديات لـchemistry/10: أسئلة من بنوك التطبيق الموجودة (LQ وQN وبنك المادة العام). */
(function () {
  var SI = 1, GEN = "QC";
  var pool = null;
  function build() {
    if (pool) return pool;
    var out = [], seen = {};
    function add(q, o, a) {
      if (!q || !o || o.length < 2 || typeof a !== "number" || !o[a]) return;
      for (var i = 0; i < o.length; i++) if (typeof o[i] !== "string" && typeof o[i] !== "number") return;
      var k = String(q).replace(/^[^؀-ۿA-Za-z0-9]+/, "").trim();
      if (seen[k]) return; seen[k] = 1;
      out.push({ q: String(q), o: o.map(String), a: a });
    }
    try { if (typeof LQ !== "undefined") Object.keys(LQ).sort().forEach(function (t) { var x = LQ[t]; if (x && x.s === SI) (x.q || []).forEach(function (r) { add(LVE_(r[0]) + " " + r[1], r[2], r[3]); }); }); } catch (e) { }
    try { if (typeof QN !== "undefined" && QN[SI]) QN[SI].forEach(function (x) { add(x.q, x.o, x.a); }); } catch (e) { }
    try { var G = window[GEN] || (typeof QC !== "undefined" ? QC : null); if (G) G.forEach(function (x) { add(x.q, x.o, x.a); }); } catch (e) { }
    pool = out; return out;
  }
  function LVE_(l) { return ["🟢", "🟡", "🔴"][l] || ""; }
  window.CH_ADAPTER = {
    app: "chemistry/10",
    questions: function (seed, n) {
      var P = build(), r = CH.rng(seed), idx = CH.shuffled(P.map(function (_, i) { return i; }), r), res = [];
      for (var i = 0; i < idx.length && res.length < n; i++) {
        var s = P[idx[i]], perm = CH.shuffled(s.o.map(function (_, j) { return j; }), r);
        res.push({ q: s.q.replace(/^[🟢🟡🔴]\s*/u, ""), o: perm.map(function (j) { return s.o[j]; }), a: perm.indexOf(s.a) });
      }
      return res;
    }
  };
})();
