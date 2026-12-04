/* ===== محرّكات ألعاب الإنجليزية للصف الأول ===== */
var VOC = window.E1.vocab;
var E = {};
var RECENT = [];
var COL = { red: "#e53935", blue: "#1e88e5", green: "#43a047", yellow: "#fdd835", white: "#ffffff", black: "#212121" };
var COLAR = { red: "أحمر", blue: "أزرق", green: "أخضر", yellow: "أصفر", white: "أبيض", black: "أسود" };
var CH = {
  amir: { sex: "m", shirt: "#42a5f5", hair: "#3e2723" }, sami: { sex: "m", shirt: "#43a047", hair: "#5d4037", num: "7" },
  tala: { sex: "f", shirt: "#fdd835", hair: "#3e2723" }, salwa: { sex: "f", shirt: "#ec407a", hair: "#6d4c41" }
};
function kidSvg(o) {
  o = o || {}; var sh = o.shirt || "#42a5f5", hr = o.hair || "#3e2723", sk = o.skin || "#ffcc99", g = o.sex === "f", s = o.s || 1, w = Math.round(76 * s), pose = o.pose || "";
  var arms = pose === "wave" ? '<rect x="12" y="62" width="12" height="42" rx="6" fill="' + sk + '"/><path d="M76 66 L92 34" stroke="' + sk + '" stroke-width="12" stroke-linecap="round"/>' : '<rect x="12" y="60" width="12" height="44" rx="6" fill="' + sk + '"/><rect x="76" y="60" width="12" height="44" rx="6" fill="' + sk + '"/>';
  var body = g ? '<path d="M30 56 H70 L82 114 H18 Z" fill="' + sh + '"/>' : '<rect x="28" y="56" width="44" height="52" rx="10" fill="' + sh + '"/>';
  var hair = g ? '<path d="M26 36 Q26 8 50 10 Q74 8 74 36 L76 62 L66 62 L66 32 Q50 22 34 32 L34 62 L24 62 Z" fill="' + hr + '"/>' : '<path d="M27 32 Q50 2 73 32 Q50 20 27 32Z" fill="' + hr + '"/>';
  return '<svg class="kidsvg" viewBox="0 0 100 160" style="width:' + w + 'px" aria-hidden="true">' +
    '<rect x="36" y="104" width="12" height="48" rx="5" fill="' + (g ? sk : "#5c6bc0") + '"/><rect x="52" y="104" width="12" height="48" rx="5" fill="' + (g ? sk : "#5c6bc0") + '"/>' +
    '<ellipse cx="42" cy="154" rx="10" ry="5" fill="#333"/><ellipse cx="58" cy="154" rx="10" ry="5" fill="#333"/>' + arms + body +
    (o.num ? '<text x="50" y="92" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">' + o.num + "</text>" : "") +
    '<circle cx="50" cy="36" r="22" fill="' + sk + '"/>' + hair +
    '<circle cx="42" cy="38" r="2.6" fill="#222"/><circle cx="58" cy="38" r="2.6" fill="#222"/><path d="M42 46 Q50 53 58 46" stroke="#222" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
}
function blobSvg(c) { return '<svg viewBox="0 0 100 100"><path d="M50 8 L60 24 L80 14 L78 36 L94 44 L80 58 L88 80 L64 74 L54 92 L44 74 L20 84 L24 62 L8 50 L26 40 L20 18 L40 26 Z" fill="' + c + '" stroke="' + (c === "#ffffff" ? "#aaa" : "rgba(0,0,0,.25)") + '" stroke-width="3" stroke-linejoin="round"/></svg>'; }
var IC = {
  amir: function () { return kidSvg(CH.amir); }, sami: function () { return kidSvg(CH.sami); }, tala: function () { return kidSvg(CH.tala); }, salwa: function () { return kidSvg(CH.salwa); },
  blob: function (id) { return blobSvg(COL[id]); },
  date: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="34" rx="12" ry="22" transform="rotate(25 32 34)" fill="#6d3b1a"/><path d="M26 18 Q30 30 26 46" stroke="#a1672f" stroke-width="3" fill="none" stroke-linecap="round" transform="rotate(25 32 34)"/><path d="M40 10 q4 -4 8 -2" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  board: '<svg viewBox="0 0 80 64"><rect x="4" y="6" width="72" height="44" rx="4" fill="#2e7d4f" stroke="#8d6e63" stroke-width="5"/><path d="M14 20 h28 M14 30 h40 M14 40 h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="30" y="54" width="20" height="4" fill="#8d6e63"/></svg>',
  desk: '<svg viewBox="0 0 80 64"><rect x="6" y="14" width="68" height="10" rx="3" fill="#ffb74d" stroke="#a1661a" stroke-width="3"/><rect x="12" y="24" width="6" height="32" fill="#a1661a"/><rect x="62" y="24" width="6" height="32" fill="#a1661a"/><rect x="20" y="28" width="40" height="14" rx="2" fill="#ffe0b2" stroke="#a1661a" stroke-width="2"/></svg>',
  table: '<svg viewBox="0 0 80 64"><rect x="6" y="18" width="68" height="8" rx="3" fill="#bc8a5f" stroke="#7a5230" stroke-width="3"/><rect x="12" y="26" width="6" height="30" fill="#7a5230"/><rect x="62" y="26" width="6" height="30" fill="#7a5230"/></svg>',
  skirt: '<svg viewBox="0 0 64 64"><path d="M20 12 H44 L56 52 H8 Z" fill="#ec407a" stroke="#ad1457" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="9" width="24" height="6" fill="#ad1457"/></svg>',
  fig: '<svg viewBox="0 0 64 64"><path d="M32 14 C20 16 8 30 12 44 C16 56 48 56 52 44 C56 30 44 16 32 14 Z" fill="#6a3d7c" stroke="#3b2147" stroke-width="3"/><path d="M28 14 q4 -8 8 0" fill="#8bc34a" stroke="#4e7a1f" stroke-width="3" stroke-linejoin="round"/><path d="M22 28 q4 6 2 14 M34 26 q4 8 0 18 M44 30 q2 6 -2 12" stroke="#b58bc7" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
  head: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#ffcc99" stroke="#c98d55" stroke-width="3"/><path d="M10 32 Q12 8 32 8 Q52 8 54 32 Q44 18 32 20 Q20 18 10 32Z" fill="#3e2723"/><circle cx="24" cy="36" r="2.5" fill="#222"/><circle cx="40" cy="36" r="2.5" fill="#222"/><path d="M25 46 Q32 52 39 46" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>'
};
function ico(id) {
  var v = VOC[id]; if (!v) return ""; var k = v.ic;
  if (k.indexOf("svg:") === 0) { var n = k.slice(4), f = IC[n]; return '<span class="sv">' + (typeof f === "function" ? f(id) : f) + "</span>"; }
  return '<span class="em">' + k + "</span>";
}
/* ---------- أدوات مشتركة ---------- */
function fresh(list) { var c = list.filter(function (x) { return RECENT.indexOf(x) < 0; }), t = pick(c.length ? c : list); RECENT.push(t); if (RECENT.length > 2) RECENT.shift(); return t; }
function distract(target, pool, extra, n) {
  var arr = shuffle(pool.filter(function (x) { return x !== target; })), ex = shuffle((extra || []).filter(function (x) { return x !== target && arr.indexOf(x) < 0; }));
  var out = arr.concat(ex).slice(0, n - 1); out.push(target); return shuffle(out);
}
function allIds() { return Object.keys(VOC); }
function enOf(id) { return VOC[id].en; }
function replay(box, getText) { var b = el("button", "fb rep", "🔊 اسمعها مرّةً أخرى"); b.type = "button"; b.onclick = function () { speakEn(getText()); }; var w = el("div"); w.style.textAlign = "center"; w.appendChild(b); box.appendChild(w); return b; }
function say2(ctx, arT, en) { ctx.say(arT, en); }

/* ---- استمع: اضغط على كلّ صورةٍ لتسمع اسمها ---- */
E.hear = function (box, a, ctx) {
  var ws = a.w, seen = {}, n = 0, fin = false;
  ctx.say("اضغط على كلّ صورةٍ لتسمع اسمها بالإنجليزية 🎧");
  var cnt = el("div", "cnt", ar(0) + " / " + ar(ws.length)), sc = el("div", "scene2 bg-" + (a.bg || "p")), pics = el("div", "pics"), bs = [];
  ws.forEach(function (id) {
    var b = el("button", "pic", ico(id) + '<span class="lab"></span>'); b.type = "button"; b.dataset.id = id;
    b.onclick = function () {
      speakEn(enOf(id)); b.querySelector(".lab").textContent = enOf(id);
      if (!seen[id]) { seen[id] = 1; n++; b.classList.add("seen"); cnt.textContent = ar(n) + " / " + ar(ws.length); if (n === ws.length && !fin) { fin = true; ctx.good(); } }
    };
    bs.push(b); pics.appendChild(b);
  });
  sc.appendChild(pics); box.appendChild(sc); box.appendChild(cnt);
  ctx.hint = function () { for (var i = 0; i < bs.length; i++) if (!seen[bs[i].dataset.id]) { bs[i].classList.add("hint"); break; } };
  ctx.solve = function () { bs.forEach(function (b) { b.click(); }); };
};

/* ---- تعلّم: بطاقات الكلمات ---- */
E.flash = function (box, a, ctx) {
  var ws = a.w, i = 0, seen = {}, fin = false;
  ctx.say("هذه كلمات الدرس. اضغط على الصورة لتسمعها، ثم اضغط «التالي».");
  var card = el("button", "fcard"), nav = el("div", "fnav"), prev = el("button", "btn alt", "السابق ›"), next = el("button", "btn", "‹ التالي"), dots = el("div", "fdots");
  card.type = "button"; prev.type = "button"; next.type = "button";
  function show() {
    var id = ws[i], v = VOC[id]; seen[i] = 1;
    card.innerHTML = '<div class="big">' + ico(id) + '</div><div class="en wbig">' + esc(v.en) + '</div><div class="arm">' + esc(v.ar) + "</div>" + (v.s ? '<div class="en sent">' + esc(v.s) + "</div>" : "");
    var d = ""; for (var k = 0; k < ws.length; k++) d += '<i class="' + (k === i ? "on" : seen[k] ? "dn" : "") + '"></i>'; dots.innerHTML = d;
    prev.style.visibility = i ? "visible" : "hidden"; next.textContent = i === ws.length - 1 ? "✔ تعلّمت" : "‹ التالي";
    speakEn(v.s && /^[A-Z]/.test(v.s) && v.s.length < 24 ? v.en + ". " + v.s : v.en);
  }
  card.onclick = function () { speakEn(VOC[ws[i]].en); };
  prev.onclick = function () { if (i > 0) { i--; show(); } };
  next.onclick = function () { if (i < ws.length - 1) { i++; show(); } else if (!fin && Object.keys(seen).length === ws.length) { fin = true; ctx.good(); } };
  nav.appendChild(next); nav.appendChild(prev); box.appendChild(dots); box.appendChild(card); box.appendChild(nav); show();
  ctx.hint = function () { next.classList.add("hint"); };
  ctx.solve = function () { for (var k = 0; k < ws.length + 1; k++) next.click(); };
};

/* ---- اختر: اسمع فاختر الصورة (أو شاهد فاختر الكلمة) ---- */
E.choose = function (box, a, ctx) {
  var ws = a.w, mode = a.mode || "pic", t = fresh(ws), ops = distract(t, ws, a.x || [], a.n || 3), fin = false, tiles = [];
  var spoken = (a.q || "{en}").replace("{en}", enOf(t));
  if (mode === "pic") {
    ctx.say("اسمع الكلمة ثم اضغط على الصورة الصحيحة 👂", spoken);
    replay(box, function () { return spoken; });
    var row = el("div", "pics");
    ops.forEach(function (id) {
      var b = el("button", "pic", ico(id) + '<span class="lab"></span>'); b.type = "button"; b.dataset.id = id;
      b.onclick = function () { if (fin || b.disabled) return; if (id === t) { fin = true; b.classList.add("ok"); b.querySelector(".lab").textContent = enOf(id); ctx.good(); } else { b.classList.add("no"); b.disabled = true; ctx.bad(); } };
      tiles.push(b); row.appendChild(b);
    });
    box.appendChild(row);
  } else {
    ctx.say("ما اسم هذه الصورة بالإنجليزية؟ اضغط الكلمة الصحيحة.");
    var big = el("div", "big center", ico(t)); box.appendChild(big);
    var row2 = el("div", "opts");
    ops.forEach(function (id) {
      var b = el("button", "tile wide en", esc(enOf(id))); b.type = "button"; b.dataset.id = id;
      b.onclick = function () { if (fin || b.disabled) return; speakEn(enOf(id)); if (id === t) { fin = true; b.classList.add("ok"); ctx.good(); } else { b.classList.add("no"); b.disabled = true; ctx.bad(); } };
      tiles.push(b); row2.appendChild(b);
    });
    box.appendChild(row2);
  }
  ctx.hint = function () { tiles.forEach(function (b) { if (b.dataset.id === t) b.classList.add("hint"); }); };
  ctx.solve = function () { tiles.forEach(function (b) { if (b.dataset.id === t) b.click(); }); };
};

/* ---- أكمل الحرف الناقص (مثل الكتاب: _ig) ---- */
E.spell = function (box, a, ctx) {
  var ws = a.w.filter(function (id) { return /^[a-z]+$/i.test(enOf(id)); }); if (!ws.length) return E.choose(box, a, ctx);
  var t = fresh(ws), en = enOf(t), first = en.charAt(0).toLowerCase(), fin = false, tiles = [];
  ctx.say("أيّ حرفٍ ناقص؟ اسمع الكلمة ثم أكملها.", en);
  var L = "abcdefghijklmnopqrstuvwxyz".split(""), ops = [first]; while (ops.length < 3) { var c = pick(L); if (ops.indexOf(c) < 0) ops.push(c); }
  box.appendChild(el("div", "big center", ico(t)));
  var w = el("div", "spellw en", '<span class="blank">&nbsp;</span>' + esc(en.slice(1))); box.appendChild(w);
  replay(box, function () { return en; });
  var row = el("div", "opts");
  shuffle(ops).forEach(function (l) {
    var b = el("button", "tile en", l); b.type = "button"; b.dataset.l = l;
    b.onclick = function () { if (fin || b.disabled) return; if (l === first) { fin = true; b.classList.add("ok"); w.querySelector(".blank").textContent = en.charAt(0); w.classList.add("okw"); ctx.good(); } else { b.classList.add("no"); b.disabled = true; ctx.bad(); } };
    tiles.push(b); row.appendChild(b);
  });
  box.appendChild(row);
  ctx.hint = function () { tiles.forEach(function (b) { if (b.dataset.l === first) b.classList.add("hint"); }); };
  ctx.solve = function () { tiles.forEach(function (b) { if (b.dataset.l === first) b.click(); }); };
};

/* ---- عدّ واختر الرقم (How many?) ---- */
E.count = function (box, a, ctx) {
  var id = pick(a.w), n = rnd(a.min || 1, a.max || 3), fin = false, tiles = [], k = 0;
  ctx.say("عُدّ الصور بالضغط عليها ثم اختر الرقم. How many?", "How many?");
  var g = el("div", "cgrp");
  for (var i = 0; i < n; i++) { var b = el("button", "it cnti", ico(id)); b.type = "button"; b.onclick = function () { if (this.dataset.c) return; this.dataset.c = 1; k++; this.classList.add("tapped"); var bd = el("span", "bdg", String(k)); this.appendChild(bd); ctx.num(k); }; g.appendChild(b); }
  box.appendChild(g);
  var vals = [n], gd = 0; while (vals.length < 3 && gd++ < 50) { var v = n + pick([-2, -1, 1, 2]); if (v >= 1 && v <= 10 && vals.indexOf(v) < 0) vals.push(v); }
  var row = el("div", "opts");
  shuffle(vals).forEach(function (v) {
    var t = el("button", "tile", String(v)); t.type = "button"; t.dataset.v = v;
    t.onclick = function () { if (fin || t.disabled) return; if (v === n) { fin = true; t.classList.add("ok"); speakEn(String(n)); ctx.good(); } else { t.classList.add("no"); t.disabled = true; ctx.bad(); } };
    tiles.push(t); row.appendChild(t);
  });
  box.appendChild(row);
  ctx.hint = function () { tiles.forEach(function (t) { if (+t.dataset.v === n) t.classList.add("hint"); }); };
  ctx.solve = function () { tiles.forEach(function (t) { if (+t.dataset.v === n) t.click(); }); };
};

/* ---- وصّل الكلمة بصورتها ---- */
E.match = function (box, a, ctx) {
  var ids = a.w.slice(), fin = false, done = 0;
  ctx.say("اسحب كلّ كلمةٍ إلى صورتها. اضغط على الكلمة لتسمعها 🎯");
  var tg = el("div", "mtargets"), tray = el("div", "tray row"), tgs = [];
  shuffle(ids).forEach(function (id) {
    var t = el("div", "mt dz"); t.dataset.id = id; t.innerHTML = '<div class="mv">' + ico(id) + '</div><div class="ml en"> </div>';
    t._drop = function (zn, nd) {
      if (fin || zn.classList.contains("full")) return false;
      if (nd.dataset.id !== id) { ctx.bad(); return false; }
      zn.classList.add("full"); zn.querySelector(".ml").textContent = enOf(id); nd._lock = true; nd.style.display = "none"; speakEn(enOf(id)); done++;
      if (done === ids.length) { fin = true; ctx.good(); } return true;
    };
    tgs.push(t); tg.appendChild(t);
  });
  shuffle(ids).forEach(function (id) { var d = el("div", "mi drgt wd en", esc(enOf(id))); d.dataset.id = id; tray.appendChild(d); dragify(d, { tap: function (nd) { speakEn(enOf(id)); select(nd); } }); });
  box.appendChild(tg); box.appendChild(tray);
  ctx.hint = function () { tgs.forEach(function (t) { if (!t.classList.contains("full")) t.classList.add("hint"); }); };
  ctx.solve = function () { tgs.forEach(function (t) { if (!t.classList.contains("full")) { var it = tray.querySelectorAll(".mi"); for (var i = 0; i < it.length; i++) if (it[i].dataset.id === t.dataset.id && !it[i]._lock) { t._drop(t, it[i]); break; } } }); };
};

/* ---- صنّف بالسحب إلى أماكنها ---- */
E.classify = function (box, a, ctx) {
  var fin = false, done = 0, items = shuffle(a.items);
  ctx.say(a.say || "اسحب كلّ صورةٍ إلى مكانها الصحيح.");
  var bins = el("div", "bins"), tray = el("div", "tray row"), bs = [];
  a.bins.forEach(function (b) {
    var z = el("div", "bin dz"); z.dataset.k = b.k; z.innerHTML = '<div class="bl"><span class="en">' + esc(b.en) + "</span><small>" + esc(b.ar) + '</small></div><div class="zin"></div>';
    z._drop = function (zn, nd) { if (fin) return false; if (nd.dataset.k !== b.k) { ctx.bad(); return false; } zn.querySelector(".zin").appendChild(nd); nd._lock = true; nd.classList.add("placed"); speakEn(enOf(nd.dataset.id)); done++; if (done === items.length) { fin = true; ctx.good(); } return true; };
    bs.push(z); bins.appendChild(z);
  });
  items.forEach(function (o) { var d = el("div", "mi drgt", ico(o.id)); d.dataset.k = o.k; d.dataset.id = o.id; tray.appendChild(d); dragify(d, { tap: function (nd) { speakEn(enOf(o.id)); select(nd); } }); });
  box.appendChild(bins); box.appendChild(tray);
  ctx.hint = function () { bs.forEach(function (b) { b.classList.add("hint"); }); };
  ctx.solve = function () { Array.prototype.slice.call(tray.querySelectorAll(".mi")).forEach(function (d) { bs.forEach(function (b) { if (b.dataset.k === d.dataset.k && !d._lock) b._drop(b, d); }); }); };
};

/* ---- قدِّم الطلب: طبق / صينية / سلّة / ألبِس الشخصية ---- */
E.serve = function (box, a, ctx) {
  var pool = a.w.slice(), k = a.k || 2, need = shuffle(pool).slice(0, k), got = [], fin = false, tg = a.target || "plate";
  var names = need.map(function (id) { var m = /^It's (an? )/.exec(VOC[id].s || ""); return (m ? m[1] : "") + enOf(id); });
  var list = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0];
  var line = (a.line || "I want {list}.").replace("{list}", list);
  ctx.say(a.say || "اسمع الطلب ثم اسحب ما طلبه إلى مكانه.", line);
  var bub = el("button", "ebub en", esc(line) + " 🔊"); bub.type = "button"; bub.onclick = function () { speakEn(line); }; box.appendChild(bub);
  var zone = el("div", "szone dz " + tg);
  var face = tg === "kid" ? '<div class="kidw">' + kidSvg({ sex: pick(["m", "f"]), shirt: "#bdbdbd", s: 1.5 }) + "</div>" : '<div class="szl">' + ({ plate: "🍽️", tray: "🥤", basket: "🧺", bag: "🎒" }[tg] || "🍽️") + "</div>";
  zone.innerHTML = face + '<div class="zin"></div>';
  zone._drop = function (zn, nd) {
    if (fin) return false; var id = nd.dataset.id;
    if (need.indexOf(id) < 0 || got.indexOf(id) >= 0) { ctx.bad(); return false; }
    got.push(id); nd._lock = true; nd.classList.add("placed"); zn.querySelector(".zin").appendChild(nd); speakEn(enOf(id));
    if (got.length === need.length) { fin = true; ctx.good(); } return true;
  };
  var tray = el("div", "tray row");
  shuffle(pool.concat(a.x || [])).slice(0, a.n || 6).forEach(function (id) { var d = el("div", "mi drgt", ico(id)); d.dataset.id = id; tray.appendChild(d); dragify(d, { tap: function (nd) { speakEn(enOf(id)); select(nd); } }); });
  need.forEach(function (id) { if (!tray.querySelector('[data-id="' + id + '"]')) { var d = el("div", "mi drgt", ico(id)); d.dataset.id = id; tray.appendChild(d); dragify(d, { tap: function (nd) { speakEn(enOf(id)); select(nd); } }); } });
  box.appendChild(zone); box.appendChild(tray);
  ctx.hint = function () { zone.classList.add("hint"); };
  ctx.solve = function () { need.forEach(function (id) { var d = tray.querySelector('[data-id="' + id + '"]'); if (d && !d._lock) zone._drop(zone, d); }); };
};

/* ---- ابحث في المشهد ---- */
E.seek = function (box, a, ctx) {
  var ids = a.w.slice(), k = a.k || 3, extra = shuffle(a.x || []).slice(0, Math.max(0, 8 - ids.length)), all = shuffle(ids.concat(extra)), tg = shuffle(ids).slice(0, k), idx = 0, fin = false, bs = [];
  var cnt = el("div", "cnt", ar(0) + " / " + ar(k)), f = el("div", "field seekf bg-" + (a.bg || "p"));
  all.forEach(function (id) {
    var b = el("button", "sk", ico(id)); b.type = "button"; b.dataset.id = id; b.style.transform = "rotate(" + rnd(-8, 8) + "deg)";
    b.onclick = function () {
      if (fin || b.classList.contains("found")) return;
      if (id === tg[idx]) { b.classList.add("found"); speakEn(enOf(id)); idx++; cnt.textContent = ar(idx) + " / " + ar(k); if (idx >= k) { fin = true; ctx.good(); } else prompt(); } else { b.classList.add("shake"); setTimeout(function () { b.classList.remove("shake"); }, 400); ctx.bad(); }
    };
    bs.push(b); f.appendChild(b);
  });
  var eb = el("button", "ebub en", ""); eb.type = "button"; eb.onclick = function () { speakEn("Find the " + enOf(tg[idx]) + "!"); };
  function prompt() { eb.textContent = "Find the " + enOf(tg[idx]) + "! 🔊"; ctx.say("ابحث عن الصورة المطلوبة 🔎", "Find the " + enOf(tg[idx]) + "!"); }
  box.appendChild(eb); box.appendChild(f); box.appendChild(cnt); prompt();
  ctx.hint = function () { bs.forEach(function (b) { if (b.dataset.id === tg[idx] && !b.classList.contains("found")) b.classList.add("hint"); }); };
  ctx.solve = function () { var g = 0; while (!fin && g++ < 12) { var b = bs.filter(function (x) { return x.dataset.id === tg[idx] && !x.classList.contains("found"); })[0]; if (!b) break; b.click(); } };
};

/* ---- أين الشيء؟ اكتشفه تحت الصندوق ---- */
E.hide = function (box, a, ctx) {
  var t = fresh(a.w), ops = distract(t, a.w, a.x || [], 3), fin = false, cs = [], line = "Where's my " + enOf(t) + "?";
  ctx.say("اسمع السؤال ثم اضغط على الصندوق الذي تظنّ أنّ اللعبة فيه 📦", line);
  var bub = el("button", "ebub en", esc(line) + " 🔊"); bub.type = "button"; bub.onclick = function () { speakEn(line); }; box.appendChild(bub);
  var row = el("div", "hides");
  ops.forEach(function (id) {
    var c = el("button", "hbox", '<span class="hi">' + ico(id) + '</span><span class="hc">📦</span>'); c.type = "button"; c.dataset.id = id;
    c.onclick = function () {
      if (fin || c.classList.contains("open")) return; c.classList.add("open");
      if (id === t) { fin = true; c.classList.add("ok"); speakEn("Here! Thank you."); ctx.good(); } else { c.classList.add("no"); ctx.bad(); }
    };
    cs.push(c); row.appendChild(c);
  });
  box.appendChild(row);
  ctx.hint = function () { cs.forEach(function (c) { if (c.dataset.id === t) c.classList.add("hint"); }); };
  ctx.solve = function () { cs.forEach(function (c) { if (c.dataset.id === t) c.click(); }); };
};

/* ---- لوّن الرسم ---- */
var OBJ = {
  balloon: ["بالون", '<svg viewBox="0 0 100 120"><ellipse class="fm" cx="50" cy="45" rx="30" ry="38" fill="#fff" stroke="#444" stroke-width="3"/><path class="fm" d="M50 83 L44 92 H56 Z" fill="#fff" stroke="#444" stroke-width="3"/><path d="M50 92 Q40 105 50 118" stroke="#444" fill="none" stroke-width="3"/></svg>'],
  ball: ["كرة", '<svg viewBox="0 0 100 100"><circle class="fm" cx="50" cy="50" r="40" fill="#fff" stroke="#444" stroke-width="3"/><path d="M50 10 V90 M10 50 H90" stroke="#444" stroke-width="2" opacity=".5"/><path d="M20 22 Q50 40 80 22 M20 78 Q50 60 80 78" stroke="#444" stroke-width="2" fill="none" opacity=".5"/></svg>'],
  kite: ["طائرة ورقية", '<svg viewBox="0 0 100 120"><path class="fm" d="M50 6 L86 44 L50 86 L14 44 Z" fill="#fff" stroke="#444" stroke-width="3" stroke-linejoin="round"/><path d="M50 6 V86 M14 44 H86" stroke="#444" stroke-width="2"/><path d="M50 86 Q30 98 50 106 Q70 114 56 120" stroke="#444" fill="none" stroke-width="3"/></svg>'],
  umbrella: ["مظلة", '<svg viewBox="0 0 100 110"><path class="fm" d="M8 52 A42 42 0 0 1 92 52 Q80 44 70 52 Q60 44 50 52 Q40 44 30 52 Q20 44 8 52Z" fill="#fff" stroke="#444" stroke-width="3" stroke-linejoin="round"/><path d="M50 52 V92 Q50 104 40 102" stroke="#444" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'],
  car: ["سيارة", '<svg viewBox="0 0 120 80"><path class="fm" d="M30 34 L40 14 H76 L90 34 Z" fill="#fff" stroke="#444" stroke-width="3" stroke-linejoin="round"/><rect class="fm" x="8" y="34" width="104" height="26" rx="8" fill="#fff" stroke="#444" stroke-width="3"/><circle cx="34" cy="62" r="10" fill="#333"/><circle cx="86" cy="62" r="10" fill="#333"/></svg>'],
  book: ["كتاب", '<svg viewBox="0 0 100 90"><rect class="fm" x="14" y="8" width="72" height="74" rx="4" fill="#fff" stroke="#444" stroke-width="3"/><path d="M26 8 V82" stroke="#444" stroke-width="3"/><path d="M36 26 H74 M36 40 H74" stroke="#444" stroke-width="2"/></svg>']
};
function objSvg(k, c) { return OBJ[k][1].replace(/class="fm" ([^>]*?)fill="#fff"/g, function (m, p) { return 'class="fm" ' + p + 'fill="' + c + '"'; }); }
E.paint = function (box, a, ctx) {
  var ok = a.objs || Object.keys(OBJ), ck = a.cols || Object.keys(COL).filter(function (x) { return x !== "white"; }), obj = fresh(ok), col = pick(ck), cur = null, fin = false;
  var line = "Colour the " + obj + " " + col + ".";
  ctx.say("اختر اللون من الأسفل ثم اضغط على الرسم 🎨", line);
  var bub = el("button", "ebub en", esc(line) + " 🔊"); bub.type = "button"; bub.onclick = function () { speakEn(line); }; box.appendChild(bub);
  var cv = el("div", "paintv", OBJ[obj][1]); box.appendChild(cv);
  var pal = el("div", "pal"), bs = [];
  Object.keys(COL).forEach(function (c) {
    var b = el("button", "sw", ""); b.type = "button"; b.style.background = COL[c]; b.dataset.c = c; b.setAttribute("aria-label", c);
    b.onclick = function () { cur = c; speakEn(c); bs.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); };
    bs.push(b); pal.appendChild(b);
  });
  box.appendChild(pal);
  cv.onclick = function () {
    if (fin) return; if (!cur) { ctx.say("اختر لوناً أولاً 🎨", "Colour the " + obj + " " + col + "."); return; }
    if (cur === col) { Array.prototype.forEach.call(cv.querySelectorAll(".fm"), function (n) { n.setAttribute("fill", COL[col]); }); fin = true; ctx.good(); } else { cv.classList.add("shake"); setTimeout(function () { cv.classList.remove("shake"); }, 400); ctx.bad(); }
  };
  ctx.hint = function () { bs.forEach(function (b) { if (b.dataset.c === col) b.classList.add("hint"); }); };
  ctx.solve = function () { bs.forEach(function (b) { if (b.dataset.c === col) b.click(); }); cv.click(); };
};

/* ---- أسئلة قصيرة بصورة وخيارات ---- */
var QG = {};
function art(id) { var v = VOC[id]; return v.s || ("It's " + v.en + "."); }
QG.what = function (a) {
  var t = fresh(a.w), ops = distract(t, a.w, a.x || [], 3);
  return { scene: '<div class="big center">' + ico(t) + "</div>", say: "اسمع السؤال واختر الجواب الصحيح.", en: "What's this?", opts: ops.map(function (id) { return { h: esc(art(id)), ok: id === t, en: art(id) }; }) };
};
QG.who = function (a) {
  var t = fresh(a.w), ops = distract(t, a.w, [], 3);
  return { scene: '<div class="big center">' + ico(t) + "</div>", say: "اسمع السؤال واختر الجواب الصحيح.", en: "Who's this?", opts: ops.map(function (id) { return { h: esc(VOC[id].s), ok: id === t, en: VOC[id].s }; }) };
};
QG.greet = function (a) {
  var type = a.type || pick(["hello", "reply", "daytime"]);
  if (type === "daytime") {
    var m = Math.random() < .5;
    return { scene: '<div class="big center"><span class="em">' + (m ? "🌞" : "🌤️") + "</span></div>", say: "ماذا تقول في هذا الوقت؟ اختر التحية الصحيحة.", en: null, opts: shuffle([{ h: "Good morning.", ok: m }, { h: "Good afternoon.", ok: !m }]) };
  }
  if (type === "reply") {
    var n = pick(["amir", "sami", "tala", "salwa"]), ns = ["amir", "sami", "tala", "salwa"].filter(function (x) { return x !== n; });
    return { scene: '<div class="center">' + ico(n) + '<div class="nm en">' + enOf(n) + "</div></div>", say: "اسمع السؤال ثم اختر الجواب الصحيح لهذه الشخصية.", en: "What's your name?", opts: shuffle([n].concat(shuffle(ns).slice(0, 2))).map(function (id) { return { h: "I'm " + enOf(id) + ".", ok: id === n }; }) };
  }
  var k1 = pick(["amir", "sami"]), k2 = pick(["tala", "salwa"]);
  return { scene: '<div class="kidpair">' + ico(k1) + '<div class="sb en">Hello!</div>' + ico(k2) + "</div>", say: "قال لك صديقك Hello! ماذا ترد؟", en: "Hello!", opts: shuffle([{ h: "Hello!", ok: true }, { h: "Thank you.", ok: false }, { h: "It's a cat.", ok: false }]) };
};
QG.colorq = function (a) {
  var cs = shuffle(Object.keys(COL)).slice(0, 3), t = pick(cs), ob = pick(["balloon", "kite", "umbrella", "ball"]);
  return { scene: "", say: "اسمع الطلب واضغط على الرسم الصحيح.", en: "Find the " + t + " " + ob + ".", wrap: "pics", opts: cs.map(function (c) { return { h: '<span class="sv sm">' + objSvg(ob, COL[c]) + "</span>", ok: c === t, pic: true }; }) };
};
function prepSvg(obj, rel) {
  var ball = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#e53935" stroke="#7f0000" stroke-width="2"/>'; };
  var g = '<line x1="4" y1="80" x2="116" y2="80" stroke="#8d6e63" stroke-width="3"/>', s;
  if (obj === "table") s = (rel === "under" ? ball(60, 68) : "") + '<rect x="20" y="40" width="80" height="8" rx="3" fill="#bc8a5f" stroke="#7a5230" stroke-width="2"/><rect x="26" y="48" width="6" height="32" fill="#7a5230"/><rect x="88" y="48" width="6" height="32" fill="#7a5230"/>' + (rel === "on" ? ball(60, 30) : "");
  else if (obj === "chair") s = (rel === "under" ? ball(52, 68) : "") + '<rect x="30" y="20" width="6" height="34" fill="#7a5230"/><rect x="30" y="48" width="50" height="7" rx="2" fill="#bc8a5f" stroke="#7a5230" stroke-width="2"/><rect x="30" y="55" width="6" height="25" fill="#7a5230"/><rect x="74" y="55" width="6" height="25" fill="#7a5230"/>' + (rel === "on" ? ball(55, 38) : "");
  else s = (rel === "in" ? ball(60, 54) : "") + '<rect x="30" y="40" width="60" height="40" rx="3" fill="' + (rel === "in" ? "none" : "#ffcc80") + '" stroke="#a1661a" stroke-width="3"/>' + (rel === "in" ? '<path d="M30 40 L24 30 M90 40 L96 30" stroke="#a1661a" stroke-width="3"/>' : '<rect x="30" y="40" width="60" height="40" rx="3" fill="#ffcc80" stroke="#a1661a" stroke-width="3"/>') + (rel === "on" ? ball(60, 30) : "") + (rel === "under" ? ball(60, 70) : "");
  if (obj === "box" && rel === "under") s = '<rect x="30" y="34" width="60" height="40" rx="3" fill="#ffcc80" stroke="#a1661a" stroke-width="3"/>' + ball(60, 77) + '<rect x="24" y="74" width="72" height="4" fill="#a1661a"/>';
  return '<svg viewBox="0 0 120 90" class="prepsvg">' + g + s + "</svg>";
}
QG.prep = function (a) {
  var obj = pick(["table", "chair", "box"]), rels = obj === "box" ? ["in", "on", "under"] : ["on", "under"], t = pick(rels);
  return { scene: "", say: "اسمع الجملة واختر الصورة المناسبة.", en: "It's " + t + " the " + obj + ".", wrap: "pics", opts: rels.map(function (r) { return { h: '<span class="sv sm">' + prepSvg(obj, r) + "</span>", ok: r === t, pic: true }; }) };
};
QG.size = function (a) {
  var t = fresh(a.w), big = Math.random() < .5, mk = function (b) { return '<span class="szi ' + (b ? "bg" : "sm") + '">' + ico(t) + "</span>"; };
  return { scene: "", say: "اسمع الجملة واختر الصورة المناسبة.", en: "It's " + (big ? "big" : "small") + ".", wrap: "pics", opts: shuffle([{ h: mk(true), ok: big, pic: true }, { h: mk(false), ok: !big, pic: true }]) };
};
QG.attr = function (a) {
  var type = a.type || pick(["pick", "pron"]);
  if (type === "pron") {
    var f = Math.random() < .5, tall = Math.random() < .5;
    return { scene: '<div class="center">' + kidSvg({ sex: f ? "f" : "m", shirt: pick(["#42a5f5", "#ef5350", "#ffa726", "#66bb6a"]), s: tall ? 1.3 : .85 }) + "</div>", say: "اسمع السؤال ثم اختر الجواب.", en: "Is it he or she?", opts: shuffle([{ h: "He", ok: !f }, { h: "She", ok: f }]) };
  }
  var combos = shuffle([["m", 1], ["m", 0], ["f", 1], ["f", 0]]).slice(0, 3), t = combos[0], f2 = t[0] === "f";
  return { scene: "", say: "اسمع الجملة واختر الصديق المناسب.", en: "This is my friend. " + (f2 ? "She's " : "He's ") + (t[1] ? "tall." : "short."), wrap: "pics", opts: shuffle(combos.map(function (c, i) { return { h: '<span class="kidh">' + kidSvg({ sex: c[0], shirt: ["#42a5f5", "#ef5350", "#66bb6a", "#ffa726"][i], s: c[1] ? 1 : .62 }) + "</span>", ok: i === 0, pic: true }; })) };
};
E.qa = function (box, a, ctx) {
  var q = QG[a.gen](a), fin = false, tiles = [];
  ctx.say(q.say, q.en || null);
  if (q.scene) { var sc = el("div", "qscene", q.scene); box.appendChild(sc); }
  if (q.en) replay(box, function () { return q.en; });
  var row = el("div", q.wrap === "pics" ? "pics" : "opts col");
  q.opts.forEach(function (o) {
    var b = el("button", o.pic ? "pic" : "tile wide en", o.h); b.type = "button"; b.dataset.ok = o.ok ? "1" : "";
    b.onclick = function () { if (fin || b.disabled) return; if (o.ok) { fin = true; b.classList.add("ok"); if (o.en) speakEn(o.en); ctx.good(); } else { b.classList.add("no"); b.disabled = true; ctx.bad(); } };
    tiles.push(b); row.appendChild(b);
  });
  box.appendChild(row);
  ctx.hint = function () { tiles.forEach(function (b) { if (b.dataset.ok) b.classList.add("hint"); }); };
  ctx.solve = function () { tiles.forEach(function (b) { if (b.dataset.ok) b.click(); }); };
};

/* ---- جسم الإنسان: أين الـ head؟ وسمِّ الأجزاء ---- */
var BODY = '<svg viewBox="0 0 200 300" class="bodysvg"><rect x="72" y="188" width="22" height="96" rx="10" fill="#5c6bc0"/><rect x="106" y="188" width="22" height="96" rx="10" fill="#5c6bc0"/><ellipse cx="83" cy="289" rx="17" ry="7" fill="#333"/><ellipse cx="117" cy="289" rx="17" ry="7" fill="#333"/><rect x="62" y="96" width="76" height="100" rx="18" fill="#ff9800"/><rect x="32" y="100" width="22" height="80" rx="11" fill="#ffcc99" transform="rotate(8 43 100)"/><rect x="146" y="100" width="22" height="80" rx="11" fill="#ffcc99" transform="rotate(-8 157 100)"/><circle cx="34" cy="188" r="14" fill="#ffcc99"/><circle cx="166" cy="188" r="14" fill="#ffcc99"/><rect x="88" y="86" width="24" height="16" fill="#ffcc99"/><circle cx="100" cy="52" r="40" fill="#ffcc99"/><path d="M60 50 Q58 8 100 8 Q142 8 140 50 Q124 22 100 26 Q76 22 60 50Z" fill="#3e2723"/><circle cx="58" cy="56" r="8" fill="#ffcc99" stroke="#e0a972" stroke-width="2"/><circle cx="142" cy="56" r="8" fill="#ffcc99" stroke="#e0a972" stroke-width="2"/><circle cx="84" cy="50" r="5" fill="#222"/><circle cx="116" cy="50" r="5" fill="#222"/><path d="M100 56 L96 68 H104" stroke="#c98d55" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M86 78 Q100 90 114 78" stroke="#c62828" stroke-width="4" fill="none" stroke-linecap="round"/>';
var HOT = { head: [100, 22, 20], eye: [84, 50, 12, 116, 50, 12], ear: [58, 56, 11, 142, 56, 11], nose: [100, 64, 9], mouth: [100, 82, 13], hand: [34, 188, 17, 166, 188, 17], leg: [83, 240, 20, 117, 240, 20] };
E.hot = function (box, a, ctx) {
  var ws = a.w, t = fresh(ws), fin = false, hs = [], line = "Where's the " + enOf(t) + "?";
  ctx.say("اسمع السؤال واضغط على الجزء الصحيح من الجسم 👆", line);
  var bub = el("button", "ebub en", esc(line) + " 🔊"); bub.type = "button"; bub.onclick = function () { speakEn(line); }; box.appendChild(bub);
  var spots = ""; ws.forEach(function (p) { var h = HOT[p]; if (!h) return; for (var i = 0; i < h.length; i += 3) spots += '<circle class="hp" data-p="' + p + '" cx="' + h[i] + '" cy="' + h[i + 1] + '" r="' + h[i + 2] + '"/>'; });
  var w = el("div", "bodyw", BODY + spots + "</svg>"); box.appendChild(w);
  hs = Array.prototype.slice.call(w.querySelectorAll(".hp"));
  hs.forEach(function (c) { c.addEventListener("click", function () { if (fin) return; if (c.dataset.p === t) { fin = true; c.classList.add("okc"); ctx.good(); } else { c.classList.add("noc"); setTimeout(function () { c.classList.remove("noc"); }, 600); speakEn(enOf(c.dataset.p)); ctx.bad(); } }); });
  ctx.hint = function () { hs.forEach(function (c) { if (c.dataset.p === t) c.classList.add("hintc"); }); };
  ctx.solve = function () { var c = hs.filter(function (x) { return x.dataset.p === t; })[0]; c && c.dispatchEvent(new Event("click")); };
};
var LAB = { head: [50, 6], ear: [86, 19], hand: [85, 63], leg: [37, 80] };
E.label = function (box, a, ctx) {
  var ps = a.w.filter(function (p) { return LAB[p]; }), fin = false, done = 0, zs = [];
  ctx.say("اسحب كلّ كلمةٍ إلى الرقم الذي يشير إلى جزئها من الجسم.");
  var w = el("div", "bodyw lab", BODY + "</svg>"); ps.forEach(function (p, i) {
    var z = el("div", "spot dz", String(i + 1)); z.style.left = LAB[p][0] + "%"; z.style.top = LAB[p][1] + "%"; z.dataset.p = p;
    z._drop = function (zn, nd) { if (fin || zn.classList.contains("full")) return false; if (nd.dataset.p !== p) { ctx.bad(); return false; } zn.classList.add("full"); zn.textContent = enOf(p); nd._lock = true; nd.style.display = "none"; speakEn(enOf(p)); done++; if (done === ps.length) { fin = true; ctx.good(); } return true; };
    zs.push(z); w.appendChild(z);
  });
  var tray = el("div", "tray row"); shuffle(ps).forEach(function (p) { var d = el("div", "mi drgt wd en", enOf(p)); d.dataset.p = p; tray.appendChild(d); dragify(d, { tap: function (nd) { speakEn(enOf(p)); select(nd); } }); });
  box.appendChild(w); box.appendChild(tray);
  ctx.hint = function () { zs.forEach(function (z) { if (!z.classList.contains("full")) z.classList.add("hint"); }); };
  ctx.solve = function () { zs.forEach(function (z) { var it = tray.querySelectorAll(".mi"); for (var i = 0; i < it.length; i++) if (it[i].dataset.p === z.dataset.p && !it[i]._lock) { z._drop(z, it[i]); break; } }); };
};
