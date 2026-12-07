/* المول والكتلة المولية والحجم المولي: محوّل بين الكتلة والموالت وعدد الجسيمات وحجم الغاز عند STP */
SIMS.register("che_mole_converter", {
  lesson: "المول والكتلة المولية والحجم المولي", title: "محوّل المول",
  goal: "اختر مادة واكتب قيمة في أيّ خانة؛ تُحسب الخانات الأخرى (الكتلة، الموالت، عدد الجسيمات، وحجم الغاز في الظروف المعيارية STP).",
  note: "عدد الموالت = الكتلة ÷ الكتلة المولية، وعدد الجسيمات = الموالت × ٦٫٠٢٣×١٠²³، وحجم الغاز عند STP = الموالت × ٢٢٫٤ لتر.",
  tasks: [
    { q: "اختر الحديد Fe واجعل ٠٫٢٥ مول (عدد الذرات ≈ ١٫٥×١٠²³)", ok: function (s) { return s.sub === "Fe" && Math.abs(s.mol - .25) < 1e-6; } },
    { q: "اختر CaCO₃ واجعل الموالت ١ فتكون الكتلة ١٠٠ غم", ok: function (s) { return s.sub === "CaCO3" && Math.abs(s.mol - 1) < 1e-6; } },
    { q: "اختر غازاً واجعله مولاً واحداً ليشغل ٢٢٫٤ لتر", ok: function (s) { return SUBS[s.sub] && SUBS[s.sub].gas && Math.abs(s.mol - 1) < 1e-6; } }],
  init: function (s) { s.sub = "Fe"; s.mol = .1; },
  custom: function (host, api, s) {
    window.SUBS = window.SUBS || {};
    var SB = { Fe: { n: "Fe حديد (ذرات)", M: 56, u: "ذرة" }, C: { n: "C كربون (ذرات)", M: 12, u: "ذرة" }, CaCO3: { n: "CaCO₃ كربونات الكالسيوم", M: 100, u: "وحدة صيغة" }, H2O: { n: "H₂O ماء", M: 18, u: "جزيء" },
      O2: { n: "O₂ أكسجين (غاز)", M: 32, u: "جزيء", gas: 1 }, CO2: { n: "CO₂ ثاني أكسيد الكربون (غاز)", M: 44, u: "جزيء", gas: 1 }, NH3: { n: "NH₃ أمونيا (غاز)", M: 17, u: "جزيء", gas: 1 }, H2: { n: "H₂ هيدروجين (غاز)", M: 2, u: "جزيء", gas: 1 } };
    window.SUBS = SB; var NA = 6.023, E = api.el, ar = api.ar;
    var sel = E("select"); sel.style.cssText = "font-family:inherit;font-size:1rem;padding:8px;border:2px solid #00a152;border-radius:12px;width:100%;margin-bottom:8px"; sel.setAttribute("aria-label", "المادة");
    Object.keys(SB).forEach(function (k) { var o = E("option", "", SB[k].n); o.value = k; sel.appendChild(o); }); sel.value = s.sub;
    var F = {}, form = E("div"); form.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px";
    function fld(k, lab) { var d = E("label"); d.style.cssText = "display:flex;flex-direction:column;gap:2px;background:#fffdf0;border:2px solid #e9dfc8;border-radius:12px;padding:6px 10px;font-size:.88rem;font-weight:700;color:#0a5230"; var i = E("input"); i.type = "number"; i.min = 0; i.step = "any"; i.style.cssText = "width:100%;box-sizing:border-box;font-family:inherit;font-size:1.05rem;padding:6px;border:2px solid #e9dfc8;border-radius:8px;direction:ltr;text-align:left"; i.setAttribute("aria-label", lab); d.append(document.createTextNode(lab), i); F[k] = i; form.appendChild(d); i.oninput = function () { var v = parseFloat(i.value); if (!isFinite(v) || v < 0) return; var S = SB[s.sub]; s.mol = k === "mass" ? v / S.M : k === "mol" ? v : k === "n" ? v / NA : v / 22.4; sync(k); api.change(); }; }
    fld("mass", "الكتلة (غم)"); fld("mol", "عدد الموالت (مول)"); fld("n", "عدد الجسيمات (×١٠²³)"); fld("vol", "حجم الغاز STP (لتر)");
    var cv = E("canvas"); cv.width = 720; cv.height = 220; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px;margin-top:8px"; var c = cv.getContext("2d"); c.scale(2, 2);
    var rd = E("div", "ro");
    function r4(x) { return +x.toPrecision(5) + ""; }
    function sync(except) { var S = SB[s.sub], g = !!S.gas; var v = { mass: s.mol * S.M, mol: s.mol, n: s.mol * NA, vol: s.mol * 22.4 };
      Object.keys(F).forEach(function (k) { if (k !== except) F[k].value = r4(v[k]); }); F.vol.disabled = !g; F.vol.parentNode.style.opacity = g ? 1 : .45; if (!g) F.vol.value = "";
      c.clearRect(0, 0, 360, 110); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 110);
      var steps = [["الكتلة", ar(+v.mass.toPrecision(4)) + " غم"], ["÷ الكتلة المولية " + ar(S.M)], ["الموالت", ar(+v.mol.toPrecision(4))], ["× عدد أفوجادرو", ar(+(v.n).toPrecision(3)) + "×١٠²³"]];
      var w = 82; for (var i = 0; i < 4; i++) { var x = 6 + i * 88; c.fillStyle = i % 2 ? "#fff8dc" : "#eaf8ef"; c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.beginPath(); c.roundRect ? c.roundRect(x, 18, w, 50, 10) : c.rect(x, 18, w, 50); c.fill(); c.stroke(); var s0 = steps[i]; api.text(c, s0[0], x + w / 2, s0[1] ? 34 : 43, { size: 10, b: 1, col: "#0a5230" }); if (s0[1]) api.text(c, s0[1], x + w / 2, 54, { size: 11, b: 1, col: "#1b2b22" }); if (i < 3) api.text(c, "◂", x + w + 3, 43, { size: 12, col: "#7a6a40" }); }
      api.text(c, g ? "الغاز عند STP: " + ar(+v.vol.toPrecision(4)) + " لتر  (الحجم = الموالت × ٢٢٫٤)" : "لا يُحسب الحجم المولي لأنّ المادة ليست غازاً", 180, 90, { size: 12, b: 1, col: g ? "#0a5230" : "#7a6a40" });
      var cl = E("div", "", ""); rd.innerHTML = ""; [["الكتلة المولية", ar(S.M) + " غم/مول"], ["عدد الجسيمات (" + S.u + ")", ar(+(v.n).toPrecision(3)) + " ×١٠²³"], ["الحجم", g ? ar(+v.vol.toPrecision(4)) + " لتر" : "—"]].forEach(function (r) { var d = E("div", "", r[0]), b = E("b", "", r[1]); b.style.direction = "rtl"; d.appendChild(b); rd.appendChild(d); }); }
    sel.onchange = function () { s.sub = sel.value; sync(); api.change(); };
    host.append(sel, form, cv, rd); sync();
  }
});
