/* ===== محرّكات ألعاب رياضيات الصف الأول (ج): التعريف والكسور ومجموعات الأشكال ===== */

/* ---- بطاقة تعريف بعددٍ: اضغط على العناصر لتُعدّ ثم «فهمت» ---- */
E.learn = function (box, a, ctx) {
  var n = a.n, e = a.e || "🍎", k = 0;
  ctx.say(fmt(a.say || "هذا هو العدد {nw}. اضغط على كلّ واحدةٍ لنعدّ معاً.", { n: ar(n), nw: words(n) }));
  var c = el("div", "learn"); c.appendChild(el("div", "lbig", ar(n))); c.appendChild(el("div", "lw", words(n)));
  var g = el("div", "grp"), its = [];
  for (var i = 0; i < n; i++) { var it = el("button", "it", e); it.type = "button"; it.onclick = function () { var me = this; k = k >= n ? 1 : k + 1; me.classList.add("shake"); setTimeout(function () { me.classList.remove("shake"); }, 400); ctx.num(k); }; its.push(it); g.appendChild(it); }
  c.appendChild(g); box.appendChild(c);
  var b = el("button", "btn big", "✔ فهمت"); b.type = "button"; b.onclick = function () { ctx.good(); }; var w = el("div"); w.style.textAlign = "center"; w.appendChild(b); box.appendChild(w);
  ctx.hint = function () { b.classList.add("hint"); }; ctx.solve = function () { b.click(); };
};

/* ---- بطاقة معلومة قصيرة ---- */
E.info = function (box, a, ctx) {
  ctx.say(a.say || "اقرأ معي.");
  var d = el("div", "infob", a.html || ""); box.appendChild(d);
  if (a.vis) box.appendChild(el("div", "vis", a.vis));
  var b = el("button", "btn big", a.btn || "✔ فهمت"); b.type = "button"; b.onclick = function () { ctx.good(); }; var w = el("div"); w.style.textAlign = "center"; w.appendChild(b); box.appendChild(w);
  ctx.hint = function () { b.classList.add("hint"); }; ctx.solve = function () { b.click(); };
};

/* ---- النصف والرُّبع: لوّن أو سمِّ الجزء ---- */
E.frac = function (box, a, ctx) {
  var mode = a.mode || pick(["color", "name"]), parts = a.parts || pick([2, 4]), shape = a.shape || pick(["circ", "sq"]), fin = false;
  var P = {
    circ: { 2: ["M50 10 A40 40 0 0 1 50 90 Z", "M50 10 A40 40 0 0 0 50 90 Z"], 4: ["M50 50 L50 10 A40 40 0 0 1 90 50 Z", "M50 50 L90 50 A40 40 0 0 1 50 90 Z", "M50 50 L50 90 A40 40 0 0 1 10 50 Z", "M50 50 L10 50 A40 40 0 0 1 50 10 Z"] },
    sq: { 2: ["M10 10 H50 V90 H10 Z", "M50 10 H90 V90 H50 Z"], 4: ["M10 10 H50 V50 H10 Z", "M50 10 H90 V50 H50 Z", "M10 50 H50 V90 H10 Z", "M50 50 H90 V90 H50 Z"] }
  };
  var ps = P[shape][parts], name = parts === 2 ? "النصف" : "الرُّبع";
  var svg = '<svg viewBox="0 0 100 100" class="fshape">';
  ps.forEach(function (d, i) { svg += '<path class="fp" data-i="' + i + '" d="' + d + '" fill="' + (mode === "name" && i === 0 ? "#ffca28" : "#fff") + '" stroke="#5d4037" stroke-width="3" stroke-linejoin="round"/>'; });
  svg += "</svg>";
  box.appendChild(el("div", "vis", svg)); var paths = Array.prototype.slice.call(box.querySelectorAll(".fp"));
  if (mode === "color") {
    ctx.say("لوّن " + name + " الشكل: اضغط على جزءٍ واحد، ثم «تم».");
    paths.forEach(function (p) { p.addEventListener("click", function () { if (fin) return; var on = p.getAttribute("fill") !== "#ffca28"; p.setAttribute("fill", on ? "#ffca28" : "#fff"); }); });
    var b = el("button", "btn big", "✔ تم"); b.type = "button";
    b.onclick = function () { if (fin) return; var c = paths.filter(function (p) { return p.getAttribute("fill") === "#ffca28"; }).length; if (c === 1) { fin = true; ctx.good(); } else { ctx.say(c === 0 ? "لوّن جزءاً واحداً من أجزاء الشكل المتساوية." : "جزءٌ واحدٌ فقط يمثّل " + name + "."); ctx.bad(); } };
    var w = el("div"); w.style.textAlign = "center"; w.appendChild(b); box.appendChild(w);
    ctx.hint = function () { paths[0].classList.add("hintsvg"); };
    ctx.solve = function () { paths[0].setAttribute("fill", "#ffca28"); b.click(); };
  } else {
    ctx.say("الشكل مقسومٌ إلى " + words(parts) + " أجزاءٍ متساوية. ما الجزء الملوّن؟");
    var row = el("div", "opts"), btns = [];
    [[2, "النصف"], [4, "الرُّبع"]].forEach(function (o) {
      var t = el("button", "tile wide", fracHTML(1, o[0]) + ' <span style="font-size:1.1rem">' + o[1] + "</span>"); t.type = "button"; t.dataset.v = o[0];
      t.onclick = function () { if (fin) return; if (o[0] === parts) { fin = true; t.classList.add("ok"); ctx.good(); } else { t.classList.add("no"); ctx.bad(); } };
      btns.push(t); row.appendChild(t);
    });
    box.appendChild(row);
    ctx.hint = function () { btns.forEach(function (t) { if (+t.dataset.v === parts) t.classList.add("hint"); }); };
    ctx.solve = function () { btns.forEach(function (t) { if (+t.dataset.v === parts) t.click(); }); };
  }
};

/* ---- مجموعات المطابقة ---- */
function shp(k) {
  var s = {
    sq: '<rect x="18" y="18" width="64" height="64" rx="4" fill="#ef5350"/>',
    rect: '<rect x="6" y="28" width="88" height="44" rx="4" fill="#42a5f5"/>',
    tri: '<polygon points="50,10 92,88 8,88" fill="#66bb6a"/>',
    circ: '<circle cx="50" cy="50" r="40" fill="#ffca28"/>'
  }[k];
  return '<svg viewBox="0 0 100 100" stroke="#3e2723" stroke-width="4" stroke-linejoin="round">' + s + "</svg>";
}
var SOLID = {
  cube: '<svg viewBox="0 0 100 100" stroke="#1e3a5f" stroke-width="3" stroke-linejoin="round"><polygon points="20,38 60,38 60,86 20,86" fill="#90caf9"/><polygon points="20,38 40,16 80,16 60,38" fill="#bbdefb"/><polygon points="60,38 80,16 80,64 60,86" fill="#64b5f6"/></svg>',
  cuboid: '<svg viewBox="0 0 100 100" stroke="#5d3a00" stroke-width="3" stroke-linejoin="round"><polygon points="6,44 66,44 66,84 6,84" fill="#ffcc80"/><polygon points="6,44 26,24 86,24 66,44" fill="#ffe0b2"/><polygon points="66,44 86,24 86,64 66,84" fill="#ffb74d"/></svg>',
  sphere: '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg" cx=".35" cy=".35"><stop offset="0" stop-color="#fff59d"/><stop offset="1" stop-color="#ef6c00"/></radialGradient></defs><circle cx="50" cy="52" r="38" fill="url(#rg)" stroke="#7a4a00" stroke-width="3"/></svg>'
};
var SETS = {
  shapes2d: function () { return { say: "اسحب كلّ شكلٍ إلى اسمه.", pairs: [["sq", "مُرَبَّع"], ["rect", "مُستطيل"], ["tri", "مُثلَّث"], ["circ", "دائرة"]].map(function (p) { return { id: p[0], label: p[1], tv: "؟", iv: shp(p[0]) }; }) }; },
  solids: function () { return { keep: true, say: "اسحب كلّ شيءٍ إلى المجسّم الذي يشبهه.", pairs: [{ id: "cube", label: "المكعّب", tv: SOLID.cube, iv: pick(["🎲", "🧊"]) }, { id: "cuboid", label: "متوازي المستطيلات", tv: SOLID.cuboid, iv: pick(["📦", "🧃", "📚"]) }, { id: "sphere", label: "الكرة", tv: SOLID.sphere, iv: pick(["⚽", "🏀", "🌍"]) }] }; }
};
function lineSvg(k) {
  var d;
  if (k === "s") { var y1 = rnd(10, 50), y2 = rnd(10, 50); d = "M8 " + y1 + " L92 " + y2; }
  else { var cy = pick([-15, 75]), y = rnd(25, 35); d = "M8 " + y + " Q50 " + cy + " 92 " + y; if (Math.random() < .4) d = "M8 45 C30 -10 70 110 92 15"; }
  return '<svg viewBox="0 0 100 60" fill="none" stroke="#1565c0" stroke-width="6" stroke-linecap="round"><path d="' + d + '"/></svg>';
}
var CSETS = {
  lines: function () { var it = []; for (var i = 0; i < 3; i++) { it.push({ k: "s", v: lineSvg("s") }); it.push({ k: "c", v: lineSvg("c") }); } return { say: "اسحب كلّ خطٍّ إلى صندوقه: قطعة مستقيمة أو مُنحنى.", bins: [{ k: "s", label: "قطعة مستقيمة" }, { k: "c", label: "مُنحنى" }], items: shuffle(it) }; },
  roll: function () { return { say: "أيّ الأشياء يتدحرج؟ اسحب كلّ شيءٍ إلى صندوقه.", bins: [{ k: "r", label: "يتدحرج" }, { k: "f", label: "لا يتدحرج" }], items: shuffle(shuffle(["⚽", "🏀", "🌍"]).slice(0, 2).map(function (x) { return { k: "r", v: x }; }).concat(shuffle(["🎲", "📦", "🧊", "🧃"]).slice(0, 2).map(function (x) { return { k: "f", v: x }; }))) }; }
};
