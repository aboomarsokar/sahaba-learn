/* ===== محرّكات ألعاب رياضيات الصف الأول (أ): العدّ والمقارنة والترتيب ===== */
/* كلّ محرّكٍ: E.<اسم>(box, a, ctx) — a إعدادات الفعالية، وctx: say/num/good/bad وتضبط hint/solve للتلميح والاختبار الآلي. */
var E = {};

/* صفٌّ من بلاطات الأرقام للاختيار. يعيد المصفوفة. */
function optRow(parent, correct, lo, hi, ctx, k, cb, step) {
  var vals = [correct], g = 0, st = step || 1;
  while (vals.length < (k || 3) && g++ < 50) { var v = correct + pick([-2, -1, 1, 2, 3, -3]) * st; if (v >= lo && v <= hi && vals.indexOf(v) < 0) vals.push(v); }
  g = 0; while (vals.length < (k || 3) && g++ < 80) { var w = lo + rnd(0, Math.floor((hi - lo) / st)) * st; if (vals.indexOf(w) < 0) vals.push(w); }
  var row = el("div", "opts"), tiles = [], done = false;
  shuffle(vals).forEach(function (v) {
    var b = el("button", "tile", ar(v)); b.dataset.v = v; b.type = "button";
    b.onclick = function () {
      if (done || b.disabled) return;
      if (v === correct) { done = true; b.classList.add("ok"); if (cb) cb(); else ctx.good(); }
      else { b.classList.add("no"); b.disabled = true; ctx.bad(); }
    };
    tiles.push(b); row.appendChild(b);
  });
  parent.appendChild(row);
  ctx.hint = function () { tiles.forEach(function (t) { if (+t.dataset.v === correct) t.classList.add("hint"); }); };
  ctx.solve = function () { tiles.forEach(function (t) { if (+t.dataset.v === correct) t.click(); }); };
  return tiles;
}

/* ---- عدّ واختيار الرقم ---- */
E.pick = function (box, a, ctx) {
  var n = a.n != null ? a.n : rnd(a.min, a.max), e = a.e || pick(POOL[a.pool || "fruit"]);
  ctx.say(fmt(a.say || "كم عدد ما تراه؟ اختر الرقم المناسب.", { n: ar(n), nw: words(n) }));
  box.appendChild(grp(e, n));
  optRow(box, n, a.lo != null ? a.lo : Math.max(0, (a.min || 1) - 1), a.hi != null ? a.hi : Math.max(9, a.max || 9), ctx);
};

/* ---- اضغط وعُدّ ---- */
E.tapcount = function (box, a, ctx) {
  var n = a.n != null ? a.n : rnd(a.min, a.max), e = a.e || pick(POOL[a.pool || "bug"]), dn = a.decoy || 0, de = a.decoyE || pick(POOL.flower);
  ctx.say(fmt(a.say || "اضغط على كلّ واحدةٍ وعُدّها.", { n: ar(n), nw: words(n) }));
  var f = el("div", "field"), list = [], k = 0, fin = false;
  for (var i = 0; i < n; i++) list.push({ e: e, r: 1 });
  for (var j = 0; j < dn; j++) list.push({ e: de, r: 0 });
  shuffle(list).forEach(function (o, i) {
    var s = el("button", "it fly" + (o.r ? "" : " dec"), o.e); s.type = "button";
    s.style.animationDelay = (i * 0.17) + "s"; s.style.marginTop = rnd(0, 14) + "px";
    s.onclick = function () {
      if (fin || s.classList.contains("tapped")) return;
      if (!o.r) { ctx.bad(); s.classList.add("shake"); return; }
      k++; s.classList.add("tapped"); s.appendChild(el("b", "bdg", ar(k))); ctx.num(k);
      if (k === n) { fin = true; if (a.then === "pick") { ctx.say("كم عددها؟ اختر الرقم."); optRow(box, n, a.lo != null ? a.lo : 0, a.hi || 9, ctx); } else ctx.good(); }
    }; o.node = s; f.appendChild(s);
  });
  box.appendChild(f);
  ctx.hint = function () { list.forEach(function (o) { if (o.r && !o.node.classList.contains("tapped")) o.node.classList.add("hint"); }); };
  ctx.solve = function () {
    var t = box.querySelectorAll(".opts .tile"); if (t.length) { for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === n) t[i].click(); return; }
    list.forEach(function (o) { if (o.r && !o.node.classList.contains("tapped")) o.node.click(); });
  };
};

/* ---- اسحب n إلى السلة ---- */
E.fill = function (box, a, ctx) {
  var n = a.n != null ? a.n : rnd(a.min, a.max), e = a.e || pick(POOL.fruit), extra = a.extra != null ? a.extra : 2, fin = false;
  ctx.say(fmt(a.say || "ضع {nw} في السلّة.", { n: ar(n), nw: words(n) }));
  var tray = el("div", "tray"), zones = [], cnt = el("div", "cnt", ar(0)), z;
  if (a.slots) {
    z = el("div", "slots");
    for (var q = 0; q < n; q++) { var sl = el("div", "slot dz"); sl.appendChild(el("span", "ph", "﹖")); zones.push(sl); z.appendChild(sl); }
  } else {
    z = el("div", "zone dz"); z._box = el("div", "zin"); z.appendChild(z._box); z.appendChild(el("div", "zl", a.zone || "🧺")); zones.push(z);
  }
  if (a.scene) box.appendChild(el("div", "scene", a.scene));
  var wrap = el("div", "zwrap"); wrap.appendChild(z); wrap.appendChild(cnt); box.appendChild(wrap); box.appendChild(tray);
  function total() { return box.querySelectorAll(".zone .it, .slot .it").length; }
  function place(node, zone) {
    if (fin) return false;
    if (a.slots && zone.querySelector(".it")) return false;
    (zone._box || zone).appendChild(node); node.classList.add("placed");
    var c = total(); cnt.textContent = ar(c); ctx.num(c);
    if (c === n) { fin = true; ctx.good(); }
    return true;
  }
  function back(node) { if (fin) return; tray.appendChild(node); node.classList.remove("placed"); cnt.textContent = ar(total()); }
  function freeZone() { for (var i = 0; i < zones.length; i++) if (!a.slots || !zones[i].querySelector(".it")) return zones[i]; return null; }
  zones.forEach(function (zz) { zz._drop = function (zn, node) { return place(node, zn); }; });
  for (var i = 0; i < n + extra; i++) {
    var it = el("span", "it", e); tray.appendChild(it);
    dragify(it, { tap: function (nd) { if (nd.classList.contains("placed")) back(nd); else { var fz = freeZone(); if (fz) place(nd, fz); } } });
  }
  ctx.solve = function () { var s = tray.querySelectorAll(".it"); for (var i = 0; i < s.length && !fin; i++) { var fz = freeZone(); if (fz) place(s[i], fz); } };
};

/* ---- اختر المجموعة التي فيها n ---- */
E.groups = function (box, a, ctx) {
  var n = a.n != null ? a.n : rnd(a.min, a.max), k = a.k || 3, e = a.e || pick(POOL[a.pool || "toy"]), cs = [n], fin = false;
  ctx.say(fmt(a.say || "اختر المجموعة التي فيها {nw}.", { n: ar(n), nw: words(n) }));
  var g = 0; while (cs.length < k && g++ < 60) { var v = rnd(Math.max(1, n - 3), Math.min(a.hi || 9, n + 3)); if (cs.indexOf(v) < 0) cs.push(v); }
  var row = el("div", "cards"), cards = [];
  shuffle(cs).forEach(function (c) {
    var b = el("button", "card"); b.type = "button"; b.dataset.v = c; b.appendChild(grp(e, c, 1));
    b.onclick = function () { if (fin) return; if (c === n) { fin = true; b.classList.add("ok"); ctx.good(); } else { b.classList.add("no"); ctx.bad(); } };
    cards.push(b); row.appendChild(b);
  });
  box.appendChild(row);
  ctx.hint = function () { cards.forEach(function (c) { if (+c.dataset.v === n) c.classList.add("hint"); }); };
  ctx.solve = function () { cards.forEach(function (c) { if (+c.dataset.v === n) c.click(); }); };
};

/* ---- أيّ سلّةٍ فيها أكثر/أقلّ ---- */
E.compare = function (box, a, ctx) {
  var lo = a.min || 1, hi = a.max || 9, x = rnd(lo, hi), y = rnd(lo, hi), g = 0, fin = false;
  while (y === x && g++ < 30) y = rnd(lo, hi);
  var ask = a.ask === "less" ? "less" : a.ask === "more" ? "more" : pick(["more", "less"]), e = a.e || pick(POOL.fruit);
  ctx.say(ask === "more" ? "أيّ سلّةٍ فيها أكثر؟ اضغط عليها." : "أيّ سلّةٍ فيها أقلّ؟ اضغط عليها.");
  var row = el("div", "cards"), cards = [];
  [x, y].forEach(function (c) {
    var b = el("button", "card basket"); b.type = "button"; b.dataset.v = c; b.appendChild(grp(e, c, 1)); b.appendChild(el("div", "zl", a.zone || "🧺"));
    var right = ask === "more" ? c === Math.max(x, y) : c === Math.min(x, y);
    b.onclick = function () { if (fin) return; if (right) { fin = true; b.classList.add("ok"); ctx.good(); } else { b.classList.add("no"); ctx.bad(); } };
    b._r = right; cards.push(b); row.appendChild(b);
  });
  box.appendChild(row);
  ctx.hint = function () { cards.forEach(function (c) { if (c._r) c.classList.add("hint"); }); };
  ctx.solve = function () { cards.forEach(function (c) { if (c._r) c.click(); }); };
};

/* ---- المقارنة بالرموز > < = ---- */
var SYMS = { left: '<svg viewBox="0 0 100 100"><path d="M72 16 L28 50 L72 84" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>', right: '<svg viewBox="0 0 100 100"><path d="M28 16 L72 50 L28 84" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>', eq: '<svg viewBox="0 0 100 100"><path d="M24 36 H76 M24 64 H76" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/></svg>' };
E.cmpsym = function (box, a, ctx) {
  var lo = a.min || 0, hi = a.max || 9, x = rnd(lo, hi), y = rnd(lo, hi), g = 0, fin = false;
  if (!a.eq) while (y === x && g++ < 30) y = rnd(lo, hi); else if (Math.random() < .25) y = x;
  ctx.say(a.say || "ضع العلامة الصحيحة بين العددين: افتح الفمّ نحو العدد الأكبر.");
  var row = el("div", "cmprow");
  var nr = el("div", "bign", ar(x)), nl = el("div", "bign", ar(y)), slot = el("div", "symslot", "؟");
  row.appendChild(nr); row.appendChild(slot); row.appendChild(nl); box.appendChild(row);
  if (a.items) { var r2 = el("div", "cmprow sm"); r2.appendChild(grp(a.e || "🍎", x, 1)); r2.appendChild(el("div", "symslot ghost")); r2.appendChild(grp(a.e || "🍎", y, 1)); box.appendChild(r2); }
  /* الأوّل (x) على اليمين والثاني (y) على اليسار: الأكبر إلى اليسار → الفم يفتح يساراً */
  var want = x === y ? "eq" : (y > x ? "leftopen" : "rightopen"), btns = [];
  var ops = el("div", "opts sym");
  [["leftopen", SYMS.right], ["rightopen", SYMS.left]].concat(a.eq ? [["eq", SYMS.eq]] : []).forEach(function (o) {
    var b = el("button", "tile symb", o[1]); b.type = "button"; b.dataset.k = o[0];
    b.onclick = function () { if (fin) return; if (o[0] === want) { fin = true; b.classList.add("ok"); slot.innerHTML = o[1]; slot.classList.add("on"); ctx.good(); } else { b.classList.add("no"); ctx.bad(); } };
    btns.push(b); ops.appendChild(b);
  });
  box.appendChild(ops);
  ctx.hint = function () { btns.forEach(function (b) { if (b.dataset.k === want) b.classList.add("hint"); }); };
  ctx.solve = function () { btns.forEach(function (b) { if (b.dataset.k === want) b.click(); }); };
};

/* ---- ترتيب الأرقام بالسحب (تصاعدي/تنازلي) ---- */
E.order = function (box, a, ctx) {
  var cnt = a.count || 4, lo = a.min != null ? a.min : 1, hi = a.max || 9, dir = a.dir || "asc", vals = [], fin = false;
  while (vals.length < cnt) { var v = rnd(lo, hi); if (vals.indexOf(v) < 0) vals.push(v); }
  var sorted = vals.slice().sort(function (p, q) { return dir === "asc" ? p - q : q - p; });
  ctx.say(a.say || (dir === "asc" ? "رتّب الأرقام من الأصغر إلى الأكبر." : "رتّب الأرقام من الأكبر إلى الأصغر."));
  var th = a.theme || "plain", st = el("div", "stairs th-" + th), slots = [], placed = 0;
  var walker = a.walker ? el("div", "walker", a.walker) : null;
  sorted.forEach(function (v, i) {
    var s = el("div", "slot dz"); s.dataset.v = v; s.style.marginBottom = (th === "stairs" ? i * 16 : 0) + "px";
    s._drop = function (zn, node) {
      if (fin || zn.querySelector(".tile")) return false;
      if (+node.dataset.v !== v) { ctx.bad(); return false; }
      zn.appendChild(node); node.classList.add("locked"); node._lock = true; placed++;
      if (walker) walker.style.setProperty("--p", placed / cnt);
      if (placed === cnt) { fin = true; box.classList.add("won"); ctx.good(); }
      return true;
    };
    slots.push(s); st.appendChild(s);
  });
  if (walker) st.appendChild(walker);
  if (a.goal) st.appendChild(el("div", "goal", a.goal));
  var tray = el("div", "tray row");
  shuffle(vals).forEach(function (v) {
    var t = el("div", "tile drgt" + (th === "balloons" ? " balloon" : ""), ar(v)); t.dataset.v = v; if (th === "balloons") t.style.setProperty("--bc", pick(["#ff5252", "#ffb300", "#29b6f6", "#66bb6a", "#ab47bc"]));
    tray.appendChild(t); dragify(t, {});
  });
  box.appendChild(st); box.appendChild(tray);
  ctx.hint = function () { var t = tray.querySelectorAll(".tile:not(.locked)"); var nx = slots.filter(function (s) { return !s.querySelector(".tile"); })[0]; if (nx) for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === +nx.dataset.v) t[i].classList.add("hint"); };
  ctx.solve = function () { slots.forEach(function (s) { if (!s.querySelector(".tile")) { var t = tray.querySelectorAll(".tile:not(.locked)"); for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === +s.dataset.v) { s._drop(s, t[i]); break; } } }); };
};

/* ---- التالي/السابق/الناقص في المتتالية ---- */
E.seq = function (box, a, ctx) {
  var s = a.step || 1, len = a.len || 4, dir = a.dir || "next", lo = a.min != null ? a.min : 1, hi = a.max || 9, step = s;
  var maxStart = hi - step * (len - 1); if (maxStart < lo) maxStart = lo;
  var v0 = lo + rnd(0, Math.max(0, Math.floor((maxStart - lo) / step))) * step;
  var vals = []; for (var i = 0; i < len; i++) vals.push(v0 + i * step);
  var bi = dir === "next" ? len - 1 : dir === "prev" ? 0 : rnd(1, len - 2), ans = vals[bi];
  var before = vals[bi - 1], after = vals[bi + 1];
  ctx.say(a.say ? fmt(a.say, { x: ar(before != null ? before : after), xw: words(before != null ? before : after) }) : dir === "next" ? "ما العدد الذي يأتي بعد " + words(before) + "؟" : dir === "prev" ? "ما العدد الذي يأتي قبل " + words(after) + "؟" : "ما العدد الناقص؟");
  var th = a.theme || "plain", row = el("div", "seq th-" + th);
  if (th === "train") row.appendChild(el("div", "loco", "🚂"));
  if (th === "road") row.appendChild(el("div", "loco", a.walker || "🚶"));
  var blank;
  vals.forEach(function (v, i) {
    var c = el("div", "cell", i === bi ? "؟" : ar(v)); if (i === bi) { c.classList.add("blank"); blank = c; }
    if (th === "stations") c.classList.add("stn");
    row.appendChild(c);
  });
  box.appendChild(row);
  optRow(box, ans, Math.max(0, ans - 4 * step), ans + 4 * step, ctx, 3, function () { blank.textContent = ar(ans); blank.classList.remove("blank"); blank.classList.add("filled"); ctx.good(); }, step);
};

/* ---- العدد الترتيبي: سباق ---- */
var ANIM = ["🐢", "🐰", "🐻", "🐘", "🦊", "🐯", "🐼", "🦁"];
E.ordinal = function (box, a, ctx) {
  var k = a.k || 4, who = a.mode === "rank" ? 0 : a.mode === "who" ? 1 : rnd(0, 1), fin = false;
  var an = shuffle(ANIM).slice(0, k), target = rnd(0, k - 1);
  var line = el("div", "race"); line.appendChild(el("div", "flag", "🏁"));
  var cards = [];
  an.forEach(function (x, i) {
    var c = el("button", "racer"); c.type = "button"; c.dataset.i = i; c.innerHTML = '<span class="ra">' + x + '</span><span class="rk">' + ar(i + 1) + "</span>"; if (who === 0 && i === target) c.classList.add("mark");
    cards.push(c); line.appendChild(c);
  });
  box.appendChild(line);
  if (who) {
    ctx.say("وصلت الحيوانات بهذا الترتيب. مَن " + ORD[target] + "؟ اضغط عليه.");
    cards.forEach(function (c, i) { c.onclick = function () { if (fin) return; if (i === target) { fin = true; c.classList.add("ok"); ctx.good(); } else { c.classList.add("no"); ctx.bad(); } }; });
    ctx.hint = function () { cards[target].classList.add("hint"); };
    ctx.solve = function () { cards[target].click(); };
  } else {
    ctx.say("ما ترتيب الحيوان المُلوَّن؟ اختر الجواب.");
    var row = el("div", "opts ord"), btns = [], opts = [target]; var g = 0; while (opts.length < 3 && g++ < 40) { var v = rnd(0, k - 1); if (opts.indexOf(v) < 0) opts.push(v); }
    shuffle(opts).forEach(function (v) { var b = el("button", "tile wide", ORD[v]); b.type = "button"; b.dataset.v = v; b.onclick = function () { if (fin) return; if (v === target) { fin = true; b.classList.add("ok"); ctx.good(); } else { b.classList.add("no"); b.disabled = true; ctx.bad(); } }; btns.push(b); row.appendChild(b); });
    box.appendChild(row);
    ctx.hint = function () { btns.forEach(function (b) { if (+b.dataset.v === target) b.classList.add("hint"); }); };
    ctx.solve = function () { btns.forEach(function (b) { if (+b.dataset.v === target) b.click(); }); };
  }
};

/* ---- الصفر: تفرغ السلّة ---- */
E.zero = function (box, a, ctx) {
  var n = a.n || rnd(2, 4), e = a.e || pick(POOL.fruit), left = n, fin = false;
  ctx.say(a.say || "اضغط على كلّ " + (a.noun || "قطعة") + " لتخرج من السلّة.");
  var z = el("div", "zone"); var inn = el("div", "zin"); z.appendChild(inn); z.appendChild(el("div", "zl", a.zone || "🧺")); box.appendChild(z);
  var items = [];
  for (var i = 0; i < n; i++) {
    var it = el("button", "it", e); it.type = "button";
    it.onclick = function () {
      var me = this; if (me.classList.contains("gone")) return; me.classList.add("gone"); left--; ctx.num(n - left);
      setTimeout(function () { if (me.parentNode) me.parentNode.removeChild(me); }, 450);
      if (left === 0 && !fin) { fin = true; setTimeout(function () { ctx.say("كم " + (a.noun || "قطعة") + " بقيت في السلّة؟"); optRow(box, 0, 0, 3, ctx); }, 520); }
    };
    items.push(it); inn.appendChild(it);
  }
  ctx.hint = function () { items.forEach(function (it) { if (!it.classList.contains("gone")) it.classList.add("hint"); }); };
  ctx.solve = function () { var t = box.querySelectorAll(".opts .tile"); if (t.length) { for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === 0) t[i].click(); return; } items.forEach(function (it) { if (!it.classList.contains("gone")) it.click(); }); };
};
