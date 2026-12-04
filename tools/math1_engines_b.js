/* ===== محرّكات ألعاب رياضيات الصف الأول (ب): العمليات والقيمة المنزلية والهندسة ===== */

/* ---- تقسيم عددٍ إلى مجموعتين (مكوّنات العدد) ---- */
E.split = function (box, a, ctx) {
  var n = a.n || 5, e = a.e || pick(POOL.toy), goal = a.goal || 3, need = a.need || null, fin = false, combos = [];
  ctx.say(fmt(a.say || (need ? "وزّع العناصر على الصندوقين لتكوّن في كلٍّ منهما {x}." : "وزّع العناصر على الصندوقين بطريقةٍ جديدة، ثم اضغط «سجّل»."), { n: ar(n), nw: words(n), x: need ? words(need[0]) : "" }));
  var tray = el("div", "tray mid"), bA = el("div", "bx dz"), bB = el("div", "bx dz"), cA = el("div", "cnt", ar(0)), cB = el("div", "cnt", ar(0));
  bA._in = el("div", "zin"); bB._in = el("div", "zin"); bA.appendChild(bA._in); bB.appendChild(bB._in);
  var wA = el("div", "bxw"), wB = el("div", "bxw"); wA.appendChild(cA); wA.appendChild(bA); wB.appendChild(cB); wB.appendChild(bB);
  var row = el("div", "bxrow"); row.appendChild(wA); row.appendChild(wB);
  var rec = el("button", "btn big", "✔ سجّل"); rec.type = "button"; rec.disabled = true;
  var list = el("div", "chips");
  function cnt(b) { return b._in.querySelectorAll(".it").length; }
  function upd() { cA.textContent = ar(cnt(bA)); cB.textContent = ar(cnt(bB)); var t = tray.querySelectorAll(".it").length; rec.disabled = !(t === 0 && (a.zero || (cnt(bA) > 0 && cnt(bB) > 0))); }
  function put(nd, b) { if (fin) return false; b._in.appendChild(nd); nd.classList.add("placed"); ctx.num(cnt(b)); upd(); return true; }
  bA._drop = function (z, nd) { return put(nd, bA); }; bB._drop = function (z, nd) { return put(nd, bB); };
  for (var i = 0; i < n; i++) {
    var it = el("span", "it", e); tray.appendChild(it);
    dragify(it, { tap: function (nd) { if (fin) return; var p = nd.parentNode; if (p === tray) put(nd, bA); else if (p === bA._in) put(nd, bB); else { tray.appendChild(nd); nd.classList.remove("placed"); upd(); } } });
  }
  rec.onclick = function () {
    if (fin) return; var x = cnt(bA), y = cnt(bB);
    if (need) { if ((x === need[0] && y === need[1]) || (x === need[1] && y === need[0])) { fin = true; ctx.good(); } else { ctx.bad(); } return; }
    var key = Math.min(x, y) + "+" + Math.max(x, y);
    if (combos.indexOf(key) >= 0) { ctx.say("هذه الطريقة سجّلتها من قبل، جرّب توزيعاً آخر."); ctx.bad(); return; }
    combos.push(key); list.appendChild(el("span", "chip", ar(Math.max(x, y)) + " + " + ar(Math.min(x, y)) + " = " + ar(n)));
    Array.prototype.slice.call(box.querySelectorAll(".bx .it")).forEach(function (nd) { tray.appendChild(nd); nd.classList.remove("placed"); }); upd();
    if (combos.length >= goal) { fin = true; ctx.good(); } else ctx.say("أحسنت! جرّب طريقةً أخرى (" + ar(combos.length) + " من " + ar(goal) + ").");
  };
  box.appendChild(tray); box.appendChild(row); box.appendChild(rec); if (!need) box.appendChild(list);
  ctx.hint = function () { rec.classList.add("hint"); };
  ctx.solve = function () {
    if (need) { var its = Array.prototype.slice.call(tray.querySelectorAll(".it")); its.forEach(function (nd, i) { put(nd, i < need[0] ? bA : bB); }); rec.click(); return; }
    for (var k = a.zero ? 0 : 1; k <= Math.floor(n / 2); k++) { var its2 = Array.prototype.slice.call(tray.querySelectorAll(".it")); its2.forEach(function (nd, i) { put(nd, i < k ? bA : bB); }); rec.click(); }
  };
};

/* ---- الجمع: أضف المجموعة الثانية وعُدّ ---- */
E.add = function (box, a, ctx) {
  var mx = a.max || 9, x = rnd(a.amin || 1, a.amax || Math.max(1, mx - 1)), y = rnd(a.bmin || 1, Math.max(a.bmin || 1, Math.min(a.bmax || mx, mx - x)));
  if (a.x != null) { x = a.x; y = a.y; }
  var e1 = a.e || pick(POOL.fruit), e2 = a.e2 || e1, s = x + y, moved = 0, fin = false;
  ctx.say(fmt(a.say || "في السلّة {xw}، وأضفنا {yw}. اضغط على ما أُضيف ليدخل السلّة ونعدّ معاً.", { x: ar(x), y: ar(y), xw: words(x), yw: words(y) }));
  var z = el("div", "zone"); z._in = el("div", "zin"); z.appendChild(z._in); z.appendChild(el("div", "zl", a.zone || "🧺"));
  for (var i = 0; i < x; i++) z._in.appendChild(el("span", "it", e1));
  var eq = el("div", "eqrow"); eq.innerHTML = '<span class="tk">' + ar(x) + '</span><span class="tk op">+</span><span class="tk">' + ar(y) + '</span><span class="tk op">=</span><span class="tk q">؟</span>';
  var more = el("div", "tray mid"), add = [];
  for (var j = 0; j < y; j++) {
    var it = el("button", "it new", e2); it.type = "button";
    it.onclick = function () { var me = this; if (me.classList.contains("in") || fin) return; me.classList.add("in"); z._in.appendChild(me); moved++; ctx.num(x + moved); if (moved === y) { fin = true; ctx.say("كم صار المجموع؟ اختر الرقم."); optRow(box, s, 0, Math.max(9, s + 2), ctx, 3, function () { eq.lastChild.textContent = ar(s); eq.lastChild.classList.remove("q"); ctx.good(); }); ctx.solve = function () { var t = box.querySelectorAll(".opts .tile"); for (var q = 0; q < t.length; q++) if (+t[q].dataset.v === s) t[q].click(); }; } };
    add.push(it); more.appendChild(it);
  }
  box.appendChild(eq); box.appendChild(z); box.appendChild(more);
  ctx.hint = function () { add.forEach(function (it) { if (!it.classList.contains("in")) it.classList.add("hint"); }); };
  ctx.solve = function () { add.forEach(function (it) { it.click(); }); };
};

/* ---- الطرح: أبعد ما ذُكر وعُدّ الباقي ---- */
var STORY = {
  birds: { e: "🐦", sc: "🌳", w: "على الشجرة {a} من العصافير. طار منها {b}. اضغط على ما طار ثم اختر ما بقي.", z: "" },
  chickens: { e: "🐔", sc: "🏡", w: "في المزرعة {a} من الدجاج. خرج منها {b}. اضغط على ما خرج ثم اختر ما بقي.", z: "" },
  orange: { e: "🍊", sc: "🧺", w: "في السلّة {a} من البرتقال. أخذت الشخصية {b}. اضغط على ما أُخذ ثم اختر ما بقي.", z: "" },
  tower: { e: "🧱", sc: "🏗️", w: "في البرج {a} من المكعّبات. أزلنا منه {b}. اضغط على ما أُزيل ثم اختر ما بقي.", z: "" },
  shop: { e: "🍬", sc: "🏪", w: "في المتجر {a} من الحلوى. باع البائع {b}. اضغط على ما بيع ثم اختر ما بقي.", z: "" },
  ball: { e: "⚽", sc: "🥅", w: "عندنا {a} من الكرات. أخذ الأولاد {b}. اضغط على ما أُخذ ثم اختر ما بقي.", z: "" }
};
E.sub = function (box, a, ctx) {
  var mx = a.max || 9, na = rnd(a.amin || 2, a.amax || mx), nb = rnd(a.bmin || 1, Math.max(a.bmin || 1, Math.min(a.bmax || na - 1, na - 1)));
  if (a.a != null) { na = a.a; nb = a.b; }
  if (a.story === "rand") a.story = pick(Object.keys(STORY));
  var st = STORY[a.story || "birds"], rest = na - nb, rem = 0, fin = false;
  ctx.say(fmt(a.say || st.w, { a: ar(na), b: ar(nb), aw: words(na), bw: words(nb) }));
  var eq = el("div", "eqrow"); eq.innerHTML = '<span class="tk">' + ar(na) + '</span><span class="tk op">−</span><span class="tk">' + ar(nb) + '</span><span class="tk op">=</span><span class="tk q">؟</span>';
  var sc = el("div", "scene sm", st.sc), z = el("div", "zone tall" + (a.story === "tower" ? " tw" : "")); z._in = el("div", "zin"); z.appendChild(z._in);
  var its = [];
  for (var i = 0; i < na; i++) {
    var it = el("button", "it", st.e); it.type = "button";
    it.onclick = function () {
      var me = this; if (me.classList.contains("gone") || fin) return;
      if (rem >= nb) { ctx.bad(); return; }
      me.classList.add("gone"); rem++; ctx.num(rem); setTimeout(function () { me.style.visibility = "hidden"; }, 450);
      if (rem === nb) { fin = true; ctx.say("كم بقي؟ اختر الرقم."); optRow(box, rest, 0, Math.max(9, na), ctx, 3, function () { eq.lastChild.textContent = ar(rest); eq.lastChild.classList.remove("q"); ctx.good(); }); ctx.solve = function () { var t = box.querySelectorAll(".opts .tile"); for (var q = 0; q < t.length; q++) if (+t[q].dataset.v === rest) t[q].click(); }; }
    };
    its.push(it); z._in.appendChild(it);
  }
  box.appendChild(eq); box.appendChild(sc); box.appendChild(z);
  ctx.hint = function () { var c = 0; its.forEach(function (it) { if (!it.classList.contains("gone") && c < nb - rem) { it.classList.add("hint"); c++; } }); };
  ctx.solve = function () { var c = 0; its.forEach(function (it) { if (!it.classList.contains("gone") && c < nb - rem) { it.click(); c++; } }); };
  ctx.solveOpt = function () { var t = box.querySelectorAll(".opts .tile"); for (var q = 0; q < t.length; q++) if (+t[q].dataset.v === rest) t[q].click(); };
};

/* ---- معادلاتٌ بفراغات تُملأ بالبلاطات ---- */
E.eq = function (box, a, ctx) {
  var toks = [], blanks = [], vis = "", pool = [], gen = a.gen || "family", fin = false;
  if (gen === "family") { /* العلاقة بين الجمع والطرح */
    var mx = a.max || 9, p = rnd(1, mx - 1), q = rnd(1, mx - p), c = p + q, ask = pick(["p", "q"]);
    vis = '<div class="fam">' + ar(p) + " + " + ar(q) + " = " + ar(c) + "</div>";
    toks = [c, "−", ask === "p" ? q : p, "=", null]; blanks = [ask === "p" ? p : q];
    ctx.say("إذا كان " + words(p) + " + " + words(q) + " = " + words(c) + "، فما ناتج الطرح التالي؟ اسحب الرقم إلى الفراغ.");
    pool = blanks.concat([blanks[0] + 1, Math.max(0, blanks[0] - 1), c - 1]);
  } else if (gen === "expand") { /* الصورة الموسّعة */
    var lo = a.min || 11, hi = a.max || 19, n = rnd(lo, hi), t = Math.floor(n / 10) * 10, o = n % 10;
    vis = '<div class="blocks">' + rods(Math.floor(n / 10)) + cubes(o) + "</div>";
    toks = [n, "=", null, "+", null]; blanks = [t, o];
    ctx.say("فكّك العدد " + words(n) + " إلى عشراتٍ وآحاد. اسحب الرقمين إلى مكانيهما.");
    pool = [t, o, t === 10 ? 20 : 10, o + 1 > 9 ? o - 1 : o + 1];
  } else if (gen === "tensones") { /* كم عشرة وكم آحاد */
    var n2 = rnd(a.min || 11, a.max || 29), t2 = Math.floor(n2 / 10), o2 = n2 % 10;
    vis = '<div class="blocks">' + rods(t2) + cubes(o2) + "</div>";
    toks = [n2, "=", null, "عشرات", "+", null, "آحاد"]; blanks = [t2, o2];
    ctx.say("في العدد " + words(n2) + ": كم عشرة وكم آحاد؟ اسحب الرقمين.");
    pool = [t2, o2, t2 + 1, o2 === 9 ? 8 : o2 + 1];
  } else if (gen === "sum10") { /* مكوّنات العدد */
    var tot = a.n || 10, u = rnd(1, tot - 1);
    vis = '<div class="fam">' + grpHTML(a.e || "⭐", tot) + "</div>";
    toks = [tot, "=", u, "+", null]; blanks = [tot - u];
    ctx.say("كم يلزم ليصير المجموع " + words(tot) + "؟ اسحب الرقم الصحيح.");
    pool = [tot - u, tot - u + 1, Math.max(0, tot - u - 1), tot - u + 2];
  }
  pool = shuffle(pool.filter(function (v, i, ar2) { return ar2.indexOf(v) === i && v >= 0; })).slice(0, Math.max(4, blanks.length + 2));
  blanks.forEach(function (b) { if (pool.indexOf(b) < 0) pool[0] = b; });
  pool = pool.filter(function (v, i, ar2) { return ar2.indexOf(v) === i; });
  if (blanks.length === 2 && blanks[0] === blanks[1]) pool.push(blanks[0]); /* رقمان متماثلان (مثل ١١) يحتاجان نسختين */
  var row = el("div", "eqrow big"), slots = [], filled = 0;
  if (vis) box.appendChild(el("div", "vis", vis));
  var bi = 0;
  toks.forEach(function (t) {
    if (t === null) {
      var want = blanks[bi++], s = el("div", "slot dz tk"); s.dataset.v = want; s.innerHTML = "؟";
      s._drop = function (zn, nd) { if (fin || zn.classList.contains("full")) return false; if (+nd.dataset.v !== want) { ctx.bad(); return false; } zn.innerHTML = ar(want); zn.classList.add("full"); nd.classList.add("locked"); nd._lock = true; nd.style.visibility = "hidden"; filled++; if (filled === blanks.length) { fin = true; ctx.good(); } return true; };
      slots.push(s); row.appendChild(s);
    } else row.appendChild(el("span", "tk" + (typeof t === "string" && t.length < 3 ? " op" : typeof t === "string" ? " lbl" : ""), typeof t === "number" ? ar(t) : t));
  });
  var tray = el("div", "tray row");
  pool.forEach(function (v) { var t = el("div", "tile drgt", ar(v)); t.dataset.v = v; tray.appendChild(t); dragify(t, {}); });
  box.appendChild(row); box.appendChild(tray);
  ctx.hint = function () { slots.forEach(function (s) { if (!s.classList.contains("full")) { var t = tray.querySelectorAll(".tile"); for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === +s.dataset.v && !t[i]._lock) t[i].classList.add("hint"); } }); };
  ctx.solve = function () { slots.forEach(function (s) { if (!s.classList.contains("full")) { var t = tray.querySelectorAll(".tile"); for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === +s.dataset.v && !t[i]._lock) { s._drop(s, t[i]); break; } } }); };
};

/* ---- تكوين العدد من عشراتٍ وآحاد ---- */
E.compose = function (box, a, ctx) {
  var lo = a.min || 11, hi = a.max || 19, n = rnd(lo, hi), mode = a.mode || "build", fin = false, T = Math.floor(n / 10), O = n % 10;
  if (mode === "read") {
    ctx.say(a.say || "كم عدد المكعّبات؟ اختر الرقم.");
    box.appendChild(el("div", "blocks big", rods(T) + cubes(O)));
    optRow(box, n, Math.max(0, lo - 2), hi + 2, ctx); return;
  }
  if (mode === "digits") {
    ctx.say(fmt("في العدد {nw}: كم عشرة؟", { nw: words(n) }));
    box.appendChild(el("div", "bign", ar(n))); box.appendChild(el("div", "blocks big", rods(T) + cubes(O)));
    var holder = el("div", "q2"); box.appendChild(holder);
    var step2 = function () { holder.innerHTML = ""; ctx.say("وكم آحاد في العدد " + words(n) + "؟"); var s0 = ctx.solve; optRow(holder, O, 0, 9, ctx); ctx.solve0 = s0; };
    var phase = 0;
    optRow(holder, T, 0, Math.max(5, T + 2), ctx, 3, function () { phase = 1; step2(); });
    var base = ctx.solve;
    ctx.solve = function () { var t = holder.querySelectorAll(".tile"), want = phase ? O : T; for (var i = 0; i < t.length; i++) if (+t[i].dataset.v === want) { t[i].click(); break; } };
    void base;
    return;
  }
  ctx.say(fmt(a.say || "كوّن العدد {nw}: ضع العشرات في صندوقها والآحاد في صندوقها.", { n: ar(n), nw: words(n) }));
  var tg = el("div", "bign", ar(n)), cur = el("div", "cur", ar(0));
  var tz = el("div", "bx dz tens"), oz = el("div", "bx dz ones"); tz._in = el("div", "zin"); oz._in = el("div", "zin"); tz.appendChild(tz._in); oz.appendChild(oz._in);
  var lt = el("div", "bl", "العشرات"), lo2 = el("div", "bl", "الآحاد");
  var wt = el("div", "bxw"), wo = el("div", "bxw"); wt.appendChild(lt); wt.appendChild(tz); wo.appendChild(lo2); wo.appendChild(oz);
  var row = el("div", "bxrow"); row.appendChild(wt); row.appendChild(wo);
  var tray = el("div", "tray mid"), sr = el("div", "stk"), sc = el("div", "stk");
  function val() { return tz._in.querySelectorAll(".rod").length * 10 + oz._in.querySelectorAll(".cube").length; }
  function chk() { var v = val(); cur.textContent = ar(v); if (!fin && v === n && tz._in.querySelectorAll(".rod").length === T) { fin = true; ctx.good(); } }
  tz._drop = function (z, nd) { if (fin || !nd.classList.contains("rod")) { if (!fin) ctx.bad(); return false; } tz._in.appendChild(nd); nd.classList.add("placed"); ctx.num(val()); chk(); return true; };
  oz._drop = function (z, nd) { if (fin || !nd.classList.contains("cube")) { if (!fin) ctx.bad(); return false; } oz._in.appendChild(nd); nd.classList.add("placed"); ctx.num(val()); chk(); return true; };
  function mk(cls, parent, dest) { var nd = el("div", cls); parent.appendChild(nd); dragify(nd, { tap: function (x) { if (fin) return; if (x.parentNode === parent) dest._drop(dest, x); else { parent.appendChild(x); x.classList.remove("placed"); chk(); } } }); return nd; }
  var rs = [], cs = [];
  for (var i = 0; i < Math.min(9, T + 2); i++) { var r = mk("rod", sr, tz); r.innerHTML = rodInner(); rs.push(r); }
  for (var j = 0; j < Math.min(14, O + 4); j++) cs.push(mk("cube", sc, oz));
  tray.appendChild(sr); tray.appendChild(sc);
  box.appendChild(tg); box.appendChild(row); box.appendChild(cur); box.appendChild(tray);
  ctx.hint = function () { (sr.querySelectorAll(".rod").length ? sr.querySelectorAll(".rod")[0] : tz).classList.add("hint"); };
  ctx.solve = function () { for (var i = 0; i < T; i++) tz._drop(tz, rs[i]); for (var j = 0; j < O; j++) oz._drop(oz, cs[j]); };
};

/* ---- قراءة العدد: بيوتٌ مرقّمة ---- */
E.readnum = function (box, a, ctx) {
  var lo = a.min || 30, hi = a.max || 99, n = rnd(lo, hi), vals = [n], g = 0, fin = false;
  while (vals.length < 3 && g++ < 60) { var v = pick([n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10)]); if (v >= lo && v <= hi && vals.indexOf(v) < 0) vals.push(v); }
  g = 0; while (vals.length < 3 && g++ < 60) { var w = rnd(lo, hi); if (vals.indexOf(w) < 0) vals.push(w); }
  ctx.say(fmt("أين البيت الذي رقمه {nw}؟ اضغط عليه.", { nw: words(n) }));
  box.appendChild(el("div", "wordbig", words(n)));
  var row = el("div", "cards"), cards = [];
  shuffle(vals).forEach(function (v) {
    var b = el("button", "card house"); b.type = "button"; b.dataset.v = v; b.innerHTML = '<span class="hs">🏠</span><span class="hn">' + ar(v) + "</span>";
    b.onclick = function () { if (fin) return; if (v === n) { fin = true; b.classList.add("ok"); ctx.good(); } else { b.classList.add("no"); ctx.bad(); } };
    cards.push(b); row.appendChild(b);
  });
  box.appendChild(row);
  ctx.hint = function () { cards.forEach(function (c) { if (+c.dataset.v === n) c.classList.add("hint"); }); };
  ctx.solve = function () { cards.forEach(function (c) { if (+c.dataset.v === n) c.click(); }); };
};

/* ---- مطابقة بالسحب: العنصر إلى اسمه ---- */
E.match = function (box, a, ctx) {
  var set = (SETS[a.set || "shapes2d"])(a), fin = false, done = 0;
  ctx.say(a.say || set.say);
  var tg = el("div", "mtargets"), tray = el("div", "tray row"), tgs = [];
  shuffle(set.pairs).forEach(function (p) {
    var t = el("div", "mt dz"); t.dataset.id = p.id; t.innerHTML = '<div class="mv">' + p.tv + '</div><div class="ml">' + p.label + "</div>";
    t._drop = function (zn, nd) { if (fin || zn.classList.contains("full")) return false; if (nd.dataset.id !== p.id) { ctx.bad(); return false; } zn.classList.add("full"); if (set.keep) zn.querySelector(".mv").innerHTML += nd.innerHTML; else zn.querySelector(".mv").innerHTML = nd.innerHTML; nd.style.visibility = "hidden"; nd._lock = true; done++; if (done === set.pairs.length) { fin = true; ctx.good(); } return true; };
    tgs.push(t); tg.appendChild(t);
  });
  shuffle(set.pairs).forEach(function (p) { var d = el("div", "mi drgt"); d.dataset.id = p.id; d.innerHTML = p.iv; tray.appendChild(d); dragify(d, {}); });
  box.appendChild(tg); box.appendChild(tray);
  ctx.hint = function () { tgs.forEach(function (t) { if (!t.classList.contains("full")) t.classList.add("hint"); }); };
  ctx.solve = function () { tgs.forEach(function (t) { if (!t.classList.contains("full")) { var it = tray.querySelectorAll(".mi"); for (var i = 0; i < it.length; i++) if (it[i].dataset.id === t.dataset.id && !it[i]._lock) { t._drop(t, it[i]); break; } } }); };
};

/* ---- تصنيف بالسحب إلى صندوقين ---- */
E.classify = function (box, a, ctx) {
  var set = (CSETS[a.set || "lines"])(a), fin = false, done = 0;
  ctx.say(a.say || set.say);
  var bins = el("div", "bins"), tray = el("div", "tray row"), bs = [];
  set.bins.forEach(function (b) {
    var z = el("div", "bin dz"); z.dataset.k = b.k; z.innerHTML = '<div class="bl">' + b.label + '</div><div class="zin"></div>';
    z._drop = function (zn, nd) { if (fin) return false; if (nd.dataset.k !== b.k) { ctx.bad(); return false; } zn.querySelector(".zin").appendChild(nd); nd._lock = true; nd.classList.add("placed"); done++; if (done === set.items.length) { fin = true; ctx.good(); } return true; };
    bs.push(z); bins.appendChild(z);
  });
  set.items.forEach(function (o) { var d = el("div", "mi drgt"); d.dataset.k = o.k; d.innerHTML = o.v; tray.appendChild(d); dragify(d, {}); });
  box.appendChild(bins); box.appendChild(tray);
  ctx.hint = function () { bs.forEach(function (b) { b.classList.add("hint"); }); };
  ctx.solve = function () { Array.prototype.slice.call(tray.querySelectorAll(".mi")).forEach(function (d) { bs.forEach(function (b) { if (b.dataset.k === d.dataset.k && !d._lock) b._drop(b, d); }); }); };
};

/* ---- تتبّع الخط بالإصبع ثم تصنيفه ---- */
var LINES = [
  { k: "s", d: "M15 70 L285 70" }, { k: "s", d: "M20 105 L280 25" }, { k: "s", d: "M30 20 L250 120" },
  { k: "c", d: "M15 100 Q150 -20 285 100" }, { k: "c", d: "M20 40 C90 130 210 -30 280 80" }, { k: "c", d: "M20 90 Q80 10 150 70 T280 50" }
];
E.trace = function (box, a, ctx) {
  var ln = pick(LINES), fin = false, tracedOK = false;
  ctx.say("تتبّع الخطّ بإصبعك من أوّله إلى آخره.");
  var wrap = el("div", "trace"); wrap.innerHTML = '<svg viewBox="0 0 300 140"><path class="tl" d="' + ln.d + '"/><path class="tp" d="' + ln.d + '"/><circle class="th" r="9"/></svg>';
  var svg = wrap.firstChild, path = svg.querySelector(".tl"), pr = svg.querySelector(".tp"), head = svg.querySelector(".th");
  var L = path.getTotalLength(), N = 36, vis = [], cnt = 0;
  for (var i = 0; i <= N; i++) vis.push(0);
  var p0 = path.getPointAtLength(0); head.setAttribute("cx", p0.x); head.setAttribute("cy", p0.y);
  pr.style.strokeDasharray = L; pr.style.strokeDashoffset = L;
  var drawing = false;
  function pt(e) { var r = svg.getBoundingClientRect(), s = 300 / r.width; return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s }; }
  function mark(e) {
    var p = pt(e), best = -1, bd = 1e9;
    for (var i = 0; i <= N; i++) { var q = path.getPointAtLength(L * i / N), d = (q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y); if (d < bd) { bd = d; best = i; } }
    if (bd < 26 * 26) { /* الإصبع قريب من الخط */
      if (best <= cnt + 2 && best > cnt) { /* يتقدّم بالتسلسل */
        for (var j = cnt + 1; j <= best; j++) vis[j] = 1; cnt = best;
        pr.style.strokeDashoffset = L * (1 - cnt / N); var q2 = path.getPointAtLength(L * cnt / N); head.setAttribute("cx", q2.x); head.setAttribute("cy", q2.y);
        if (cnt >= N - 1 && !tracedOK) { tracedOK = true; ask(); }
      }
    }
  }
  svg.addEventListener("pointerdown", function (e) { drawing = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { } mark(e); e.preventDefault(); });
  svg.addEventListener("pointermove", function (e) { if (drawing) mark(e); });
  svg.addEventListener("pointerup", function () { drawing = false; });
  svg.style.touchAction = "none";
  box.appendChild(wrap);
  var q = el("div", "q2"); box.appendChild(q);
  function ask() { ctx.say("هذا الخطّ مستقيم أم منحنٍ؟"); var row = el("div", "opts"); [["s", "مستقيم"], ["c", "منحنٍ"]].forEach(function (o) { var b = el("button", "tile wide", o[1]); b.type = "button"; b.dataset.k = o[0]; b.onclick = function () { if (fin) return; if (o[0] === ln.k) { fin = true; b.classList.add("ok"); ctx.good(); } else { b.classList.add("no"); ctx.bad(); } }; row.appendChild(b); }); q.appendChild(row); }
  ctx.hint = function () { head.classList.add("hint"); };
  ctx.solve = function () { cnt = N; pr.style.strokeDashoffset = 0; if (!tracedOK) { tracedOK = true; ask(); } setTimeout(function () { var t = q.querySelectorAll(".tile"); for (var i = 0; i < t.length; i++) if (t[i].dataset.k === ln.k) t[i].click(); }, 0); };
};

/* ---- أجزاء الشكل: ركّب الصورة ---- */
var SCENES = {
  house: { e: "🏠", parts: [
    { id: "wall", x: 30, y: 85, w: 140, h: 95, fill: "#ffd180", sh: '<rect x="30" y="85" width="140" height="95" rx="3"/>' },
    { id: "roof", x: 15, y: 30, w: 170, h: 58, fill: "#e57373", sh: '<polygon points="15,88 100,30 185,88"/>' },
    { id: "door", x: 85, y: 125, w: 32, h: 55, fill: "#8d6e63", sh: '<rect x="85" y="125" width="32" height="55" rx="3"/>' },
    { id: "win", x: 45, y: 105, w: 30, h: 30, fill: "#81d4fa", sh: '<rect x="45" y="105" width="30" height="30" rx="3"/>' }] },
  car: { e: "🚗", parts: [
    { id: "body", x: 10, y: 95, w: 180, h: 55, fill: "#ef5350", sh: '<rect x="10" y="95" width="180" height="55" rx="10"/>' },
    { id: "top", x: 45, y: 55, w: 100, h: 45, fill: "#ff8a80", sh: '<polygon points="45,98 70,55 125,55 150,98"/>' },
    { id: "w1", x: 30, y: 135, w: 40, h: 40, fill: "#37474f", sh: '<circle cx="50" cy="155" r="20"/>' },
    { id: "w2", x: 130, y: 135, w: 40, h: 40, fill: "#37474f", sh: '<circle cx="150" cy="155" r="20"/>' }] },
  flower: { e: "🌼", parts: [
    { id: "pet", x: 50, y: 20, w: 100, h: 100, fill: "#ffee58", sh: '<circle cx="100" cy="70" r="50"/>' },
    { id: "ctr", x: 80, y: 50, w: 40, h: 40, fill: "#ff9800", sh: '<circle cx="100" cy="70" r="20"/>' },
    { id: "stem", x: 92, y: 118, w: 16, h: 70, fill: "#66bb6a", sh: '<rect x="92" y="118" width="16" height="70" rx="3"/>' },
    { id: "leaf", x: 108, y: 140, w: 48, h: 28, fill: "#43a047", sh: '<ellipse cx="132" cy="154" rx="24" ry="13"/>' }] }
};
E.parts = function (box, a, ctx) {
  var key = a.scene || pick(Object.keys(SCENES)), sc = SCENES[key], fin = false, done = 0;
  ctx.say("ركّب الصورة: اسحب كل قطعةٍ إلى مكانها الصحيح.");
  var stage = el("div", "pscene"); var svg = '<svg viewBox="0 0 200 200" class="ps">';
  sc.parts.forEach(function (p) { svg += '<g class="pslot dz" data-id="' + p.id + '" fill="rgba(0,0,0,.08)" stroke="#999" stroke-dasharray="4 3" stroke-width="1.5">' + p.sh + "</g>"; });
  svg += "</svg>"; stage.innerHTML = svg; box.appendChild(stage);
  var tray = el("div", "tray row"); var slots = {};
  Array.prototype.forEach.call(stage.querySelectorAll(".pslot"), function (g) {
    var id = g.dataset.id, p = sc.parts.filter(function (q) { return q.id === id; })[0];
    g._drop = function (zn, nd) { if (fin || zn._f) return false; if (nd.dataset.id !== id) { ctx.bad(); return false; } zn._f = 1; zn.setAttribute("fill", p.fill); zn.setAttribute("stroke", "#444"); zn.setAttribute("stroke-dasharray", "none"); nd.style.visibility = "hidden"; nd._lock = true; done++; if (done === sc.parts.length) { fin = true; ctx.good(); } return true; };
    slots[id] = g;
  });
  shuffle(sc.parts).forEach(function (p) {
    var pad = 6, d = el("div", "mi pc drgt"); d.dataset.id = p.id;
    d.innerHTML = '<svg viewBox="' + (p.x - pad) + " " + (p.y - pad) + " " + (p.w + 2 * pad) + " " + (p.h + 2 * pad) + '" style="width:' + Math.max(54, Math.min(96, p.w * .8)) + 'px;height:' + Math.max(48, Math.min(90, p.h * .8)) + 'px" fill="' + p.fill + '" stroke="#444" stroke-width="1.5">' + p.sh + "</svg>";
    tray.appendChild(d); dragify(d, {});
  });
  box.appendChild(tray);
  ctx.hint = function () { Object.keys(slots).forEach(function (k) { if (!slots[k]._f) slots[k].classList.add("hintsvg"); }); };
  ctx.solve = function () { Object.keys(slots).forEach(function (k) { var it = tray.querySelectorAll(".mi"); for (var i = 0; i < it.length; i++) if (it[i].dataset.id === k && !it[i]._lock) { slots[k]._drop(slots[k], it[i]); break; } }); };
};

/* ---- ابحث عن الأشكال في المدينة ---- */
E.find = function (box, a, ctx) {
  var shapes = ["sq", "rect", "tri", "circ"], want = a.shape || pick(shapes), names = { sq: "المربّعات", rect: "المستطيلات", tri: "المثلّثات", circ: "الدوائر" }, fin = false;
  ctx.say("اضغط على كلّ " + names[want].replace("ات", "") .replace("المربّع", "المربّع") + " في المدينة. (" + names[want] + ")");
  var city = '<svg viewBox="0 0 320 170" class="city"><rect x="0" y="140" width="320" height="30" fill="#a5d6a7"/>' +
    '<g data-s="sq" fill="#ffcc80"><rect x="20" y="85" width="70" height="55"/></g><g data-s="tri" fill="#e57373"><polygon points="12,85 55,45 98,85"/></g><g data-s="rect" fill="#8d6e63"><rect x="45" y="108" width="20" height="32"/></g><g data-s="sq" fill="#81d4fa"><rect x="26" y="95" width="14" height="14"/></g>' +
    '<g data-s="rect" fill="#fff59d"><rect x="115" y="60" width="60" height="80"/></g><g data-s="rect" fill="#81d4fa"><rect x="125" y="75" width="14" height="24"/></g><g data-s="rect" fill="#81d4fa"><rect x="150" y="75" width="14" height="24"/></g><g data-s="tri" fill="#7e57c2"><polygon points="108,60 145,28 182,60"/></g>' +
    '<g data-s="rect" fill="#ef5350"><rect x="205" y="105" width="100" height="32" rx="6"/></g><g data-s="rect" fill="#ff8a80"><rect x="228" y="85" width="50" height="22"/></g><g data-s="circ" fill="#37474f"><circle cx="228" cy="140" r="13"/></g><g data-s="circ" fill="#37474f"><circle cx="285" cy="140" r="13"/></g>' +
    '<g data-s="circ" fill="#ffee58"><circle cx="290" cy="30" r="16"/></g></svg>';
  var wrap = el("div", "cityw"); wrap.innerHTML = city; box.appendChild(wrap);
  var gs = Array.prototype.slice.call(wrap.querySelectorAll("g[data-s]")), total = gs.filter(function (g) { return g.dataset.s === want; }).length, got = 0;
  box.appendChild(el("div", "cnt", ar(0) + " / " + ar(total)));
  gs.forEach(function (g) {
    g.style.cursor = "pointer";
    g.addEventListener("click", function () {
      if (fin || g._d) return; if (g.dataset.s !== want) { ctx.bad(); g.classList.add("shakesvg"); setTimeout(function () { g.classList.remove("shakesvg"); }, 400); return; }
      g._d = 1; got++; g.setAttribute("stroke", "#00a152"); g.setAttribute("stroke-width", "4"); box.querySelector(".cnt").textContent = ar(got) + " / " + ar(total); ctx.num(got); if (got === total) { fin = true; ctx.good(); }
    });
  });
  ctx.hint = function () { gs.forEach(function (g) { if (g.dataset.s === want && !g._d) g.classList.add("hintsvg"); }); };
  ctx.solve = function () { gs.forEach(function (g) { if (g.dataset.s === want) { var ev = document.createEvent("MouseEvents"); ev.initEvent("click", true, true); g.dispatchEvent(ev); } }); };
};
