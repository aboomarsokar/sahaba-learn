/* قوانين الاتحاد الكيميائي: حفظ الكتلة والنسب الثابتة */
SIMS.register("che_conservation_laws", {
  lesson: "قوانين الاتحاد الكيميائي", title: "حفظ الكتلة والنسب الثابتة",
  goal: "في حفظ الكتلة: اجعل كفّتي الميزان متساويتين. وفي النسب الثابتة: اخلط كتلتين من العنصرين وانظر كم يتكوّن من المركب وما الذي يتبقّى.",
  note: "كتلة المتفاعلات = كتلة النواتج في نظام مغلق، ونسب كتل العناصر في المركب ثابتة مهما اختلفت طريقة تحضيره.",
  height: 280,
  tasks: [
    { q: "مثال ٢ (الميثان): اجعل كتلة الأكسجين المستهلكة ٣٠ غم لتتوازن الكفّتان", ok: function (s) { return s.m1 === 30 && s.mode === 0 && s.ex === 1; } },
    { q: "اخلط ١٦ غم أكسجين و٢ غم هيدروجين فلا يتبقّى شيء (الماء H₂O)", ok: function (s) { return s.mode === 1 && s.cp === 0 && s.a === 2 && s.b === 16; } },
    { q: "في الأمونيا NH₃: اخلط ١٤ غم نيتروجين و٣ غم هيدروجين لتحصل على ١٧ غم أمونيا بلا فائض", ok: function (s) { return s.mode === 1 && s.cp === 1 && s.a === 3 && s.b === 14; } }],
  init: function (s) { s.mode = 0; s.ex = 0; s.m1 = 12; s.cp = 0; s.a = 4; s.b = 16; },
  custom: function (host, api, s) {
    var E = api.el, ar = api.ar, cv = E("canvas"); cv.width = 720; cv.height = 560; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px"; var c = cv.getContext("2d"); c.scale(2, 2);
    var tabs = E("div"), ctl = E("div"), out = E("div", "ro");
    function btn(t, f, on) { var b = E("button", "bt", t); b.type = "button"; b.onclick = f; if (on) b.style.background = "#ffc107"; return b; }
    function slider(label, min, max, step, val, f, unit) { var r = E("div", "sr"), i = E("input"), v = E("span"); i.type = "range"; i.min = min; i.max = max; i.step = step; i.value = val; i.setAttribute("aria-label", label); function up() { v.textContent = ar(+i.value) + " " + unit; } i.oninput = function () { f(+i.value); up(); render(); api.change(); }; up(); r.append(E("b", "", label), i, v); return r; }
    function ro(rows) { out.innerHTML = ""; rows.forEach(function (x) { var d = E("div", "", x[0]), b = E("b", "", x[1]); b.style.direction = "rtl"; d.appendChild(b); out.appendChild(d); }); }
    function bar(x, y, w, h, col, lab) { c.fillStyle = col; c.fillRect(x, y, w, h); c.strokeStyle = "#5c5030"; c.lineWidth = 1; c.strokeRect(x, y, w, h); if (lab && h > 14) api.text(c, lab, x + w / 2, y + h / 2, { size: 11, b: 1, col: "#fff" }); }
    function scale() {
      var ex = s.ex, L, R, ln, rn;
      if (ex === 0) { L = [["C", 12 * s.m1 / 12, "#555"], ["O₂", 32 * s.m1 / 12, "#00a152"]]; R = [["CO₂", 44 * s.m1 / 12, "#4a7fb5"]]; }
      else { L = [["CH₄", 32, "#7a6a40"], ["O₂", s.m1, "#00a152"]]; R = [["CO₂", 44, "#4a7fb5"], ["H₂O", 18, "#5ab0e0"]]; }
      var lt = L.reduce(function (a, x) { return a + x[1]; }, 0), rt = R.reduce(function (a, x) { return a + x[1]; }, 0), d = Math.max(-1, Math.min(1, (lt - rt) / 40)), ang = d * 0.18;
      c.save(); c.translate(180, 70); c.rotate(ang); c.strokeStyle = "#5c5030"; c.lineWidth = 4; c.beginPath(); c.moveTo(-108, 0); c.lineTo(108, 0); c.stroke(); c.restore();
      c.fillStyle = "#5c5030"; c.beginPath(); c.moveTo(180, 70); c.lineTo(165, 150); c.lineTo(195, 150); c.fill(); c.fillRect(150, 150, 60, 6);
      var ly = 70 - 140 * Math.sin(-ang) * 0 + Math.sin(ang) * -140 + 0, ry = 70 + Math.sin(ang) * 140;
      ly = 70 - Math.sin(ang) * 108; ry = 70 + Math.sin(ang) * 108;
      function pan(cx, y, items, tot) { c.strokeStyle = "#5c5030"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx, y); c.lineTo(cx - 60, y + 38); c.moveTo(cx, y); c.lineTo(cx + 60, y + 38); c.stroke(); c.fillStyle = "#e9dfc8"; c.fillRect(cx - 66, y + 38, 132, 6); var yy = y + 38; items.forEach(function (it) { var h = Math.max(14, it[1] * .32); yy -= h; bar(cx - 44, yy, 88, h, it[2], it[0] + " " + ar(it[1])); }); api.text(c, ar(tot) + " غم", cx, y + 62, { b: 1, size: 13, col: "#0a5230" }); }
      pan(72, ly, L, lt); pan(288, ry, R, rt); api.text(c, "المتفاعلات", 72, 14, { size: 11, col: "#7a6a40" }); api.text(c, "النواتج", 288, 14, { size: 11, col: "#7a6a40" });
      var eqv = Math.abs(lt - rt) < .001; api.text(c, eqv ? "✅ الكتلتان متساويتان" : "⚠ الكتلتان غير متساويتين", 180, 178, { b: 1, size: 13, col: eqv ? "#1f9d55" : "#d64545" });
      api.text(c, ex === 0 ? "C + O₂ → CO₂" : "CH₄ + O₂ → CO₂ + H₂O", 180, 200, { size: 13, b: 1, ltr: 1, col: "#0a5230" });
      ro([["كتلة المتفاعلات", ar(lt) + " غم"], ["كتلة النواتج", ar(rt) + " غم"]]);
    }
    function props() {
      var P = s.cp === 0 ? { A: "H", B: "O", ma: 2, mb: 16, nm: "الماء H₂O", pa: "H", pb: "O", ra: 2, rb: 16 } : { A: "H", B: "N", ma: 3, mb: 14, nm: "الأمونيا NH₃", ra: 3, rb: 14 };
      return P;
    }
    function ratios() {
      var P = props(), ua = s.a, ub = s.b, k = Math.min(ua / P.ma, ub / P.mb), pm = k * (P.ma + P.mb), la = ua - k * P.ma, lb = ub - k * P.mb;
      c.clearRect(0, 0, 360, 280); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 280);
      var mx = 24, sc = 5.6; function row(y, lab, v, col) { api.text(c, lab, 30, y + 10, { size: 12, b: 1, col: "#0a5230" }); bar(60, y, Math.max(1, v * sc), 20, col, v > 2.5 ? ar(+v.toFixed(1)) : ""); if (v <= 2.5) api.text(c, ar(+v.toFixed(1)), 66 + v * sc, y + 10, { size: 11, al: "left" }); }
      api.text(c, "قبل الاتحاد", 180, 14, { size: 12, col: "#7a6a40" }); row(26, P.A, ua, "#e8a33d"); row(54, P.B, ub, "#00a152");
      api.text(c, "بعد الاتحاد", 180, 100, { size: 12, col: "#7a6a40" }); row(112, P.cp === 0 || s.cp === 0 ? "H₂O" : "NH₃", pm, "#4a7fb5");
      row(140, P.A + " متبقٍ", la, "#e8a33d"); row(168, P.B + " متبقٍ", lb, "#00a152");
      var pa = P.ma / (P.ma + P.mb) * 100, pb = P.mb / (P.ma + P.mb) * 100;
      api.text(c, "النسبة الثابتة: " + P.A + " " + ar(+pa.toFixed(1)) + "٪  ،  " + P.B + " " + ar(+pb.toFixed(1)) + "٪", 180, 205, { size: 13, b: 1, col: "#0a5230" });
      api.text(c, "نسبة الكتل " + P.A + " : " + P.B + " = " + ar(P.ma) + " : " + ar(P.mb), 180, 228, { size: 12, col: "#7a6a40" });
      ro([["كتلة المركب الناتج", ar(+pm.toFixed(1)) + " غم"], ["المتبقّي من " + P.A, ar(+la.toFixed(1)) + " غم"], ["المتبقّي من " + P.B, ar(+lb.toFixed(1)) + " غم"]]);
    }
    function render() { c.clearRect(0, 0, 360, 280); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 280); if (s.mode === 0) scale(); else ratios(); }
    function build() {
      tabs.innerHTML = ""; ctl.innerHTML = "";
      tabs.append(btn("⚖ حفظ الكتلة", function () { s.mode = 0; build(); api.change(); }, s.mode === 0), btn("🔢 النسب الثابتة", function () { s.mode = 1; build(); api.change(); }, s.mode === 1));
      if (s.mode === 0) {
        tabs.append(btn("مثال ١: الكربون", function () { s.ex = 0; s.m1 = 12; build(); api.change(); }, s.ex === 0), btn("مثال ٢: الميثان", function () { s.ex = 1; s.m1 = 20; build(); api.change(); }, s.ex === 1));
        if (s.ex === 0) { ctl.appendChild(slider("كتلة الكربون", 12, 36, 12, s.m1, function (v) { s.m1 = v; }, "غم")); ctl.appendChild(E("div", "sg", "الأكسجين يتفاعل بنسبة ١٢ : ٣٢ فتتغيّر كتلة CO₂ بالتناسب، والكفّتان تبقيان متساويتين.")); }
        else { ctl.appendChild(slider("كتلة O₂ المستهلكة", 0, 60, 1, s.m1, function (v) { s.m1 = v; }, "غم")); ctl.appendChild(E("div", "sg", "٣٢ غم ميثان + ص = ٤٤ غم CO₂ + ١٨ غم ماء. أوجد ص بحفظ الكتلة.")); }
      } else {
        tabs.append(btn("الماء H₂O", function () { s.cp = 0; s.a = 4; s.b = 16; build(); api.change(); }, s.cp === 0), btn("الأمونيا NH₃", function () { s.cp = 1; s.a = 4; s.b = 14; build(); api.change(); }, s.cp === 1));
        var P = props(); ctl.appendChild(slider("كتلة " + P.A, 0, 12, 1, s.a, function (v) { s.a = v; }, "غم")); ctl.appendChild(slider("كتلة " + P.B, 0, 40, 1, s.b, function (v) { s.b = v; }, "غم"));
      }
      render();
    }
    host.append(tabs, cv, ctl, out); build();
  }
});
