/* الكميات القياسية والمتجهة: المسافة (قياسية) مقابل الإزاحة (متجهة) */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  function calc(s) { var dx = s.a - s.c, dy = s.b, d = s.a + s.b + s.c, disp = Math.hypot(dx, dy); return { dx: dx, dy: dy, d: d, disp: disp }; }
  function dirName(dx, dy) { if (!dx && !dy) return "لا اتجاه"; var a = Math.atan2(dy, dx) * 180 / Math.PI, n = ["شرق", "شمال شرقي", "شمال", "شمال غربي", "غرب", "جنوب غربي", "جنوب", "جنوب شرقي"]; var i = Math.round(((a + 360) % 360) / 45) % 8; return Math.abs(a - 45 * Math.round(a / 45)) < 1 ? n[i] : "بين " + n[Math.floor(((a + 360) % 360) / 45) % 8] + " و" + n[(Math.floor(((a + 360) % 360) / 45) + 1) % 8]; }
  SIMS.register("phy_scalar_vector", {
    lesson: "الكميات القياسية والمتجهة", title: "المسافة والإزاحة على مسارٍ متعرّج",
    goal: "يتحرك الجسم شرقاً ثم شمالاً ثم غرباً. قارن طول المسار (المسافة) بالسهم المستقيم من البداية إلى النهاية (الإزاحة).",
    note: "المسافة كميةٌ قياسية (مقدار + وحدة)، والإزاحة كميةٌ متجهة (مقدار + وحدة + اتجاه)، ولا تزيد الإزاحة على المسافة أبداً.",
    height: 240,
    controls: [{ k: "a", label: "شرقاً", min: 0, max: 8, step: 1, v: 3, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "b", label: "شمالاً", min: 0, max: 8, step: 1, v: 4, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "c", label: "غرباً", min: 0, max: 8, step: 1, v: 0, unit: "م", fmt: function (v) { return N(v, 0); } }],
    toggles: [{ k: "show", label: "أظهر الإزاحة", v: true }],
    readouts: [{ label: "المسافة (قياسية)", fn: function (s) { return N(calc(s).d, 0) + " م"; } }, { label: "مقدار الإزاحة", fn: function (s) { return N(calc(s).disp, 1) + " م"; } },
      { label: "اتجاه الإزاحة", fn: function (s) { var q = calc(s); return dirName(q.dx, q.dy); } }],
    tasks: [{ q: "اجعل المسافة ٧ م والإزاحة ٥ م", ok: function (s) { var q = calc(s); return q.d === 7 && Math.abs(q.disp - 5) < 1e-9; } },
      { q: "اجعل الإزاحة صفراً مع أنّ المسافة ليست صفراً", ok: function (s) { var q = calc(s); return q.disp === 0 && q.d > 0; } },
      { q: "اجعل المسافة تساوي الإزاحة (مسار مستقيم)", ok: function (s) { var q = calc(s); return q.d > 0 && Math.abs(q.d - q.disp) < 1e-9; } }],
    draw: function (c, W, H, s, t, api) {
      var q = calc(s), u = 18, ox = 190, oy = 205; api.grid(c, W, H, 18);
      var p1 = [ox + s.a * u, oy], p2 = [p1[0], oy - s.b * u], p3 = [p2[0] - s.c * u, p2[1]];
      c.strokeStyle = "#0a5230"; c.lineWidth = 4; c.lineJoin = "round"; c.beginPath(); c.moveTo(ox, oy); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p3[0], p3[1]); c.stroke();
      if (s.show && q.disp > 0.01) api.arrow(c, ox, oy, p3[0], p3[1], "#d64545", 3);
      c.fillStyle = "#ffc107"; c.beginPath(); c.arc(ox, oy, 6, 0, 7); c.fill(); c.fillStyle = "#00a152"; c.beginPath(); c.arc(p3[0], p3[1], 6, 0, 7); c.fill();
      api.text(c, "البداية", ox, oy + 16, { size: 11, b: 1 }); api.text(c, "النهاية", p3[0], p3[1] - 12, { size: 11, b: 1 });
      api.text(c, "المسافة = " + N(q.d, 0) + " م", 75, 22, { size: 14, b: 1, col: "#0a5230" });
      if (s.show) api.text(c, "الإزاحة = " + N(q.disp, 1) + " م", 75, 44, { size: 14, b: 1, col: "#d64545" });
      api.text(c, "شمال ↑", 335, 20, { size: 11, col: "#7a6a40" }); api.text(c, "شرق →", 328, 36, { size: 11, col: "#7a6a40" });
    }
  });
})();
