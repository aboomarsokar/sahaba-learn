/* أنشطة تفاعلية للغة العربية (مشتركة): تصنيف، ترتيب، وصل، إكمال، اختيار من الفقرة، بطاقات ذاكرة.
   كلّها بالضغط أو السحب (Pointer Events) وبلا مكتبات، وتعمل على شاشة ٣٦٠px.
   الاستعمال:  ActAr.page(حاوية, [نشاط…], { onDone(i, نتيجة) })  أو  ActAr.render(نشاط, خيارات) ← عنصر.
   صيغ البيانات (النصّ كلّه من درس الكتاب):
   sort : { type:"sort", title, hint, cats:["اسم","فعل"], items:[["كلمة", فئة(رقم), "تعليل قصير"]] }
   order: { type:"order", title, hint, words:["الكلمات","بترتيبها","الصحيح"], verse:false }   (verse: كلّ عنصر شطرٌ كامل)
   match: { type:"match", title, hint, pairs:[["الأيمن","الأيسر"]], head:["العمود الأول","العمود الثاني"] }
   fill : { type:"fill", title, hint, text:"جملة فيها ___ فراغ", bank:["…"], ans:["…"] }  (الأسطر بـ \n)
   pick : { type:"pick", title, hint, q:"اضغط على…", text:"فقرة فيها [[كلمة مطلوبة|تعليل]] وعلامات", ask:{"كلمة":{q:"إعرابها؟",o:["…","…"],a:0}} }
   flip : { type:"flip", title, hint, pairs:[["الكلمة","معناها"]] } */
(function (g) {
  "use strict";
  var D = document, CSSID = "aa-css";
  var reduce = false;
  try { reduce = g.matchMedia && g.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var GOOD = "#00a152", BAD = "#d93025", GOLD = "#ffc107";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }
  var CSS = [
    ".aa{direction:rtl;text-align:right;margin:0 0 14px;padding:14px;border-radius:22px;border:1.5px solid var(--cardb,#e9dfc8);background:var(--card,#fff);color:var(--ink,#0a5230);position:relative}",
    ".aa *{box-sizing:border-box}",
    ".aa-h{display:flex;align-items:center;gap:8px;margin-bottom:4px}",
    ".aa-h b{flex:1;font-size:1.08rem;line-height:1.5}",
    ".aa-tag{flex:none;font-size:.75rem;font-weight:700;padding:2px 10px;border-radius:99px;background:" + GOLD + ";color:#3a2a00}",
    ".aa-hint{margin:0 0 10px;color:var(--mut,#5b6b60);font-size:.92rem;line-height:1.7}",
    ".aa-chip{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:6px 14px;margin:4px;border-radius:14px;border:2px solid " + GOLD + ";background:var(--solid,#fff);color:var(--ink,#0a5230);font-weight:700;font-size:1rem;line-height:1.5;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none;transition:transform .12s,background .15s,border-color .15s;text-align:center}",
    ".aa-chip.sel{background:" + GOLD + ";color:#3a2a00;transform:scale(1.06)}",
    ".aa-chip.ok{background:" + GOOD + ";border-color:" + GOOD + ";color:#fff;cursor:default}",
    ".aa-chip.no{background:" + BAD + ";border-color:" + BAD + ";color:#fff}",
    ".aa-chip.lift{opacity:.35}",
    ".aa-ghost{position:fixed;z-index:99999;pointer-events:none;margin:0;box-shadow:0 10px 24px rgba(0,0,0,.35);transform:scale(1.08) rotate(-2deg);opacity:.95}",
    ".aa-shake{animation:aashake .38s}@keyframes aashake{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}",
    ".aa-pool{display:flex;flex-wrap:wrap;justify-content:center;min-height:56px;padding:8px;border-radius:16px;background:rgba(255,193,7,.12);margin-bottom:10px}",
    ".aa-buckets{display:grid;gap:8px;grid-template-columns:repeat(var(--n,2),minmax(0,1fr))}",
    ".aa-bk{min-height:96px;padding:6px;border-radius:16px;border:2px dashed #b9a76a;background:rgba(0,161,82,.06);text-align:center;cursor:pointer;transition:background .15s,border-color .15s}",
    ".aa-bk.hot,.aa-bk.armed{border-color:" + GOOD + ";background:rgba(0,161,82,.18)}",
    ".aa-bk>b{display:block;font-size:.95rem;padding:2px 0 4px;color:var(--ink,#0a5230)}",
    ".aa-bk .aa-chip{min-height:36px;padding:2px 10px;font-size:.92rem;margin:2px}",
    ".aa-line{display:flex;flex-wrap:wrap;align-items:center;min-height:62px;padding:8px;border-radius:16px;border:2px dashed #b9a76a;background:rgba(0,161,82,.06);margin-bottom:10px}",
    ".aa-line.hot{border-color:" + GOOD + ";background:rgba(0,161,82,.16)}",
    ".aa-line.verse,.aa-pool.verse{flex-direction:column;align-items:stretch}",
    ".aa-line.verse .aa-chip,.aa-pool.verse .aa-chip{display:flex;justify-content:flex-start;text-align:right;font-weight:600}",
    ".aa-ph{color:var(--mut,#5b6b60);font-size:.9rem;margin:auto}",
    ".aa-msg{min-height:2.6em;margin:8px 0 2px;padding:8px 12px;border-radius:12px;font-size:.93rem;line-height:1.7;background:rgba(255,193,7,.16)}",
    ".aa-msg.ok{background:rgba(0,161,82,.14)}.aa-msg.no{background:rgba(217,48,37,.12)}",
    ".aa-bar{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}",
    ".aa-btn{flex:1 1 120px;min-height:46px;border:0;border-radius:14px;padding:8px 14px;background:" + GOOD + ";color:#fff;font-weight:700;font-size:1rem;cursor:pointer}",
    ".aa-btn.alt{background:var(--solid,#fff);color:var(--ink,#0a5230);border:2px solid " + GOLD + "}",
    ".aa-btn[disabled]{opacity:.45;cursor:default}",
    ".aa-score{margin-top:8px;text-align:center;font-weight:700;font-size:1.05rem;padding:10px;border-radius:14px;background:" + GOLD + ";color:#3a2a00}",
    ".aa-cols{position:relative;display:grid;grid-template-columns:1fr 1fr;column-gap:46px;margin:8px 0}",
    ".aa-col{display:flex;flex-direction:column;gap:8px;min-width:0}",
    ".aa-col .aa-chip{margin:0;width:100%;min-height:48px;font-size:.95rem}",
    ".aa-col h4{margin:0 0 2px;text-align:center;font-size:.8rem;color:var(--mut,#5b6b60)}",
    ".aa-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}",
    ".aa-text{font-size:1.12rem;line-height:2.5;margin:6px 0}",
    ".aa-text p{margin:0 0 6px}",
    ".aa-blank{display:inline-block;min-width:78px;min-height:38px;padding:0 10px;margin:0 3px;border-bottom:3px solid " + GOLD + ";background:rgba(255,193,7,.16);border-radius:10px 10px 0 0;text-align:center;vertical-align:middle;line-height:36px;font-weight:700;cursor:pointer}",
    ".aa-blank.cur{border-bottom-color:" + GOOD + ";background:rgba(0,161,82,.18)}",
    ".aa-blank.hot{background:rgba(0,161,82,.28)}",
    ".aa-blank.ok{background:" + GOOD + ";color:#fff;border-radius:10px}",
    ".aa-blank.no{background:" + BAD + ";color:#fff;border-radius:10px}",
    ".aa-w{display:inline-block;padding:0 4px;margin:0 1px;border-radius:8px;cursor:pointer;transition:background .15s}",
    ".aa-w:active{background:rgba(255,193,7,.4)}",
    ".aa-w.ok{background:" + GOOD + ";color:#fff;cursor:default}",
    ".aa-w.no{background:" + BAD + ";color:#fff}",
    ".aa-ask{margin-top:8px;padding:10px;border-radius:14px;border:2px solid " + GOLD + ";background:var(--solid,#fff)}",
    ".aa-ask b{display:block;margin-bottom:6px}",
    ".aa-ask .aa-chip{margin:3px}",
    ".aa-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0}",
    ".aa-card{position:relative;height:92px;perspective:600px;cursor:pointer;touch-action:manipulation;overflow:hidden;border-radius:14px}",
    ".aa-card>i{position:absolute;inset:0;border-radius:14px;display:flex;align-items:center;justify-content:center;padding:4px;text-align:center;font-style:normal;font-weight:700;font-size:.9rem;line-height:1.45;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .35s}",
    ".aa-card .f{background:linear-gradient(135deg," + GOOD + ",#0a5230);color:#fff;font-size:1.5rem}",
    ".aa-card .b{background:var(--solid,#fff);border:2px solid " + GOLD + ";color:var(--ink,#0a5230);transform:rotateY(180deg)}",
    ".aa-card.up .f{transform:rotateY(180deg)}.aa-card.up .b{transform:rotateY(0)}",
    ".aa-card.ok .b{background:#d9f3e4;border-color:" + GOOD + "}",
    ".aa-card.w .b{font-size:1.02rem}",
    "@media (prefers-reduced-motion:reduce){.aa-card>i,.aa-chip{transition:none}.aa-shake{animation:none}}",
    "@media (max-width:380px){.aa{padding:10px}.aa-chip{padding:6px 10px}.aa-cols{column-gap:36px}.aa-card{height:84px}.aa-card>i{font-size:.82rem}}"
  ].join("\n");
  function css() { if (D.getElementById(CSSID)) return; var s = D.createElement("style"); s.id = CSSID; s.textContent = CSS; D.head.appendChild(s); }

  function h(tag, cls, text, kids) {
    var e = D.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text;
    (kids || []).forEach(function (k) { if (k) e.appendChild(k); }); return e;
  }
  function shuffle(a, seed) {
    a = a.slice(); var s = seed || 7;
    function r() { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* خلط مختلف في كلّ مرة لكنه يضمن ألّا يخرج بالترتيب نفسه */
  function mix(a) {
    if (a.length < 2) return a.slice(); var b, k = 0;
    do { b = shuffle(a, Math.floor(Math.random() * 1e9) + 1); k++; } while (k < 8 && b.every(function (x, i) { return x === a[i]; }));
    return b;
  }
  function msg(root, text, kind) { root.className = "aa-msg" + (kind ? " " + kind : ""); root.textContent = text; }
  function shake(el) { el.classList.remove("aa-shake"); void el.offsetWidth; el.classList.add("aa-shake"); }
  function plain(t) { return String(t).replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[.,،؛:؟!«»"()\-–]/g, "").trim(); }
  function vib(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }

  /* ===== سحب أو ضغط: يفرّق بين النقرة والسحب ===== */
  function drag(el, o) {
    el.style.touchAction = "none";
    el.addEventListener("pointerdown", function (e) {
      if (e.button > 0 || el.getAttribute("data-lock")) return;
      var sx = e.clientX, sy = e.clientY, moved = false, ghost = null, r = el.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top, hot = null, id = e.pointerId;
      try { el.setPointerCapture(id); } catch (_) {}
      function at(x, y) { var t = o.targets ? o.targets() : [], best = null; t.forEach(function (n) { var b = n.getBoundingClientRect(); if (x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) best = n; }); return best; }
      function mv(ev) {
        if (ev.pointerId !== id) return;
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          moved = true; ghost = el.cloneNode(true); ghost.className += " aa-ghost"; ghost.style.width = r.width + "px"; ghost.style.height = r.height + "px"; D.body.appendChild(ghost); el.classList.add("lift");
        }
        if (moved) {
          ghost.style.left = (ev.clientX - ox) + "px"; ghost.style.top = (ev.clientY - oy) + "px";
          var t = at(ev.clientX, ev.clientY); if (t !== hot) { if (hot) hot.classList.remove("hot"); hot = t; if (hot) hot.classList.add("hot"); }
        }
      }
      function end(ev) {
        if (ev.pointerId !== id) return;
        el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", end); el.removeEventListener("pointercancel", end);
        try { el.releasePointerCapture(id); } catch (_) {}
        var t = hot; if (hot) hot.classList.remove("hot"); if (ghost) ghost.remove(); el.classList.remove("lift");
        if (ev.type === "pointercancel") return;
        if (!moved) { o.tap && o.tap(); } else if (t) { o.drop && o.drop(t); }
      }
      el.addEventListener("pointermove", mv); el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
    });
  }
  function chip(text, cls) { var c = h("span", "aa-chip" + (cls ? " " + cls : ""), text); c.setAttribute("role", "button"); c.tabIndex = 0; return c; }
  function key(el, fn) { el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } }); }

  /* ===== إطار مشترك: عنوان وتلميح ونتيجة وإعادة ===== */
  function frame(act, tag, ctx, build) {
    var root = h("div", "aa"), done = false;
    root.appendChild(h("div", "aa-h", null, [h("b", "", act.title || "نشاط"), h("span", "aa-tag", tag)]));
    if (act.hint) root.appendChild(h("p", "aa-hint", act.hint));
    var body = h("div", "aa-body"); root.appendChild(body);
    var api = {
      finish: function (score, total, extra) {
        if (done) return; done = true;
        var s = h("div", "aa-score", "أحسنت! نتيجتك: " + ar(score) + " من " + ar(total) + (extra ? " — " + extra : "") + " 🎉");
        root.appendChild(s);
        var again = h("button", "aa-btn alt", "🔁 أعد النشاط"); again.type = "button"; again.style.marginTop = "8px"; again.style.width = "100%";
        again.addEventListener("click", function () { done = false; s.remove(); again.remove(); body.textContent = ""; build(body, api); });
        root.appendChild(again);
        ctx && ctx.onDone && ctx.onDone({ score: score, total: total });
      }
    };
    build(body, api);
    return root;
  }

  /* ===== ١) التصنيف ===== */
  function sort(act, ctx) {
    return frame(act, "تصنيف", ctx, function (body, api) {
      var cats = act.cats, items = act.items.map(function (it, i) { return { w: it[0], c: it[1], why: it[2] || "", i: i, tries: 0 }; }), left = items.length, firstOk = 0, selected = null;
      var pool = h("div", "aa-pool"), bks = h("div", "aa-buckets"), m = h("div", "aa-msg", "اسحب البطاقة إلى مجموعتها، أو اضغطها ثم اضغط المجموعة."), bkEls = [];
      bks.style.setProperty("--n", cats.length === 4 ? 2 : Math.min(cats.length, 3));
      cats.forEach(function (c, ci) {
        var b = h("div", "aa-bk", null, [h("b", "", c)]); b.setAttribute("role", "button"); b.tabIndex = 0;
        function tapB() { if (selected) place(selected, ci, b); }
        b.addEventListener("click", tapB); key(b, tapB); bkEls.push(b); bks.appendChild(b);
      });
      function place(it, ci, b) {
        if (it.c === ci) {
          if (it.tries === 0) firstOk++;
          it.el.classList.remove("sel", "no"); it.el.classList.add("ok"); it.el.setAttribute("data-lock", "1"); b.appendChild(it.el); left--; selected = null;
          msg(m, "✓ " + it.w + (it.why ? " — " + it.why : ""), "ok");
          if (!left) api.finish(firstOk, items.length);
        } else {
          it.tries++; vib(40); if (selected === it) selected = null; it.el.classList.remove("sel"); it.el.classList.add("no"); shake(it.el); setTimeout(function () { it.el.classList.remove("no"); }, 700);
          msg(m, "ليست في «" + cats[ci] + "». تأمّل الكلمة في جملتها ثم جرّب مجموعةً أخرى.", "no");
        }
      }
      mix(items).forEach(function (it) {
        var c = chip(it.w); it.el = c;
        function sel() { if (selected) selected.el.classList.remove("sel"); selected = selected === it ? null : it; if (selected) c.classList.add("sel"); }
        key(c, sel);
        drag(c, { tap: sel, targets: function () { return bkEls; }, drop: function (t) { place(it, bkEls.indexOf(t), t); } });
        pool.appendChild(c);
      });
      body.appendChild(pool); body.appendChild(bks); body.appendChild(m);
    });
  }

  /* ===== ٢) الترتيب ===== */
  function order(act, ctx) {
    return frame(act, act.verse ? "ترتيب أبيات" : "ترتيب كلمات", ctx, function (body, api) {
      var verse = !!act.verse, words = act.words, objs = words.map(function (w, i) { return { w: w, i: i }; }), seq = [], tries = 0;
      var pool = h("div", "aa-pool" + (verse ? " verse" : "")), line = h("div", "aa-line" + (verse ? " verse" : ""), null), m = h("div", "aa-msg", "اضغط الكلمات (أو اسحبها) إلى الخطّ بالترتيب الصحيح."), chk = h("button", "aa-btn", "تحقّق ✓"), reset = h("button", "aa-btn alt", "مسح");
      chk.type = reset.type = "button"; chk.disabled = true;
      var ph = h("span", "aa-ph", "ضع الكلمات هنا بالترتيب…");
      mix(objs).forEach(function (o) {
        var c = chip(o.w); o.el = c; o.placed = false;
        function tap() { if (!o.placed) add(o); else remove(o); }
        key(c, tap);
        drag(c, { tap: tap, targets: function () { return [line].concat(seq.filter(function (x) { return x !== o; }).map(function (x) { return x.el; })); }, drop: function (t) { if (t === line) { if (!o.placed) add(o); else { remove(o, true); add(o); } return; } var to = objs.filter(function (x) { return x.el === t; })[0]; if (o.placed) { seq.splice(seq.indexOf(o), 1); } o.placed = true; var at = seq.indexOf(to); seq.splice(at < 0 ? seq.length : at, 0, o); draw(); } });
        pool.appendChild(c);
      });
      function add(o) { o.placed = true; seq.push(o); draw(); }
      function remove(o, quiet) { o.placed = false; seq.splice(seq.indexOf(o), 1); if (!quiet) draw(); }
      function draw() {
        line.textContent = ""; objs.forEach(function (o) { o.el.classList.remove("no", "ok"); if (!o.placed) pool.appendChild(o.el); });
        if (!seq.length) line.appendChild(ph); seq.forEach(function (o) { line.appendChild(o.el); });
        chk.disabled = seq.length !== objs.length; pool.style.display = pool.children.length ? "" : "none";
      }
      chk.addEventListener("click", function () {
        var bad = 0; seq.forEach(function (o, k) { if (o.i === k) o.el.classList.add("ok"); else { o.el.classList.add("no"); bad++; } });
        if (!bad) { seq.forEach(function (o) { o.el.setAttribute("data-lock", "1"); }); chk.disabled = reset.disabled = true; msg(m, "✓ " + (act.note || "ترتيبٌ صحيح."), "ok"); api.finish(tries === 0 ? 2 : tries === 1 ? 1 : 0, 2, tries ? "بعد " + ar(tries + 1) + " محاولات" : "من المحاولة الأولى"); }
        else { tries++; vib(40); shake(line); msg(m, ar(bad) + " من العناصر في غير موضعها (باللون الأحمر). اضغط العنصر لإعادته ثم رتّب من جديد." + (tries >= 2 ? " ويمكنك الضغط على «أظهر الحلّ»." : ""), "no"); if (tries >= 2 && !show.parentNode) bar.appendChild(show); }
      });
      reset.addEventListener("click", function () { seq.slice().forEach(function (o) { o.placed = false; }); seq = []; draw(); });
      var show = h("button", "aa-btn alt", "أظهر الحلّ"); show.type = "button";
      show.addEventListener("click", function () { seq.forEach(function (o) { o.placed = false; }); seq = objs.slice(); seq.forEach(function (o) { o.placed = true; o.el.setAttribute("data-lock", "1"); }); draw(); seq.forEach(function (o) { o.el.classList.add("ok"); }); chk.disabled = reset.disabled = true; show.remove(); msg(m, act.note || "هذا هو الترتيب الصحيح، وسيُعاد النشاط لتجرّب بنفسك.", "ok"); api.finish(0, 2, "بعد إظهار الحلّ"); });
      var bar = h("div", "aa-bar", null, [chk, reset]);
      line.appendChild(ph); body.appendChild(line); body.appendChild(pool); body.appendChild(m); body.appendChild(bar);
    });
  }

  /* ===== ٣) الوصل بخطّ ===== */
  function match(act, ctx) {
    return frame(act, "وصل", ctx, function (body, api) {
      var pairs = act.pairs, head = act.head || ["", ""], first = 0, left = pairs.length, selA = null, selB = null, SC = ["#00a152", "#e08a00", "#1e88e5", "#8e24aa", "#d81b60", "#00897b", "#6d4c41", "#546e7a"];
      var wrap = h("div", "aa-cols"), colA = h("div", "aa-col"), colB = h("div", "aa-col"), svg = D.createElementNS("http://www.w3.org/2000/svg", "svg"), m = h("div", "aa-msg", "صِل كلَّ عنصرٍ في اليمين بما يناسبه في اليسار: اضغط الأول ثم الثاني، أو اسحب أحدهما إلى الآخر."), lines = [];
      svg.setAttribute("class", "aa-svg");
      if (head[0] || head[1]) { colA.appendChild(h("h4", "", head[0])); colB.appendChild(h("h4", "", head[1])); }
      var A = pairs.map(function (p, i) { return { t: p[0], i: i, tries: 0, done: false }; }), B = pairs.map(function (p, i) { return { t: p[1], i: i, done: false }; });
      function ends() { return A.concat(B); }
      function mk(o, col, side) {
        var c = chip(o.t); o.el = c; col.appendChild(c);
        function tap() { pick(o, side); }
        key(c, tap);
        drag(c, { tap: tap, targets: function () { return (side === "a" ? B : A).filter(function (x) { return !x.done; }).map(function (x) { return x.el; }); }, drop: function (t) { var other = (side === "a" ? B : A).filter(function (x) { return x.el === t; })[0]; if (other) try1(side === "a" ? o : other, side === "a" ? other : o); } });
      }
      mix(A.slice()).forEach(function (o) { mk(o, colA, "a"); }); mix(B.slice()).forEach(function (o) { mk(o, colB, "b"); });
      function pick(o, side) {
        if (o.done) return;
        if (side === "a") { if (selA) selA.el.classList.remove("sel"); selA = selA === o ? null : o; if (selA) o.el.classList.add("sel"); } else { if (selB) selB.el.classList.remove("sel"); selB = selB === o ? null : o; if (selB) o.el.classList.add("sel"); }
        if (selA && selB) { var a = selA, b = selB; selA = selB = null; a.el.classList.remove("sel"); b.el.classList.remove("sel"); try1(a, b); }
      }
      function try1(a, b) {
        if (a.i === b.i) {
          if (a.tries === 0) first++; a.done = b.done = true; a.el.setAttribute("data-lock", "1"); b.el.setAttribute("data-lock", "1"); a.el.classList.add("ok"); b.el.classList.add("ok"); a.el.style.background = b.el.style.background = SC[a.i % SC.length]; a.el.style.borderColor = b.el.style.borderColor = SC[a.i % SC.length];
          lines.push([a, b]); redraw(); left--; msg(m, "✓ " + a.t + " ↔ " + b.t, "ok"); if (!left) api.finish(first, pairs.length);
        } else { a.tries++; vib(40); [a.el, b.el].forEach(function (e) { e.classList.add("no"); shake(e); setTimeout(function () { e.classList.remove("no"); }, 650); }); msg(m, "لا تتناسبان. فكّر ثم جرّب من جديد.", "no"); }
      }
      function redraw() {
        svg.textContent = ""; var wr = wrap.getBoundingClientRect(); svg.setAttribute("viewBox", "0 0 " + wr.width + " " + wr.height);
        lines.forEach(function (l) {
          var ra = l[0].el.getBoundingClientRect(), rb = l[1].el.getBoundingClientRect(), p = D.createElementNS("http://www.w3.org/2000/svg", "line");
          p.setAttribute("x1", ra.left - wr.left); p.setAttribute("y1", ra.top - wr.top + ra.height / 2); p.setAttribute("x2", rb.right - wr.left); p.setAttribute("y2", rb.top - wr.top + rb.height / 2);
          p.setAttribute("stroke", SC[l[0].i % SC.length]); p.setAttribute("stroke-width", "3.5"); p.setAttribute("stroke-linecap", "round"); svg.appendChild(p);
        });
      }
      var onR = function () { if (wrap.isConnected) redraw(); else g.removeEventListener("resize", onR); }; g.addEventListener("resize", onR);
      wrap.appendChild(colA); wrap.appendChild(colB); wrap.appendChild(svg); body.appendChild(wrap); body.appendChild(m);
    });
  }

  /* ===== ٤) إكمال الفراغ من بنك كلمات ===== */
  function fill(act, ctx) {
    return frame(act, "إكمال", ctx, function (body, api) {
      var paras = String(act.text).split("\n"), blanks = [], ans = act.ans, tries = 0, cur = null, k = 0;
      var text = h("div", "aa-text"), bank = h("div", "aa-pool"), m = h("div", "aa-msg", "اضغط الفراغ ثم الكلمة المناسبة من البنك، أو اسحب الكلمة إلى الفراغ."), chk = h("button", "aa-btn", "تحقّق ✓"), clr = h("button", "aa-btn alt", "مسح"), bar = h("div", "aa-bar", null, [chk, clr]);
      chk.type = clr.type = "button"; chk.disabled = true;
      paras.forEach(function (p) {
        var par = h("p"); p.split("___").forEach(function (seg, i, arr) {
          par.appendChild(D.createTextNode(seg));
          if (i < arr.length - 1) { var b = { a: ans[k++], chip: null, el: h("span", "aa-blank", "") }; b.el.setAttribute("role", "button"); b.el.tabIndex = 0; (function (b) { function t() { if (b.chip) release(b); else setCur(b); } b.el.addEventListener("click", t); key(b.el, t); })(b); blanks.push(b); par.appendChild(b.el); }
        }); text.appendChild(par);
      });
      var chips = mix(act.bank.map(function (w, i) { return { w: w, i: i, at: null }; }));
      chips.forEach(function (c) {
        c.el = chip(c.w);
        function tap() { if (c.at) return; var b = cur && !cur.chip ? cur : blanks.filter(function (x) { return !x.chip; })[0]; if (b) put(c, b); }
        key(c.el, tap);
        drag(c.el, { tap: tap, targets: function () { return blanks.map(function (x) { return x.el; }); }, drop: function (t) { var b = blanks.filter(function (x) { return x.el === t; })[0]; if (b) { if (b.chip) release(b); if (c.at) release(c.at); put(c, b); } } });
        bank.appendChild(c.el);
      });
      function setCur(b) { cur = b; blanks.forEach(function (x) { x.el.classList.toggle("cur", x === b); }); }
      function put(c, b) { b.chip = c; c.at = b; b.el.textContent = c.w; b.el.classList.remove("no"); c.el.style.display = "none"; setCur(blanks.filter(function (x) { return !x.chip; })[0] || null); chk.disabled = blanks.some(function (x) { return !x.chip; }); }
      function release(b) { if (!b.chip) return; b.chip.el.style.display = ""; b.chip.at = null; b.chip = null; b.el.textContent = ""; b.el.classList.remove("no", "ok"); setCur(b); chk.disabled = true; }
      clr.addEventListener("click", function () { blanks.forEach(function (b) { if (!b.el.getAttribute("data-lock")) release(b); }); setCur(blanks.filter(function (x) { return !x.chip; })[0] || null); });
      chk.addEventListener("click", function () {
        var bad = 0, good = 0; blanks.forEach(function (b) {
          if (b.el.getAttribute("data-lock")) { good++; return; }
          if (b.chip.w === b.a) { b.el.classList.add("ok"); b.el.setAttribute("data-lock", "1"); good++; } else { b.el.classList.add("no"); bad++; }
        });
        if (!bad) { chk.disabled = clr.disabled = true; msg(m, "✓ " + (act.note || "كلّ الإجابات صحيحة."), "ok"); api.finish(tries === 0 ? blanks.length : Math.max(1, blanks.length - tries), blanks.length, tries ? "بعد " + ar(tries + 1) + " محاولات" : "من المحاولة الأولى"); }
        else { tries++; vib(40); shake(text); msg(m, ar(bad) + " من الفراغات خاطئة (بالأحمر). اضغطها لإعادة الكلمة إلى البنك وجرّب كلمةً أخرى.", "no"); }
      });
      body.appendChild(text); body.appendChild(bank); body.appendChild(m); body.appendChild(bar); setCur(blanks[0]);
    });
  }

  /* ===== ٥) اختر الكلمة من الفقرة (إعراب/خطأ/نوع) ===== */
  function pick(act, ctx) {
    return frame(act, "اختر من النصّ", ctx, function (body, api) {
      var raw = String(act.text).replace(/\[\[([^\]|]*)(?:\|([^\]]*))?\]\]/g, function (_, w, n) { return "\u0001" + w.replace(/ /g, "\u0003") + "\u0002" + (n ? "\u0004" + n.replace(/ /g, "\u0003") + "\u0005" : ""); });
      var total = 0, found = 0, wrong = 0, ask = act.ask || {}, askP = {}, pending = null, targets = [];
      Object.keys(ask).forEach(function (k) { askP[plain(k)] = ask[k]; });
      var q = h("div", "aa-hint", act.q || "اضغط على الكلمات المطلوبة في الفقرة."), fb = h("div", "aa-msg", "ستظهر هنا نتيجة ضغطتك."), cnt = h("div", "aa-hint", ""), text = h("div", "aa-text"), box = h("div");
      raw.split("\n").forEach(function (line) {
        var par = h("p");
        line.split(/\s+/).forEach(function (tk) {
          if (!tk) return; var t = tk, note = "", isT = false, mm = t.match(/\u0004(.*)\u0005/);
          if (mm) { note = mm[1].replace(/\u0003/g, " "); t = t.replace(/\u0004.*\u0005/, ""); }
          if (t.indexOf("\u0001") >= 0) { isT = true; t = t.replace(/[\u0001\u0002]/g, ""); }
          t = t.replace(/\u0003/g, " ");
          var w = h("span", "aa-w", t); w.setAttribute("role", "button"); w.tabIndex = 0;
          if (isT) { total++; var core = plain(t); var o = { el: w, note: note, done: false, core: core }; targets.push(o); (function (o) { function tp() { tapT(o); } w.addEventListener("click", tp); key(w, tp); })(o); }
          else { (function (w) { function tp() { if (pending) return; wrong++; w.classList.add("no"); vib(40); shake(w); setTimeout(function () { w.classList.remove("no"); }, 650); msg(fb, "ليست هي. أعد قراءة المطلوب: " + (act.q || ""), "no"); } w.addEventListener("click", tp); key(w, tp); })(w); }
          par.appendChild(w); par.appendChild(D.createTextNode(" "));
        });
        text.appendChild(par);
      });
      function upd() { cnt.textContent = "وجدتَ " + ar(found) + " من " + ar(total); }
      function ok(o) { o.done = true; found++; o.el.classList.add("ok"); o.el.setAttribute("data-lock", "1"); msg(fb, "✓ " + (o.note || "إجابة صحيحة."), "ok"); upd(); if (found === total) api.finish(Math.max(0, total - wrong) , total, wrong ? ar(wrong) + " ضغطات خاطئة" : "بلا أخطاء"); }
      function tapT(o) {
        if (o.done || pending) return; var a = askP[o.core];
        if (!a) return ok(o);
        pending = o; o.el.classList.add("sel"); box.textContent = "";
        var b = h("div", "aa-ask", null, [h("b", "", a.q || "ما إعرابها؟")]);
        a.o.forEach(function (op, i) { var c = chip(op); function sel() { if (i === a.a) { pending = null; o.el.classList.remove("sel"); box.textContent = ""; ok(o); } else { vib(40); wrong++; c.classList.add("no"); shake(c); msg(fb, "ليس هذا. فكّر في موقع الكلمة من الجملة.", "no"); } } c.addEventListener("click", sel); key(c, sel); b.appendChild(c); });
        box.appendChild(b);
      }
      upd(); body.appendChild(q); body.appendChild(cnt); body.appendChild(text); body.appendChild(box); body.appendChild(fb);
    });
  }

  /* ===== ٦) بطاقات ذاكرة ===== */
  function flip(act, ctx) {
    return frame(act, "بطاقات الذاكرة", ctx, function (body, api) {
      var cards = [], open = [], moves = 0, left = act.pairs.length, lock = false;
      act.pairs.forEach(function (p, i) { cards.push({ i: i, t: p[0], w: true }); cards.push({ i: i, t: p[1], w: false }); });
      var grid = h("div", "aa-grid"), m = h("div", "aa-msg", "اقلب بطاقتين: كلمةً ومعناها. اقلبهما معاً لتطابقا.");
      mix(cards).forEach(function (c) {
        var e = h("div", "aa-card" + (c.w ? " w" : ""), null, [h("i", "f", "؟"), h("i", "b", c.t)]); c.el = e; e.setAttribute("role", "button"); e.tabIndex = 0;
        function tap() {
          if (lock || e.classList.contains("up") || e.classList.contains("ok")) return;
          e.classList.add("up"); open.push(c);
          if (open.length === 2) {
            moves++; var a = open[0], b = open[1];
            if (a.i === b.i && a.w !== b.w) { a.el.classList.add("ok"); b.el.classList.add("ok"); open = []; left--; msg(m, "✓ " + (a.w ? a.t + " = " + b.t : b.t + " = " + a.t), "ok"); if (!left) api.finish(act.pairs.length, act.pairs.length, ar(moves) + " محاولة"); }
            else { lock = true; msg(m, "ليستا متطابقتين، تذكّر مكانهما.", "no"); setTimeout(function () { a.el.classList.remove("up"); b.el.classList.remove("up"); open = []; lock = false; }, reduce ? 500 : 900); }
          }
        }
        e.addEventListener("click", tap); key(e, tap); grid.appendChild(e);
      });
      body.appendChild(grid); body.appendChild(m);
    });
  }

  var TYPES = { sort: sort, order: order, match: match, fill: fill, pick: pick, flip: flip };
  function render(act, ctx) { css(); var f = TYPES[act.type]; return f ? f(act, ctx || {}) : h("div", "aa", "نوع نشاط غير معروف"); }
  function page(box, acts, ctx) {
    css(); ctx = ctx || {};
    acts.forEach(function (a, i) { box.appendChild(render(a, { onDone: function (r) { ctx.onDone && ctx.onDone(i, r); } })); });
  }
  g.ActAr = { render: render, page: page, types: Object.keys(TYPES) };
})(window);
