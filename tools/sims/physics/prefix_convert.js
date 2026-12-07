/* البادئات والتحويل بين الوحدات: قيمة × 10^أُس = القيمة بالمتر */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 2 : d))); };
  var SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function sup(n) { return String(n).replace(/[-\d]/g, function (c) { return SUP[c]; }); }
  var P = [{ n: "نانو", sy: "n", e: -9 }, { n: "مايكرو", sy: "μ", e: -6 }, { n: "ملي", sy: "m", e: -3 }, { n: "سنتي", sy: "c", e: -2 }, { n: "ديسي", sy: "d", e: -1 },
    { n: "", sy: "—", e: 0 }, { n: "كيلو", sy: "k", e: 3 }, { n: "ميغا", sy: "M", e: 6 }, { n: "غيغا", sy: "G", e: 9 }];
  function big(x) { var a = Math.abs(x); if (x === 0) return "٠"; if (a >= 1e-3 && a < 1e9) return SIMS.ar(String(+x.toPrecision(8)));
    var e = Math.floor(Math.log10(a) + 1e-9), m = +(x / Math.pow(10, e)).toPrecision(4); return SIMS.ar(m + " × 10" + sup(e)).replace(/10/, "١٠"); }
  function unit(p) { return p.n ? p.n + "متر" : "متر"; }
  SIMS.register("phy_prefix_convert", {
    lesson: "البادئات والتحويل بين الوحدات", title: "محوّل البادئات إلى المتر",
    goal: "اختر قيمةً وبادئةً، ثم راقب كيف نضرب في قيمة البادئة لنصل إلى الوحدة الأساسية (المتر).",
    note: "عند التحويل إلى النظام الدولي نضرب في قيمة البادئة: كيلو ١٠³ وملي ١٠⁻³ ونانو ١٠⁻⁹.",
    height: 240,
    controls: [{ k: "val", label: "القيمة", min: 5, max: 1000, step: 5, v: 5, fmt: function (v) { return N(v, 0); } },
      { k: "pi", label: "البادئة", min: 0, max: 8, step: 1, v: 6, fmt: function (v) { return P[v].n || "بلا بادئة"; } }],
    readouts: [{ label: "القيمة بالمتر", fn: function (s) { return big(s.val * Math.pow(10, P[s.pi].e)) + " م"; } },
      { label: "قيمة البادئة", fn: function (s) { return "10" + sup(P[s.pi].e); } }],
    tasks: [{ q: "حوّل ٥ كيلومتر إلى متر (٥٠٠٠ م)", ok: function (s) { return s.val === 5 && s.pi === 6; } },
      { q: "حوّل ٦٠٠ ملّيمتر إلى متر (٠٫٦ م)", ok: function (s) { return s.val === 600 && s.pi === 2; } },
      { q: "حوّل ٥٠ نانومتر إلى متر", ok: function (s) { return s.val === 50 && s.pi === 0; } }],
    draw: function (c, W, H, s, t, api) {
      var p = P[s.pi], r = s.val * Math.pow(10, p.e);
      api.text(c, N(s.val, 0) + " " + unit(p), 180, 24, { size: 22, b: 1, col: "#0a5230" });
      api.text(c, "= " + N(s.val, 0) + " × ١٠" + sup(p.e).replace(/\d/g, function (d) { return d; }) + " م", 180, 62, { size: 18, ltr: 0 });
      api.text(c, "= " + big(r) + " م", 180, 100, { size: 22, b: 1, col: "#00a152" });
      api.text(c, "نضرب في قيمة البادئة للوصول إلى المتر", 180, 128, { size: 12, col: "#7a6a40" });
      for (var i = 0; i < P.length; i++) { var x = 12 + i * 37, on = i === s.pi;
        c.fillStyle = on ? "#ffc107" : "#fffdf0"; c.strokeStyle = on ? "#0a5230" : "#e9dfc8"; c.lineWidth = on ? 3 : 2; c.fillRect(x, 150, 34, 50); c.strokeRect(x, 150, 34, 50);
        api.text(c, P[i].sy, x + 17, 168, { size: 16, b: 1, ltr: 1, col: "#0a5230" }); api.text(c, "10" + sup(P[i].e), x + 17, 188, { size: 11, ltr: 1, col: "#5c5030" }); }
      api.text(c, "← أصغر", 40, 218, { size: 11, col: "#7a6a40" }); api.text(c, "أكبر →", 320, 218, { size: 11, col: "#7a6a40" });
    }
  });
})();
