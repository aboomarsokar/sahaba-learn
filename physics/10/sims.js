/* archimedes.js */
/* الموائع السكونية: قاعدة أرخميدس — الطفو والانغمار */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var V = 0.001;
  function info(s) { var w = s.ro * V * 10, st = s.ro > s.rl ? 0 : s.ro === s.rl ? 1 : 2, fb = st === 2 ? w : s.rl * V * 10, f = st === 2 ? 0 : 1; return { w: w, st: st, fb: fb, app: st === 2 ? 0 : w - fb }; }
  var ST = ["ينغمر", "يعلق", "يطفو"];
  SIMS.register("phy_archimedes", {
    lesson: "الموائع السكونية", title: "قاعدة أرخميدس: الطفو والانغمار",
    goal: "جسمٌ حجمه ١ لتر (٠٫٠٠١ م³). غيّر كثافة الجسم وكثافة السائل، وراقب قوة الطفو والوزن الظاهري وحالة الجسم.",
    note: "قوة الطفو = وزن المائع المزاح. ينغمر الجسم إذا كانت كثافته أكبر من كثافة السائل، ويعلق إذا تساوتا، ويطفو إذا كانت أقل.",
    height: 250,
    controls: [{ k: "ro", label: "كثافة الجسم", min: 200, max: 3000, step: 100, v: 2000, unit: "كغم/م³", fmt: function (v) { return N(v, 0); } }, { k: "rl", label: "كثافة السائل", min: 800, max: 1400, step: 200, v: 1000, unit: "كغم/م³", fmt: function (v) { return N(v, 0); } }],
    readouts: [{ label: "وزن الجسم", fn: function (s) { return N(info(s).w, 1) + " نيوتن"; } }, { label: "قوة الطفو", fn: function (s) { return N(info(s).fb, 1) + " نيوتن"; } }, { label: "الوزن الظاهري", fn: function (s) { return N(info(s).app, 1) + " نيوتن"; } }, { label: "الحالة", fn: function (s) { return ST[info(s).st]; } }],
    tasks: [{ q: "اجعل كثافة الجسم أقل من السائل فيطفو", ok: function (s) { return s.ro < s.rl; } },
      { q: "اجعل الكثافتين متساويتين فيعلق الجسم", ok: function (s) { return s.ro === s.rl; } },
      { q: "اجعل كثافة الجسم أكبر فينغمر", ok: function (s) { return s.ro > s.rl; } }],
    draw: function (c, W, H, s, t, api) {
      var q = info(s), tx = 40, ty = 70, tw = 160, th = 160, top = ty + 20; c.fillStyle = "#8ec9ee"; c.globalAlpha = .6; c.fillRect(tx, top, tw, ty + th - top); c.globalAlpha = 1;
      c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty + th); c.lineTo(tx + tw, ty + th); c.lineTo(tx + tw, ty); c.stroke();
      var sz = 44, cy, sub = q.st === 2 ? s.ro / s.rl : 1; if (q.st === 0) cy = ty + th - sz; else if (q.st === 1) cy = (top + ty + th) / 2 - sz / 2; else cy = top - sz * (1 - sub);
      c.fillStyle = "#0a5230"; c.fillRect(tx + tw / 2 - sz / 2, cy, sz, sz); api.text(c, ST[q.st], tx + tw / 2, cy + sz / 2, { size: 12, b: 1, col: "#fff" });
      c.strokeStyle = "#1b2b22"; c.lineWidth = 1; c.beginPath(); c.moveTo(tx, top); c.lineTo(tx + tw, top); c.stroke();
      api.arrow(c, 260, 150, 260, 150 - q.fb * 2.2 - 6, "#00a152", 4); api.text(c, "الطفو", 260, 166, { size: 12, b: 1, col: "#00a152" });
      api.arrow(c, 312, 100, 312, 100 + q.w * 2.2 + 6, "#d64545", 4); api.text(c, "الوزن", 312, 88, { size: 12, b: 1, col: "#d64545" });
      api.text(c, "الطفو = وزن المائع المزاح", 270, 40, { size: 12, b: 1 }); api.text(c, "الحالة: " + ST[q.st], 270, 62, { size: 15, b: 1, col: "#0a5230" });
    }
  });
})();

/* derived_units.js */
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

/* free_fall.js */
/* وصف الحركة: السقوط الحر — جميع الأجسام تسقط بالتسارع نفسه */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  function g(s) { return s.g98 ? 9.8 : 10; }
  SIMS.register("phy_free_fall", {
    lesson: "وصف الحركة", title: "السقوط الحر: كرتان بكتلتين مختلفتين",
    goal: "تُسقَط كرتان معاً من الارتفاع نفسه (مقاومة الهواء مهملة). غيّر كتلة الكرة الثانية والارتفاع وراقب زمن السقوط.",
    note: "التسارع ثابت = جـ لكلّ الأجسام بغضّ النظر عن كتلتها، فتصلان الأرض معاً؛ والزمن = √(٢ف ÷ جـ).",
    height: 250, anim: true,
    controls: [{ k: "h", label: "ارتفاع الإسقاط", min: 5, max: 80, step: 5, v: 20, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "m", label: "كتلة الكرة الثانية", min: 1, max: 10, step: 1, v: 1, unit: "كغم", fmt: function (v) { return N(v, 0); } }],
    toggles: [{ k: "g98", label: "استخدم جـ = ٩٫٨ (بدل ١٠)", v: false }],
    readouts: [{ label: "زمن السقوط", fn: function (s) { return N(Math.sqrt(2 * s.h / g(s)), 2) + " ث"; } }, { label: "السرعة عند الأرض", fn: function (s) { return N(Math.sqrt(2 * g(s) * s.h), 1) + " م/ث"; } }, { label: "التسارع", fn: function (s) { return N(g(s), 1) + " م/ث²"; } }],
    tasks: [{ q: "اجعل الارتفاع ٤٥ م (زمن السقوط ٣ ث عند جـ = ١٠)", ok: function (s) { return s.h === 45 && !s.g98; } },
      { q: "اجعل كتلة الكرة الثانية ٥ كغم أو أكثر وتأكّد أنهما تصلان معاً", ok: function (s) { return s.m >= 5; } }],
    draw: function (c, W, H, s, t, api) {
      var G = g(s), T = Math.sqrt(2 * s.h / G), per = T + 1.2, tt = Math.min(t % per, T), y = .5 * G * tt * tt, top = 30, bot = 205, py = top + (bot - top) * y / s.h;
      c.fillStyle = "#d8cfae"; c.fillRect(0, bot + 14, W, 8); c.fillStyle = "#cfe8d6"; c.fillRect(0, top - 16, 360, 6);
      c.strokeStyle = "#e9dfc8"; for (var i = 0; i <= 4; i++) { var yy = top + (bot - top) * i / 4; c.beginPath(); c.moveTo(0, yy); c.lineTo(360, yy); c.stroke(); api.text(c, N(s.h * i / 4, 0) + " م", 330, yy - 8, { size: 10, col: "#7a6a40" }); }
      var r2 = 8 + s.m * 1.3; c.fillStyle = "#ffc107"; c.beginPath(); c.arc(120, py, 9, 0, 7); c.fill(); c.fillStyle = "#0a5230"; c.beginPath(); c.arc(240, py, r2, 0, 7); c.fill();
      api.text(c, "١ كغم", 120, 12, { size: 12, b: 1 }); api.text(c, N(s.m, 0) + " كغم", 240, 12, { size: 12, b: 1 });
      api.text(c, "ز = " + N(tt, 2) + " ث", 180, 120, { size: 15, b: 1, col: "#0a5230" });
      if (tt >= T) api.text(c, "وصلتا معاً", 180, bot - 6, { size: 14, b: 1, col: "#d64545" });
    }
  });
})();

/* micrometer.js */
/* أدوات القياس: الميكرومتر (دقة ٠٫٠١ ملم) */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 2 : d))); };
  function parts(s) { var half = Math.floor(s.v / 50 + 1e-9), fixed = half * 0.5, circ = s.v - half * 50; return { fixed: fixed, circ: circ, read: fixed + circ * 0.01 }; }
  SIMS.register("phy_micrometer", {
    lesson: "أدوات القياس: الورنية والميكرومتر", title: "الميكرومتر: سمك ورقة أو قطر سلك",
    goal: "أدر الأسطوانة: كلّ دورةٍ كاملة تحرّكها نصف ملّيمتر. اقرأ التدريج الثابت ثم التدريج الدائري.",
    note: "القراءة النهائية = قراءة التدريج الثابت + (قراءة التدريج الدائري × دقة الميكرومتر ٠٫٠١ ملم).",
    height: 250,
    controls: [{ k: "v", label: "فتحة الميكرومتر", min: 0, max: 600, step: 1, v: 113, fmt: function (v) { return N(v / 100, 2) + " ملم"; } }],
    readouts: [{ label: "التدريج الثابت", fn: function (s) { return N(parts(s).fixed, 1) + " ملم"; } }, { label: "التدريج الدائري", fn: function (s) { return N(parts(s).circ, 0); } },
      { label: "القراءة النهائية", fn: function (s) { return N(parts(s).read, 2) + " ملم"; } }],
    tasks: [{ q: "اجعل القراءة ٢٫٣٧ ملم", ok: function (s) { return s.v === 237; } },
      { q: "اجعل القراءة ٤٫٢٥ ملم", ok: function (s) { return s.v === 425; } }],
    draw: function (c, W, H, s, t, api) {
      var p = parts(s), L = s.v / 100, sc = 44, x0 = 18, edge = x0 + L * sc, y = 70;
      api.text(c, "التدريج الثابت (ملم)", 180, 12, { size: 12, col: "#7a6a40" });
      c.fillStyle = "#e8e0c4"; c.fillRect(8, 20, 344, 52); c.strokeStyle = "#7a6a40"; c.lineWidth = 1; c.strokeRect(8, 20, 344, 52);
      c.strokeStyle = "#1b2b22"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(8, y - 12); c.lineTo(352, y - 12); c.stroke();
      for (var m = 0; m <= 7; m++) { var x = x0 + m * sc; c.beginPath(); c.moveTo(x, y - 12); c.lineTo(x, y - 34); c.stroke(); api.text(c, N(m, 0), x, 28, { size: 12, b: 1 });
        var xh = x + sc / 2; c.beginPath(); c.moveTo(xh, y - 12); c.lineTo(xh, y - 2); c.stroke(); }
      c.fillStyle = "#cfe8d6"; c.strokeStyle = "#0a5230"; c.lineWidth = 2; c.fillRect(edge, 76, 360 - edge + 4, 44); c.strokeRect(edge, 76, 360 - edge + 4, 44);
      var tx = x0 + p.fixed * sc; c.fillStyle = "#d64545"; c.beginPath(); c.arc(tx, y - 12, 4, 0, 7); c.fill();
      api.text(c, "الأسطوانة الدائرية", Math.min(300, edge + 70), 98, { size: 12, col: "#0a5230" });
      var by = 142, cy0 = by + 38; api.text(c, "التدريج الدائري (٥٠ قسماً × ٠٫٠١ ملم)", 180, 130, { size: 12, col: "#7a6a40" });
      c.fillStyle = "#cfe8d6"; c.fillRect(60, by, 240, 76); c.strokeStyle = "#0a5230"; c.lineWidth = 2; c.strokeRect(60, by, 240, 76);
      var cx = 180; c.strokeStyle = "#1b2b22"; c.lineWidth = 1.2;
      for (var d = -2; d <= 2; d++) { var q = ((p.circ + d) % 50 + 50) % 50, yy = cy0 - d * 14; c.beginPath(); c.moveTo(cx - 70, yy); c.lineTo(cx - 40, yy); c.stroke(); if (d !== 0) api.text(c, N(q, 0), cx - 20, yy, { size: 11, col: "#5c5030", ltr: 1 }); }
      c.strokeStyle = "#d64545"; c.lineWidth = 3; c.beginPath(); c.moveTo(70, cy0); c.lineTo(290, cy0); c.stroke();
      api.text(c, N(p.circ, 0), cx + 20, cy0 - 1, { size: 22, b: 1, col: "#d64545", ltr: 1 });
      api.text(c, N(p.fixed, 1) + " + " + N(p.circ, 0) + " × ٠٫٠١ = " + N(p.read, 2) + " ملم", 180, 238, { size: 16, b: 1, col: "#00a152" });
    }
  });
})();

/* motion_cart.js */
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

/* motion_graphs.js */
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

/* newton1.js */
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

/* newton2.js */
/* قوانين نيوتن: القانون الثاني ق = ك × ت */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  SIMS.register("phy_newton2", {
    lesson: "قوانين نيوتن", title: "القانون الثاني: ق = ك × ت",
    goal: "تدفع قوةٌ عربةً على سطحٍ أملس. غيّر القوة والكتلة وقارن التسارع.",
    note: "التسارع يتناسب طردياً مع محصلة القوة وعكسياً مع الكتلة (ت = ق ÷ ك)، وباتجاه المحصلة.",
    height: 240, anim: true,
    controls: [{ k: "F", label: "محصلة القوة ق", min: 0, max: 20, step: 1, v: 10, unit: "نيوتن", fmt: function (v) { return N(v, 0); } }, { k: "m", label: "الكتلة ك", min: 1, max: 10, step: 1, v: 2, unit: "كغم", fmt: function (v) { return N(v, 0); } }],
    buttons: [{ label: "↻ ابدأ من جديد", on: function (s) { s.t0 = null; } }],
    readouts: [{ label: "التسارع ت = ق ÷ ك", fn: function (s) { return N(s.F / s.m, 2) + " م/ث²"; } }, { label: "السرعة", fn: function (s) { return N(s.F / s.m * (s.t || 0), 1) + " م/ث"; } }, { label: "الإزاحة", fn: function (s) { return N(.5 * s.F / s.m * (s.t || 0) * (s.t || 0), 1) + " م"; } }],
    tasks: [{ q: "اجعل ق = ٢٠ نيوتن وك = ٥ كغم (ت = ٤)", ok: function (s) { return s.F === 20 && s.m === 5; } },
      { q: "اجعل التسارع ٥ م/ث² بقيمتين غير صفريتين", ok: function (s) { return s.F > 0 && s.F / s.m === 5; } },
      { q: "ثبّت ق = ٦ نيوتن واجعل التسارع أقل من ١ بزيادة الكتلة", ok: function (s) { return s.F === 6 && s.F / s.m < 1; } }],
    draw: function (c, W, H, s, t, api) {
      if (s.t0 == null) s.t0 = t; var T = Math.min((t - s.t0) % 5, 3), a = s.F / s.m; s.t = T; var x = .5 * a * T * T, gy = 150;
      c.fillStyle = "#d8cfae"; c.fillRect(0, gy + 30, W, 8); var off = (x * 5) % 40; c.fillStyle = "#7a6a40"; for (var X = -off; X < W; X += 40) if (X >= 0) c.fillRect(X, gy + 38, 3, 8);
      var sz = 34 + s.m * 3; c.fillStyle = "#0a5230"; c.fillRect(160 - sz / 2, gy + 24 - sz, sz, sz); api.text(c, N(s.m, 0) + " كغم", 160, gy + 24 - sz / 2, { size: 12, b: 1, col: "#fff" });
      c.fillStyle = "#333"; c.beginPath(); c.arc(160 - sz / 2 + 8, gy + 28, 6, 0, 7); c.arc(160 + sz / 2 - 8, gy + 28, 6, 0, 7); c.fill();
      if (s.F > 0) api.arrow(c, 160 - sz / 2 - s.F * 5 - 6, gy + 12 - sz / 2, 160 - sz / 2 - 6, gy + 12 - sz / 2, "#d64545", 5);
      if (a > 0) api.arrow(c, 160 + sz / 2 + 8, gy - sz / 2 - 6, 160 + sz / 2 + 8 + a * 6, gy - sz / 2 - 6, "#ffc107", 5);
      api.text(c, "ق = " + N(s.F, 0) + " نيوتن", 70, 30, { size: 14, b: 1, col: "#d64545" }); api.text(c, "ت = " + N(a, 2) + " م/ث²", 280, 30, { size: 14, b: 1, col: "#0a5230" });
      api.text(c, "السهم الأحمر: القوة — الأصفر: التسارع", 180, 224, { size: 11, col: "#7a6a40" });
    }
  });
})();

/* newton3.js */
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

/* pascal_press.js */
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

/* prefix_convert.js */
/* البادئات والتحويل بين الوحدات: قيمة × 10^أُس = القيمة بالمتر */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 2 : d))); };
  var SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function sup(n) { return String(n).replace(/[-\d]/g, function (c) { return SUP[c]; }); }
  var P = [{ n: "نانو", sy: "n", e: -9 }, { n: "مايكرو", sy: "μ", e: -6 }, { n: "ملي", sy: "m", e: -3 }, { n: "سنتي", sy: "c", e: -2 }, { n: "ديسي", sy: "d", e: -1 },
    { n: "", sy: "—", e: 0 }, { n: "كيلو", sy: "k", e: 3 }, { n: "ميغا", sy: "M", e: 6 }, { n: "غيغا", sy: "G", e: 9 }];
  function big(x) { var a = Math.abs(x); if (x === 0) return "٠"; if (a >= 1e-3 && a < 1e9) return SIMS.ar(String(+x.toPrecision(8)));
    var e = Math.floor(Math.log10(a) + 1e-9), m = +(x / Math.pow(10, e)).toPrecision(4); return SIMS.ar(m + " × 10" + sup(e)).replace(/10/, "١٠"); }
  function unit(p) { return p.n ? p.n + "متر" : "متر"; }
  SIMS.register("phy_prefix_convert", {
    lesson: "البادئات والتحويل بين الوحدات", title: "محوّل البادئات إلى المتر",
    goal: "اختر قيمةً وبادئةً، ثم راقب كيف نضرب في قيمة البادئة لنصل إلى الوحدة الأساسية (المتر).",
    note: "عند التحويل إلى النظام الدولي نضرب في قيمة البادئة: كيلو ١٠³ وملي ١٠⁻³ ونانو ١٠⁻⁹.",
    height: 240,
    controls: [{ k: "val", label: "القيمة", min: 5, max: 1000, step: 5, v: 5, fmt: function (v) { return N(v, 0); } },
      { k: "pi", label: "البادئة", min: 0, max: 8, step: 1, v: 6, fmt: function (v) { return P[v].n || "بلا بادئة"; } }],
    readouts: [{ label: "القيمة بالمتر", fn: function (s) { return big(s.val * Math.pow(10, P[s.pi].e)) + " م"; } },
      { label: "قيمة البادئة", fn: function (s) { return "10" + sup(P[s.pi].e); } }],
    tasks: [{ q: "حوّل ٥ كيلومتر إلى متر (٥٠٠٠ م)", ok: function (s) { return s.val === 5 && s.pi === 6; } },
      { q: "حوّل ٦٠٠ ملّيمتر إلى متر (٠٫٦ م)", ok: function (s) { return s.val === 600 && s.pi === 2; } },
      { q: "حوّل ٥٠ نانومتر إلى متر", ok: function (s) { return s.val === 50 && s.pi === 0; } }],
    draw: function (c, W, H, s, t, api) {
      var p = P[s.pi], r = s.val * Math.pow(10, p.e);
      api.text(c, N(s.val, 0) + " " + unit(p), 180, 24, { size: 22, b: 1, col: "#0a5230" });
      api.text(c, "= " + N(s.val, 0) + " × ١٠" + sup(p.e).replace(/\d/g, function (d) { return d; }) + " م", 180, 62, { size: 18, ltr: 0 });
      api.text(c, "= " + big(r) + " م", 180, 100, { size: 22, b: 1, col: "#00a152" });
      api.text(c, "نضرب في قيمة البادئة للوصول إلى المتر", 180, 128, { size: 12, col: "#7a6a40" });
      for (var i = 0; i < P.length; i++) { var x = 12 + i * 37, on = i === s.pi;
        c.fillStyle = on ? "#ffc107" : "#fffdf0"; c.strokeStyle = on ? "#0a5230" : "#e9dfc8"; c.lineWidth = on ? 3 : 2; c.fillRect(x, 150, 34, 50); c.strokeRect(x, 150, 34, 50);
        api.text(c, P[i].sy, x + 17, 168, { size: 16, b: 1, ltr: 1, col: "#0a5230" }); api.text(c, "10" + sup(P[i].e), x + 17, 188, { size: 11, ltr: 1, col: "#5c5030" }); }
      api.text(c, "← أصغر", 40, 218, { size: 11, col: "#7a6a40" }); api.text(c, "أكبر →", 320, 218, { size: 11, col: "#7a6a40" });
    }
  });
})();

/* pressure_depth.js */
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

/* scalar_vector.js */
/* الكميات القياسية والمتجهة: المسافة (قياسية) مقابل الإزاحة (متجهة) */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  function calc(s) { var dx = s.a - s.c, dy = s.b, d = s.a + s.b + s.c, disp = Math.hypot(dx, dy); return { dx: dx, dy: dy, d: d, disp: disp }; }
  function dirName(dx, dy) { if (!dx && !dy) return "لا اتجاه"; var a = Math.atan2(dy, dx) * 180 / Math.PI, n = ["شرق", "شمال شرقي", "شمال", "شمال غربي", "غرب", "جنوب غربي", "جنوب", "جنوب شرقي"]; var i = Math.round(((a + 360) % 360) / 45) % 8; return Math.abs(a - 45 * Math.round(a / 45)) < 1 ? n[i] : "بين " + n[Math.floor(((a + 360) % 360) / 45) % 8] + " و" + n[(Math.floor(((a + 360) % 360) / 45) + 1) % 8]; }
  SIMS.register("phy_scalar_vector", {
    lesson: "الكميات القياسية والمتجهة", title: "المسافة والإزاحة على مسارٍ متعرّج",
    goal: "يتحرك الجسم شرقاً ثم شمالاً ثم غرباً. قارن طول المسار (المسافة) بالسهم المستقيم من البداية إلى النهاية (الإزاحة).",
    note: "المسافة كميةٌ قياسية (مقدار + وحدة)، والإزاحة كميةٌ متجهة (مقدار + وحدة + اتجاه)، ولا تزيد الإزاحة على المسافة أبداً.",
    height: 240,
    controls: [{ k: "a", label: "شرقاً", min: 0, max: 8, step: 1, v: 3, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "b", label: "شمالاً", min: 0, max: 8, step: 1, v: 4, unit: "م", fmt: function (v) { return N(v, 0); } }, { k: "c", label: "غرباً", min: 0, max: 8, step: 1, v: 0, unit: "م", fmt: function (v) { return N(v, 0); } }],
    toggles: [{ k: "show", label: "أظهر الإزاحة", v: true }],
    readouts: [{ label: "المسافة (قياسية)", fn: function (s) { return N(calc(s).d, 0) + " م"; } }, { label: "مقدار الإزاحة", fn: function (s) { return N(calc(s).disp, 1) + " م"; } },
      { label: "اتجاه الإزاحة", fn: function (s) { var q = calc(s); return dirName(q.dx, q.dy); } }],
    tasks: [{ q: "اجعل المسافة ٧ م والإزاحة ٥ م", ok: function (s) { var q = calc(s); return q.d === 7 && Math.abs(q.disp - 5) < 1e-9; } },
      { q: "اجعل الإزاحة صفراً مع أنّ المسافة ليست صفراً", ok: function (s) { var q = calc(s); return q.disp === 0 && q.d > 0; } },
      { q: "اجعل المسافة تساوي الإزاحة (مسار مستقيم)", ok: function (s) { var q = calc(s); return q.d > 0 && Math.abs(q.d - q.disp) < 1e-9; } }],
    draw: function (c, W, H, s, t, api) {
      var q = calc(s), u = 18, ox = 190, oy = 205; api.grid(c, W, H, 18);
      var p1 = [ox + s.a * u, oy], p2 = [p1[0], oy - s.b * u], p3 = [p2[0] - s.c * u, p2[1]];
      c.strokeStyle = "#0a5230"; c.lineWidth = 4; c.lineJoin = "round"; c.beginPath(); c.moveTo(ox, oy); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p3[0], p3[1]); c.stroke();
      if (s.show && q.disp > 0.01) api.arrow(c, ox, oy, p3[0], p3[1], "#d64545", 3);
      c.fillStyle = "#ffc107"; c.beginPath(); c.arc(ox, oy, 6, 0, 7); c.fill(); c.fillStyle = "#00a152"; c.beginPath(); c.arc(p3[0], p3[1], 6, 0, 7); c.fill();
      api.text(c, "البداية", ox, oy + 16, { size: 11, b: 1 }); api.text(c, "النهاية", p3[0], p3[1] - 12, { size: 11, b: 1 });
      api.text(c, "المسافة = " + N(q.d, 0) + " م", 75, 22, { size: 14, b: 1, col: "#0a5230" });
      if (s.show) api.text(c, "الإزاحة = " + N(q.disp, 1) + " م", 75, 44, { size: 14, b: 1, col: "#d64545" });
      api.text(c, "شمال ↑", 335, 20, { size: 11, col: "#7a6a40" }); api.text(c, "شرق →", 328, 36, { size: 11, col: "#7a6a40" });
    }
  });
})();

/* unit_compare.js */
/* الفيزياء والقياس: القياس مقارنةٌ بوحدة — العدد يتغيّر بتغيّر الوحدة */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var U = [{ n: "المتر", sy: "م", v: 1, sys: "النظام الدولي" }, { n: "السنتيمتر", sy: "سم", v: .01, sys: "نظام cgs" }, { n: "القدم", sy: "قدم", v: .3048, sys: "النظام الأمريكي" }];
  SIMS.register("phy_unit_compare", {
    lesson: "الفيزياء والقياس", title: "القياس: مقارنةُ الكمية بوحدة",
    goal: "قِس طول القضيب بوحدةٍ مرجعية. غيّر الوحدة (متر، سنتيمتر، قدم) وراقب كم مرة تتّسع الوحدة فيه.",
    note: "القياس مقارنة كمية مجهولة بوحدةٍ معلومة: الطول نفسه لا يتغير، لكنّ قيمته العددية تتغير بتغيّر الوحدة، فنحتاج وحدةً ثابتة متّفقاً عليها لنقارن النتائج.",
    height: 240,
    controls: [{ k: "L", label: "طول القضيب", min: 0.5, max: 2, step: 0.5, v: 1, unit: "م", fmt: function (v) { return N(v, 1); } }, { k: "u", label: "وحدة القياس", min: 0, max: 2, step: 1, v: 0, fmt: function (v) { return U[v].n; } }],
    readouts: [{ label: "قيمة القياس", fn: function (s) { return N(s.L / U[s.u].v, 1) + " " + U[s.u].sy; } }, { label: "النظام", fn: function (s) { return U[s.u].sys; } }],
    tasks: [{ q: "قِس ١ م بالسنتيمتر: القيمة ١٠٠ سم", ok: function (s) { return s.L === 1 && s.u === 1; } },
      { q: "قِس طولاً بالقدم وقارن العدد بالمتر", ok: function (s) { return s.u === 2 && s.L >= 1; } }],
    draw: function (c, W, H, s, t, api) {
      var u = U[s.u], n = s.L / u.v, pw = s.L / 2 * 320, uw = u.v / 2 * 320, x0 = 20, y = 90;
      c.fillStyle = "#ffc107"; c.fillRect(x0, y - 36, pw, 26); c.strokeStyle = "#7a6a40"; c.lineWidth = 1.5; c.strokeRect(x0, y - 36, pw, 26); api.text(c, "القضيب: " + N(s.L, 1) + " م", x0 + pw / 2, y - 23, { size: 13, b: 1 });
      for (var i = 0; i * uw < pw - 0.01; i++) { var w = Math.min(uw, pw - i * uw); c.fillStyle = i % 2 ? "#cfe8d6" : "#9fd4b2"; c.fillRect(x0 + i * uw, y + 6, w, 26); }
      c.strokeStyle = "#0a5230"; c.lineWidth = 1.5; c.strokeRect(x0, y + 6, pw, 26);
      var step = Math.max(1, Math.ceil(36 / uw)); for (var j = 0; j * uw <= pw + .1; j += step) { var x = x0 + j * uw; c.beginPath(); c.moveTo(x, y + 32); c.lineTo(x, y + 40); c.stroke(); api.text(c, N(j, 0), x, y + 50, { size: 10, ltr: 1 }); }
      api.text(c, "وحدة القياس: " + u.n + " (" + u.sy + ")", 180, 172, { size: 14, b: 1, col: "#0a5230" });
      api.text(c, N(n, 1) + " " + u.sy, 180, 200, { size: 26, b: 1, col: "#00a152" });
      api.text(c, "الوحدة الدولية: متر، كيلوغرام، ثانية", 180, 228, { size: 12, col: "#7a6a40" });
    }
  });
})();

/* vector_direction.js */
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

/* vernier.js */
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
