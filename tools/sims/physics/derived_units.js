/* الكميات الأساسية والمشتقة: ابنِ وحدةً مشتقة من الوحدات الأساسية */
(function () {
  var N = function (x) { return SIMS.ar(String(x)); };
  var SUP = { 2: "²", 3: "³" };
  var KNOWN = {
    "1,0,-1": ["السرعة", "المسافة ÷ الزمن", "م/ث"], "1,0,-2": ["التسارع", "التغير في السرعة ÷ الزمن", "م/ث²"],
    "-3,1,0": ["الكثافة", "الكتلة ÷ الحجم", "كغم/م³"], "1,1,-2": ["القوة (نيوتن)", "الكتلة × التسارع", "نيوتن"],
    "-1,1,-2": ["الضغط (باسكال)", "القوة ÷ المساحة", "نيوتن/م²"], "2,0,0": ["المساحة", "الطول × العرض", ""], "3,0,0": ["الحجم", "الطول × العرض × الارتفاع", ""] };
  var BASE = { "1,0,0": "الطول: المتر", "0,1,0": "الكتلة: الكيلوغرام", "0,0,1": "الزمن: الثانية" };
  function pw(n, e) { return n + (e > 1 ? (SUP[e] || "^" + e) : ""); }
  function unitOf(s) {
    var ps = [["كغم", s.kg], ["م", s.m], ["ث", s.s]], nu = [], de = [];
    ps.forEach(function (p) { if (p[1] > 0) nu.push(pw(p[0], p[1])); else if (p[1] < 0) de.push(pw(p[0], -p[1])); });
    if (!nu.length && !de.length) return "—";
    var a = nu.length ? nu.join("·") : "١", b = de.length > 1 ? "(" + de.join("·") + ")" : de.join("");
    return a + (b ? "/" + b : "");
  }
  SIMS.register("phy_derived_units", {
    lesson: "الكميات الأساسية والمشتقة", title: "باني الوحدات المشتقة",
    goal: "اختر قوة المتر والكيلوغرام والثانية (موجبة أو سالبة) لتتكوّن وحدةٌ مشتقة من الوحدات الأساسية.",
    note: "الكمية المشتقة تُشتق وحدتها من العلاقة الفيزيائية التي تعرّفها: القوة كغم·م/ث² (نيوتن)، والضغط نيوتن/م² (باسكال).",
    height: 240,
    controls: [{ k: "m", label: "أُسّ المتر (م)", min: -3, max: 3, step: 1, v: 1, fmt: N }, { k: "kg", label: "أُسّ الكيلوغرام", min: -3, max: 3, step: 1, v: 0, fmt: N }, { k: "s", label: "أُسّ الثانية (ث)", min: -3, max: 3, step: 1, v: -1, fmt: N }],
    readouts: [{ label: "الوحدة الناتجة", fn: function (s) { return unitOf(s); } }, { label: "الكمية", fn: function (s) { var k = [s.m, s.kg, s.s].join(","); return KNOWN[k] ? KNOWN[k][0] : BASE[k] ? "أساسية" : "مشتقة أخرى"; } }],
    tasks: [{ q: "ابنِ وحدة القوة: كغم·م/ث² (نيوتن)", ok: function (s) { return s.m === 1 && s.kg === 1 && s.s === -2; } },
      { q: "ابنِ وحدة الكثافة: كغم/م³", ok: function (s) { return s.m === -3 && s.kg === 1 && s.s === 0; } },
      { q: "ابنِ وحدة الضغط (باسكال = نيوتن/م²)", ok: function (s) { return s.m === -1 && s.kg === 1 && s.s === -2; } }],
    draw: function (c, W, H, s, t, api) {
      var k = [s.m, s.kg, s.s].join(","), kn = KNOWN[k], nm = [["م", s.m], ["كغم", s.kg], ["ث", s.s]];
      for (var i = 0; i < 3; i++) { var x = 244 - i * 114, on = nm[i][1] !== 0; c.fillStyle = on ? "#fff3c4" : "#fffdf0"; c.strokeStyle = on ? "#ffc107" : "#e9dfc8"; c.lineWidth = 2; c.fillRect(x, 14, 102, 56); c.strokeRect(x, 14, 102, 56);
        api.text(c, nm[i][0], x + 51, 34, { size: 20, b: 1, col: "#0a5230" }); api.text(c, "الأُس: " + N(nm[i][1]), x + 51, 58, { size: 13, col: "#5c5030" }); }
      api.text(c, unitOf(s), 180, 112, { size: 28, b: 1, col: "#00a152" });
      var nameTxt = kn ? kn[0] : BASE[k] ? "وحدة أساسية — " + BASE[k] : (nm[0][1] || nm[1][1] || nm[2][1]) ? "كمية مشتقة" : "اختر الأُسس";
      api.text(c, nameTxt, 180, 152, { size: 18, b: 1 });
      if (kn) { api.text(c, "العلاقة: " + kn[1], 180, 184, { size: 14, col: "#5c5030" }); if (kn[2] && kn[2] !== unitOf(s)) api.text(c, "أي: " + kn[2], 180, 208, { size: 14, col: "#0a5230", b: 1 }); }
      else if (BASE[k]) api.text(c, "لا تُشتق من غيرها", 180, 184, { size: 14, col: "#5c5030" });
    }
  });
})();
