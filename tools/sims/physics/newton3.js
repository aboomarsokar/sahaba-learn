/* قوانين نيوتن: القانون الثالث — الفعل ورد الفعل */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  SIMS.register("phy_newton3", {
    lesson: "قوانين نيوتن", title: "القانون الثالث: الفعل ورد الفعل",
    goal: "يدفع الطالبان (أ) و(ب) أحدهما الآخر فيبتعدان. غيّر قوة الدفع وكتلتَي الجسمين وقارن القوتين والتسارعين.",
    note: "لكلّ فعلٍ ردّ فعلٍ يساويه في المقدار ويعاكسه في الاتجاه ويؤثران في جسمين مختلفين؛ لكنّ التسارع يختلف بحسب الكتلة.",
    height: 240, anim: true,
    controls: [{ k: "F", label: "قوة الدفع", min: 0, max: 20, step: 1, v: 10, unit: "نيوتن", fmt: function (v) { return N(v, 0); } }, { k: "ma", label: "كتلة (أ)", min: 1, max: 10, step: 1, v: 2, unit: "كغم", fmt: function (v) { return N(v, 0); } }, { k: "mb", label: "كتلة (ب)", min: 1, max: 10, step: 1, v: 5, unit: "كغم", fmt: function (v) { return N(v, 0); } }],
    buttons: [{ label: "↻ ادفع من جديد", on: function (s) { s.t0 = null; } }],
    readouts: [{ label: "القوة على (ب)", fn: function (s) { return N(s.F, 0) + " نيوتن"; } }, { label: "رد الفعل على (أ)", fn: function (s) { return N(s.F, 0) + " نيوتن"; } }, { label: "تسارع (أ)", fn: function (s) { return N(s.F / s.ma, 2) + " م/ث²"; } }, { label: "تسارع (ب)", fn: function (s) { return N(s.F / s.mb, 2) + " م/ث²"; } }],
    tasks: [{ q: "اجعل قوة الدفع ١٥ نيوتن وتأكّد أنّ القوتين متساويتان", ok: function (s) { return s.F === 15; } },
      { q: "اجعل الكتلتين متساويتين فيتساوى التسارعان", ok: function (s) { return s.F > 0 && s.ma === s.mb; } },
      { q: "اجعل (أ) أخفّ من (ب): تسارع (أ) أكبر", ok: function (s) { return s.F > 0 && s.ma < s.mb; } }],
    draw: function (c, W, H, s, t, api) {
      if (s.t0 == null) s.t0 = t; var T = Math.min((t - s.t0) % 4, 2), aa = s.F / s.ma, ab = s.F / s.mb, da = Math.min(.5 * aa * T * T * 6, 110), db = Math.min(.5 * ab * T * T * 6, 110), gy = 140;
      c.fillStyle = "#d8cfae"; c.fillRect(0, gy + 40, W, 8);
      var wa = 30 + s.ma * 3, wb = 30 + s.mb * 3, xa = 175 - wa - da, xb = 185 + db;
      c.fillStyle = "#ffc107"; c.fillRect(xa, gy + 40 - wa, wa, wa); c.fillStyle = "#0a5230"; c.fillRect(xb, gy + 40 - wb, wb, wb);
      api.text(c, "أ", xa + wa / 2, gy + 40 - wa / 2, { size: 16, b: 1 }); api.text(c, "ب", xb + wb / 2, gy + 40 - wb / 2, { size: 16, b: 1, col: "#fff" });
      var L = s.F * 4 + 6, y = 60;
      if (s.F > 0) { api.arrow(c, xb + wb / 2, y, xb + wb / 2 + L, y, "#d64545", 5); api.arrow(c, xa + wa / 2, y, xa + wa / 2 - L, y, "#d64545", 5); }
      api.text(c, "رد الفعل على أ", xa + wa / 2 + 4, y - 16, { size: 12, b: 1, al: "right" }); api.text(c, "الفعل على ب", xb + wb / 2 - 4, y - 16, { size: 12, b: 1, al: "left" });
      api.text(c, "ق = " + N(s.F, 0) + " نيوتن", 180, 22, { size: 14, b: 1, col: "#d64545" });
      api.text(c, "القوتان متساويتان في المقدار ومتعاكستان، وعلى جسمين مختلفين", 180, 224, { size: 12, col: "#5c5030" });
    }
  });
})();
