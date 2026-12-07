/* هيا نصحّح أخطاءنا — دفتر أخطائي للفيزياء والكيمياء والأحياء (العاشر).
   يسجّل في «دفتر الأخطاء» كلّ سؤالٍ أخطأ فيه الطالب (أسئلة مستويات الدرس، اختبار الوحدة، «أفكر»، الاختبارات العامة)،
   ويعلّمه إياه بتدرّج (بطاقة تعلّم ← محاولة ١ بكلّ الخيارات ← ٢ بخيارين ← ٣ والجواب ظاهر) ويُعيد السؤال بعد سؤالٍ آخر،
   ويقفل وسام الدرس حتى يفرغ دفتر الدرس (لا يُسحب وسامٌ سبق نيله)، ثم «مراجعة اليوم» بعد ٢ ثم ٧ ثم ٢١ يوماً.
   الربط: tools/pcb_mist/wire.py (يُستدعى من make_pcb_apps.py؛ آمن للتكرار). الحفظ في localStorage بمفتاح <بادئة المادة>mist
   (phy10:mist وche10:mist وbio10:mist): {mist:{<مفتاح الدرس|_g>:[{k,q,w,nl}]}, rev:[{lk,k,q,due,step}], fxn}.
   الواجهات (V في التطبيق): mist (دفتر أخطائي) وfix (حلقة التصحيح) وreview (مراجعة اليوم). */
(function () {
  "use strict";
  if (typeof draw !== "function" || typeof DATA === "undefined" || typeof LESSONQ === "undefined") return;
  var APP = (location.pathname.match(/\/(physics|chemistry|biology)\//) || [0, "physics"])[1];
  var PRE = { physics: "phy10:", chemistry: "che10:", biology: "bio10:" }[APP], KEY = PRE + "mist";
  var mem = null, fx = null, rv = null, ac = null, okN = 0;
  var LESSON_RE = /^\d+-\d+-\d+$/;

  /* ---------------- أدوات ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function $q(q, r) { return (r || document).querySelector(q); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dayNum() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5); }
  function reduced() { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function muted() { try { return localStorage.getItem("sahaba-fx-mute") === "1"; } catch (e) { return false; } }
  function setMuted(v) { try { localStorage.setItem("sahaba-fx-mute", v ? "1" : "0"); } catch (e) {} }
  function isNum(q) { return !q.o; }
  function num(t) {
    if (t == null) return null;
    t = String(t).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[٫،,]/g, ".").replace(/[−–—]/g, "-");
    var m = t.match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null;
  }

  /* ---------------- الحفظ ---------------- */
  function St() {
    if (!mem) {
      try { mem = JSON.parse(localStorage.getItem(KEY)); } catch (e) { mem = null; }
      if (!mem || typeof mem !== "object") mem = {};
      if (!mem.mist) mem.mist = {}; if (!mem.rev) mem.rev = []; if (!mem.fxn) mem.fxn = 0;
      if (!mem.bf) { mem.bf = 1; backfill(); }
    }
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
  function strip(q) { var o = {}; ["l", "q", "k", "o", "a", "n", "u", "s", "t"].forEach(function (f) { if (q[f] !== undefined) o[f] = q[f]; }); return o; }
  function badgeOf(lk) { try { var o = JSON.parse(localStorage.getItem("pcbL")) || {}; return !!(o[lk] && o[lk].b); } catch (e) { return false; } }

  /* ---------------- دفتر الأخطاء ---------------- */
  function qkey(lk, q) { return lk + "|" + q.q; }
  function count(lk) { return (St().mist[lk] || []).length; }
  function lockN(lk) { return (St().mist[lk] || []).filter(function (e) { return !e.nl; }).length; }
  function ok(lk) { return lockN(lk) === 0; }
  function total() { var n = 0, m = St().mist; for (var k in m) n += m[k].length; return n; }
  function fixedN() { return St().fxn || 0; }
  function dueList() { var d = dayNum(); return St().rev.filter(function (x) { return x.due <= d; }); }
  function removeRev(k) { var s = St(); s.rev = s.rev.filter(function (x) { return x.k !== k; }); }
  function addLedger(lk, q, w, nl) {
    var s = St(), L = s.mist[lk] || (s.mist[lk] = []), k = qkey(lk, q), e = null;
    L.forEach(function (y) { if (y.k === k) e = y; });
    if (!e) { L.push({ k: k, q: strip(q), w: w == null ? null : String(w), nl: nl ? 1 : 0 }); }
    else { if (w != null) e.w = String(w); if (!nl) e.nl = 0; }
    removeRev(k);
  }
  function fixed(lk, e) {
    var s = St(); s.mist[lk] = (s.mist[lk] || []).filter(function (y) { return y.k !== e.k; }); if (!s.mist[lk].length) delete s.mist[lk];
    removeRev(e.k); s.rev.push({ lk: lk, k: e.k, q: e.q, due: dayNum() + 2, step: 0 }); s.fxn = (s.fxn || 0) + 1; save();
  }
  /* أخطاء قديمة (قبل هذه الميزة) في دروسٍ لم يُنل وسامها بعد: تدخل الدفتر مرّةً واحدة */
  function backfill() {
    try {
      var A = JSON.parse(localStorage.getItem("pcbA")) || {}, any = false;
      function id(t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + t.length.toString(36); }
      Object.keys(LESSONQ).forEach(function (lk) {
        if (!LESSON_RE.test(lk) || badgeOf(lk)) return;
        (LESSONQ[lk] || []).forEach(function (q) { var r = A[id("L" + lk + "|" + q.q)]; if (r && !r.ok) { addLedger(lk, q, r.c, 0); any = true; } });
      });
      if (any) save();
    } catch (e) {}
  }
  /* يُستدعى من rPut (أسئلة المستويات واختبار الوحدة و«أفكر») ومن qPick (الاختبارات العامة) عند أول إجابة خاطئة */
  function rec(L, q, chosen) {
    try {
      if (!q || (!q.o && q.n == null)) return;
      var lk = "_g", nl = 0;
      if (L && LESSON_RE.test(String(L.key))) lk = L.key;
      else if (L && L.u) {   /* اختبار الوحدة: يُنسب السؤال إلى درسه إن وُجد، بلا أثر على قفل الوسام */
        for (var j = 0; j < ((DATA[si] && DATA[si][ui]) || []).length; j++) {
          var kk = si + "-" + ui + "-" + j;
          if ((LESSONQ[kk] || []).some(function (x) { return x.q === q.q; })) { lk = kk; nl = 1; break; }
        }
      }
      St(); addLedger(lk, q, chosen, nl); save();
    } catch (e) { try { console.error(e); } catch (x) {} }
  }

  /* ---------------- عناوين ---------------- */
  function lessonTitle(lk) {
    if (lk === "_g") return "أسئلة الاختبارات العامة";
    var a = lk.split("-"); try { return DATA[a[0]][a[1]][a[2]].t; } catch (e) { return lk; }
  }
  function unitTitle(lk) { var a = lk.split("-"); try { return U[a[0]][a[1]]; } catch (e) { return ""; } }
  function ansText(q) { return isNum(q) ? esc(q.n + (q.u ? " " + q.u : "")) : esc(q.o[q.a]); }

  /* ---------------- نغمات وقصاصات ---------------- */
  function tone(f, d, at, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (at || 0);
      o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) {}
  }
  function sfx(k) {
    if (muted()) return;
    if (k === "ok") { tone(660, 0.14, 0); tone(880, 0.2, 0.11); }
    else if (k === "bad") { tone(260, 0.22, 0, 0.08); }
    else if (k === "win") { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.26, i * 0.1); }); }
  }
  function confetti(n) {
    if (reduced()) return;
    var cols = ["#ffc107", "#00a152", "#ffffff", "#0a5230", "#ffd54f"], box = document.createElement("div"); box.className = "mx-conf";
    for (var i = 0; i < (n || 28); i++) {
      var p = document.createElement("i"); p.style.cssText = "left:" + Math.round(Math.random() * 100) + "%;background:" + cols[i % cols.length] + ";animation-delay:" + (Math.random() * 0.4).toFixed(2) + "s;--dx:" + Math.round(Math.random() * 120 - 60) + "px;--r:" + Math.round(Math.random() * 540) + "deg";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { if (box.parentNode) box.remove(); }, 2200);
  }

  /* ---------------- صورة الطالب (SVG) ---------------- */
  function stu(m, s) {
    s = s || 110; var SK = "#f6c796", SD = "#b9733f", DK = "#2b2118", G = "#00a152", Y = "#ffc107", HR = "#3b2a20",
      eye = function (x, dx, dy) { return '<ellipse cx="' + x + '" cy="62" rx="4.4" ry="5.6" fill="' + DK + '"/><circle cx="' + (x + 1.6 + (dx || 0)) + '" cy="' + (60 + (dy || 0)) + '" r="1.7" fill="#fff"/>'; },
      smile = '<path d="M46 72 Q60 90 74 72 Z" fill="#8b2f2f" stroke="' + DK + '" stroke-width="2" stroke-linejoin="round"/><path d="M49 73 Q60 78 71 73 L70 72 L50 72Z" fill="#fff"/><ellipse cx="60" cy="82" rx="6" ry="3.2" fill="#ff8f8f"/>',
      ey = "", br = "", mo = smile, hand = "", ex = "";
    if (m === "wink") {
      ey = eye(47) + '<path d="M67 64 Q73 55 79 64" stroke="' + DK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      br = '<path d="M41 53 Q47 49 53 53 M67 49 Q73 45 79 49" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      hand = '<g class="thb"><rect x="95" y="68" width="10" height="28" rx="5" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><rect x="86" y="88" width="27" height="24" rx="10" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M90 96 H108 M90 103 H108" stroke="' + SD + '" stroke-width="1.6" stroke-linecap="round"/></g>';
      ex = '<path d="M110 62 l4 -6 M114 72 l7 -2 M106 54 l1 -7" stroke="' + Y + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (m === "think") {
      ey = eye(47, 1.2, -2) + eye(73, 1.2, -2);
      br = '<path d="M41 54 Q47 51 53 54" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M67 48 Q73 44 79 49" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      mo = '<path d="M52 79 Q60 74 68 79" stroke="' + DK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      hand = '<rect x="73" y="76" width="7" height="22" rx="3.5" fill="' + SK + '" stroke="' + SD + '" stroke-width="2" transform="rotate(-8 75 94)"/><ellipse cx="68" cy="97" rx="11" ry="8" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M60 92 H76 M60 97 H74" stroke="' + SD + '" stroke-width="1.5" stroke-linecap="round"/>';
      ex = '<circle cx="86" cy="36" r="2.6" fill="#fff" stroke="' + SD + '" stroke-width="1.5"/><circle cx="92" cy="28" r="3.6" fill="#fff" stroke="' + SD + '" stroke-width="1.5"/><ellipse cx="103" cy="14" rx="14" ry="11" fill="#fff" stroke="' + SD + '" stroke-width="2"/><text x="103" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="' + G + '" font-family="Tajawal,Cairo,sans-serif">؟</text>';
    } else {
      ey = eye(47) + eye(73);
      br = '<path d="M41 54 Q47 50 53 53 M67 53 Q73 50 79 54" stroke="' + DK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      hand = '<path d="M30 112 Q15 98 19 76" stroke="' + G + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M19 80 L18 58" stroke="' + SK + '" stroke-width="11" fill="none" stroke-linecap="round"/><g class="thb"><rect x="7" y="34" width="22" height="24" rx="9" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M10 43 H26 M10 50 H26" stroke="' + SD + '" stroke-width="1.6" stroke-linecap="round"/></g>';
      ex = '<path d="M6 26 l-3 -7 M18 22 l0 -8 M30 26 l4 -6" stroke="' + Y + '" stroke-width="3" stroke-linecap="round"/>';
    }
    return '<svg class="stu stu-' + m + '" viewBox="0 0 120 124" width="' + s + '" height="' + Math.round(s * 124 / 120) + '" role="img" aria-label="طالب">' +
      '<path d="M16 124 Q16 94 60 94 Q104 94 104 124Z" fill="' + G + '"/><path d="M36 96 L40 124 M84 96 L80 124" stroke="#0a5230" stroke-width="7" stroke-linecap="round"/><rect x="36" y="108" width="8" height="6" rx="2" fill="' + Y + '"/><rect x="76" y="108" width="8" height="6" rx="2" fill="' + Y + '"/>' +
      '<rect x="52" y="82" width="16" height="18" rx="7" fill="#e5ae7a"/><path d="M47 96 L60 109 L73 96" fill="none" stroke="' + Y + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="30" cy="62" r="6" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><circle cx="90" cy="62" r="6" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/>' +
      '<ellipse cx="60" cy="58" rx="30" ry="31" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/>' +
      '<path d="M30 52 Q37 55 36 66 Q30 62 30 52Z M90 52 Q83 55 84 66 Q90 62 90 52Z" fill="' + HR + '"/>' +
      '<path d="M29 50 Q27 15 60 15 Q93 15 91 50 Q76 38 60 38 Q44 38 29 50Z" fill="' + G + '" stroke="#0a5230" stroke-width="2" stroke-linejoin="round"/><path d="M29 50 Q44 38 60 38 Q76 38 91 50" fill="none" stroke="' + Y + '" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="14" r="4.5" fill="' + Y + '" stroke="#0a5230" stroke-width="1.5"/>' +
      '<circle cx="37" cy="72" r="6" fill="#ff8f7a" opacity=".45"/><circle cx="83" cy="72" r="6" fill="#ff8f7a" opacity=".45"/>' + br + ey + mo + ex + hand + "</svg>";
  }


  /* ---------------- الأنماط ---------------- */
  function css() {
    if (document.getElementById("mx-css")) return;
    var s = document.createElement("style"); s.id = "mx-css";
    s.textContent =
      ".stu{display:block;margin:0 auto;overflow:visible;animation:stuB 2.6s ease-in-out infinite;transform-origin:50% 100%}.stu .thb{animation:stuT 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}" +
      "@keyframes stuB{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes stuT{0%,100%{transform:rotate(0)}50%{transform:rotate(-9deg) translateY(-2px)}}" +
      ".mx-card{background:rgba(255,193,7,.16);border:2px solid #ffc107;border-radius:20px;padding:14px 12px;margin:12px 0;text-align:center;color:var(--text)}.mx-card h3{margin:6px 0 4px;font-size:1.1rem;line-height:1.7}.mx-card p{margin:0 0 8px;color:var(--muted)}" +
      ".mx-b{display:block;width:100%;box-sizing:border-box;border:0;border-radius:14px;padding:13px;margin-top:10px;font:inherit;font-weight:800;font-size:1rem;cursor:pointer;background:#00a152;color:#fff;text-align:center;text-decoration:none}.mx-b.o{background:transparent;color:var(--text);border:2px solid var(--bd)}.mx-b.y{background:#ffc107;color:#3b2a00}" +
      ".mx-h{display:flex;align-items:center;gap:12px;border:2px solid #ffc107;background:rgba(255,193,7,.16);color:var(--text);border-radius:18px;padding:11px 13px;margin:10px 14px 0;cursor:pointer;text-align:start}.mx-h>span:first-child{font-size:1.8rem}.mx-h b{display:block}.mx-h small{color:var(--muted)}.mx-h.rv{background:rgba(0,161,82,.13);border-color:#00a152}.mx-h.in{margin:10px 0}" +
      ".mx-l{display:flex;align-items:center;gap:10px;margin-bottom:8px}.mx-bub{flex:1;background:var(--card);border:2px solid #ffc107;border-radius:18px;padding:10px 14px;font-weight:700;color:var(--text)}" +
      ".mx-a{background:rgba(0,161,82,.13);border:2px solid #1f9d5c;border-radius:16px;padding:10px 14px;margin:8px 0;color:var(--text)}.mx-a small{display:block;color:var(--muted)}.mx-a b{display:block;font-size:1.08rem;margin-top:2px;line-height:1.9}" +
      ".mx-w{color:#c9443b;margin:2px 0 4px;font-weight:700}.mx-ex{background:rgba(255,193,7,.16);border-inline-start:5px solid #ffc107;border-radius:12px;padding:9px 12px;margin:8px 0;color:var(--text);line-height:1.9;white-space:pre-line}" +
      ".mx-kk{display:inline-block;background:rgba(255,193,7,.2);border:1.5px solid #ffc107;color:var(--text);border-radius:999px;padding:1px 12px;font-weight:700;font-size:.85rem;margin-bottom:8px}" +
      ".mx-q{background:var(--card);border:2px solid var(--bd);border-radius:16px;padding:12px 14px;margin-bottom:10px;color:var(--text);line-height:1.9;font-weight:800}" +
      ".opt.pre{border-color:#1f9d5c;background:rgba(0,161,82,.13);box-shadow:0 0 0 4px rgba(0,161,82,.18);animation:mxP 1.2s ease-in-out infinite}@keyframes mxP{50%{box-shadow:0 0 0 8px rgba(0,161,82,.08)}}" +
      ".mx-fb{margin-top:10px}.mx-ok{background:rgba(0,161,82,.15);color:var(--text);border-radius:14px;padding:10px 12px;font-weight:700}.mx-no{background:rgba(255,193,7,.2);color:var(--text);border-radius:14px;padding:10px 12px;font-weight:700}" +
      ".mx-in{display:flex;gap:8px}.mx-in input{flex:1;min-width:0;font:inherit;font-size:1.05rem;padding:12px;border:2px solid var(--bd);border-radius:12px;background:var(--card);color:var(--text);direction:ltr;text-align:center}.mx-in button{border:0;border-radius:12px;background:#00a152;color:#fff;font:inherit;font-weight:800;padding:0 16px;cursor:pointer}" +
      ".mx-st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.mx-st div{background:var(--card);border:1.5px solid var(--bd);border-radius:14px;padding:8px;text-align:center;color:var(--text)}.mx-st b{display:block;font-size:1.4rem;color:#00a152}" +
      ".mx-lr{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;text-align:start;border:2px solid #ffc107;background:var(--card);border-radius:18px;padding:11px;margin-bottom:9px;color:var(--text);cursor:pointer;font:inherit}.mx-lr b{display:block;font-size:.97rem;line-height:1.5}.mx-lr small{color:var(--muted)}.mx-lr .go{margin-inline-start:auto;font-size:1.3rem}" +
      ".mx-bn{border:1.5px solid #ffc107;background:rgba(255,193,7,.16);border-radius:14px;padding:9px 12px;margin:0 0 10px;color:var(--text);font-size:.92rem;line-height:1.8}.mx-bn button{display:block;margin-top:6px;border:0;border-radius:10px;background:#00a152;color:#fff;font:inherit;font-weight:800;padding:8px 14px;cursor:pointer}" +
      ".mx-tg{display:inline-block;background:#c9443b;color:#fff;border-radius:99px;padding:0 9px;font-size:.72rem;font-weight:700;margin-inline-start:6px}" +
      ".mx-top{display:flex;justify-content:flex-end;margin-bottom:6px}.mx-top button{border:0;background:transparent;font-size:1.3rem;cursor:pointer}" +
      ".mx-pg{height:8px;border-radius:99px;background:var(--bd);overflow:hidden;margin:2px 0 10px}.mx-pg i{display:block;height:100%;background:#00a152;border-radius:99px}" +
      ".mx-conf{position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden}.mx-conf i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:mxC 1.7s ease-in forwards}@keyframes mxC{to{transform:translate(var(--dx),105vh) rotate(var(--r));opacity:.9}}" +
      "@media (prefers-reduced-motion:reduce){.stu,.stu .thb,.opt.pre{animation:none}.mx-conf{display:none}}";
    document.head.appendChild(s);
  }

  /* ---------------- محرّك سؤالٍ واحد: t = ٠ كلّ الخيارات، ١ أسهل (خياران/تلميح)، ٢ الجواب ظاهر ---------------- */
  function label(q, t) {
    if (isNum(q)) return t === 0 ? "اكتب الجواب" : t === 1 ? "معك تلميح من الحل" : "الحل والجواب أمامك";
    return t === 0 ? "أربعة خيارات" : t === 1 ? "خياران فقط" : "الجواب أمامك";
  }
  function hint(q) { var L = String(q.s || "").split("\n").filter(Boolean); return L.slice(0, Math.max(1, Math.ceil(L.length / 2))).join("\n"); }
  function why(q, w) {
    if (isNum(q)) return q.s ? "خطوات الحل:\n" + q.s : "راجع قانون الدرس وانتبه للوحدات.";
    return w ? "هذا الاختيار لا يطابق ما في الدرس؛ ركّز على الجواب المظلَّل وراجع شرح الدرس." : "الجواب مأخوذ من شرح الدرس؛ راجعه لتفهم السبب.";
  }
  /* cb(ok, اختيارٌ خاطئ أو null) */
  function ask(box, q, t, other, cb) {
    var done = false;
    if (!isNum(q)) {
      var ans = q.o[q.a], oth = other && other !== ans && q.o.indexOf(other) >= 0 ? other : shuffle(q.o.filter(function (x) { return x !== ans; }))[0];
      var base = t === 0 ? q.o.map(function (x, k) { return { t: x, v: k === q.a }; }) : t === 1 ? [{ t: ans, v: true }, { t: oth, v: false }] : [{ t: ans, v: true }];
      var list = shuffle(base);
      box.innerHTML = list.map(function (x, k) { return '<div class="opt' + (t === 2 && x.v ? " pre" : "") + '" data-k="' + k + '"><span class="rad">' + "ABCD"[k] + "</span>" + esc(x.t) + "</div>"; }).join("");
      box.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () {
          if (done) return; done = true; var x = list[+b.dataset.k];
          box.querySelectorAll(".opt").forEach(function (z, j) { z.classList.remove("pre"); if (list[j].v) z.classList.add("ok"); else if (z === b) z.classList.add("no"); });
          cb(x.v, x.v ? null : x.t);
        });
      });
    } else {
      box.innerHTML = (t === 1 && q.s ? '<div class="mx-ex">💡 ' + esc(hint(q)) + "</div>" : "") +
        (t === 2 ? '<div class="mx-a"><small>✅ الحل والجواب</small>' + (q.s ? '<div style="white-space:pre-line;line-height:1.9">' + esc(q.s) + "</div>" : "") + "<b>" + ansText(q) + "</b></div>" : "") +
        '<div class="mx-in"><input id="mxi" type="text" inputmode="decimal" autocomplete="off" placeholder="اكتب الجواب' + (q.u ? " (" + esc(q.u) + ")" : "") + '"><button type="button" id="mxc">✔ تحقق</button></div>';
      var inp = $q("#mxi", box); setTimeout(function () { try { inp.focus(); } catch (e) {} }, 50);
      $q("#mxc", box).addEventListener("click", function () {
        if (done) return; var n = num(inp.value); if (n == null) { if (typeof toast === "function") toast("اكتب الجواب أولاً"); return; }
        done = true; inp.disabled = true; $q("#mxc", box).disabled = true;
        var tol = q.t != null ? q.t : Math.abs(q.n) * 0.01, good = Math.abs(n - q.n) <= Math.max(tol, 1e-9);
        cb(good, good ? null : inp.value);
      });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") $q("#mxc", box).click(); });
    }
  }

  /* ---------------- واجهة مشتركة ---------------- */
  function hdr(title, pc, sub) {
    var a = "→";
    return '<div class="hd"><div class="ic" onclick="MistPcb.exit()">' + a + "</div><span>" + esc(title) + '</span><div class="ic" id="mxm" role="button" aria-label="تشغيل أو كتم الصوت">' + (muted() ? "🔇" : "🔊") + "</div></div>" +
      '<div class="col">' + (pc != null ? '<div class="mx-pg"><i style="width:' + pc + '%"></i></div>' : "") + (sub ? '<p class="sub" style="margin:0 0 8px">' + sub + "</p>" : "");
  }
  function mount(html) {
    var app = document.getElementById("app");
    document.documentElement.lang = "ar"; document.documentElement.dir = "rtl"; document.body.className = "";
    app.innerHTML = html + "</div>" + (typeof nvb === "function" ? nvb("home") : "");
    var m = $q("#mxm", app); if (m) m.addEventListener("click", function () { setMuted(!muted()); m.textContent = muted() ? "🔇" : "🔊"; if (!muted()) sfx("ok"); });
    window.scrollTo(0, 0); try { if (typeof mdraw === "function") mdraw(); } catch (e) {}
    return app;
  }
  function exit() { fx = null; rv = null; if (typeof back === "function") back(); }

  /* ---------------- حلقة التصحيح ---------------- */
  function startFix(lk) {
    var L = (St().mist[lk] || []).slice(); if (!L.length) { open(); return; }
    fx = { lk: lk, total: L.length, done: 0, st: "learn", why: false, gain: 0, q: shuffle(L).map(function (e) { return { e: e, t: 0, w: e.w || null, seen: 0 }; }) };
    nav("fix");
  }
  function vFix() { if (!fx) { V = "mist"; vMist(); return; } fxRender(); }
  function fxRender() { var it = fx.q[0]; if (!it) return fxEnd(); if (fx.st === "learn") fxLearn(fx, it); else fxAsk(fx, it); }
  function fxLearn(f, it) {
    var q = it.e.q, pc = Math.round(f.done * 100 / f.total);
    var app = mount(hdr("نصحّح أخطاءنا", pc, "صحّحنا " + ar(f.done) + " من " + ar(f.total)) +
      '<div class="mx-l">' + stu("think", 92) + '<div class="mx-bub">' + (f.why ? "لنفهم معاً لماذا لا يصلح اختيارك 🤔" : "تعلّم 🎓") + "</div></div>" +
      '<div class="mx-q">' + esc(q.q) + "</div>" +
      (f.why && it.w ? '<div class="mx-w">اخترتَ: «' + esc(it.w) + "»</div>" : "") +
      '<div class="mx-a"><small>✅ الجواب الصحيح</small><b>' + ansText(q) + "</b></div>" +
      '<div class="mx-ex">💡 ' + esc(why(q, f.why)) + "</div>" +
      (LESSON_RE.test(f.lk) ? '<button class="mx-b o" type="button" id="mxrl">📖 راجع الدرس</button>' : "") +
      '<button class="mx-b" type="button" id="mxg">فهمتُ، جرّبني!</button>');
    var rl = $q("#mxrl", app); if (rl) rl.addEventListener("click", function () { openLesson(f.lk); });
    $q("#mxg", app).addEventListener("click", function () {
      it.seen = 1;
      if (f.why) { f.q.shift(); f.q.splice(Math.min(1, f.q.length), 0, it); f.why = false; }
      var n = f.q[0]; f.st = n && !n.seen ? "learn" : "ask"; fxRender();
    });
  }
  function fxAsk(f, it) {
    var q = it.e.q, t = it.t, pc = Math.round(f.done * 100 / f.total);
    var app = mount(hdr("نصحّح أخطاءنا", pc, "صحّحنا " + ar(f.done) + " من " + ar(f.total)) +
      '<span class="mx-kk">🎯 المحاولة ' + ar(t + 1) + " من ٣ — " + label(q, t) + '</span><div class="mx-q">' + esc(q.q) + '</div><div id="mxbox"></div><div class="mx-fb" id="mxfb"></div>');
    ask($q("#mxbox", app), q, t, it.w, function (good, wrong) {
      var fb = $q("#mxfb", app);
      if (good) {
        fixed(f.lk, it.e); f.gain++; sfx("ok");
        fb.innerHTML = '<div class="mx-ok">' + okMsg() + '</div><button class="mx-b" type="button" id="mxn">' + (f.q.length > 1 ? "التالي ‹" : "إنهاء ✓") + "</button>";
        $q("#mxn", fb).addEventListener("click", function () { f.q.shift(); f.done++; var n = f.q[0]; f.st = n && !n.seen ? "learn" : "ask"; f.why = false; fxRender(); });
      } else {
        sfx("bad"); it.w = wrong || it.w; it.t = Math.min(2, t + 1);
        fb.innerHTML = '<div class="mx-no">لا بأس، الخطأ أوّل طريق الإتقان 💪</div><button class="mx-b" type="button" id="mxn">نتعلّم من الخطأ ‹</button>';
        $q("#mxn", fb).addEventListener("click", function () { f.st = "learn"; f.why = true; fxRender(); });
      }
      var nb = $q("#mxn", fb); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: "nearest" });
    });
  }
  var OKS = ["أحسنتَ! إجابة صحيحة ✅", "بارك الله فيك، أصبتَ ✅", "ممتاز! تعلّمتَها ✅", "رائع، استمرّ ✅"];
  function okMsg() { return OKS[okN++ % OKS.length]; }
  function earn(n, why) { try { if (n > 0 && window.Durra && Durra.earn) Durra.earn(n, why); } catch (e) {} }
  function fxEnd() {
    var f = fx, out = null, gotBadge = false, more = total();
    if (f.gain) earn(f.gain, "تصحيح الأخطاء");
    if (LESSON_RE.test(f.lk) && ok(f.lk) && !badgeOf(f.lk) && typeof window.lvSync === "function") {
      try { out = window.lvSync(f.lk); gotBadge = !!(out && out.nb); } catch (e) {}
    }
    var pend = LESSON_RE.test(f.lk) && !badgeOf(f.lk);
    sfx("win"); confetti(gotBadge ? 60 : 30);
    var app = mount(hdr("أحسنت!", null) +
      '<div class="mx-card">' + stu("wink", 140) + "<h3>أحسنت! صحّحتَ كل أخطائك" + (f.lk === "_g" ? "" : " في هذا الدرس") + "</h3><p>أتقنتَ " + ar(f.total) + (f.total === 1 ? " سؤالاً" : " أسئلة") + " كنتَ تخطئ فيها، وستعود إليك في «مراجعة اليوم» لتثبت في ذاكرتك.</p></div>" +
      '<div class="mx-st"><div><b>' + ar(f.total) + "</b>صُحّح</div><div><b>+" + ar(f.gain) + "</b>دُرّة</div></div>" +
      (gotBadge ? '<div class="mx-card"><span style="font-size:2.2rem">🏅</span><h3>نلتَ وسام «' + esc(lessonTitle(f.lk)) + '»!</h3><p>انتظرك الوسام حتى صحّحتَ أخطاءك.</p></div>' :
        (pend ? '<div class="mx-bn">وسام الدرس يحتاج إتمام أسئلة المستويات الثلاثة بنسبة ٨٠٪ فأكثر.</div>' : "")) +
      (LESSON_RE.test(f.lk) ? '<button class="mx-b o" type="button" id="mxlk">📖 إلى الدرس</button>' : "") +
      (more ? '<button class="mx-b y" type="button" id="mxmm">📒 دفتر أخطائي (' + ar(more) + ")</button>" : "") +
      '<button class="mx-b o" type="button" id="mxbk">رجوع</button>');
    fx = null;
    var a = $q("#mxlk", app); if (a) a.addEventListener("click", function () { var k = f.lk; openLesson(k); });
    a = $q("#mxmm", app); if (a) a.addEventListener("click", function () { V = "mist"; draw(); });
    a = $q("#mxbk", app); if (a) a.addEventListener("click", function () { back(); });
    if (gotBadge && typeof window.lvShowBadge === "function") setTimeout(function () { try { window.lvShowBadge(f.lk); } catch (e) {} }, 400);
  }
  function openLesson(lk) {
    var a = lk.split("-"); fx = null; rv = null;
    si = +a[0]; ui = +a[1]; li = +a[2]; try { tb = 0; } catch (e) {}
    H = ["home"]; V = "lesson"; draw();
  }

  /* ---------------- دفتر أخطائي ---------------- */
  function open() { nav("mist"); }
  function vMist() {
    var m = St().mist, ks = Object.keys(m).filter(function (k) { return m[k].length; }).sort(), d = dueList().length;
    mount(hdr("📒 دفتر أخطائي", null) +
      (d ? '<div class="mx-h rv in" onclick="MistPcb.review()"><span>🔁</span><span><b>مراجعة اليوم (' + ar(d) + ')</b><small>أسئلة صحّحتَها من قبل، ثبّتها الآن</small></span></div>' : "") +
      (ks.length ? '<div class="mx-card" style="margin-top:0">' + stu("cheer", 96) + "<h3>هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪</h3><p>اختر درساً وصحّح أخطاءه؛ وبعدها يُفتح وسام الدرس.</p></div>" +
        ks.map(function (k) { return '<button type="button" class="mx-lr" onclick="MistPcb.fix(\'' + k + '\')"><span style="font-size:1.5rem">🛠️</span><span><b>' + esc(lessonTitle(k)) + "</b><small>" + (k === "_g" ? "" : esc(unitTitle(k)) + " • ") + ar(m[k].length) + (m[k].length === 1 ? " خطأ ينتظر التصحيح" : " أخطاء تنتظر التصحيح") + '</small></span><span class="go">‹</span></button>'; }).join("")
        : '<div class="mx-card">' + stu("wink", 120) + "<h3>دفترك نظيف!</h3><p>لا أخطاء معلّقة. بارك الله فيك 👍</p></div>") +
      '<div class="mx-st"><div><b>' + ar(fixedN()) + "</b>أخطاء صحّحتُها</div><div><b>" + ar(St().rev.length) + "</b>في المراجعة</div></div>");
  }

  /* ---------------- مراجعة اليوم ---------------- */
  function startReview() { var d = dueList().slice(0, 10); if (!d.length) { open(); return; } rv = { q: d, i: 0, ok: 0, bad: 0, gain: 0 }; nav("review"); }
  function vReview() { if (!rv) { V = "mist"; vMist(); return; } rvRender(); }
  function rvRender() {
    var r = rv, e = r.q[r.i]; if (!e) return rvEnd();
    var app = mount(hdr("مراجعة اليوم", Math.round(r.i * 100 / r.q.length), ar(r.i + 1) + " / " + ar(r.q.length)) +
      '<span class="mx-kk">🔁 مراجعة متباعدة</span><div class="mx-q">' + esc(e.q.q) + '</div><div id="mxbox"></div><div class="mx-fb" id="mxfb"></div>');
    ask($q("#mxbox", app), e.q, 0, null, function (good) {
      var s = St(); removeRev(e.k);
      if (good) { r.ok++; r.gain++; sfx("ok"); if (e.step < 2) s.rev.push({ lk: e.lk, k: e.k, q: e.q, due: dayNum() + [7, 21][e.step], step: e.step + 1 }); }
      else { r.bad++; sfx("bad"); addLedger(e.lk, e.q, null, 0); }
      save();
      var fb = $q("#mxfb", app);
      fb.innerHTML = (good ? '<div class="mx-ok">' + okMsg() + "</div>" : '<div class="mx-no">الجواب الصحيح: ' + ansText(e.q) + "<br><small>أُعيد هذا السؤال إلى دفتر أخطائك لنصحّحه معاً.</small></div>") +
        '<button class="mx-b" type="button" id="mxn">' + (r.i + 1 < r.q.length ? "التالي ‹" : "النتيجة") + "</button>";
      $q("#mxn", fb).addEventListener("click", function () { r.i++; rvRender(); });
      var nb = $q("#mxn", fb); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: "nearest" });
    });
  }
  function rvEnd() {
    var r = rv, all = r.ok === r.q.length; earn(r.gain, "مراجعة اليوم");
    if (r.ok >= r.bad) { sfx("win"); confetti(all ? 50 : 24); }
    var app = mount(hdr("مراجعة اليوم", null) + '<div class="mx-card">' + (r.ok >= r.bad ? stu("wink", 130) : stu("cheer", 120)) + "<h3>" + (all ? "ذاكرة قوية! كلّها صحيحة" : "أحسنت، أكملتَ المراجعة") + "</h3><p>صحيح: " + ar(r.ok) + " • أخطاء: " + ar(r.bad) + "</p>" +
      (r.bad ? "<p>أُعيد " + ar(r.bad) + (r.bad === 1 ? " سؤال" : " أسئلة") + " إلى دفتر أخطائك لنصحّحها معاً.</p>" : "") + "</div>" +
      (r.bad ? '<button class="mx-b y" type="button" id="mxmm">📒 دفتر أخطائي</button>' : "") + '<button class="mx-b o" type="button" id="mxbk">رجوع</button>');
    rv = null;
    var a = $q("#mxmm", app); if (a) a.addEventListener("click", function () { V = "mist"; draw(); });
    a = $q("#mxbk", app); if (a) a.addEventListener("click", function () { back(); });
  }

  /* ---------------- بطاقات تُحقن في شاشات التطبيق ---------------- */
  function homeCards() {
    var n = total(), d = dueList().length, h = "";
    if (d) h += '<div class="mx-h rv" onclick="MistPcb.review()"><span>🔁</span><span><b>مراجعة اليوم (' + ar(d) + ')</b><small>ثبّت ما صحّحتَه من أخطاء</small></span></div>';
    if (n) h += '<div class="mx-h" onclick="MistPcb.open()"><span>🛠️</span><span><b>لديك ' + ar(n) + (n === 1 ? " خطأ" : " أخطاء") + ' للتصحيح</b><small>هيا نصحّح أخطاءنا ‹</small></span></div>';
    return h;
  }
  function decorate() {
    var app = document.getElementById("app"); if (!app) return;
    if (V === "home") {
      var old = app.querySelector(".mx-hc"), h = homeCards();
      if (!h) { if (old) old.remove(); return; }
      if (old && old.innerHTML === h) return; if (old) old.remove();
      var anchor = app.querySelector(".h8hero") || app.querySelector("#h8main") || app.querySelector(".hm");
      if (!anchor) return;
      var w = document.createElement("div"); w.className = "mx-hc"; w.innerHTML = h;
      if (anchor.classList.contains("h8hero")) anchor.insertAdjacentElement("afterend", w); else anchor.insertBefore(w, anchor.firstChild);
    } else if (V === "unit") {
      app.querySelectorAll('.l8c[onclick^="ol("]').forEach(function (b, j) {
        if (b.querySelector(".mx-tg")) return; var n = count(si + "-" + ui + "-" + j); if (!n) return;
        var sm = b.querySelector("small"); if (sm) sm.insertAdjacentHTML("beforeend", '<span class="mx-tg">🛠️ ' + ar(n) + "</span>");
      });
    } else if (V === "lesson") {
      var lvp = app.querySelector(".lvp"); if (!lvp || lvp.querySelector(".mx-bn")) return;
      var lk = si + "-" + ui + "-" + li, c = count(lk); if (!c) return;
      var bn = document.createElement("div"); bn.className = "mx-bn";
      bn.innerHTML = "🛠️ في دفتر أخطائك " + ar(c) + (c === 1 ? " سؤال" : " أسئلة") + " من هذا الدرس" + (badgeOf(lk) ? "." : " — صحّحها لتنال وسام الدرس 🏅.") + '<button type="button" onclick="MistPcb.fix(\'' + lk + '\')">هيا نصحّح أخطاءنا ‹</button>';
      lvp.insertBefore(bn, lvp.firstChild);
    } else if (V === "lvr" || V === "res") {
      var col = app.querySelector(".col"); if (!col || col.querySelector(".mx-rc")) return;
      var lk2 = "_g", n2 = 0, forUnit = false;
      if (V === "lvr" && window.LV) {
        if (LESSON_RE.test(String(LV.key))) { lk2 = LV.key; n2 = count(lk2); }
        else { forUnit = true; n2 = LV.res && LV.res.r ? LV.res.r.filter(function (x) { return !x; }).length : 0; }
      } else n2 = count("_g");
      if (!n2) return;
      var cd = document.createElement("div"); cd.className = "mx-card mx-rc";
      cd.innerHTML = stu("cheer", 96) + "<h3>هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪</h3><p>حفظنا أخطاءك في «دفتر أخطائي»" + (V === "lvr" && !forUnit && !badgeOf(lk2) ? " — وسام الدرس ينتظرك بعد التصحيح 🏅" : "") + '.</p><button class="mx-b" type="button" onclick="' + (forUnit ? "MistPcb.open()" : "MistPcb.fix(\'" + lk2 + "\')") + '">🛠️ صحّح الآن</button>';
      col.insertBefore(cd, col.firstChild.nextSibling || null);
    }
  }

  /* ---------------- الربط بالتطبيق ---------------- */
  css(); St();
  var _d = draw;
  draw = function () {
    if (V === "mist" || V === "fix" || V === "review") {
      try { if (V === "mist") vMist(); else if (V === "fix") vFix(); else vReview(); } catch (e) { try { console.error(e); } catch (x) {} }
      return;
    }
    var r = _d.apply(this, arguments);
    try { decorate(); } catch (e) { try { console.error(e); } catch (x) {} }
    return r;
  };
  if (typeof window.qPick === "function") {   /* الاختبارات العامة: أول إجابة خاطئة تُسجَّل في «_g» */
    var _qp = window.qPick;
    window.qPick = function (i) {
      var q = (typeof Q !== "undefined" && Q) ? Q[qi] : null, had = an[qi];
      var r = _qp.apply(this, arguments);
      try { if (q && q.o && had == null && an[qi] != null && an[qi] !== q.a) rec({ key: "_g" }, q, q.o[i]); } catch (e) {}
      return r;
    };
  }
  try {
    var app0 = document.getElementById("app"), tmr = 0;
    if (app0) new MutationObserver(function () { clearTimeout(tmr); tmr = setTimeout(function () { try { decorate(); } catch (e) {} }, 40); }).observe(app0, { childList: true, subtree: true });
  } catch (e) {}
  try { decorate(); } catch (e) {}

  window.MistPcb = { ok: ok, count: count, total: total, fixedN: fixedN, rec: rec, open: open, fix: startFix, review: startReview, exit: exit, stu: stu };
})();
