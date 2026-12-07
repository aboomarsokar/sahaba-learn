/* استخدام المعادلة الموزونة في الحسابات: كتلة ← موالت ← نسبة المعاملات ← موالت المطلوب ← كتلة/حجم */
SIMS.register("che_stoich", {
  lesson: "استخدام المعادلة الموزونة في الحسابات", title: "حاسبة المعادلة الموزونة",
  goal: "اختر معادلة موزونة ومادةً معطاة وأدخل كتلتها، ثم اختر المادة المطلوبة وتابع الخطوات الأربع.",
  note: "حوّل المعطى إلى موالت، واستعمل نسبة المعاملات لإيجاد موالت المطلوب، ثم حوّلها إلى كتلة (× الكتلة المولية) أو حجم (× ٢٢٫٤ لتر).",
  tasks: [
    { q: "في 5O₂ + 4NH₃ → 4NO + 6H₂O: المعطى ١٧ غم NH₃ والمطلوب كتلة O₂ (= ٤٠ غم)", ok: function (s) { return s.eq === 0 && s.g === 1 && s.t === 0 && s.m === 17; } },
    { q: "في CaCO₃ → CaO + CO₂: المعطى ١٠٠ غم CaCO₃ والمطلوب كتلة CaO", ok: function (s) { return s.eq === 1 && s.g === 0 && s.t === 1 && s.m === 100; } },
    { q: "في N₂ + 3H₂ → 2NH₃: المعطى ٢٨ غم N₂ والمطلوب NH₃", ok: function (s) { return s.eq === 2 && s.g === 0 && s.t === 2 && s.m === 28; } }],
  init: function (s) { s.eq = 0; s.g = 1; s.t = 0; s.m = 17; },
  custom: function (host, api, s) {
    var E = api.el, ar = api.ar;
    var EQS = [
      { n: "5O₂ + 4NH₃ → 4NO + 6H₂O", sp: [["O₂", 5, 32, 1], ["NH₃", 4, 17, 1], ["NO", 4, 30, 1], ["H₂O", 6, 18, 0]] },
      { n: "CaCO₃ → CaO + CO₂", sp: [["CaCO₃", 1, 100, 0], ["CaO", 1, 56, 0], ["CO₂", 1, 44, 1]] },
      { n: "N₂ + 3H₂ → 2NH₃", sp: [["N₂", 1, 28, 1], ["H₂", 3, 2, 1], ["NH₃", 2, 17, 1]] },
      { n: "Ca + 2H₂O → Ca(OH)₂ + H₂", sp: [["Ca", 1, 40, 0], ["H₂O", 2, 18, 0], ["Ca(OH)₂", 1, 74, 0], ["H₂", 1, 2, 1]] }];
    var tabs = E("div"), pick = E("div"), cv = E("canvas"), out = E("div", "ro");
    cv.width = 720; cv.height = 300; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px"; var c = cv.getContext("2d"); c.scale(2, 2);
    var slw = E("div", "sr"), sl = E("input"), sv = E("span"); sl.type = "range"; sl.min = 1; sl.max = 200; sl.step = 1; sl.setAttribute("aria-label", "الكتلة المعطاة"); slw.append(E("b", "", "الكتلة المعطاة"), sl, sv);
    function btn(t, f, on) { var b = E("button", "bt", t); b.type = "button"; b.style.direction = "ltr"; if (on) b.style.background = "#ffc107"; b.onclick = f; return b; }
    function calc() { var e = EQS[s.eq], G = e.sp[s.g], T = e.sp[s.t], mol = s.m / G[2], tm = mol * T[1] / G[1]; return { G: G, T: T, mol: mol, tm: tm, mass: tm * T[2], vol: tm * 22.4 }; }
    function draw() {
      var r = calc(), e = EQS[s.eq]; c.clearRect(0, 0, 360, 150); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 150);
      var B = [["١) إلى موالت", ar(+s.m.toFixed(1)) + " ÷ " + ar(r.G[2]) + "\n= " + ar(+r.mol.toFixed(3)) + " مول " + r.G[0]], ["٢) نسبة المعاملات", ar(r.T[1]) + " : " + ar(r.G[1]) + "\n= " + ar(+r.tm.toFixed(3)) + " مول " + r.T[0]], ["٣) إلى كتلة", ar(+r.tm.toFixed(3)) + " × " + ar(r.T[2]) + "\n= " + ar(+r.mass.toFixed(2)) + " غم"], ["٤) إلى حجم", r.T[3] ? ar(+r.tm.toFixed(3)) + " × ٢٢٫٤\n= " + ar(+r.vol.toFixed(1)) + " لتر" : "ليست غازاً\n(لا حجم مولي)"]];
      for (var i = 0; i < 4; i++) { var x = 6 + i * 88; c.fillStyle = i < 2 ? "#eaf8ef" : "#fff8dc"; c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.beginPath(); c.rect(x, 20, 82, 84); c.fill(); c.stroke(); api.text(c, B[i][0], x + 41, 34, { size: 10, b: 1, col: "#0a5230" }); B[i][1].split("\n").forEach(function (ln, j) { api.text(c, ln, x + 41, 58 + j * 22, { size: 10.5, b: 1, ltr: /^[0-9]/.test(ln) }); }); if (i < 3) api.text(c, "◂", x + 85, 62, { size: 12, col: "#7a6a40" }); }
      api.text(c, e.n, 180, 125, { size: 13, b: 1, ltr: 1, col: "#0a5230" });
      api.text(c, "المعاملات تمثل نسب الموالت" + (e.sp.every(function (x) { return x[3]; }) ? "، وفي الغازات نسب الحجوم أيضاً" : ""), 180, 143, { size: 10.5, col: "#7a6a40" });
      sv.textContent = ar(s.m) + " غم"; out.innerHTML = ""; [["المعطى", ar(s.m) + " غم " + r.G[0]], ["المطلوب (كتلة)", ar(+r.mass.toFixed(2)) + " غم " + r.T[0]], ["المطلوب (حجم)", r.T[3] ? ar(+r.vol.toFixed(1)) + " لتر" : "—"]].forEach(function (x) { var d = E("div", "", x[0]), b = E("b", "", x[1]); b.style.direction = "rtl"; d.appendChild(b); out.appendChild(d); });
    }
    function build() {
      tabs.innerHTML = ""; pick.innerHTML = "";
      EQS.forEach(function (q, i) { tabs.appendChild(btn(q.n, function () { s.eq = i; s.g = 0; s.t = Math.min(1, q.sp.length - 1); build(); api.change(); }, i === s.eq)); });
      var e = EQS[s.eq]; pick.appendChild(E("div", "sg", "المادة المعطاة:")); e.sp.forEach(function (x, i) { pick.appendChild(btn(x[0], function () { s.g = i; build(); api.change(); }, i === s.g)); });
      pick.appendChild(E("div", "sg", "المادة المطلوبة:")); e.sp.forEach(function (x, i) { pick.appendChild(btn(x[0], function () { s.t = i; build(); api.change(); }, i === s.t)); });
      draw();
    }
    sl.value = s.m; sl.oninput = function () { s.m = +sl.value; draw(); api.change(); };
    host.append(tabs, pick, slw, cv, out); build();
  }
});
