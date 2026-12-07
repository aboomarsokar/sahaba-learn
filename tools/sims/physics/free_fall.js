/* وصف الحركة: السقوط الحر — جميع الأجسام تسقط بالتسارع نفسه */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  function g(s) { return s.g98 ? 9.8 : 10; }
  SIMS.register("phy_free_fall", {
    lesson: "وصف الحركة", title: "السقوط الحر: كرتان بكتلتين مختلفتين",
    goal: "تُسقَط كرتان معاً من الارتفاع نفسه (مقاومة الهواء مهملة). غيّر كتلة الكرة الثانية والارتفاع وراقب زمن السقوط.",
    note: "التسارع ثابت = جـ لكلّ الأجسام بغضّ النظر عن كتلتها، فتصلان الأرض معاً؛ والزمن = √(٢ف ÷ جـ).",
    height: 250, anim: true,
    controls: [{ k: "h", label: "ارتفاع الإسقاط", min: 5, max: 80, step: 5, v: 20, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "m", label: "كتلة الكرة الثانية", min: 1, max: 10, step: 1, v: 1, unit: "كغم", fmt: function (v) { return N(v, 0); } }],
    toggles: [{ k: "g98", label: "استخدم جـ = ٩٫٨ (بدل ١٠)", v: false }],
    readouts: [{ label: "زمن السقوط", fn: function (s) { return N(Math.sqrt(2 * s.h / g(s)), 2) + " ث"; } }, { label: "السرعة عند الأرض", fn: function (s) { return N(Math.sqrt(2 * g(s) * s.h), 1) + " م/ث"; } }, { label: "التسارع", fn: function (s) { return N(g(s), 1) + " م/ث²"; } }],
    tasks: [{ q: "اجعل الارتفاع ٤٥ م (زمن السقوط ٣ ث عند جـ = ١٠)", ok: function (s) { return s.h === 45 && !s.g98; } },
      { q: "اجعل كتلة الكرة الثانية ٥ كغم أو أكثر وتأكّد أنهما تصلان معاً", ok: function (s) { return s.m >= 5; } }],
    draw: function (c, W, H, s, t, api) {
      var G = g(s), T = Math.sqrt(2 * s.h / G), per = T + 1.2, tt = Math.min(t % per, T), y = .5 * G * tt * tt, top = 30, bot = 205, py = top + (bot - top) * y / s.h;
      c.fillStyle = "#d8cfae"; c.fillRect(0, bot + 14, W, 8); c.fillStyle = "#cfe8d6"; c.fillRect(0, top - 16, 360, 6);
      c.strokeStyle = "#e9dfc8"; for (var i = 0; i <= 4; i++) { var yy = top + (bot - top) * i / 4; c.beginPath(); c.moveTo(0, yy); c.lineTo(360, yy); c.stroke(); api.text(c, N(s.h * i / 4, 0) + " م", 330, yy - 8, { size: 10, col: "#7a6a40" }); }
      var r2 = 8 + s.m * 1.3; c.fillStyle = "#ffc107"; c.beginPath(); c.arc(120, py, 9, 0, 7); c.fill(); c.fillStyle = "#0a5230"; c.beginPath(); c.arc(240, py, r2, 0, 7); c.fill();
      api.text(c, "١ كغم", 120, 12, { size: 12, b: 1 }); api.text(c, N(s.m, 0) + " كغم", 240, 12, { size: 12, b: 1 });
      api.text(c, "ز = " + N(tt, 2) + " ث", 180, 120, { size: 15, b: 1, col: "#0a5230" });
      if (tt >= T) api.text(c, "وصلتا معاً", 180, bot - 6, { size: 14, b: 1, col: "#d64545" });
    }
  });
})();
