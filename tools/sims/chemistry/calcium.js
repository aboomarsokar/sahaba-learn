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
