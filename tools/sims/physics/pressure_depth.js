/* الموائع السكونية: ضغط السائل ض = ث × ل × جـ */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var LQ = [{ n: "زيت", r: 800, c: "#e8c860" }, { n: "ماء", r: 1000, c: "#8ec9ee" }, { n: "زئبق", r: 13600, c: "#b8bcc4" }];
  function P(s) { return LQ[s.q].r * 10 * s.h + (s.atm ? 101300 : 0); }
  SIMS.register("phy_pressure_depth", {
    lesson: "الموائع السكونية", title: "ضغط السائل يزداد مع العمق",
    goal: "غُص بالمجسّ في السائل: غيّر العمق ونوع السائل وشكل الوعاء، وراقب قراءة الضغط (جـ = ١٠ م/ث²).",
    note: "ض = ث × ل × جـ: يعتمد الضغط على العمق والكثافة وتسارع الجاذبية، ولا يعتمد على شكل الوعاء.",
    height: 250,
    controls: [{ k: "h", label: "العمق ل", min: 0, max: 10, step: 0.5, v: 2, unit: "م", fmt: function (v) { return N(v, 1); } }, { k: "q", label: "السائل", min: 0, max: 2, step: 1, v: 1, fmt: function (v) { return LQ[v].n; } }],
    toggles: [{ k: "wide", label: "وعاء واسع (شكل مختلف)", v: false }, { k: "atm", label: "أضف الضغط الجوي (١٫٠١٣ × ١٠⁵ باسكال)", v: false }],
    readouts: [{ label: "الكثافة ث", fn: function (s) { return N(LQ[s.q].r, 0) + " كغم/م³"; } }, { label: "الضغط ض", fn: function (s) { return N(P(s), 0) + " باسكال"; } }],
    tasks: [{ q: "ماء على عمق ٥ م: ض = ٥٠٠٠٠ باسكال", ok: function (s) { return s.q === 1 && s.h === 5 && !s.atm; } },
      { q: "بدّل شكل الوعاء ولاحظ أن الضغط لا يتغير", ok: function (s) { return s.wide; } },
      { q: "زئبق على عمق ١ م", ok: function (s) { return s.q === 2 && s.h === 1 && !s.atm; } }],
    draw: function (c, W, H, s, t, api) {
      var q = LQ[s.q], x0 = s.wide ? 20 : 70, x1 = s.wide ? 250 : 170, top = 40, bot = 220, py = top + (bot - top) * s.h / 10;
      c.fillStyle = q.c; c.globalAlpha = .75; c.fillRect(x0, top, x1 - x0, bot - top); c.globalAlpha = 1; c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, top - 14); c.lineTo(x0, bot); c.lineTo(x1, bot); c.lineTo(x1, top - 14); c.stroke();
      var px = (x0 + x1) / 2; c.strokeStyle = "#333"; c.lineWidth = 2; c.beginPath(); c.moveTo(px, top - 14); c.lineTo(px, py); c.stroke(); c.fillStyle = "#d64545"; c.beginPath(); c.arc(px, py, 7, 0, 7); c.fill();
      var L = 8 + P(s) / 1.36e6 * 40 + Math.min(1, s.h / 10) * 6; for (var a = 0; a < 8; a++) { var an = a * Math.PI / 4; api.arrow(c, px + Math.cos(an) * (L + 14), py + Math.sin(an) * (L + 14), px + Math.cos(an) * 9, py + Math.sin(an) * 9, "#0a5230", 2); }
      c.strokeStyle = "#0a5230"; c.lineWidth = 1.5; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(x1 + 6, top); c.lineTo(x1 + 6, py); c.stroke(); c.setLineDash([]); api.text(c, "ل = " + N(s.h, 1) + " م", x1 + 8, (top + py) / 2, { size: 12, b: 1, al: "left" });
      var gx = 275, gy = 60; c.fillStyle = "#fffdf0"; c.strokeStyle = "#0a5230"; c.lineWidth = 2; c.fillRect(gx, gy, 70, 120); c.strokeRect(gx, gy, 70, 120);
      var fr = Math.min(1, P(s) / (1.36e6 + 101300)); c.fillStyle = "#ffc107"; c.fillRect(gx + 10, gy + 110 - 100 * fr, 50, 100 * fr); api.text(c, "الضغط", gx + 35, gy - 10, { size: 12, b: 1 }); api.text(c, N(P(s) / 1000, 0) + " ك.باسكال", gx + 35, gy + 136, { size: 11, b: 1 });
    }
  });
})();
