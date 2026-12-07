/* السيليكون: وجوده وهويته وأشباه الموصلات (من نصّ الدرس) */
SIMS.register("che_silicon", {
  lesson: "السيليكون", title: "السيليكون: شبه موصل",
  goal: "ارفع درجة حرارة السيليكون وراقب موصليته للكهرباء، ثم اضغط على استخداماته في التقنية.",
  note: "السيليكون شبه موصل: ليس موصلاً جيداً ولا عازلاً تماماً، وتزداد موصليته بارتفاع درجة الحرارة؛ لذلك يدخل في صناعة الرقائق والترانزستورات.",
  tasks: [
    { q: "ارفع درجة الحرارة إلى أعلى قيمة وراقب موصلية السيليكون", ok: function (s) { return s.T >= 100; } },
    { q: "اضغط الاستخدامات الأربعة للسيليكون في الإلكترونيات", ok: function (s) { return s.u === 4; } }],
  init: function (s) { s.T = 0; s.u = 0; },
  custom: function (host, api, s) {
    var E = api.el, ar = api.ar, cv = E("canvas"); cv.width = 720; cv.height = 360; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px"; var c = cv.getContext("2d"); c.scale(2, 2);
    function draw() {
      c.clearRect(0, 0, 360, 180); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 180);
      var cx = 80, cy = 90; [24, 44, 64].forEach(function (r, i) { c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); var n = [2, 8, 4][i]; for (var j = 0; j < n; j++) { var a = j / n * 6.2832 - 1.57 + i * .5; c.fillStyle = i === 2 ? "#ffc107" : "#00a152"; c.strokeStyle = "#0a5230"; c.lineWidth = 1; c.beginPath(); c.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 0, 7); c.fill(); c.stroke(); } });
      c.fillStyle = "#d64545"; c.beginPath(); c.arc(cx, cy, 15, 0, 7); c.fill(); api.text(c, "Si", cx, cy, { b: 1, size: 13, col: "#fff", ltr: 1 });
      api.text(c, "Si₁₄ : 2, 8, 4", cx, 170, { size: 12, b: 1, col: "#0a5230", ltr: 1 });
      // مقياس الموصلية
      var gx = 170, gw = 170, f = s.T / 100, cond = .2 + .75 * f;
      api.text(c, "الموصلية الكهربائية", gx + gw / 2, 20, { b: 1, size: 13, col: "#0a5230" });
      c.fillStyle = "#efe6cf"; c.fillRect(gx, 34, gw, 22); c.fillStyle = "#00a152"; c.fillRect(gx, 34, gw * cond, 22); c.strokeStyle = "#b9ad88"; c.strokeRect(gx, 34, gw, 22);
      api.text(c, "عازلة", gx + 14, 68, { size: 10, col: "#7a6a40" }); api.text(c, "موصلة", gx + gw - 14, 68, { size: 10, col: "#7a6a40" });
      api.text(c, "درجة الحرارة: " + ar(s.T) + " °س", gx + gw / 2, 92, { b: 1, size: 13, col: f > .6 ? "#d64545" : "#1b2b22" });
      c.fillStyle = "#ffc107"; c.fillRect(gx, 108, 14, 40); c.fillStyle = "#d64545"; var lit = f; c.fillStyle = "rgba(255,193,7," + (.2 + .8 * lit) + ")"; c.beginPath(); c.arc(gx + gw - 30, 130, 18, 0, 7); c.fill(); c.strokeStyle = "#5c5030"; c.stroke();
      c.strokeStyle = "#5c5030"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx + 14, 128); c.lineTo(gx + gw - 48, 128); c.stroke();
      api.text(c, "مصباح", gx + gw - 30, 160, { size: 10, col: "#7a6a40" });
    }
    var r = E("div", "sr"), i = E("input"), v = E("span"); i.type = "range"; i.min = 0; i.max = 100; i.step = 5; i.value = 0; i.setAttribute("aria-label", "درجة الحرارة");
    i.oninput = function () { s.T = +i.value; v.textContent = ar(s.T) + " °س"; draw(); api.change(); }; v.textContent = ar(0) + " °س"; r.append(E("b", "", "درجة الحرارة"), i, v);
    var info = E("div"); info.style.cssText = "background:#fffdf0;border:2px dashed #e9dfc8;border-radius:12px;padding:8px 10px;font-size:.92rem;line-height:1.8;margin:6px 0";
    ["ثاني أكثر العناصر وفرة في القشرة الأرضية بعد الأكسجين (٢٨٪ من كتلتها).", "لا يوجد حراً بل على شكل سيليكا SiO₂ (الكوارتز) وسيليكات (المكوّن الأساسي للرمل).", "الدورة ٣، المجموعة IVA، عدده الذري ١٤، وإلكترونات التكافؤ ٤.", "صلب رمادي غامق بلمعان شبه فلزي، من أشباه الفلزات."].forEach(function (x) { info.appendChild(E("div", "", "• " + x)); });
    var ub = E("div"), us = {}, UU = ["الثنائيات", "الترانزستورات", "الرقائق الحاسوبية", "الدارات المتكاملة"], ul = E("div", "", "استخدامات السيليكون: اضغط على كلّ استخدام."); ul.style.cssText = "font-weight:700;color:#0a5230;margin-top:6px";
    UU.forEach(function (u) { var b = E("button", "bt", u); b.type = "button"; b.onclick = function () { us[u] = 1; b.style.background = "#dff5e8"; s.u = Object.keys(us).length; ul.textContent = "✔ " + u + ": يدخل السيليكون في صناعتها لأنه يفيد في التقنية والمعلوماتية."; api.change(); }; ub.appendChild(b); });
    host.append(cv, r, info, ul, ub); draw();
  }
});
