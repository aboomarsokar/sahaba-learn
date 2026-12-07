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
