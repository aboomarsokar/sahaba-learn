/* أدوات القياس: الورنية (دقة ٠٫٠١ سم) */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 2 : d))); };
  function parts(s) { var L = s.v / 10, mm = Math.floor(L + 1e-9), n = s.v % 10; return { mm: mm, n: n, main: mm / 10, read: mm / 10 + n * 0.01 }; }
  SIMS.register("phy_vernier", {
    lesson: "أدوات القياس: الورنية والميكرومتر", title: "الورنية: اقرأ القياس",
    goal: "حرّك الفكّ المتحرك. اقرأ التدريج الرئيسي (بالسم)، ثم ابحث عن خط الورنية المنطبق على خطٍّ من التدريج الرئيسي.",
    note: "القراءة النهائية = قراءة التدريج الرئيسي + (رقم الخط المنطبق × دقة الورنية ٠٫٠١ سم).",
    height: 240,
    controls: [{ k: "v", label: "فتحة الفكّين", min: 100, max: 600, step: 1, v: 100, fmt: function (v) { return N(v / 100, 2) + " سم"; } }],
    readouts: [{ label: "التدريج الرئيسي", fn: function (s) { return N(parts(s).main, 1) + " سم"; } }, { label: "الخط المنطبق", fn: function (s) { return N(parts(s).n, 0); } },
      { label: "القراءة النهائية", fn: function (s) { return N(parts(s).read, 2) + " سم"; } }],
    tasks: [{ q: "اجعل القراءة النهائية ٢٫٤٢ سم", ok: function (s) { return s.v === 242; } },
      { q: "ابحث عن قراءةٍ ينطبق فيها الخط رقم ٥", ok: function (s) { return s.v % 10 === 5; } }],
    draw: function (c, W, H, s, t, api) {
      var p = parts(s), L = s.v / 10, w0 = Math.floor(L) - 1, X = function (mm) { return 20 + (mm - w0) * 20; };
      api.text(c, "التدريج الرئيسي (ثابت)", 180, 14, { size: 12, col: "#7a6a40" });
      c.fillStyle = "#e8e0c4"; c.fillRect(8, 24, 344, 56); c.strokeStyle = "#7a6a40"; c.strokeRect(8, 24, 344, 56);
      c.strokeStyle = "#1b2b22"; c.fillStyle = "#1b2b22"; c.lineWidth = 1.5;
      for (var m = w0; m <= w0 + 17; m++) { var x = X(m); if (x < 8 || x > 352) continue; var cm = m % 10 === 0; c.beginPath(); c.moveTo(x, 80); c.lineTo(x, cm ? 50 : 62); c.stroke(); if (cm) api.text(c, N(m / 10, 0), x, 40, { size: 13, b: 1 }); }
      var vx = X(L); c.fillStyle = "#cfe8d6"; c.fillRect(vx, 80, 220, 58); c.strokeStyle = "#0a5230"; c.lineWidth = 2; c.strokeRect(vx, 80, 220, 58);
      api.text(c, "الورنية (متحركة)", Math.min(300, vx + 110), 150, { size: 12, col: "#0a5230" });
      for (var i = 0; i <= 10; i++) { var x2 = vx + i * 18, hit = i === p.n; c.strokeStyle = hit ? "#d64545" : "#1b2b22"; c.lineWidth = hit ? 3 : 1.5; c.beginPath(); c.moveTo(x2, 80); c.lineTo(x2, hit ? 126 : 112); c.stroke();
        if (x2 < 352) api.text(c, N(i, 0), x2, hit ? 135 : 123, { size: hit ? 14 : 11, b: hit, col: hit ? "#d64545" : "#1b2b22" }); }
      c.strokeStyle = "#d64545"; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(X(Math.floor(L)), 62); c.lineTo(X(Math.floor(L)), 80); c.stroke(); c.setLineDash([]);
      var mx = X(p.mm); c.fillStyle = "#ffc107"; c.beginPath(); c.arc(mx, 56, 5, 0, 7); c.fill();
      api.text(c, "رئيسي = " + N(p.main, 1) + " سم", 90, 185, { size: 15, b: 1 });
      api.text(c, "+ " + N(p.n, 0) + " × ٠٫٠١ = " + N(p.n * 0.01, 2) + " سم", 250, 185, { size: 15, b: 1 });
      api.text(c, "القراءة = " + N(p.read, 2) + " سم", 180, 218, { size: 20, b: 1, col: "#00a152" });
    }
  });
})();
