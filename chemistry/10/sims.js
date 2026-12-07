/* balancer.js */
/* وزن المعادلات الكيميائية بالمعاملات (خطوات الدرس: نعدّ الذرات ثم نضع المعاملات ولا نغيّر الأرقام السفلية) */
SIMS.register("che_balancer", {
  lesson: "قوانين الاتحاد الكيميائي", title: "ميزان المعادلات الكيميائية",
  goal: "غيّر المعاملات أمام الصيغ بالأزرار (+ و −) حتى يتساوى عدد ذرات كلّ عنصر في الطرفين. لا يمكنك تغيير الأرقام السفلية داخل الصيغة.",
  note: "المعادلة الموزونة: عدد ذرات كلّ عنصر متساوٍ في طرفي المعادلة؛ المعاملات تغيّر عدد الجزيئات فقط ولا تغيّر تركيب المادة.",
  tasks: [
    { q: "زِن معادلة تفاعل الكالسيوم مع الماء", ok: function (s) { return s.ok.ca; } },
    { q: "زِن معادلة تكوين الأمونيا من N₂ وH₂", ok: function (s) { return s.ok.nh3; } },
    { q: "زِن معادلة KI مع Pb(NO₃)₂ أو معادلة أكسدة الأمونيا", ok: function (s) { return s.ok.ki || s.ok.ox; } }],
  init: function (s) { s.ok = {}; },
  custom: function (host, api, s) {
    var E = api.el, ar = api.ar;
    var EQ = {
      ca: { n: "Ca + H₂O → Ca(OH)₂ + H₂", L: [["Ca", { Ca: 1 }], ["H₂O", { H: 2, O: 1 }]], R: [["Ca(OH)₂", { Ca: 1, O: 2, H: 2 }], ["H₂", { H: 2 }]] },
      nh3: { n: "N₂ + H₂ → NH₃", L: [["N₂", { N: 2 }], ["H₂", { H: 2 }]], R: [["NH₃", { N: 1, H: 3 }]] },
      ki: { n: "KI + Pb(NO₃)₂ → PbI₂ + KNO₃", L: [["KI", { K: 1, I: 1 }], ["Pb(NO₃)₂", { Pb: 1, N: 2, O: 6 }]], R: [["PbI₂", { Pb: 1, I: 2 }], ["KNO₃", { K: 1, N: 1, O: 3 }]] },
      ox: { n: "NH₃ + O₂ → NO + H₂O", L: [["NH₃", { N: 1, H: 3 }], ["O₂", { O: 2 }]], R: [["NO", { N: 1, O: 1 }], ["H₂O", { H: 2, O: 1 }]] } };
    var cur = "ca", co = {}, box = E("div"), tabs = E("div");
    var names = { ca: "Ca + H₂O", nh3: "N₂ + H₂", ki: "KI + Pb(NO₃)₂", ox: "NH₃ + O₂" };
    function reset() { var e = EQ[cur]; co = { L: e.L.map(function () { return 1; }), R: e.R.map(function () { return 1; }) }; }
    function counts(side, list) { var t = {}; list.forEach(function (sp, i) { var k = co[side][i]; for (var a in sp[1]) t[a] = (t[a] || 0) + k * sp[1][a]; }); return t; }
    function render() {
      var e = EQ[cur]; box.innerHTML = "";
      var row = E("div"); row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;direction:ltr;margin:8px 0";
      function spec(side, i, sp) { var w = E("div"); w.style.cssText = "display:flex;flex-direction:column;align-items:center;background:#fffdf0;border:2px solid #e9dfc8;border-radius:12px;padding:4px 8px"; var up = E("button", "bt", "+"), dn = E("button", "bt", "−"); [up, dn].forEach(function (b) { b.type = "button"; b.style.cssText = "margin:2px;padding:2px 12px"; });
        var k = E("b", "", String(co[side][i])); k.style.cssText = "font-size:1.2rem;color:#0a5230"; up.onclick = function () { co[side][i] = Math.min(9, co[side][i] + 1); update(); }; dn.onclick = function () { co[side][i] = Math.max(1, co[side][i] - 1); update(); };
        var f = E("span", "", sp[0]); f.style.cssText = "font-size:1.05rem;font-weight:700"; w.append(up, k, f, dn); return w; }
      function plus() { var p = E("b", "", "+"); return p; }
      e.L.forEach(function (sp, i) { if (i) row.appendChild(plus()); row.appendChild(spec("L", i, sp)); }); row.appendChild(E("b", "", "→")); e.R.forEach(function (sp, i) { if (i) row.appendChild(plus()); row.appendChild(spec("R", i, sp)); });
      var tb = E("div"); tb.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0"; box.append(row, tb);
      var Lc = counts("L", e.L), Rc = counts("R", e.R), all = {}, okAll = true; Object.keys(Lc).concat(Object.keys(Rc)).forEach(function (a) { all[a] = 1; });
      Object.keys(all).forEach(function (a) { var l = Lc[a] || 0, r = Rc[a] || 0, g = l === r; if (!g) okAll = false; var d = E("div", "", (g ? "✅ " : "❌ ") + a + ": " + ar(l) + " | " + ar(r)); d.style.cssText = "border-radius:10px;padding:4px 10px;font-weight:700;font-size:.92rem;direction:rtl;background:" + (g ? "#dff5e8" : "#fde6e6"); tb.appendChild(d); });
      var msg = E("div", "", okAll ? "🎉 المعادلة موزونة: عدد ذرات كلّ عنصر متساوٍ في الطرفين." : "عدد الذرات (يسار المعادلة | يمينها): ابدأ بالعنصر الأقل تكراراً."); msg.style.cssText = "text-align:center;font-weight:700;color:" + (okAll ? "#1f9d55" : "#7a6a40"); box.appendChild(msg);
      return okAll;
    }
    function update() { var ok = render(); if (ok) s.ok[cur] = true; api.change(); }
    function tabsBuild() { tabs.innerHTML = ""; Object.keys(EQ).forEach(function (k) { var b = E("button", "bt", names[k]); b.type = "button"; b.style.direction = "ltr"; if (k === cur) b.style.background = "#ffc107"; b.onclick = function () { cur = k; reset(); tabsBuild(); render(); }; tabs.appendChild(b); }); }
    reset(); tabsBuild(); render(); host.append(tabs, box);
  }
});

/* calcium.js */
/* الكالسيوم: وجوده وخصائصه وتفاعله مع الماء ومركباته واستخداماتها (من نصّ الدرس فقط) */
SIMS.register("che_calcium", {
  lesson: "الكالسيوم", title: "بطاقة الكالسيوم ومركباته",
  goal: "أضف الكالسيوم إلى الماء وراقب ما يحدث، ثم اضغط كلّ مركّب لتعرف استخداماته.",
  note: "الكالسيوم نشيط لا يوجد حراً في الطبيعة، يتفاعل مع الماء فينتج هيدروكسيد الكالسيوم (محلول قاعدي) وغاز الهيدروجين، وتُستخدم مركباته في البناء والتجفيف والزراعة.",
  tasks: [
    { q: "شغّل تفاعل الكالسيوم مع الماء", ok: function (s) { return s.rx; } },
    { q: "افتح بطاقات المركّبات الثلاثة (CaCl₂ وCaO وCaCO₃)", ok: function (s) { return s.n === 3; } },
    { q: "أجب سؤال الاستخدام بشكل صحيح", ok: function (s) { return s.q; } }],
  init: function (s) { s.rx = false; s.n = 0; s.q = false; },
  custom: function (host, api, s) {
    var E = api.el, cv = E("canvas"); cv.width = 720; cv.height = 340; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px"; var c = cv.getContext("2d"); c.scale(2, 2);
    var eq = E("div", "", "Ca + 2H₂O → Ca(OH)₂ + H₂"); eq.style.cssText = "direction:ltr;text-align:center;font-weight:700;color:#0a5230;margin:6px 0";
    var go = E("button", "bt", "🧪 أضف قطعة كالسيوم إلى الماء"); go.type = "button";
    var t0 = 0, run = false;
    go.onclick = function () { t0 = Date.now(); run = true; s.rx = true; api.change(); (function loop() { if (!document.body.contains(cv)) return; draw(); requestAnimationFrame(loop); })(); };
    function draw() {
      var t = run ? (Date.now() - t0) / 1000 : 0; c.clearRect(0, 0, 360, 170); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 170);
      var gx = 110, gw = 140, top = 50, bot = 150, done = Math.min(1, t / 6);
      c.fillStyle = done > 0 ? "rgba(214,69,150," + (.15 + .25 * done) + ")" : "rgba(120,190,240,.45)"; c.fillRect(gx + 2, top + 25, gw - 4, bot - top - 27);
      c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.beginPath(); c.moveTo(gx, top); c.lineTo(gx, bot); c.lineTo(gx + gw, bot); c.lineTo(gx + gw, top); c.stroke();
      var piece = Math.max(0, 1 - t / 6); if (run) { var y = Math.min(bot - 14, top + 20 + t * 40); c.fillStyle = "#c9c9c9"; c.beginPath(); c.arc(gx + 70, y, 11 * piece + 1, 0, 7); c.fill(); }
      if (run && t < 6.5) for (var i = 0; i < 14; i++) { var ph = (t * .9 + i * .37) % 1, bx = gx + 25 + (i * 37) % (gw - 50), by = bot - 12 - ph * (bot - top - 20); c.strokeStyle = "#0a5230"; c.lineWidth = 1.5; c.beginPath(); c.arc(bx, by, 3 + (i % 3), 0, 7); c.stroke(); }
      if (run) api.text(c, "فقاعات غاز H₂", 300, 80, { size: 12, b: 1, col: "#0a5230" });
      api.text(c, run ? (done > .8 ? "المحلول قاعدي: Ca(OH)₂" : "الكالسيوم يتفاعل…") : "ماء", 180, 20, { b: 1, size: 13, col: "#0a5230" });
      if (done > .8) api.text(c, "يتحوّل الكاشف إلى لونٍ قاعدي", 180, 166, { size: 11, col: "#7a6a40" });
    }
    draw();
    var cards = E("div"); cards.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0";
    var C = [
      ["CaCl₂", "كلوريد الكالسيوم", ["يُستخدم مجففاً لقدرته العالية على امتصاص الرطوبة.", "يدخل في صناعة الإسمنت والبلاط لأنه يسرّع تصلّب الخرسانة.", "يوجد في مياه البحار والمحيطات."]],
      ["CaO", "أكسيد الكالسيوم (الجير الحي / الشيد)", ["يُحضَّر بتحليل CaCO₃ عند ٩٠٠°س: CaCO₃ → CaO + CO₂", "يتفاعل مع الماء مكوّناً الجير المطفأ: CaO + H₂O → Ca(OH)₂", "يُستخدم الجير الحي في التعامل مع الحيوانات المصابة بالجمرة الخبيثة."]],
      ["CaCO₃", "كربونات الكالسيوم", ["المكوّن الرئيس للحجر الجيري وصخر الرخام.", "صلبة بيضاء لا تذوب في الماء، تتفاعل مع الأحماض وتتحلّل بالحرارة.", "تعالج آثار المطر الحمضي في البحيرات لأنها مركّب قاعدي يقلّل تركيز الحمض."]]];
    var box = E("div"); box.style.cssText = "background:#fffdf0;border:2px dashed #e9dfc8;border-radius:12px;padding:8px 10px;min-height:92px;font-size:.92rem;line-height:1.8"; box.textContent = "اضغط على أحد المركّبات لعرض استخداماته.";
    var seen = {};
    C.forEach(function (m) { var b = E("button", "bt", m[0]); b.type = "button"; b.style.cssText = "direction:ltr;margin:0"; b.onclick = function () { box.innerHTML = ""; var h = E("b", "", m[1]); h.style.color = "#0a5230"; box.appendChild(h); m[2].forEach(function (x) { box.appendChild(E("div", "", "• " + x)); }); seen[m[0]] = 1; s.n = Object.keys(seen).length; api.change(); }; cards.appendChild(b); });
    var Q = E("div"); Q.style.cssText = "margin-top:8px;font-weight:700;color:#0a5230"; Q.textContent = "أيّ مركّب يُستخدم مجفّفاً لامتصاصه الرطوبة؟";
    var qb = E("div"); C.forEach(function (m) { var b = E("button", "bt", m[0]); b.type = "button"; b.style.direction = "ltr"; b.onclick = function () { if (m[0] === "CaCl₂") { s.q = true; Q.textContent = "✅ صحيح: كلوريد الكالسيوم CaCl₂ يمتصّ الرطوبة."; qb.style.display = "none"; api.change(); } else { Q.textContent = "حاول مرة أخرى: أيّ مركّب يُستخدم مجفّفاً لامتصاصه الرطوبة؟"; } }; qb.appendChild(b); });
    host.append(cv, eq, go, cards, box, Q, qb);
  }
});

/* conservation_laws.js */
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

/* element_explorer.js */
/* العناصر الكيميائية في حياتنا: مستكشف عنصر من الجدول الدوري (العدد الذري والكتلي والتوزيع والدورة والمجموعة) */
SIMS.register("che_element_explorer", {
  lesson: "العناصر الكيميائية في حياتنا", title: "مستكشف العناصر في الجدول الدوري",
  goal: "اضغط على أيّ عنصر في الجدول؛ سترى توزيعه الإلكتروني ودورته ومجموعته ورقم تأكسده.",
  note: "رقم الدورة = عدد مستويات الطاقة، ورقم المجموعة = عدد إلكترونات التكافؤ (المستوى الأخير). عناصر المجموعة الواحدة متشابهة في خصائصها.",
  tasks: [
    { q: "اختر الصوديوم Na وتأمّل توزيعه ٢، ٨، ١", ok: function (s) { return s.seen.Na; } },
    { q: "اعثر على العنصر الذي توزيعه ٢، ٨، ٢ (الدورة ٣، المجموعة IIA)", ok: function (s) { return s.cfg === "2,8,2"; } },
    { q: "اختر غازاً نبيلاً (المجموعة VIIIA) لا يشكّل مركبات", ok: function (s) { return s.noble; } }],
  init: function (s) { s.seen = {}; s.cfg = ""; s.noble = false; },
  custom: function (host, api, s) {
    var EL = [["Li", "ليثيوم", 3, 7], ["Be", "بيريليوم", 4, 9], ["B", "بورون", 5, 11], ["C", "كربون", 6, 12], ["N", "نيتروجين", 7, 14], ["O", "أكسجين", 8, 16], ["F", "فلور", 9, 19], ["Ne", "نيون", 10, 20],
      ["Na", "صوديوم", 11, 23], ["Mg", "مغنيسيوم", 12, 24], ["Al", "ألمنيوم", 13, 27], ["Si", "سيليكون", 14, 28], ["P", "فوسفور", 15, 31], ["S", "كبريت", 16, 32], ["Cl", "كلور", 17, 35], ["Ar", "أرجون", 18, 40], ["K", "بوتاسيوم", 19, 39], ["Ca", "كالسيوم", 20, 40]];
    var ROM = ["", "IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"], GN = { 1: "الفلزات القلوية", 2: "الفلزات القلوية الترابية", 7: "الهالوجينات", 8: "الغازات النبيلة (الخاملة)" };
    function cfgOf(z) { var cap = [2, 8, 8, 2], out = [], r = z; for (var i = 0; i < 4 && r > 0; i++) { var k = Math.min(cap[i], r); out.push(k); r -= k; } return out; }
    var ar = api.ar, E = api.el, grid = E("div"); grid.style.cssText = "display:grid;grid-template-columns:repeat(8,1fr);gap:4px;direction:ltr;margin-bottom:8px";
    var cells = {}, hd = ["IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"];
    hd.forEach(function (h) { var d = E("div", "", h); d.style.cssText = "font-size:.72rem;text-align:center;color:#7a6a40;font-weight:700"; grid.appendChild(d); });
    for (var p = 2; p <= 4; p++) for (var g = 1; g <= 8; g++) {
      var e = EL.filter(function (x) { var c = cfgOf(x[2]); return c.length === p && (c[c.length - 1] === g || (p === 4 && c[c.length - 1] === g)); })[0];
      if (!e) { grid.appendChild(E("div")); continue; }
      (function (e) { var b = E("button", "", e[0]); b.type = "button"; b.style.cssText = "border:2px solid #e9dfc8;background:#fffdf0;border-radius:10px;padding:8px 0;font-weight:700;font-size:.95rem;color:#0a5230"; b.onclick = function () { pick(e); }; cells[e[0]] = b; grid.appendChild(b); })(e);
    }
    var cv = E("canvas"); cv.width = 720; cv.height = 400; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px"; var c = cv.getContext("2d"); c.scale(2, 2);
    var info = E("div", "ro"); host.append(grid, cv, info);
    function pick(e, init) {
      var z = e[2], cf = cfgOf(z), val = cf[cf.length - 1], per = cf.length, grp = val, key = cf.join(",");
      s.seen[e[0]] = true; s.cfg = key; s.noble = grp === 8; Object.keys(cells).forEach(function (k) { cells[k].style.background = k === e[0] ? "#ffc107" : "#fffdf0"; });
      c.clearRect(0, 0, 360, 200); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 200);
      var cx = 180, cy = 100, sp = per === 4 ? 21 : 24, r0 = 26;
      cf.forEach(function (n, i) { var r = r0 + sp * i; c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
        for (var j = 0; j < n; j++) { var a = j / n * 6.2832 - 1.57 + i * .4; c.fillStyle = i === per - 1 ? "#ffc107" : "#00a152"; c.strokeStyle = "#0a5230"; c.lineWidth = 1; c.beginPath(); c.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 0, 7); c.fill(); c.stroke(); } });
      c.fillStyle = "#d64545"; c.beginPath(); c.arc(cx, cy, 18, 0, 7); c.fill(); api.text(c, e[0], cx, cy, { b: 1, size: 15, col: "#fff", ltr: 1 });
      api.text(c, "مستوى التكافؤ", 60, 18, { size: 11, col: "#7a6a40" }); c.fillStyle = "#ffc107"; c.beginPath(); c.arc(112, 18, 4.5, 0, 7); c.fill();
      var ox = grp <= 3 ? "+" + ar(grp) : (grp >= 5 && grp <= 7 ? "−" + ar(8 - grp) : (grp === 8 ? "لا يوجد" : "—"));
      var ty = grp <= 3 && e[0] !== "Be" && e[0] !== "B" ? "أيونية فقط" : (grp >= 5 && grp <= 7 ? "أيونية وتشاركية" : (grp === 8 ? "لا يشكّل مركبات" : "—"));
      var rows = [["العنصر", e[1] + " (" + e[0] + ")"], ["العدد الذري Z", ar(z)], ["العدد الكتلي A", ar(e[3])], ["التوزيع الإلكتروني", cf.map(ar).join(", ")], ["الدورة", ar(per)], ["المجموعة", ROM[grp] + (GN[grp] ? " — " + GN[grp] : "")], ["إلكترونات التكافؤ", ar(val)], ["رقم التأكسد", ox], ["نوع المركبات", ty]];
      info.innerHTML = ""; rows.forEach(function (r) { var d = E("div", "", r[0]), b = E("b", "", r[1]); b.style.direction = r[0] === "التوزيع الإلكتروني" ? "ltr" : "rtl"; d.appendChild(b); info.appendChild(d); });
      if (!init) api.change();
    }
    pick(EL[3], true);
  }
});

/* energy_diagram.js */
/* الطاقة في التفاعلات الكيميائية: مخطّط المحتوى الحراري لتفاعل طارد وماصّ */
SIMS.register("che_energy_diagram", {
  lesson: "الطاقة في التفاعلات الكيميائية", title: "مخطّط الطاقة: طارد وماصّ",
  goal: "حرّك مستويي المحتوى الحراري للمتفاعلات والنواتج، أو اختر مثالاً جاهزاً؛ ولاحظ إشارة ΔH ونوع التفاعل.",
  note: "ΔH = H(النواتج) − H(المتفاعلات): إذا كانت سالبة فالتفاعل طارد للطاقة، وإذا كانت موجبة فهو ماصّ، والطاقة الكلية محفوظة.",
  height: 270, anim: true,
  init: function (s) { s.r = 70; s.p = 30; s.seenExo = false; s.seenEndo = false; },
  controls: [
    { k: "r", label: "H المتفاعلات", min: 10, max: 90, step: 5, v: 70, unit: "وحدة" },
    { k: "p", label: "H النواتج", min: 10, max: 90, step: 5, v: 30, unit: "وحدة" }],
  buttons: [
    { label: "🔥 طارد: HCl + NaOH", on: function (s) { s.r = 75; s.p = 30; s.ex = "hcl"; } },
    { label: "❄ ماصّ: CaCO₃ بالحرارة", on: function (s) { s.r = 25; s.p = 70; s.ex = "caco3"; } }],
  readouts: [
    { label: "ΔH = H(نواتج) − H(متفاعلات)", fn: function (s) { var d = s.p - s.r; return (d > 0 ? "+" : d < 0 ? "−" : "") + SIMS.ar(Math.abs(d)) + " وحدة"; } },
    { label: "نوع التفاعل", fn: function (s) { var d = s.p - s.r; return d < 0 ? "طارد للطاقة" : d > 0 ? "ماصّ للطاقة" : "لا تغيّر في الطاقة"; } },
    { label: "الحرارة في المعادلة", fn: function (s) { var d = s.p - s.r; return d < 0 ? "في جهة النواتج" : d > 0 ? "في جهة المتفاعلات" : "—"; } }],
  tasks: [
    { q: "اجعل التفاعل طارداً للطاقة (ΔH سالبة)", ok: function (s) { return s.seenExo; } },
    { q: "اجعل التفاعل ماصّاً للطاقة (ΔH موجبة)", ok: function (s) { return s.seenEndo; } }],
  draw: function (c, W, H, s, t, api) {
    var d = s.p - s.r; if (d < 0) s.seenExo = true; if (d > 0) s.seenEndo = true;
    var gx = 54, gy = 20, gh = 200, Y = function (h) { return gy + gh - h / 100 * gh; };
    c.strokeStyle = "#5c5030"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx, gy + gh); c.lineTo(W - 10, gy + gh); c.stroke();
    api.text(c, "H", gx - 14, gy + 8, { b: 1, size: 14, ltr: 1, col: "#0a5230" }); api.text(c, "مسار التفاعل", W / 2 + 20, gy + gh + 18, { size: 11, col: "#7a6a40" });
    var yr = Y(s.r), yp = Y(s.p), x1 = gx + 16, x2 = gx + 110, x3 = W - 120, x4 = W - 24;
    c.strokeStyle = "#e8a33d"; c.lineWidth = 5; c.beginPath(); c.moveTo(x1, yr); c.lineTo(x2, yr); c.stroke(); c.strokeStyle = "#4a7fb5"; c.beginPath(); c.moveTo(x3, yp); c.lineTo(x4, yp); c.stroke();
    c.strokeStyle = "#b9ad88"; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x2, yr); c.lineTo(x3, yp); c.stroke(); c.setLineDash([]);
    api.text(c, "المتفاعلات", (x1 + x2) / 2, yr - 12, { size: 12, b: 1, col: "#a8741a" }); api.text(c, "النواتج", (x3 + x4) / 2, yp - 12, { size: 12, b: 1, col: "#2f5f94" });
    if (Math.abs(d) > 0) { var ax = (x2 + x3) / 2 + 10, col = d < 0 ? "#1f9d55" : "#d64545"; c.setLineDash([3, 3]); c.strokeStyle = "#b9ad88"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x2, yr); c.lineTo(ax + 18, yr); c.moveTo(x3, yp); c.lineTo(ax + 18, yp); c.stroke(); c.setLineDash([]); var pul = 1 + .08 * Math.sin(t * 4); api.arrow(c, ax, yr, ax, yp + (d < 0 ? 8 : -8) * 1, col, 4 * pul); api.text(c, "ΔH = " + (d > 0 ? "+" : "−") + SIMS.ar(Math.abs(d)), ax + 12, (yr + yp) / 2, { b: 1, size: 14, col: col, al: "left", ltr: 1 }); }
    api.text(c, d < 0 ? "طارد: يُطلِق طاقة 🔥" : d > 0 ? "ماصّ: يحتاج طاقة ❄" : "", W / 2 + 20, gy + 6, { b: 1, size: 13, col: d < 0 ? "#1f9d55" : "#d64545" });
    if (s.ex) api.text(c, s.ex === "hcl" ? "مثال: تعادل HCl مع NaOH" : "مثال: تحلل CaCO₃ بالحرارة", W / 2 + 20, gy + 26, { size: 11, col: "#7a6a40" });
  }
});

/* hydrocarbons.js */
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

/* mole_converter.js */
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

/* silicon.js */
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

/* stoich.js */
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
