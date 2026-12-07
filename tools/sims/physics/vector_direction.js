/* تمثيل المتجه والاتجاهات: مقياس رسم ونقطة إسناد */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var DN = ["شرق", "شمال شرقي", "شمال", "شمال غربي", "غرب", "جنوب غربي", "جنوب", "جنوب شرقي"];
  SIMS.register("phy_vector_direction", {
    lesson: "تمثيل المتجه والاتجاهات", title: "ارسم المتجه بمقياس رسم",
    goal: "اختر مقدار الكمية المتجهة واتجاهها؛ يمثّلها سهمٌ يبدأ من نقطة الإسناد، وطوله يُقاس بمقياس رسم: ١ سم تمثل ١٠ م.",
    note: "طول السهم يمثّل المقدار بمقياس رسم مناسب، واتجاه السهم يمثّل الاتجاه، وذيل المتجه نقطة البداية ورأسه نقطة النهاية.",
    height: 250,
    controls: [{ k: "M", label: "المقدار", min: 10, max: 90, step: 10, v: 50, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "d", label: "الاتجاه", min: 0, max: 7, step: 1, v: 0, fmt: function (v) { return DN[v]; } }],
    readouts: [{ label: "طول السهم على الورقة", fn: function (s) { return N(s.M / 10, 0) + " سم"; } }, { label: "الاتجاه", fn: function (s) { return DN[s.d]; } }, { label: "الزاوية عن الشرق", fn: function (s) { return N(s.d * 45, 0) + "°"; } }],
    tasks: [{ q: "مثّل ٦٠ م باتجاه الشمال", ok: function (s) { return s.M === 60 && s.d === 2; } },
      { q: "مثّل ٣٠ م باتجاه الجنوب الغربي", ok: function (s) { return s.M === 30 && s.d === 5; } }],
    draw: function (c, W, H, s, t, api) {
      var ox = 180, oy = 120; api.grid(c, W, H, 20);
      c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(20, oy); c.lineTo(340, oy); c.moveTo(ox, 12); c.lineTo(ox, 228); c.stroke();
      api.text(c, "شمال", ox, 10, { size: 12, b: 1 }); api.text(c, "جنوب", ox, 232, { size: 12, b: 1 }); api.text(c, "شرق", 340, oy - 10, { size: 12, b: 1 }); api.text(c, "غرب", 20, oy - 10, { size: 12, b: 1 });
      var a = s.d * Math.PI / 4, L = s.M * 1.0, x2 = ox + L * Math.cos(a), y2 = oy - L * Math.sin(a);
      api.arrow(c, ox, oy, x2, y2, "#d64545", 4);
      c.fillStyle = "#0a5230"; c.beginPath(); c.arc(ox, oy, 6, 0, 7); c.fill();
      api.text(c, "ذيل (٠،٠)", ox + 8, oy + 16, { size: 11, al: "left" }); api.text(c, "رأس", x2 + 18 * Math.cos(a) + (Math.cos(a) < -.1 ? -6 : 0), y2 - 18 * Math.sin(a), { size: 11, b: 1 });
      api.text(c, N(s.M, 0) + " م " + DN[s.d], 66, 232, { size: 14, b: 1, col: "#0a5230" });
      c.fillStyle = "#0a5230"; c.fillRect(250, 222, 50, 4); c.fillRect(250, 218, 2, 12); c.fillRect(298, 218, 2, 12); api.text(c, "٥٠ م = ٥ سم", 275, 211, { size: 11 });
    }
  });
})();
