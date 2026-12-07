/* وصف الحركة: قراءة منحنيي (ف–ز) و(ع–ز) */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var TY = ["ساكن", "سرعة ثابتة", "تسارع ثابت"];
  function xf(s, t) { return s.ty === 0 ? 5 : s.ty === 1 ? s.v * t : .5 * s.a * t * t; }
  function vf(s, t) { return s.ty === 0 ? 0 : s.ty === 1 ? s.v : s.a * t; }
  SIMS.register("phy_motion_graphs", {
    lesson: "وصف الحركة", title: "منحنيا الموضع–الزمن والسرعة–الزمن",
    goal: "اختر نوع الحركة وراقب شكل منحنى (ف–ز) على اليسار و(ع–ز) على اليمين؛ النقطة الحمراء تتبع الجسم.",
    note: "ساكن: خط أفقي في (ف–ز). سرعة ثابتة: خط مائل ميله = السرعة. تسارع ثابت: منحنى، وميل (ع–ز) = التسارع.",
    height: 250, anim: true,
    controls: [{ k: "ty", label: "نوع الحركة", min: 0, max: 2, step: 1, v: 1, fmt: function (v) { return TY[v]; } }, { k: "v", label: "السرعة", min: 1, max: 5, step: 1, v: 2, unit: "م/ث", fmt: function (v) { return N(v, 0); } }, { k: "a", label: "التسارع", min: 1, max: 4, step: 1, v: 2, unit: "م/ث²", fmt: function (v) { return N(v, 0); } }],
    readouts: [{ label: "الزمن", fn: function (s) { return N(s.t || 0, 1) + " ث"; } }, { label: "الموضع ف", fn: function (s) { return N(xf(s, s.t || 0), 1) + " م"; } }, { label: "السرعة ع", fn: function (s) { return N(vf(s, s.t || 0), 1) + " م/ث"; } }],
    tasks: [{ q: "اختر «ساكن» وتأمّل الخط الأفقي في (ف–ز)", ok: function (s) { return s.ty === 0; } },
      { q: "اختر سرعة ثابتة ٣ م/ث (ميل (ف–ز) = ٣)", ok: function (s) { return s.ty === 1 && s.v === 3; } },
      { q: "اختر تسارعاً ثابتاً ٤ م/ث²", ok: function (s) { return s.ty === 2 && s.a === 4; } }],
    draw: function (c, W, H, s, t, api) {
      var T = 5, tt = (t % 6.5); tt = Math.min(tt, T); s.t = tt;
      function panel(x0, title, f, ymax, unit, col) {
        var w = 150, h = 130, y0 = 190; c.strokeStyle = "#7a6a40"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0, y0 - h); c.lineTo(x0, y0); c.lineTo(x0 + w, y0); c.stroke();
        c.strokeStyle = "#efe6cf"; c.lineWidth = 1; for (var i = 1; i <= 4; i++) { c.beginPath(); c.moveTo(x0, y0 - h * i / 4); c.lineTo(x0 + w, y0 - h * i / 4); c.stroke(); }
        api.text(c, title, x0 + w / 2, y0 - h - 12, { size: 14, b: 1, col: "#0a5230" }); api.text(c, "ز (ث)", x0 + w - 12, y0 + 14, { size: 11 }); api.text(c, unit, x0 + 4, y0 - h - 2, { size: 10, al: "left", col: "#7a6a40" });
        c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); for (var k = 0; k <= 50; k++) { var q = k / 10, X = x0 + q / T * w, Y = y0 - Math.min(f(q) / ymax, 1) * h; k ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke();
        c.fillStyle = "#d64545"; c.beginPath(); c.arc(x0 + tt / T * w, y0 - Math.min(f(tt) / ymax, 1) * h, 5, 0, 7); c.fill();
        for (var j = 0; j <= 5; j += 5) api.text(c, N(j, 0), x0 + j / T * w, y0 + 12, { size: 10 }); api.text(c, N(ymax, 0), x0 - 8, y0 - h, { size: 10 }); }
      panel(30, "(ف–ز)", function (q) { return xf(s, q); }, 50, "ف (م)", "#00a152"); panel(205, "(ع–ز)", function (q) { return vf(s, q); }, 20, "ع (م/ث)", "#ffc107");
      api.text(c, TY[s.ty], 180, 232, { size: 14, b: 1 });
    }
  });
})();
