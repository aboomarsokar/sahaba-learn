/* قوانين نيوتن: القانون الأول — القصور الذاتي والاحتكاك */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  function st(s, T) { var g = 10, v0 = 6, a = s.mu * g, ts = a > 0 ? v0 / a : 1e9, t = Math.min(T, ts); return { v: Math.max(0, v0 - a * t), x: v0 * t - .5 * a * t * t }; }
  SIMS.register("phy_newton1", {
    lesson: "قوانين نيوتن", title: "القانون الأول: القصور الذاتي والاحتكاك",
    goal: "أُعطي الصندوق دفعةً ابتدائية (٦ م/ث) ثم تُرك. غيّر الاحتكاك والكتلة وراقب هل يتغيّر حاله الحركي.",
    note: "الجسم المتحرك يبقى بسرعةٍ ثابتة ما لم تؤثر عليه محصلة قوى خارجية؛ الاحتكاك قوة تعاكس الحركة فتُبطئه، والكتلة الأكبر قصورها الذاتي أكبر.",
    height: 240, anim: true,
    controls: [{ k: "mu", label: "الاحتكاك", min: 0, max: 0.6, step: 0.1, v: 0, fmt: function (v) { return N(v, 1); } }, { k: "m", label: "الكتلة", min: 1, max: 10, step: 1, v: 2, unit: "كغم", fmt: function (v) { return N(v, 0); } }],
    buttons: [{ label: "↻ دفعة جديدة", on: function (s) { s.t0 = null; } }],
    readouts: [{ label: "قوة الاحتكاك", fn: function (s) { return N(s.mu * s.m * 10, 0) + " نيوتن"; } }, { label: "محصلة القوى", fn: function (s) { return N(-s.mu * s.m * 10 * ((s.v || 0) > 0 ? 1 : 0), 0) + " نيوتن"; } }, { label: "السرعة", fn: function (s) { return N(s.v || 0, 1) + " م/ث"; } }],
    tasks: [{ q: "اجعل الاحتكاك صفراً: يستمر الصندوق بسرعةٍ ثابتة", ok: function (s) { return s.mu === 0 && (s.t || 0) > 2; } },
      { q: "اجعل الاحتكاك ٠٫٦ فيتوقف الصندوق", ok: function (s) { return s.mu === 0.6 && (s.v || 0) === 0; } }],
    draw: function (c, W, H, s, t, api) {
      if (s.t0 == null) s.t0 = t; var T = (t - s.t0) % 9, q = st(s, T); s.v = q.v; s.t = T; var gy = 150;
      c.fillStyle = "#d8cfae"; c.fillRect(0, gy + 30, W, 8); var off = (q.x * 14) % 40; c.fillStyle = "#7a6a40";
      for (var X = -off; X < W; X += 40) { if (X >= 0) c.fillRect(X, gy + 38, 3, 8); }
      var sz = 36 + s.m * 2.5; c.fillStyle = "#0a5230"; c.fillRect(150 - sz / 2, gy + 30 - sz, sz, sz); api.text(c, N(s.m, 0) + " كغم", 150, gy + 30 - sz / 2, { size: 12, b: 1, col: "#fff" });
      if (q.v > .05) api.arrow(c, 150 + sz / 2 + 6, gy + 12 - sz / 2, 150 + sz / 2 + 6 + q.v * 9, gy + 12 - sz / 2, "#ffc107", 4);
      var fr = s.mu * s.m * 10; if (fr > 0 && q.v > .05) api.arrow(c, 150 - sz / 2, gy + 24, 150 - sz / 2 - Math.min(110, fr * 1.5 + 8), gy + 24, "#d64545", 3);
      api.text(c, q.v > .05 ? (s.mu === 0 ? "لا محصلة قوى: السرعة ثابتة" : "الاحتكاك يعاكس الحركة") : "توقّف", 180, 40, { size: 15, b: 1, col: "#0a5230" });
      api.text(c, "السرعة (أصفر)", 300, 80, { size: 11, col: "#7a6a40" }); api.text(c, "الاحتكاك (أحمر)", 300, 98, { size: 11, col: "#d64545" });
    }
  });
})();
