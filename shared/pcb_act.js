/* أنشطة الدروس لتطبيقات الفيزياء والكيمياء والأحياء (العاشر): تصنيف @sort واختيار @pick وترتيب @order.
   البيانات window.PCB_ACT = {عنوان الدرس: [أسطر]} من <التطبيق>/act.js (tools/content_act/wire_pcb.py). تُضاف كتلةٌ «🎯 نشاط تفاعلي» أسفل الدرس. */
(function () {
  if (typeof draw !== "function" || !window.PCB_ACT) return;
  var css = document.createElement("style");
  css.textContent = ".pact{background:#fff;border:2px solid #ffc107;border-radius:18px;padding:12px;margin:14px 0}.pact h3{margin:0 0 8px;color:#0a5230;font-size:1.15rem}"
    + ".pa{background:#f4f8ee;border:2px dashed #7cc19a;border-radius:16px;padding:12px;margin:10px 0}.pa .q{font-weight:700;font-size:1.1rem;margin-bottom:6px;line-height:1.7}.pa .q small{display:block;font-weight:400;color:#7a6a40;font-size:.85rem}"
    + ".pa button{font-family:inherit;cursor:pointer}.pa .b{display:inline-block;margin:4px;background:#fff;border:2px solid #e9dfc8;border-radius:14px;padding:10px 14px;font-size:1.02rem;font-weight:700;color:#1b2b22}"
    + ".pa .b.ok{background:#dff5e8;border-color:#1f9d55;color:#0a5230}.pa .b.bad{background:#fde9e9;border-color:#d64545;opacity:.7}"
    + ".pa .card{background:#fffdf0;border:3px solid #ffc107;border-radius:16px;padding:14px 8px;text-align:center;font-size:1.25rem;font-weight:700;color:#073d22;margin:8px 0}"
    + ".pa .cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.pa .cat{background:#fff;border:2.5px solid #00a152;color:#0a5230;border-radius:14px;padding:11px 6px;font-weight:700;font-size:1.05rem}.pa .cat small{display:block;font-weight:400;color:#7a6a40;font-size:.8rem}"
    + ".pa .slots{display:flex;flex-direction:column;gap:6px;margin:6px 0}.pa .slots div{min-height:40px;background:#fff;border:2px dashed #e9dfc8;border-radius:12px;padding:6px 10px;display:flex;gap:8px;align-items:center}.pa .slots div.on{border-style:solid;border-color:#1f9d55;background:#eaf8ef}.pa .slots i{font-style:normal;font-weight:700;color:#7a6a40}"
    + ".pa .f{min-height:24px;margin-top:6px;font-weight:700;color:#0a5230}.pa .why{font-weight:400;color:#1b2b22;margin-top:4px}.pa.shk{animation:pashk .35s}@keyframes pashk{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}";
  document.head.appendChild(css);
  var OK = ["أحسنت!", "ممتاز!", "رائع!", "إجابة دقيقة 👏"], BAD = ["حاول مرة أخرى", "ليست هذه، فكّر قليلاً", "قريب! جرّب غيرها"], n0 = 0;
  function msg(a) { return a[(n0++) % a.length]; }
  function E(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function shk(box) { box.classList.remove("shk"); void box.offsetWidth; box.classList.add("shk"); }
  function sortA(body) {
    var p = body.split("|").map(function (x) { return x.trim(); }), h = p.shift(), cats = p.map(function (c) { var i = c.indexOf(":"); return { n: c.slice(0, i).trim(), v: c.slice(i + 1).split(/[،,]/).map(function (y) { return y.trim(); }).filter(Boolean) }; }), all = [];
    cats.forEach(function (c, ci) { c.v.forEach(function (x) { all.push([x, ci]); }); });
    var d = all.map(function (_, i) { return all[(i * 3 + 1) % all.length]; }); if (new Set(d.map(function (x) { return x[0]; })).size < all.length) d = all.slice().reverse();
    var box = E("div", "pa"), q = E("div", "q", h), card = E("div", "card"), wr = E("div", "cats"), f = E("div", "f"), k = 0;
    q.appendChild(E("small", "", "اقرأ البطاقة ثم اضغط المجموعة الصحيحة")); box.append(q, card, wr, f);
    function show() { card.textContent = d[k][0]; }
    cats.forEach(function (c, i) { var b = E("button", "cat", c.n); b.type = "button"; b.onclick = function () {
      if (k >= d.length) return;
      if (i === d[k][1]) { var s = E("small", "", d[k][0]); b.appendChild(s); k++; f.textContent = msg(OK); if (k === d.length) { card.textContent = "🎉"; f.textContent = "صنّفتَ كلّ البطاقات!"; [].forEach.call(wr.children, function (x) { x.disabled = true; }); } else show(); }
      else { shk(box); f.textContent = msg(BAD); } }; wr.appendChild(b); });
    show(); return box;
  }
  function pickA(body) {
    var p = body.split("|").map(function (x) { return x.trim(); }), ex = ""; if (p.length && p[p.length - 1].indexOf("=>") === 0) ex = p.pop().slice(2).trim();
    var qs = p.shift(), box = E("div", "pa"), q = E("div", "q", qs), f = E("div", "f"), tot = 0, got = 0, bs = [];
    q.appendChild(E("small", "", "اضغط على كلّ الإجابات الصحيحة")); box.append(q);
    p.forEach(function (o) { var ok = /\*$/.test(o); if (ok) tot++; var b = E("button", "b", o.replace(/\*$/, "").trim()); b.type = "button"; bs.push(b);
      b.onclick = function () { if (b.disabled) return; b.disabled = true; if (ok) { b.classList.add("ok"); got++; f.textContent = msg(OK); if (got === tot) { bs.forEach(function (x) { x.disabled = true; }); if (ex) { var w = E("div", "why", "💡 " + ex); f.appendChild(w); } } } else { b.classList.add("bad"); shk(box); f.textContent = "ليس هذا؛ حاول مرة أخرى."; } }; box.appendChild(b); });
    box.appendChild(f); return box;
  }
  function orderA(body) {
    var p = body.split("|").map(function (x) { return x.trim(); }), h = p.shift(), n = p.length, sh = n <= 3 ? 1 : Math.floor(n / 2), idx = p.map(function (_, i) { return (i + sh) % n; });
    var box = E("div", "pa"), q = E("div", "q", h), sl = E("div", "slots"), f = E("div", "f"), k = 0, slots = [];
    q.appendChild(E("small", "", "اضغط الخطوات بالترتيب الصحيح")); box.append(q, sl);
    p.forEach(function (_, i) { var d = E("div"); d.appendChild(E("i", "", String(i + 1))); d.appendChild(E("span")); sl.appendChild(d); slots.push(d); });
    idx.forEach(function (i) { var b = E("button", "b", p[i]); b.type = "button"; b.onclick = function () { if (b.disabled) return;
      if (i === k) { slots[k].lastChild.textContent = p[i]; slots[k].classList.add("on"); b.disabled = true; b.classList.add("ok"); k++; f.textContent = k === n ? "🎉 رتّبتَ الخطوات كلّها!" : msg(OK); }
      else { shk(box); f.textContent = "هذه ليست الخطوة التالية، فكّر قليلاً."; } }; box.appendChild(b); });
    box.appendChild(f); return box;
  }
  var _d = draw;
  draw = function () {
    _d.apply(this, arguments);
    try {
      if (V !== "lesson" || typeof rtl === "function" && !rtl()) return;
      var x = DATA[si][ui][li], ls = window.PCB_ACT[x && x.t]; if (!ls || !ls.length) return;
      var col = document.querySelector("#app .col"); if (!col || col.querySelector(".pact")) return;
      var w = E("div", "pact"); w.appendChild(E("h3", "", "🎯 نشاط تفاعلي"));
      ls.forEach(function (l) { var m = /^@(sort|pick|order):\s*(.+)$/.exec(l); if (m) w.appendChild({ sort: sortA, pick: pickA, order: orderA }[m[1]](m[2])); });
      col.appendChild(w);
    } catch (e) { try { console.error(e); } catch (z) {} }
  };
})();
