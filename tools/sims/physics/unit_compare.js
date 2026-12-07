/* الفيزياء والقياس: القياس مقارنةٌ بوحدة — العدد يتغيّر بتغيّر الوحدة */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var U = [{ n: "المتر", sy: "م", v: 1, sys: "النظام الدولي" }, { n: "السنتيمتر", sy: "سم", v: .01, sys: "نظام cgs" }, { n: "القدم", sy: "قدم", v: .3048, sys: "النظام الأمريكي" }];
  SIMS.register("phy_unit_compare", {
    lesson: "الفيزياء والقياس", title: "القياس: مقارنةُ الكمية بوحدة",
    goal: "قِس طول القضيب بوحدةٍ مرجعية. غيّر الوحدة (متر، سنتيمتر، قدم) وراقب كم مرة تتّسع الوحدة فيه.",
    note: "القياس مقارنة كمية مجهولة بوحدةٍ معلومة: الطول نفسه لا يتغير، لكنّ قيمته العددية تتغير بتغيّر الوحدة، فنحتاج وحدةً ثابتة متّفقاً عليها لنقارن النتائج.",
    height: 240,
    controls: [{ k: "L", label: "طول القضيب", min: 0.5, max: 2, step: 0.5, v: 1, unit: "م", fmt: function (v) { return N(v, 1); } }, { k: "u", label: "وحدة القياس", min: 0, max: 2, step: 1, v: 0, fmt: function (v) { return U[v].n; } }],
    readouts: [{ label: "قيمة القياس", fn: function (s) { return N(s.L / U[s.u].v, 1) + " " + U[s.u].sy; } }, { label: "النظام", fn: function (s) { return U[s.u].sys; } }],
    tasks: [{ q: "قِس ١ م بالسنتيمتر: القيمة ١٠٠ سم", ok: function (s) { return s.L === 1 && s.u === 1; } },
      { q: "قِس طولاً بالقدم وقارن العدد بالمتر", ok: function (s) { return s.u === 2 && s.L >= 1; } }],
    draw: function (c, W, H, s, t, api) {
      var u = U[s.u], n = s.L / u.v, pw = s.L / 2 * 320, uw = u.v / 2 * 320, x0 = 20, y = 90;
      c.fillStyle = "#ffc107"; c.fillRect(x0, y - 36, pw, 26); c.strokeStyle = "#7a6a40"; c.lineWidth = 1.5; c.strokeRect(x0, y - 36, pw, 26); api.text(c, "القضيب: " + N(s.L, 1) + " م", x0 + pw / 2, y - 23, { size: 13, b: 1 });
      for (var i = 0; i * uw < pw - 0.01; i++) { var w = Math.min(uw, pw - i * uw); c.fillStyle = i % 2 ? "#cfe8d6" : "#9fd4b2"; c.fillRect(x0 + i * uw, y + 6, w, 26); }
      c.strokeStyle = "#0a5230"; c.lineWidth = 1.5; c.strokeRect(x0, y + 6, pw, 26);
      var step = Math.max(1, Math.ceil(36 / uw)); for (var j = 0; j * uw <= pw + .1; j += step) { var x = x0 + j * uw; c.beginPath(); c.moveTo(x, y + 32); c.lineTo(x, y + 40); c.stroke(); api.text(c, N(j, 0), x, y + 50, { size: 10, ltr: 1 }); }
      api.text(c, "وحدة القياس: " + u.n + " (" + u.sy + ")", 180, 172, { size: 14, b: 1, col: "#0a5230" });
      api.text(c, N(n, 1) + " " + u.sy, 180, 200, { size: 26, b: 1, col: "#00a152" });
      api.text(c, "الوحدة الدولية: متر، كيلوغرام، ثانية", 180, 228, { size: 12, col: "#7a6a40" });
    }
  });
})();
