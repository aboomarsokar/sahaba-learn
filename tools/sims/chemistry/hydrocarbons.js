/* الهيدروكربونات: باني الألكانات والألكينات واختبار محلول البروم */
(function () {
  var P = ["", "ميث", "إيث", "بروب", "بيوت", "بنت", "هكس"], S = ["", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉", "₁₀", "₁₁", "₁₂", "₁₃", "₁₄"];
  function sub(n) { return String(n).split("").map(function (d) { return "₀₁₂₃₄₅₆₇₈₉"[+d]; }).join(""); }
  function hn(s) { return s.ene ? 2 * s.n : 2 * s.n + 2; }
  function formula(s) { return "C" + (s.n > 1 ? sub(s.n) : "") + "H" + sub(hn(s)); }
  function name(s) { return s.ene ? (s.n === 2 ? "إيثين (الإيثيلين)" : P[s.n] + "ين") : P[s.n] + "ان"; }
  SIMS.register("che_hydrocarbons", {
    lesson: "الهيدروكربونات", title: "باني الألكانات والألكينات",
    goal: "غيّر عدد ذرات الكربون وبدّل بين الألكان (روابط أحادية) والألكين (رابطة ثنائية)، ثم اختبر المركّب بمحلول البروم الأحمر.",
    note: "الألكانات CₙH₂ₙ₊₂ مشبعة (روابط أحادية) ولا تُزيل لون البروم، والألكينات CₙH₂ₙ غير مشبعة (رابطة ثنائية) وتُزيل لونه.",
    height: 300, anim: true,
    controls: [{ k: "n", label: "عدد ذرات الكربون", min: 1, max: 6, step: 1, v: 3 }],
    toggles: [{ k: "ene", label: "ألكين (رابطة ثنائية)", v: false }, { k: "br", label: "أضف محلول البروم الأحمر", v: false }],
    readouts: [
      { label: "الاسم", fn: function (s) { return s.ene && s.n < 2 ? "الألكين يحتاج ذرّتي كربون" : name(s); } },
      { label: "الصيغة الجزيئية", fn: function (s) { return s.ene && s.n < 2 ? "—" : formula(s); } },
      { label: "الصيغة العامة", fn: function (s) { return s.ene ? "CₙH₂ₙ" : "CₙH₂ₙ₊₂"; } },
      { label: "النوع", fn: function (s) { return s.ene ? "غير مشبع" : "مشبع"; } }],
    tasks: [
      { q: "ابنِ البروبان (ألكان من ٣ ذرات كربون)", ok: function (s) { return !s.ene && s.n === 3; } },
      { q: "ابنِ ألكيناً صيغته C₄H₈", ok: function (s) { return s.ene && s.n === 4; } },
      { q: "أضف البروم إلى ألكين وراقب زوال لونه", ok: function (s) { return s.ene && s.n >= 2 && s.br; } }],
    draw: function (c, W, H, s, t, api) {
      var ene = s.ene, n = ene ? Math.max(2, s.n) : s.n, sp = 46, x0 = W / 2 - (n - 1) * sp / 2, y = 90;
      var atom = function (x, y, l, col, r) { c.fillStyle = col; c.strokeStyle = "#0a5230"; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); api.text(c, l, x, y, { b: 1, size: r > 10 ? 13 : 10, col: l === "C" ? "#fff" : "#1b2b22", ltr: 1 }); };
      var line = function (x1, y1, x2, y2, off) { c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.beginPath(); if (off) { c.moveTo(x1, y1 - off); c.lineTo(x2, y2 - off); c.moveTo(x1, y1 + off); c.lineTo(x2, y2 + off); } else { c.moveTo(x1, y1); c.lineTo(x2, y2); } c.stroke(); };
      var cnt = 0;
      for (var i = 0; i < n; i++) {
        var x = x0 + i * sp, bondsC = (i > 0 ? (ene && i === 1 ? 2 : 1) : 0) + (i < n - 1 ? (ene && i === 0 ? 2 : 1) : 0), hs = 4 - bondsC;
        if (i < n - 1) line(x, y, x + sp, y, ene && i === 0 ? 4 : 0);
        var spots = []; if (hs >= 1) spots.push([0, -42]); if (hs >= 2) spots.push([0, 42]); if (i === 0 && hs >= 3) spots.push([-sp * .62, 0]); if (i === n - 1 && hs >= 3 && n > 1) spots.push([sp * .62, 0]);
        if (n === 1) { spots = [[0, -42], [0, 42], [-sp * .62, 0], [sp * .62, 0]]; }
        spots.forEach(function (p) { line(x, y, x + p[0], y + p[1], 0); atom(x + p[0], y + p[1], "H", "#fff8dc", 9); cnt++; });
      }
      for (var j = 0; j < n; j++) atom(x0 + j * sp, y, "C", "#4a4a4a", 14);
      api.text(c, ene ? "رابطة ثنائية C=C" : "روابط أحادية فقط", W / 2, 20, { b: 1, size: 13, col: "#0a5230" });
      // أنبوب اختبار البروم
      var tx = W / 2, ty = 160; c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.beginPath(); c.moveTo(tx - 22, ty); c.lineTo(tx - 22, ty + 90); c.arc(tx, ty + 90, 22, Math.PI, 0, true); c.lineTo(tx + 22, ty); c.stroke();
      var f = 0; if (s.br) { if (s.bt == null) s.bt = t; f = s.ene ? Math.min(1, (t - s.bt) / 1.2) : 0; } else s.bt = null;
      var base = [217, 69, 69], col = s.br ? "rgba(" + base[0] + "," + base[1] + "," + base[2] + "," + (.85 - .8 * f) + ")" : "rgba(255,248,220,.9)";
      c.fillStyle = col; c.beginPath(); c.moveTo(tx - 20, ty + 30); c.lineTo(tx - 20, ty + 90); c.arc(tx, ty + 90, 20, Math.PI, 0, true); c.lineTo(tx + 20, ty + 30); c.closePath(); c.fill();
      api.text(c, !s.br ? "أنبوب فيه " + (ene ? "ألكين" : "ألكان") : (s.ene ? (f > .95 ? "زال لون البروم ✅" : "البروم يتفاعل…") : "يبقى اللون أحمر (لا تفاعل إضافة)"), tx + 130, ty + 60, { size: 11, b: 1, col: "#0a5230" });
      api.text(c, ene ? "C=C" : "C–C", tx - 90, ty + 60, { size: 12, col: "#7a6a40", ltr: 1 });
    }
  });
})();
