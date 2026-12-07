/* وصف الحركة: عربة بتسارع ثابت — الموضع والسرعة والزمن (x = x₀ + v₀t + ½at²) */
SIMS.register("phy_motion_cart", {
  lesson: "وصف الحركة", title: "عربة تتحرك على مسار مستقيم",
  goal: "غيّر السرعة الابتدائية والتسارع وشغّل العربة؛ راقب كيف تتغير سرعتها وموضعها مع الزمن.",
  note: "عندما يكون التسارع ثابتاً تتغير السرعة بمقدار ثابت كلّ ثانية، ويزداد الإزاحة بسرعةٍ أكبر مع مرور الزمن.",
  height: 250, anim: true,
  controls: [
    { k: "v0", label: "السرعة الابتدائية", min: 0, max: 10, step: 1, v: 2, unit: "م/ث" },
    { k: "a", label: "التسارع", min: -2, max: 4, step: 1, v: 2, unit: "م/ث²" }],
  buttons: [{ label: "▶ ابدأ من جديد", on: function (s, api) { s.t0 = null; } }],
  readouts: [
    { label: "الزمن", fn: function (s) { return SIMS.ar(s.t || 0, 1) + " ث"; } },
    { label: "السرعة", fn: function (s) { return SIMS.ar(Math.max(0, s.v0 + s.a * (s.t || 0)), 1) + " م/ث"; } },
    { label: "الإزاحة", fn: function (s) { return SIMS.ar(s.x || 0, 1) + " م"; } }],
  tasks: [{ q: "اجعل التسارع ٣ م/ث² والسرعة الابتدائية صفراً", ok: function (s) { return s.a === 3 && s.v0 === 0; } }],
  draw: function (c, W, H, s, t, api) {
    if (s.t0 == null) s.t0 = t; var T = (t - s.t0) % 6; var a = s.a, v0 = s.v0, stop = a < 0 ? -v0 / a : 1e9; var tt = Math.min(T, stop); s.t = tt;
    var v = Math.max(0, v0 + a * tt), x = v0 * tt + .5 * a * tt * tt; s.x = x;
    api.grid(c, W, H, 30); var gy = 150; c.fillStyle = "#d8cfae"; c.fillRect(0, gy + 28, W, 6);
    var maxX = Math.max(1, 6 * 10 + .5 * 4 * 36), px = 20 + Math.min(1, x / 60) * (W - 90); c.fillStyle = "#0a5230"; c.fillRect(px, gy, 50, 22); c.fillStyle = "#333"; c.beginPath(); c.arc(px + 10, gy + 28, 7, 0, 7); c.arc(px + 40, gy + 28, 7, 0, 7); c.fill();
    for (var m = 0; m <= 60; m += 10) { var X = 20 + m / 60 * (W - 90) + 25; c.fillStyle = "#7a6a40"; c.fillRect(X, gy + 36, 1, 8); api.text(c, SIMS.ar(m), X, gy + 52, { size: 11, col: "#7a6a40" }); }
    if (v > .05) api.arrow(c, px + 25, gy - 12, px + 25 + v * 5, gy - 12, "#ffc107", 4); api.text(c, "السرعة", px + 25, gy - 28, { size: 12, b: 1 });
    api.text(c, "الزمن: " + SIMS.ar(tt, 1) + " ث", 60, 22, { size: 14, b: 1, col: "#0a5230" });
    // مخطط السرعة-الزمن المصغّر
    var gx = 190, gw = 150, gh = 60, gy0 = 38; c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.strokeRect(gx, gy0, gw, gh); c.strokeStyle = "#00a152"; c.lineWidth = 2.5; c.beginPath();
    for (var i = 0; i <= 30; i++) { var q = i / 30 * 6, vv = Math.max(0, v0 + a * Math.min(q, stop)), X2 = gx + i / 30 * gw, Y2 = gy0 + gh - vv / 22 * gh; i ? c.lineTo(X2, Y2) : c.moveTo(X2, Y2); } c.stroke();
    c.fillStyle = "#d64545"; c.beginPath(); c.arc(gx + tt / 6 * gw, gy0 + gh - v / 22 * gh, 4, 0, 7); c.fill(); api.text(c, "v–t", gx + gw / 2, gy0 - 8, { size: 11, col: "#7a6a40", ltr: 1 });
  }
});
