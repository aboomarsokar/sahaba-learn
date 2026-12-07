/* الموائع السكونية: مبدأ باسكال — المكبس الهيدروليكي */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  SIMS.register("phy_pascal", {
    lesson: "الموائع السكونية", title: "المكبس الهيدروليكي (مبدأ باسكال)",
    goal: "تؤثر قوةٌ صغيرة على المكبس الصغير فينتقل الضغط بالتساوي إلى المكبس الكبير. غيّر القوة والمساحتين.",
    note: "ق₁ ÷ أ₁ = ق₂ ÷ أ₂: ينتقل الضغط على السائل المحصور بالتساوي، فتكبر القوة بنسبة المساحتين (ويُستعمل الزيت لأن الهواء ينضغط).",
    height: 240,
    controls: [{ k: "f1", label: "القوة ق₁", min: 10, max: 100, step: 10, v: 20, unit: "نيوتن", fmt: function (v) { return N(v, 0); } }, { k: "a1", label: "مساحة المكبس الصغير أ₁", min: 1, max: 5, step: 1, v: 2, unit: "سم²", fmt: function (v) { return N(v, 0); } }, { k: "a2", label: "مساحة المكبس الكبير أ₂", min: 5, max: 50, step: 5, v: 20, unit: "سم²", fmt: function (v) { return N(v, 0); } }],
    readouts: [{ label: "الضغط ق₁ ÷ أ₁", fn: function (s) { return N(s.f1 / (s.a1 * 1e-4), 0) + " باسكال"; } }, { label: "القوة ق₂", fn: function (s) { return N(s.f1 * s.a2 / s.a1, 0) + " نيوتن"; } }],
    tasks: [{ q: "اجعل ق₂ = ٢٠٠ نيوتن", ok: function (s) { return s.f1 * s.a2 / s.a1 === 200; } },
      { q: "ارفع قوةً أكبر من ١٠٠٠ نيوتن بقوةٍ لا تزيد على ١٠٠ نيوتن", ok: function (s) { return s.f1 * s.a2 / s.a1 > 1000; } }],
    draw: function (c, W, H, s, t, api) {
      var w1 = 20 + s.a1 * 8, w2 = 20 + s.a2 * 3.4, y = 105, cx1 = 85, cx2 = 255, f2 = s.f1 * s.a2 / s.a1;
      c.fillStyle = "#e8c860"; c.fillRect(cx1 - w1 / 2, y, w1, 60); c.fillRect(cx2 - w2 / 2, y, w2, 60);       c.fillRect(cx1 - w1 / 2, y + 50, (cx2 + w2 / 2) - (cx1 - w1 / 2), 30);
      c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.strokeRect(cx1 - w1 / 2, y, w1, 60); c.strokeRect(cx2 - w2 / 2, y, w2, 60);
      c.fillStyle = "#0a5230"; c.fillRect(cx1 - w1 / 2, y - 10, w1, 10); c.fillRect(cx2 - w2 / 2, y - 10, w2, 10);
      api.arrow(c, cx1, y - 70, cx1, y - 14, "#d64545", 4); api.text(c, "ق₁ = " + N(s.f1, 0), cx1, y - 82, { size: 13, b: 1, col: "#d64545" });
      var L = Math.min(62, 15 + f2 / 12); api.arrow(c, cx2, y - 14 - 0, cx2, y - 14 - L, "#00a152", 5); api.text(c, "ق₂ = " + N(f2, 0), cx2, y - 14 - L - 12, { size: 13, b: 1, col: "#00a152" });
      api.text(c, "أ₁ = " + N(s.a1, 0) + " سم²", cx1, y + 90, { size: 12 }); api.text(c, "أ₂ = " + N(s.a2, 0) + " سم²", cx2, y + 90, { size: 12 });
      api.text(c, "الضغط متساوٍ في الجهتين", 180, 222, { size: 13, b: 1, col: "#0a5230" });
    }
  });
})();
