/* مسجِّل أخطاء رياضيات العاشر — يُحقن داخل كلّ صفحة درسٍ أو اختبارٍ أو ورقة عمل بواسطة math/10/تجهيز-النشر.py (لا تعدّل الصفحات المصدرية).
   يكتب السؤال الذي أخطأ فيه الطالب في localStorage['math10:mn'] (دفتر أخطائي) بالصيغة نفسها التي تقرؤها shared/mistakes_math10.js في الصفحة الرئيسية:
   {mist:{<معرّف الدرس>:[{k,t,q,o|a|items+ok,w,ex,why}]}, rev:[], fx:0, mg:{}}.
   المتغيّرات التي يضبطها الحاقن قبله: window.__MM_LID (معرّف الدرس) و window.__MM_SEC (في أوراق العمل: معرّف الدرس لكلّ قسم). */
(function () {
  "use strict";
  var LID = window.__MM_LID || "_g", SK = "math10:mn", EMB = window.parent !== window;
  function load() { try { var s = JSON.parse(localStorage.getItem(SK)); if (s && typeof s === "object") { s.mist = s.mist || {}; s.rev = s.rev || []; s.mg = s.mg || {}; s.fx = s.fx || 0; return s; } } catch (e) {} return { mist: {}, rev: [], fx: 0, mg: {} }; }
  function save(s) { try { localStorage.setItem(SK, JSON.stringify(s)); } catch (e) {} }
  function plain(h) { return String(h == null ? "" : h).replace(/<[^>]*>/g, "").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function toast(msg, lid) {
    try {
      var d = document.getElementById("mm-toast");
      if (!d) {
        d = document.createElement("div"); d.id = "mm-toast"; d.setAttribute("role", "status");
        d.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;max-width:92vw;background:#fff6dc;border:2px solid #ffc107;color:#0a5230;border-radius:16px;padding:9px 14px;font:700 .9rem 'IBM Plex Sans Arabic',Tahoma,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.2);display:flex;gap:10px;align-items:center;direction:rtl";
        document.body.appendChild(d);
      }
      d.innerHTML = "";
      var t = document.createElement("span"); t.textContent = msg; d.appendChild(t);
      if (EMB) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = "صحّح الآن ◀";
        b.style.cssText = "border:0;background:#00a152;color:#fff;border-radius:12px;padding:6px 12px;font:inherit;cursor:pointer";
        b.onclick = function () { try { parent.postMessage("mm10:fix:" + lid, "*"); } catch (e) {} };
        d.appendChild(b);
      }
      d.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { d.hidden = true; }, 6000);
    } catch (e) {}
  }
  /* يضيف سؤالاً إلى دفتر الدرس (يتجاهل المكرَّر)، ويعيد true إن أُضيف جديداً */
  function rec(lid, e) {
    var s = load(), L = s.mist[lid] || (s.mist[lid] = []);
    e.k = lid + "|" + plain(e.q).slice(0, 200) + "|" + (e.t === "num" ? e.a : e.t === "multi" ? e.ok.join(",") : e.o[0]);
    s.rev = s.rev.filter(function (x) { return x.k !== e.k; });
    var fresh = !L.some(function (y) { return y.k === e.k; });
    if (fresh) { L.push(e); while (L.length > 40) L.shift(); }
    save(s);
    try { if (EMB) parent.postMessage("mm10:changed", "*"); } catch (x) {}
    return fresh;
  }

  /* ---- اختبارات الوحدة: التقاط الأسئلة الخاطئة عند التسليم ---- */
  if (typeof finish === "function" && typeof isRight === "function" && typeof TOP !== "undefined") {
    var f0 = finish;
    window.finish = function () {
      var r = f0.apply(this, arguments);
      try {
        var Q = ST.quiz, n = 0, last = LID;
        Q.qs.forEach(function (q, i) {
          if (isRight(q, Q.ans[i])) return;
          var lid = (TOP[q.t] || [])[2] || LID, a = Q.ans[i], got = answered(a), e;
          if (q.type === "mc") e = { t: "mc", q: q.q, o: q.opts.slice(), ex: q.ex, w: got ? q.opts[a] : null };
          else e = { t: "num", q: q.q, a: q.a, ex: q.ex, w: got ? String(a) : null };
          if (rec(lid, e)) { n++; last = lid; }
        });
        if (n) toast("📒 أضفنا " + n + (n > 2 && n < 11 ? " أسئلة" : " سؤالاً") + " إلى دفتر أخطائي", last);
      } catch (e) {}
      return r;
    };
  }

  /* ---- أوراق العمل: خطأ عند «تحقّق» ---- */
  if (typeof TK !== "undefined" && typeof SEC !== "undefined" && document.getElementById("list")) {
    document.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-a="chk"]'); if (!b) return;
      try {
        var c = b.closest(".wk"), fbk = c.querySelector(".fb");
        if (!fbk || !/(^|\s)b(\s|$)/.test(fbk.className) || fbk.textContent.indexOf("❌") !== 0) return;
        var t = TK.filter(function (x) { return x.id === c.dataset.id; })[0]; if (!t) return;
        var lid = (window.__MM_SEC || [])[t.s] || LID, e;
        if (t.t === "mc") e = { t: "mc", q: t.q, o: t.o.slice(), ex: t.sol, why: t.h, w: ST.ch[t.id] !== undefined ? t.o[ST.ch[t.id]] : null };
        else { var w = ST.inp[t.id]; e = { t: "num", q: t.q, a: t.a, ex: t.sol, why: (t.dg && t.dg[String(num(w))]) || t.h, w: w == null ? null : String(w) }; }
        if (rec(lid, e)) toast("📒 أضفنا هذا السؤال إلى دفتر أخطائي", lid);
      } catch (e) {}
    });
  }

  /* ---- صفحات الأنشطة: att/solved/fb المشتركة ---- */
  if (typeof att === "function" && typeof solved === "function" && typeof fb === "function") {
    var last = null, a0 = att, s0 = solved, fb0 = fb;
    window.att = function (q) { last = q; return a0.apply(this, arguments); };
    window.solved = function (q) { last = null; return s0.apply(this, arguments); };
    window.fb = function (q, m, c) {
      var r = fb0.apply(this, arguments);
      if (c === "b" && last && last === q) {
        var q0 = last; last = null;
        try { act(q0, m); } catch (e) {}
      }
      return r;
    };
  }
  function act(q, msg) {
    var p = q.querySelector(":scope>p") || q.firstElementChild; if (!p) return;
    var qh = p.innerHTML, ch = q.querySelector(".chips"), ins = q.querySelectorAll("input[data-ans]"), e, why = q.dataset.no || msg || "";
    if (ch && ch.dataset.ok) {
      var items = ch.dataset.items.split("|").map(esc), ok = ch.dataset.ok.split("|").map(esc),
        picked = [].slice.call(ch.querySelectorAll(".chip.on")).map(function (b) { return esc(b.textContent); });
      if (ok.length === 1) e = { t: "mc", q: qh, o: [ok[0]].concat(items.filter(function (x) { return x !== ok[0]; })), ex: q.dataset.yes || "", why: why, w: picked[0] || null };
      else e = { t: "multi", q: qh, items: items, ok: ok, ex: q.dataset.yes || "", why: why, w: picked };
    } else if (ins.length === 1) {
      var inp = ins[0], dg = {};
      (inp.dataset.dg || "").split(";;").forEach(function (s) { var i = s.indexOf("="); if (i > 0) dg[s.slice(0, i)] = s.slice(i + 1); });
      var v = num(inp.value);
      e = { t: "num", q: qh, a: +inp.dataset.ans, ex: q.dataset.yes || "", why: dg[String(v)] || msg || "", w: inp.value, dg: dg };
    } else return;
    if (rec(LID, e)) toast("📒 أضفنا هذا السؤال إلى دفتر أخطائي", LID);
  }
  function num(s) { s = String(s == null ? "" : s).trim().replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[٫]/g, ".").replace(/[٬,\s]/g, "").replace(/[−–]/g, "-"); return s === "" ? NaN : Number(s); }
})();
