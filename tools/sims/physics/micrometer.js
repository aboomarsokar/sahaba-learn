/* أدوات القياس: الميكرومتر (دقة ٠٫٠١ ملم) */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 2 : d))); };
  function parts(s) { var half = Math.floor(s.v / 50 + 1e-9), fixed = half * 0.5, circ = s.v - half * 50; return { fixed: fixed, circ: circ, read: fixed + circ * 0.01 }; }
  SIMS.register("phy_micrometer", {
    lesson: "أدوات القياس: الورنية والميكرومتر", title: "الميكرومتر: سمك ورقة أو قطر سلك",
    goal: "أدر الأسطوانة: كلّ دورةٍ كاملة تحرّكها نصف ملّيمتر. اقرأ التدريج الثابت ثم التدريج الدائري.",
    note: "القراءة النهائية = قراءة التدريج الثابت + (قراءة التدريج الدائري × دقة الميكرومتر ٠٫٠١ ملم).",
    height: 250,
    controls: [{ k: "v", label: "فتحة الميكرومتر", min: 0, max: 600, step: 1, v: 113, fmt: function (v) { return N(v / 100, 2) + " ملم"; } }],
    readouts: [{ label: "التدريج الثابت", fn: function (s) { return N(parts(s).fixed, 1) + " ملم"; } }, { label: "التدريج الدائري", fn: function (s) { return N(parts(s).circ, 0); } },
      { label: "القراءة النهائية", fn: function (s) { return N(parts(s).read, 2) + " ملم"; } }],
    tasks: [{ q: "اجعل القراءة ٢٫٣٧ ملم", ok: function (s) { return s.v === 237; } },
      { q: "اجعل القراءة ٤٫٢٥ ملم", ok: function (s) { return s.v === 425; } }],
    draw: function (c, W, H, s, t, api) {
      var p = parts(s), L = s.v / 100, sc = 44, x0 = 18, edge = x0 + L * sc, y = 70;
      api.text(c, "التدريج الثابت (ملم)", 180, 12, { size: 12, col: "#7a6a40" });
      c.fillStyle = "#e8e0c4"; c.fillRect(8, 20, 344, 52); c.strokeStyle = "#7a6a40"; c.lineWidth = 1; c.strokeRect(8, 20, 344, 52);
      c.strokeStyle = "#1b2b22"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(8, y - 12); c.lineTo(352, y - 12); c.stroke();
      for (var m = 0; m <= 7; m++) { var x = x0 + m * sc; c.beginPath(); c.moveTo(x, y - 12); c.lineTo(x, y - 34); c.stroke(); api.text(c, N(m, 0), x, 28, { size: 12, b: 1 });
        var xh = x + sc / 2; c.beginPath(); c.moveTo(xh, y - 12); c.lineTo(xh, y - 2); c.stroke(); }
      c.fillStyle = "#cfe8d6"; c.strokeStyle = "#0a5230"; c.lineWidth = 2; c.fillRect(edge, 76, 360 - edge + 4, 44); c.strokeRect(edge, 76, 360 - edge + 4, 44);
      var tx = x0 + p.fixed * sc; c.fillStyle = "#d64545"; c.beginPath(); c.arc(tx, y - 12, 4, 0, 7); c.fill();
      api.text(c, "الأسطوانة الدائرية", Math.min(300, edge + 70), 98, { size: 12, col: "#0a5230" });
      var by = 142, cy0 = by + 38; api.text(c, "التدريج الدائري (٥٠ قسماً × ٠٫٠١ ملم)", 180, 130, { size: 12, col: "#7a6a40" });
      c.fillStyle = "#cfe8d6"; c.fillRect(60, by, 240, 76); c.strokeStyle = "#0a5230"; c.lineWidth = 2; c.strokeRect(60, by, 240, 76);
      var cx = 180; c.strokeStyle = "#1b2b22"; c.lineWidth = 1.2;
      for (var d = -2; d <= 2; d++) { var q = ((p.circ + d) % 50 + 50) % 50, yy = cy0 - d * 14; c.beginPath(); c.moveTo(cx - 70, yy); c.lineTo(cx - 40, yy); c.stroke(); if (d !== 0) api.text(c, N(q, 0), cx - 20, yy, { size: 11, col: "#5c5030", ltr: 1 }); }
      c.strokeStyle = "#d64545"; c.lineWidth = 3; c.beginPath(); c.moveTo(70, cy0); c.lineTo(290, cy0); c.stroke();
      api.text(c, N(p.circ, 0), cx + 20, cy0 - 1, { size: 22, b: 1, col: "#d64545", ltr: 1 });
      api.text(c, N(p.fixed, 1) + " + " + N(p.circ, 0) + " × ٠٫٠١ = " + N(p.read, 2) + " ملم", 180, 238, { size: 16, b: 1, col: "#00a152" });
    }
  });
})();
