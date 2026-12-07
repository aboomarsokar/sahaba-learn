/* هيا نصحّح أخطاءنا — دفتر أخطائي لرياضيات العاشر (math/10). يُحقن في الصفحة الرئيسية بواسطة math/10/تجهيز-النشر.py.
   تسجّل صفحات الدروس والاختبارات وأوراق العمل أخطاء الطالب (shared/mistakes_math10_rec.js) في localStorage['math10:mn']:
   {mist:{<معرّف الدرس|_g>:[{k,t,q,o|a|items+ok,w,ex,why}]}, rev:[{lid,k,e,due,step}], fx:عدد المصحَّح, mg:{<درس>:1 = نال وسامه سابقاً}}.
   الحلقة: بطاقة تعلّم ← محاولة ١ (كل الخيارات) ← ٢ (خياران) ← ٣ (الجواب ظاهر)؛ يُعاد الخطأ بعد سؤالٍ آخر؛ والصواب يدخل «مراجعة اليوم» (+٢ ثم +٧ ثم +٢١ يوماً).
   القفل: لا يُحتسب وسام الدرس/إتمام الوحدة (MM10.fin من ملخّص sahaba-ach) ما دام دفتر الدرس غير فارغ، ومن نالها سابقاً (mg) لا تُسحب منه. */
(function () {
  "use strict";
  if (window.MM10) return;
  var SK = "math10:mn", INTERVALS = [7, 21], depth = 0, viewWasOpen = false, ac = null;

  /* ---------------- التخزين ---------------- */
  function S() { try { var s = JSON.parse(localStorage.getItem(SK)); if (s && typeof s === "object") { s.mist = s.mist || {}; s.rev = s.rev || []; s.mg = s.mg || {}; s.fx = s.fx || 0; return s; } } catch (e) {} return { mist: {}, rev: [], fx: 0, mg: {} }; }
  function W(s) { try { localStorage.setItem(SK, JSON.stringify(s)); } catch (e) {} }
  function day() { return Math.floor(Date.now() / 864e5); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function num(s) { s = String(s == null ? "" : s).trim().replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[٫]/g, ".").replace(/[٬,\s]/g, "").replace(/[−–]/g, "-"); return s === "" ? NaN : Number(s); }
  function reduced() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function title(lid) {
    if (lid === "_g") return "تحدّيات مختلطة";
    var m = {}; try { [U1, U2, U3, U4].forEach(function (U) { U.forEach(function (r) { if (r[3]) m[r[3]] = r[1]; }); }); } catch (e) {}
    return m[lid] || lid;
  }
  function count(lid) { return (S().mist[lid] || []).length; }
  function total() { var n = 0, m = S().mist; for (var k in m) n += m[k].length; return n; }
  function locked(lid) { var s = S(); return !s.mg[lid] && (s.mist[lid] || []).length > 0; }
  function dueList() { var d = day(); return S().rev.filter(function (x) { return x.due <= d; }); }
  /* يُستدعى من ملخّص الإنجازات: هل يُحتسب الدرس منجَزاً؟ (يثبّت من نال الوسام فلا يُسحب) */
  function fin(lid) { var s = S(); if (s.mg[lid]) return true; if ((s.mist[lid] || []).length) return false; s.mg[lid] = 1; W(s); return true; }
  function addLedger(lid, e) {
    var s = S(), L = s.mist[lid] || (s.mist[lid] = []);
    s.rev = s.rev.filter(function (x) { return x.k !== e.k; });
    if (!L.some(function (y) { return y.k === e.k; })) L.push(e);
    W(s);
  }
  function fixed(lid, e) {
    var s = S(); s.mist[lid] = (s.mist[lid] || []).filter(function (y) { return y.k !== e.k; }); if (!s.mist[lid].length) delete s.mist[lid];
    s.rev = s.rev.filter(function (x) { return x.k !== e.k; }); s.rev.push({ lid: lid, k: e.k, e: e, due: day() + 2, step: 0 }); s.fx++; W(s);
  }
  function reviewPass(x) {
    var s = S(); s.rev = s.rev.filter(function (y) { return y.k !== x.k; });
    if (x.step < INTERVALS.length) { x.due = day() + INTERVALS[x.step]; x.step++; s.rev.push(x); }
    W(s);
  }

  /* ---------------- أصوات وقصاصات ---------------- */
  function muted() { try { return localStorage.getItem("sahaba-fx-mute") === "1"; } catch (e) { return false; } }
  function tone(f, d, at, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (at || 0);
      o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) {}
  }
  function sfx(k) { if (muted()) return; if (k === "ok") { tone(660, 0.14, 0); tone(880, 0.2, 0.11); } else if (k === "bad") tone(260, 0.22, 0, 0.08); else if (k === "win") [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.26, i * 0.1); }); }
  function confetti() {
    if (reduced()) return;
    var cols = ["#ffc107", "#00a152", "#ffffff", "#0a5230", "#ffd54f"], box = document.createElement("div"); box.className = "mm-conf";
    for (var i = 0; i < 28; i++) { var p = document.createElement("i"); p.style.cssText = "left:" + Math.round(Math.random() * 100) + "%;background:" + cols[i % 5] + ";animation-delay:" + (Math.random() * 0.4).toFixed(2) + "s;--dx:" + Math.round(Math.random() * 120 - 60) + "px;--r:" + Math.round(Math.random() * 540) + "deg"; box.appendChild(p); }
    document.body.appendChild(box); setTimeout(function () { if (box.parentNode) box.remove(); }, 2200);
  }

  /* ---------------- صورة الطالب (SVG، منسوخة من mistakes_isl.js) ---------------- */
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
    if (document.getElementById("mm-css")) return;
    var s = document.createElement("style"); s.id = "mm-css";
    s.textContent =
      ".stu{display:block;margin:0 auto;overflow:visible;animation:stuB 2.6s ease-in-out infinite;transform-origin:50% 100%}.stu .thb{animation:stuT 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}" +
      "@keyframes stuB{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes stuT{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg)}}" +
      "#mmv{position:fixed;inset:0;z-index:200;background:#FAF6EB;color:#0a5230;overflow:auto;font-family:'IBM Plex Sans Arabic',Tahoma,Arial,sans-serif;direction:rtl;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}" +
      ".mm-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;background:#00a152;color:#fff;padding:10px 14px}.mm-top b{flex:1;font-size:1.05rem}" +
      ".mm-top button{border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:12px;padding:7px 12px;font:inherit;font-weight:700;cursor:pointer}" +
      ".mm-c{max-width:640px;margin:0 auto;padding:16px clamp(14px,4vw,24px) 40px}" +
      ".mm-card{background:#fff;border:1.5px solid #e9dfc8;border-radius:18px;padding:14px;margin-bottom:12px}" +
      ".mm-bub{background:#fff;border:2px solid #ffc107;border-radius:18px;padding:10px 14px;font-weight:700;margin:6px 0 12px;text-align:center;line-height:1.8}" +
      ".mm-kk{display:inline-block;background:#fff6dc;border:1.5px solid #ffc107;border-radius:999px;padding:1px 12px;font-weight:700;font-size:.85rem;margin-bottom:8px}" +
      ".mm-q{font-size:1.08rem;line-height:2;margin:4px 0 12px;font-weight:700}.mm-q sup,.mm-o sup{font-size:.7em}" +
      ".mm-o{display:block;width:100%;text-align:start;border:2px solid #e9dfc8;background:#fff;color:#0a5230;border-radius:14px;padding:11px 14px;margin-bottom:8px;font:inherit;cursor:pointer;line-height:1.8}" +
      ".mm-o.on{border-color:#00a152;background:#e5f6ec}.mm-o.ok{border-color:#1f9d5c;background:#e5f6ec}.mm-o.no{border-color:#c9443b;background:#fdecea}" +
      ".mm-o.pre{border-color:#1f9d5c;background:#e5f6ec;box-shadow:0 0 0 4px rgba(0,161,82,.18);animation:mmP 1.2s ease-in-out infinite}@keyframes mmP{50%{box-shadow:0 0 0 8px rgba(0,161,82,.08)}}" +
      ".mm-in{width:100%;font:inherit;font-size:1.1rem;padding:11px 14px;border:2px solid #e9dfc8;border-radius:14px;direction:ltr;text-align:center;margin-bottom:8px;background:#fff;color:#0a5230}" +
      ".mm-btn{display:block;width:100%;border:0;background:#00a152;color:#fff;border-radius:14px;padding:12px;font:inherit;font-weight:800;cursor:pointer;margin-top:8px}.mm-btn.alt{background:#fff;color:#0a5230;border:2px solid #ffc107}.mm-btn:disabled{opacity:.45}" +
      ".mm-a{background:#e5f6ec;border:2px solid #1f9d5c;border-radius:16px;padding:10px 14px;margin:8px 0;line-height:1.9}.mm-a small{display:block;color:#4b7a5f}.mm-a b{display:block;font-size:1.1rem;margin-top:2px}" +
      ".mm-w{background:#fdecea;border:2px solid #e8a39d;border-radius:16px;padding:10px 14px;margin:8px 0;line-height:1.9}.mm-w small{display:block;color:#a13a32}" +
      ".mm-ex{background:#fff6dc;border-inline-start:5px solid #ffc107;border-radius:12px;padding:9px 12px;margin:8px 0;line-height:1.9}" +
      ".mm-fb{margin-top:10px}.mm-okm{background:#e5f6ec;color:#14633a;border-radius:14px;padding:10px 12px;font-weight:700;margin-top:8px}" +
      ".mm-pr{height:8px;background:#efe6cf;border-radius:9px;overflow:hidden;margin:6px 0 12px}.mm-pr i{display:block;height:100%;background:#00a152;border-radius:9px;transition:width .3s}" +
      ".mm-lr{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #ffc107;border-radius:18px;padding:11px;margin-bottom:9px}.mm-lr b{display:block;line-height:1.6}.mm-lr small{color:#4b7a5f}.mm-lr button{margin-inline-start:auto;border:0;background:#00a152;color:#fff;border-radius:12px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}" +
      ".mm-hc{display:flex;align-items:center;gap:12px;width:100%;border:2px solid #ffc107;background:#fff6dc;color:#0a5230;border-radius:18px;padding:12px 14px;margin-bottom:10px;font:inherit;text-align:start;cursor:pointer}.mm-hc>span:first-child{font-size:1.8rem}.mm-hc b{display:block}.mm-hc small{color:#4b7a5f}.mm-hc.rv{background:#e9f7ef;border-color:#00a152}" +
      ".mm-chip{display:inline-block;background:#fdecea;color:#a13a32;border-radius:999px;padding:1px 9px;font-size:.78rem;font-weight:700;margin-inline-start:6px}" +
      ".mm-st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.mm-st div{background:#fff;border:1.5px solid #e9dfc8;border-radius:14px;padding:8px;text-align:center}.mm-st b{display:block;font-size:1.4rem}" +
      ".mm-conf{position:fixed;inset:0;pointer-events:none;z-index:250;overflow:hidden}.mm-conf i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:mmC 1.7s ease-in forwards}@keyframes mmC{to{transform:translate(var(--dx),105vh) rotate(var(--r));opacity:.9}}" +
      "#mmv .fl{display:inline-block;padding:0 .28em;margin:0 .12em;border-inline:2px solid currentColor;border-bottom:2px solid currentColor;line-height:1.15;unicode-bidi:isolate}#mmv .ab.bar{display:inline-block;padding:0 .28em;margin:0 .12em;border-inline:2px solid currentColor;line-height:1.15;unicode-bidi:isolate}#mmv .n{direction:ltr;unicode-bidi:isolate;color:#9a5b12}#mmv .m{font-weight:700;unicode-bidi:isolate}" +
      "@media (prefers-reduced-motion:reduce){.stu,.stu .thb,.mm-o.pre{animation:none}.mm-conf{display:none}}";
    document.head.appendChild(s);
  }

  /* عزل | … | والأعداد السالبة عن اتجاه النصّ العربي */
  function bidi(root) {
    var BAR = /(\|[^|\n]+?\|)/g, NEG = /([-−]\d+(?:\.\d+)?)/g, AR = /[؀-ۿ]/, SKIP = "script,style,textarea,input,bdi,svg,button.mm-o.no";
    function mk(t, d, bar) { var b = document.createElement("bdi"); b.dir = d; b.className = "ab" + (bar ? " bar" : ""); b.textContent = bar ? t.slice(1, -1).trim() : t; return b; }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = w.nextNode())) if (/[|\-−]/.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest("script,style,textarea,input,bdi,svg"))) list.push(n);
    list.forEach(function (t) {
      var f = document.createDocumentFragment(), ch = false;
      t.nodeValue.split(BAR).forEach(function (x, i) {
        if (i % 2) { ch = true; f.appendChild(mk(x, AR.test(x) ? "rtl" : "ltr", true)); }
        else x.split(NEG).forEach(function (y, j) { if (j % 2) { ch = true; f.appendChild(mk(y, "ltr", false)); } else if (y) f.appendChild(document.createTextNode(y)); });
      });
      if (ch) t.replaceWith(f);
    });
  }

  /* ---------------- الغلاف: شاشة ملء الصفحة ---------------- */
  var V = null, CB = null;
  function shell() {
    css();
    if (!V) {
      V = document.createElement("div"); V.id = "mmv"; V.hidden = true;
      V.innerHTML = '<div class="mm-top"><b id="mmt"></b><button type="button" id="mmx" aria-label="إغلاق">✕ إغلاق</button></div><div class="mm-c" id="mmc"></div>';
      document.body.appendChild(V);
      V.querySelector("#mmx").addEventListener("click", function () { closeAll(); });
    }
    return V;
  }
  function setView(ttl, html) { shell(); V.querySelector("#mmt").textContent = ttl; var c = V.querySelector("#mmc"); c.innerHTML = html; bidi(c); V.scrollTop = 0; return c; }
  function openShell() {
    shell();
    if (V.hidden) {
      var vw = document.getElementById("view"); viewWasOpen = !!(vw && !vw.hidden); if (viewWasOpen) vw.hidden = true; /* لئلا يغلق popstate الخاصّ بالتطبيق الدرس */
      var hub = document.getElementById("hub"); V._hub = hub && !hub.hidden; V.hidden = false; document.documentElement.style.overflow = "hidden";
    }
  }
  function closeShell() {
    if (!V || V.hidden) return; V.hidden = true; document.documentElement.style.overflow = "";
    var vw = document.getElementById("view"); if (viewWasOpen && vw) vw.hidden = false; viewWasOpen = false;
    try { window.render && window.render(); } catch (e) {}
  }
  function closeAll() {
    if (depth > 0) { var n = depth; depth = 0; try { history.go(-n); } catch (e) { closeShell(); } setTimeout(closeShell, 60); }
    else { try { if (/^#(mist|review|fix)/.test(location.hash)) history.replaceState(history.state, "", location.pathname + location.search); } catch (e) {} closeShell(); }
  }
  function go(route, replace) {
    openShell();
    try { if (replace) history.replaceState({ mm: route }, "", "#" + route); else { history.pushState({ mm: route }, "", "#" + route); depth++; } } catch (e) {}
    draw(route);
  }
  function draw(route) {
    var m = /^fix=(.+)$/.exec(route);
    if (m) return startFix(decodeURIComponent(m[1]));
    if (route === "review") return startReview();
    return mistPage();
  }
  addEventListener("popstate", function (ev) {
    if (!V) return;
    var st = ev.state;
    if (st && st.mm) { depth = Math.max(0, depth); if (V.hidden) openShell(); draw(st.mm); }
    else if (!V.hidden) { depth = 0; closeShell(); }
  });

  /* ---------------- صفحات: دفتر أخطائي ---------------- */
  function mistPage() {
    var s = S(), lids = Object.keys(s.mist).filter(function (k) { return s.mist[k].length; }), t = total(), due = dueList().length, rv = s.rev.length;
    var h = stu(t ? "think" : "cheer", 110) + '<div class="mm-bub">' + (t ? "عندك " + ar(t) + (t > 2 && t < 11 ? " أسئلة" : " سؤالاً") + " تحتاج مراجعة. هيا نصحّحها معاً!" : "دفتر أخطائي فارغ، أحسنتَ! 🌟") + "</div>";
    h += '<div class="mm-st"><div><b>' + ar(s.fx) + "</b>أخطاء صحّحتها</div><div><b>" + ar(due) + "</b>للمراجعة اليوم</div></div>";
    if (due) h += '<button class="mm-btn" type="button" data-r="review">🔁 مراجعة اليوم (' + ar(due) + ")</button>";
    else if (rv) h += '<div class="mm-card" style="text-align:center">🔁 لديك ' + ar(rv) + " سؤالاً مجدولاً للمراجعة في الأيام القادمة.</div>";
    lids.forEach(function (lid) {
      var n = s.mist[lid].length;
      h += '<div class="mm-lr"><span style="font-size:1.5rem">📒</span><span><b>' + esc(title(lid)) + "</b><small>" + ar(n) + (n > 2 && n < 11 ? " أسئلة" : " سؤالاً") + (locked(lid) ? " · 🔒 وسام الدرس بانتظار التصحيح" : "") + '</small></span><button type="button" data-f="' + esc(lid) + '">صحّح ◀</button></div>';
    });
    var c = setView("📒 دفتر أخطائي", h);
    c.querySelectorAll("[data-f]").forEach(function (b) { b.addEventListener("click", function () { go("fix=" + encodeURIComponent(b.dataset.f)); }); });
    var r = c.querySelector("[data-r]"); if (r) r.addEventListener("click", function () { go("review"); });
  }

  /* ---------------- نصوص الجواب والأسئلة ---------------- */
  function ansHtml(e) { return e.t === "num" ? esc(e.a) : e.t === "multi" ? e.ok.join("، ") : e.o[0]; }
  function distract(e) {
    var w = e.w != null ? num(e.w) : NaN;
    if (!isNaN(w) && Math.abs(w - e.a) > 1e-9) return String(w);
    var ks = Object.keys(e.dg || {}).filter(function (k) { return Math.abs(num(k) - e.a) > 1e-9; });
    if (ks.length) return ks[0];
    return String(e.a + (e.a === 1 ? 2 : 1));
  }
  /* يبني أسئلة محاولةٍ واحدة داخل box؛ t = ٠ كل الخيارات، ١ خياران، ٢ الجواب ظاهر؛ cb(ok, ما اختاره الطالب) */
  function ask(box, e, t, other, cb) {
    var once = false;
    function fin2(ok, picked) { if (once) return; once = true; cb(ok, picked); }
    if (e.t === "mc") {
      var ans = e.o[0], oth = other && other !== ans && e.o.indexOf(other) >= 0 ? other : shuf(e.o.slice(1))[0];
      var base = t === 0 ? e.o.map(function (x, k) { return { t: x, v: k === 0 }; }) : t === 1 ? [{ t: ans, v: true }, { t: oth, v: false }] : [{ t: ans, v: true }], list = shuf(base);
      box.innerHTML = '<p class="mm-kk">' + (t === 0 ? "اختر الإجابة الصحيحة" : t === 1 ? "خياران فقط" : "الجواب أمامك، اضغط عليه") + "</p>" +
        list.map(function (x, k) { return '<button class="mm-o' + (t === 2 ? " pre" : "") + '" type="button" data-k="' + k + '">' + x.t + "</button>"; }).join("");
      box.querySelectorAll(".mm-o").forEach(function (b) {
        b.addEventListener("click", function () {
          if (once) return; var x = list[+b.dataset.k];
          box.querySelectorAll(".mm-o").forEach(function (z, j) { z.classList.remove("pre"); if (list[j].v) z.classList.add("ok"); else if (z === b) z.classList.add("no"); });
          fin2(x.v, x.v ? null : x.t);
        });
      });
    } else if (e.t === "num") {
      if (t === 1) {
        var d = distract(e), l2 = shuf([{ t: String(e.a), v: true }, { t: d, v: false }]);
        box.innerHTML = '<p class="mm-kk">خياران فقط</p>' + l2.map(function (x, k) { return '<button class="mm-o" type="button" data-k="' + k + '" dir="ltr" style="text-align:center">' + esc(x.t) + "</button>"; }).join("");
        box.querySelectorAll(".mm-o").forEach(function (b) { b.addEventListener("click", function () { if (once) return; var x = l2[+b.dataset.k]; box.querySelectorAll(".mm-o").forEach(function (z, j) { if (l2[j].v) z.classList.add("ok"); else if (z === b) z.classList.add("no"); }); fin2(x.v, x.v ? null : x.t); }); });
      } else {
        box.innerHTML = '<p class="mm-kk">' + (t === 0 ? "اكتب الناتج بالأرقام" : "الجواب أمامك، اكتبه") + "</p>" +
          (t === 2 ? '<div class="mm-a"><small>✅ الجواب</small><b dir="ltr">' + esc(e.a) + "</b></div>" : "") +
          '<input class="mm-in" type="text" inputmode="decimal" autocomplete="off" placeholder="الناتج"><button class="mm-btn" type="button">تحقّق ✓</button>';
        var inp = box.querySelector("input"), bt = box.querySelector("button");
        function chk() { if (once) return; var v = num(inp.value); if (isNaN(v)) { inp.focus(); return; } var ok = Math.abs(v - e.a) < 1e-9; inp.style.borderColor = ok ? "#1f9d5c" : "#c9443b"; fin2(ok, ok ? null : String(v)); }
        bt.addEventListener("click", chk); inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") chk(); });
        setTimeout(function () { try { inp.focus(); } catch (x) {} }, 50);
      }
    } else { /* multi: اختر كل ما ينطبق */
      var items = e.items.slice(), oks = e.ok;
      if (t >= 1) { var wr = shuf(items.filter(function (x) { return oks.indexOf(x) < 0; })).slice(0, t === 1 ? 2 : 1); items = oks.concat(wr); }
      items = shuf(items);
      box.innerHTML = '<p class="mm-kk">' + (t === 0 ? "اختر كلّ ما ينطبق" : t === 1 ? "خيارات أقلّ" : "الصحيحة مضيئة أمامك") + "</p>" +
        items.map(function (x, k) { return '<button class="mm-o' + (t === 2 && oks.indexOf(x) >= 0 ? " pre" : "") + '" type="button" data-k="' + k + '">' + x + "</button>"; }).join("") + '<button class="mm-btn" type="button">تحقّق ✓</button>';
      box.querySelectorAll(".mm-o").forEach(function (b) { b.addEventListener("click", function () { if (!once) b.classList.toggle("on"); }); });
      box.querySelector(".mm-btn").addEventListener("click", function () {
        if (once) return; var sel = [], bs = box.querySelectorAll(".mm-o");
        bs.forEach(function (b, k) { if (b.classList.contains("on")) sel.push(items[k]); });
        if (!sel.length) return;
        var ok = sel.length === oks.length && sel.every(function (x) { return oks.indexOf(x) >= 0; });
        bs.forEach(function (b, k) { b.classList.remove("pre"); b.classList.remove("on"); if (oks.indexOf(items[k]) >= 0) b.classList.add("ok"); else if (sel.indexOf(items[k]) >= 0) b.classList.add("no"); });
        fin2(ok, ok ? null : sel);
      });
    }
    bidi(box);
  }
  function whyNot(e, picked) {
    var w = picked != null ? picked : e.w, wt = Array.isArray(w) ? w.join("، ") : w;
    var h = "";
    if (wt != null && wt !== "") h += '<div class="mm-w"><small>اختيارك</small><b dir="auto">' + (e.t === "num" ? esc(wt) : wt) + "</b></div>";
    var why = e.why || ""; if (why) h += '<div class="mm-ex">🤔 لماذا لا يصلح؟ ' + why + "</div>";
    return h;
  }

  /* ---------------- حلقة التصحيح والمراجعة ---------------- */
  function startFix(lid) {
    var s = S(), L = (s.mist[lid] || []).slice();
    if (!L.length) return mistPage();
    flow("fix", lid, L.map(function (e) { return { lid: lid, e: e, t: 0, seen: 0, other: null }; }));
  }
  function startReview() {
    var d = dueList().slice(0, 10);
    if (!d.length) return mistPage();
    flow("review", null, d.map(function (x) { return { lid: x.lid, e: x.e, x: x, t: 0, seen: 1, other: null }; }));
  }
  function achBadges() { try { return (JSON.parse(localStorage.getItem("sahaba-ach:math/10")) || {}).badges.length; } catch (e) { return 0; } }
  function flow(kind, lid, queue) {
    var total0 = queue.length, doneN = 0, fixedN = 0, before = achBadges(), ttl = kind === "fix" ? "📒 " + title(lid) : "🔁 مراجعة اليوم";
    function bar() { return '<div class="mm-pr"><i style="width:' + Math.round(doneN / total0 * 100) + '%"></i></div>'; }
    function step() {
      if (!queue.length) return end();
      var it = queue[0];
      if (kind === "fix" && !it.seen) { it.seen = 1; return learn(it); }
      attempt(it);
    }
    function learn(it) {
      var e = it.e, c = setView(ttl, bar() + stu("think", 96) + '<span class="mm-kk">بطاقة تعلّم</span><div class="mm-q">' + e.q + '</div><div class="mm-a"><small>✅ الجواب الصحيح</small><b>' + ansHtml(e) + "</b></div>" +
        whyNot(e, null) + (e.ex ? '<div class="mm-ex">💡 ' + e.ex + "</div>" : "") + '<button class="mm-btn" type="button">فهمتُ، جرّبني ◀</button>');
      c.querySelector(".mm-btn").addEventListener("click", step);
    }
    function attempt(it) {
      var e = it.e, c = setView(ttl, bar() + stu(it.t ? "think" : "wink", 80) + '<div class="mm-q">' + e.q + '</div><div id="mmask"></div><div class="mm-fb" id="mmfb"></div>');
      ask(c.querySelector("#mmask"), e, it.t, it.other, function (ok, picked) {
        var fb = c.querySelector("#mmfb"), nxt;
        if (ok) {
          sfx("ok");
          if (kind === "fix") { fixed(it.lid, e); fixedN++; } else reviewPass(it.x);
          queue.shift(); doneN++;
          fb.innerHTML = '<div class="mm-okm">' + ["أحسنتَ! إجابة صحيحة ✅", "ممتاز! تعلّمتَها ✅", "رائع، استمرّ ✅"][doneN % 3] + (kind === "fix" ? " (ستعود إليك بعد يومين للتثبيت)" : "") + (e.ex ? '</div><div class="mm-ex">💡 ' + e.ex + "</div>" : "</div>");
        } else {
          sfx("bad");
          if (kind === "review") { addLedger(it.lid, e); queue.shift(); doneN++; fb.innerHTML = whyNot(e, picked) + '<div class="mm-a"><small>✅ الصواب</small><b>' + ansHtml(e) + '</b></div><div class="mm-ex">📒 أعدنا السؤال إلى دفتر أخطائي لنصحّحه معاً.</div>'; }
          else {
            it.other = Array.isArray(picked) ? null : picked; it.t = Math.min(2, it.t + 1);
            queue.shift(); queue.splice(Math.min(1, queue.length), 0, it);
            fb.innerHTML = whyNot(e, picked) + '<div class="mm-ex">لا بأس، سنعيد السؤال بعد قليل بخطوةٍ أسهل 🌱</div>';
          }
        }
        bidi(fb);
        fb.insertAdjacentHTML("beforeend", '<button class="mm-btn" type="button">التالي ◀</button>');
        fb.querySelector(".mm-btn").addEventListener("click", function () { step(); });
      });
    }
    function end() {
      confetti(); sfx("win");
      try { window.render && window.render(); } catch (e) {}
      var empty = kind === "fix" && !count(lid), gained = achBadges() - before;
      var h = stu("cheer", 120) + '<div class="mm-bub">' + (kind === "fix" ? (empty ? "🎉 فرغ دفتر هذا الدرس! صحّحتَ " + ar(fixedN) + (fixedN > 2 && fixedN < 11 ? " أسئلة" : " سؤالاً") + "." : "أحسنتَ! صحّحتَ " + ar(fixedN) + " من " + ar(total0) + ".") : "🎉 أنهيتَ مراجعة اليوم!") + "</div>";
      if (gained > 0) h += '<div class="mm-okm">🏅 انفتح وسامٌ جديد في هذا الدرس!</div>';
      else if (empty) h += '<div class="mm-okm">🔓 لم يعد دفتر هذا الدرس يقفل وسامه.</div>';
      h += '<button class="mm-btn" type="button" data-n="mist">📒 دفتر أخطائي</button><button class="mm-btn alt" type="button" data-n="x">إغلاق</button>';
      var c = setView(ttl, h);
      c.querySelector('[data-n="mist"]').addEventListener("click", function () { go("mist"); });
      c.querySelector('[data-n="x"]').addEventListener("click", closeAll);
    }
    step();
  }

  /* ---------------- بطاقات الرئيسية وعلامات الدروس ---------------- */
  function decorate() {
    var wrap = document.querySelector(".wrap"); if (!wrap) return; css();
    var box = document.getElementById("mmHome");
    if (!box) { box = document.createElement("div"); box.id = "mmHome"; box.style.cssText = "grid-column:1/-1"; wrap.insertBefore(box, wrap.firstChild); box.addEventListener("click", function (ev) { var b = ev.target.closest("[data-go]"); if (b) go(b.dataset.go); }); }
    var t = total(), due = dueList().length, rv = S().rev.length, h = "";
    h += '<button class="mm-hc" type="button" data-go="mist"><span>📒</span><span><b>دفتر أخطائي' + (t ? " (" + ar(t) + ")" : "") + "</b><small>" + (t ? "هيا نصحّح أخطاءنا ونفتح أوسمتنا" : "لا أخطاء الآن، أحسنت!") + "</small></span></button>";
    if (due || rv) h += '<button class="mm-hc rv" type="button" data-go="review"><span>🔁</span><span><b>مراجعة اليوم' + (due ? " (" + ar(due) + ")" : "") + "</b><small>" + (due ? "أسئلة صحّحتها سابقاً، ثبّتها اليوم" : "لا مراجعة مستحقّة اليوم") + "</small></span></button>";
    box.innerHTML = h;
    document.querySelectorAll("button.ls[data-id]").forEach(function (b) {
      var lid = b.dataset.id, n = count(lid); if (!n) return;
      var tx = b.querySelector(".tx b"); if (tx && !tx.querySelector(".mm-chip")) tx.insertAdjacentHTML("beforeend", '<span class="mm-chip">📒 ' + ar(n) + "</span>");
      var st = b.querySelector(".st");
      if (locked(lid) && st && st.classList.contains("dn")) { st.className = "st go"; st.textContent = "🔒 صحّح أخطاءك"; }
    });
  }
  var r0 = window.render;
  if (typeof r0 === "function") window.render = function () { var r = r0.apply(this, arguments); try { decorate(); } catch (e) {} return r; };

  /* رسائل من صفحات الدروس (إطارات srcdoc بالأصل نفسه) */
  addEventListener("message", function (ev) {
    var d = ev.data; if (typeof d !== "string" || d.indexOf("mm10:") !== 0) return;
    if (d === "mm10:changed") { try { window.render && window.render(); } catch (e) {} return; }
    var m = /^mm10:fix:(.+)$/.exec(d); if (m) go("fix=" + encodeURIComponent(m[1]));
  });

  window.MM10 = { fin: fin, locked: locked, count: count, total: total, fx: function () { return S().fx; }, open: function (r) { go(r || "mist"); } };

  function boot() {
    try { decorate(); } catch (e) {}
    var m = /^#(mist|review|fix=.+)$/.exec(location.hash);
    if (m) go(m[1], true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
