/* قوانين نيوتن: القانون الثاني ق = ك × ت */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  SIMS.register("phy_newton2", {
    lesson: "قوانين نيوتن", title: "القانون الثاني: ق = ك × ت",
    goal: "تدفع قوةٌ عربةً على سطحٍ أملس. غيّر القوة والكتلة وقارن التسارع.",
    note: "التسارع يتناسب طردياً مع محصلة القوة وعكسياً مع الكتلة (ت = ق ÷ ك)، وباتجاه المحصلة.",
    height: 240, anim: true,
    controls: [{ k: "F", label: "محصلة القوة ق", min: 0, max: 20, step: 1, v: 10, unit: "نيوتن", fmt: function (v) { return N(v, 0); } }, { k: "m", label: "الكتلة ك", min: 1, max: 10, step: 1, v: 2, unit: "كغم", fmt: function (v) { return N(v, 0); } }],
    buttons: [{ label: "↻ ابدأ من جديد", on: function (s) { s.t0 = null; } }],
    readouts: [{ label: "التسارع ت = ق ÷ ك", fn: function (s) { return N(s.F / s.m, 2) + " م/ث²"; } }, { label: "السرعة", fn: function (s) { return N(s.F / s.m * (s.t || 0), 1) + " م/ث"; } }, { label: "الإزاحة", fn: function (s) { return N(.5 * s.F / s.m * (s.t || 0) * (s.t || 0), 1) + " م"; } }],
    tasks: [{ q: "اجعل ق = ٢٠ نيوتن وك = ٥ كغم (ت = ٤)", ok: function (s) { return s.F === 20 && s.m === 5; } },
      { q: "اجعل التسارع ٥ م/ث² بقيمتين غير صفريتين", ok: function (s) { return s.F > 0 && s.F / s.m === 5; } },
      { q: "ثبّت ق = ٦ نيوتن واجعل التسارع أقل من ١ بزيادة الكتلة", ok: function (s) { return s.F === 6 && s.F / s.m < 1; } }],
    draw: function (c, W, H, s, t, api) {
      if (s.t0 == null) s.t0 = t; var T = Math.min((t - s.t0) % 5, 3), a = s.F / s.m; s.t = T; var x = .5 * a * T * T, gy = 150;
      c.fillStyle = "#d8cfae"; c.fillRect(0, gy + 30, W, 8); var off = (x * 5) % 40; c.fillStyle = "#7a6a40"; for (var X = -off; X < W; X += 40) if (X >= 0) c.fillRect(X, gy + 38, 3, 8);
      var sz = 34 + s.m * 3; c.fillStyle = "#0a5230"; c.fillRect(160 - sz / 2, gy + 24 - sz, sz, sz); api.text(c, N(s.m, 0) + " كغم", 160, gy + 24 - sz / 2, { size: 12, b: 1, col: "#fff" });
      c.fillStyle = "#333"; c.beginPath(); c.arc(160 - sz / 2 + 8, gy + 28, 6, 0, 7); c.arc(160 + sz / 2 - 8, gy + 28, 6, 0, 7); c.fill();
      if (s.F > 0) api.arrow(c, 160 - sz / 2 - s.F * 5 - 6, gy + 12 - sz / 2, 160 - sz / 2 - 6, gy + 12 - sz / 2, "#d64545", 5);
      if (a > 0) api.arrow(c, 160 + sz / 2 + 8, gy - sz / 2 - 6, 160 + sz / 2 + 8 + a * 6, gy - sz / 2 - 6, "#ffc107", 5);
      api.text(c, "ق = " + N(s.F, 0) + " نيوتن", 70, 30, { size: 14, b: 1, col: "#d64545" }); api.text(c, "ت = " + N(a, 2) + " م/ث²", 280, 30, { size: 14, b: 1, col: "#0a5230" });
      api.text(c, "السهم الأحمر: القوة — الأصفر: التسارع", 180, 224, { size: 11, col: "#7a6a40" });
    }
  });
})();
