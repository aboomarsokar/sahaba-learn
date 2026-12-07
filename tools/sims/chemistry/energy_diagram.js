/* الطاقة في التفاعلات الكيميائية: مخطّط المحتوى الحراري لتفاعل طارد وماصّ */
SIMS.register("che_energy_diagram", {
  lesson: "الطاقة في التفاعلات الكيميائية", title: "مخطّط الطاقة: طارد وماصّ",
  goal: "حرّك مستويي المحتوى الحراري للمتفاعلات والنواتج، أو اختر مثالاً جاهزاً؛ ولاحظ إشارة ΔH ونوع التفاعل.",
  note: "ΔH = H(النواتج) − H(المتفاعلات): إذا كانت سالبة فالتفاعل طارد للطاقة، وإذا كانت موجبة فهو ماصّ، والطاقة الكلية محفوظة.",
  height: 270, anim: true,
  init: function (s) { s.r = 70; s.p = 30; s.seenExo = false; s.seenEndo = false; },
  controls: [
    { k: "r", label: "H المتفاعلات", min: 10, max: 90, step: 5, v: 70, unit: "وحدة" },
    { k: "p", label: "H النواتج", min: 10, max: 90, step: 5, v: 30, unit: "وحدة" }],
  buttons: [
    { label: "🔥 طارد: HCl + NaOH", on: function (s) { s.r = 75; s.p = 30; s.ex = "hcl"; } },
    { label: "❄ ماصّ: CaCO₃ بالحرارة", on: function (s) { s.r = 25; s.p = 70; s.ex = "caco3"; } }],
  readouts: [
    { label: "ΔH = H(نواتج) − H(متفاعلات)", fn: function (s) { var d = s.p - s.r; return (d > 0 ? "+" : d < 0 ? "−" : "") + SIMS.ar(Math.abs(d)) + " وحدة"; } },
    { label: "نوع التفاعل", fn: function (s) { var d = s.p - s.r; return d < 0 ? "طارد للطاقة" : d > 0 ? "ماصّ للطاقة" : "لا تغيّر في الطاقة"; } },
    { label: "الحرارة في المعادلة", fn: function (s) { var d = s.p - s.r; return d < 0 ? "في جهة النواتج" : d > 0 ? "في جهة المتفاعلات" : "—"; } }],
  tasks: [
    { q: "اجعل التفاعل طارداً للطاقة (ΔH سالبة)", ok: function (s) { return s.seenExo; } },
    { q: "اجعل التفاعل ماصّاً للطاقة (ΔH موجبة)", ok: function (s) { return s.seenEndo; } }],
  draw: function (c, W, H, s, t, api) {
    var d = s.p - s.r; if (d < 0) s.seenExo = true; if (d > 0) s.seenEndo = true;
    var gx = 54, gy = 20, gh = 200, Y = function (h) { return gy + gh - h / 100 * gh; };
    c.strokeStyle = "#5c5030"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx, gy + gh); c.lineTo(W - 10, gy + gh); c.stroke();
    api.text(c, "H", gx - 14, gy + 8, { b: 1, size: 14, ltr: 1, col: "#0a5230" }); api.text(c, "مسار التفاعل", W / 2 + 20, gy + gh + 18, { size: 11, col: "#7a6a40" });
    var yr = Y(s.r), yp = Y(s.p), x1 = gx + 16, x2 = gx + 110, x3 = W - 120, x4 = W - 24;
    c.strokeStyle = "#e8a33d"; c.lineWidth = 5; c.beginPath(); c.moveTo(x1, yr); c.lineTo(x2, yr); c.stroke(); c.strokeStyle = "#4a7fb5"; c.beginPath(); c.moveTo(x3, yp); c.lineTo(x4, yp); c.stroke();
    c.strokeStyle = "#b9ad88"; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x2, yr); c.lineTo(x3, yp); c.stroke(); c.setLineDash([]);
    api.text(c, "المتفاعلات", (x1 + x2) / 2, yr - 12, { size: 12, b: 1, col: "#a8741a" }); api.text(c, "النواتج", (x3 + x4) / 2, yp - 12, { size: 12, b: 1, col: "#2f5f94" });
    if (Math.abs(d) > 0) { var ax = (x2 + x3) / 2 + 10, col = d < 0 ? "#1f9d55" : "#d64545"; c.setLineDash([3, 3]); c.strokeStyle = "#b9ad88"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x2, yr); c.lineTo(ax + 18, yr); c.moveTo(x3, yp); c.lineTo(ax + 18, yp); c.stroke(); c.setLineDash([]); var pul = 1 + .08 * Math.sin(t * 4); api.arrow(c, ax, yr, ax, yp + (d < 0 ? 8 : -8) * 1, col, 4 * pul); api.text(c, "ΔH = " + (d > 0 ? "+" : "−") + SIMS.ar(Math.abs(d)), ax + 12, (yr + yp) / 2, { b: 1, size: 14, col: col, al: "left", ltr: 1 }); }
    api.text(c, d < 0 ? "طارد: يُطلِق طاقة 🔥" : d > 0 ? "ماصّ: يحتاج طاقة ❄" : "", W / 2 + 20, gy + 6, { b: 1, size: 13, col: d < 0 ? "#1f9d55" : "#d64545" });
    if (s.ex) api.text(c, s.ex === "hcl" ? "مثال: تعادل HCl مع NaOH" : "مثال: تحلل CaCO₃ بالحرارة", W / 2 + 20, gy + 26, { size: 11, col: "#7a6a40" });
  }
});
