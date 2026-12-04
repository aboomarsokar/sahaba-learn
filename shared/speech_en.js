/* محرّك النطق والاستماع للإنجليزية (english/5 و8 و9 و10). بلا مكتبات.
   - SpeechEn.say(text,{rate,onend,onnovoice}): أفضل صوت إنجليزي تلقائياً، تقسيم إلى جمل، إلغاء الطابور، رسالة عند الفشل.
   - SpeechEn.stop() و SpeechEn.init(cfg) و SpeechEn.slowHtml() (زرّ 🐢/🐇 يُحفظ في إعدادات التطبيق).
   - SpeechEn.activity('lch'|'say', root, ctx): «استمع واختر/اكتب» و«قلها بصوتك» من مفردات الدرس.
   - SpeechEn.canListen(): هل يدعم المتصفح SpeechRecognition؟ (وإلا تُخفى «قلها بصوتك» بلا أخطاء). */
(function () {
  'use strict';
  var S = window.SpeechEn = {}, cfg = {}, tok = 0, lastFail = 0;
  var hasTTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  S.init = function (c) { cfg = c || {}; S.refresh(); };
  S.ok = function () { return hasTTS; };
  S.canListen = function () { return !!SR; };
  function T(a, e) { return cfg.T ? cfg.T(a, e) : a; }
  function voices() { try { return speechSynthesis.getVoices() || []; } catch (e) { return []; } }
  function enVoices() { return voices().filter(function (v) { return /^en([-_]|$)/i.test(v.lang || ''); }); }
  S.hasEn = function () { return enVoices().length > 0; };

  /* ---------- اختيار أفضل صوت ---------- */
  var NAT = /natural|neural|online|enhanced|premium|google (us|uk) english|aria|jenny|guy|davis|andrew|brian|emma|ava\b|allison|zoe|samantha|daniel|serena|siri/i;
  var BAD = /espeak|festival|compact|novelty|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|wobble|zarvox/i;
  var MALE = /\b(male|daniel|david|fred|alex|aaron|arthur|george|guy|james|mark|oliver|ryan|rishi|thomas|tom|lee|gordon|andrew|brian|davis|christopher|eric|roger|steffan)\b/i;
  var FEMALE = /\b(female|samantha|karen|victoria|zira|susan|kate|serena|moira|tessa|fiona|hazel|libby|sonia|jenny|aria|ava|allison|zoe|emma|michelle|ana)\b/i;
  function score(v) {
    var n = v.name || '', l = (v.lang || '').replace('_', '-'), s = 0;
    if (/^en-US$/i.test(l)) s += 40; else if (/^en-GB$/i.test(l)) s += 28; else if (/^en-(AU|CA|IE|ZA|IN|NZ)$/i.test(l)) s += 10;
    if (NAT.test(n)) s += 30;
    if (/natural|neural|online/i.test(n)) s += 10;
    if (BAD.test(n)) s -= 60;
    if (v['default']) s += 2;
    var g = cfg.gender ? cfg.gender() : 'm';
    if (g === 'f' ? FEMALE.test(n) : MALE.test(n)) s += 6;
    return s;
  }
  S.best = function () {
    var vs = enVoices(); if (!vs.length) return null;
    var chosen = cfg.voice ? cfg.voice() : '';
    if (chosen) { var c = vs.filter(function (v) { return v.name === chosen; })[0]; if (c) return c; }
    return vs.slice().sort(function (a, b) { return score(b) - score(a); })[0];
  };

  /* ---------- تقسيم النصّ إلى جمل قصيرة ---------- */
  function chunks(t) {
    t = String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
    var out = [];
    (t.match(/[^.!?…]+[.!?…]*["'”)\]]*\s*/g) || [t]).forEach(function (s) {
      s = s.trim(); if (!s) return;
      if (out.length && /^(Mr|Mrs|Ms|Dr|St|Prof|No)\.$/i.test(out[out.length - 1])) { out[out.length - 1] += ' ' + s; return; }
      while (s.length > 150) {
        var cut = s.lastIndexOf(',', 150); if (cut < 40) cut = s.lastIndexOf(' ', 150); if (cut < 40) cut = 150;
        out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
      }
      if (s) out.push(s);
    });
    return out;
  }
  S._chunks = chunks;

  function fail(msg) {
    var now = Date.now(); if (now - lastFail < 8000) return; lastFail = now;
    if (cfg.toast) cfg.toast(msg);
  }

  S.stop = function () { tok++; try { if (hasTTS) speechSynthesis.cancel(); } catch (e) {} };

  S.say = function (text, o) {
    o = o || {}; var cb = o.onend || function () {};
    if (!hasTTS) { fail(T('جهازك لا يدعم النطق', 'Your device does not support speech')); cb(); return; }
    var all = voices();
    var v = S.best();
    if (!v && all.length) { if (o.onnovoice) o.onnovoice(); cb(); return; }
    try { speechSynthesis.cancel(); speechSynthesis.resume(); } catch (e) {}
    var my = ++tok, q = chunks(text), i = 0;
    if (!q.length) { cb(); return; }
    var slow = cfg.slow ? cfg.slow() : false;
    var rate = o.rate ? o.rate * 0.8 : 0.8; if (slow) rate = Math.min(rate, 0.6);
    var custom = cfg.voice && v && v.name === cfg.voice();
    var pitch = (custom || (cfg.gender && cfg.gender() === 'f') || (v && NAT.test(v.name))) ? 1 : (v && MALE.test(v.name) ? 0.95 : 0.8);
    function finish() { if (my === tok) { cb(); } }
    function next() {
      if (my !== tok) return;
      if (i >= q.length) { finish(); return; }
      var c = q[i++], u, done = false, started = false, wd;
      try { u = new SpeechSynthesisUtterance(c); } catch (e) { fail(T('تعذّر تشغيل الصوت', 'Could not play the sound')); finish(); return; }
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = rate; u.pitch = pitch; u.volume = 1;
      function go(failed) {
        if (done) return; done = true; clearTimeout(wd);
        if (my !== tok) return;
        if (failed) { finish(); return; }
        next();
      }
      function arm() {
        clearTimeout(wd);
        wd = setTimeout(function () {
          if (done || my !== tok) return;
          if (!started) { try { speechSynthesis.cancel(); } catch (e) {} fail(T('الصوت لم يبدأ، جرّب صوتاً آخر من الإعدادات', 'The voice did not start — try another voice in Settings')); go(true); }
          else go(false);
        }, Math.max(4000, c.length * 180 / rate / 0.8));
      }
      u.onstart = function () { started = true; arm(); };
      u.onend = function () { go(false); };
      u.onerror = function (e) {
        var er = e && e.error;
        if (er === 'canceled' || er === 'interrupted') { go(true); return; }
        fail(T('تعذّر تشغيل الصوت. تأكّد من رفع الصوت أو اختر صوتاً آخر من الإعدادات', 'Could not play the sound. Check the volume or pick another voice in Settings'));
        go(true);
      };
      arm();
      try { speechSynthesis.speak(u); } catch (e) { fail(T('تعذّر تشغيل الصوت', 'Could not play the sound')); go(true); }
    }
    next();
  };

  /* ---------- زرّ السرعة 🐢 / 🐇 ---------- */
  S.slowHtml = function () {
    return '<button type="button" class="slowq" data-slowq aria-pressed="false" aria-label="' + T('نطق أبطأ', 'Slower speech') + '"></button>';
  };
  S.refresh = function () {
    var on = cfg.slow ? !!cfg.slow() : false;
    var b = document.querySelectorAll('[data-slowq]');
    for (var k = 0; k < b.length; k++) {
      b[k].setAttribute('aria-pressed', on);
      b[k].textContent = on ? '🐢 ' + T('بطيء', 'Slow') : '🐇 ' + T('عادي', 'Normal');
    }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-slowq]');
    if (!b || !cfg.setSlow) return;
    e.stopPropagation();
    cfg.setSlow(!(cfg.slow && cfg.slow())); S.refresh();
    if (cfg.slow && cfg.slow() && cfg.toast) cfg.toast(T('🐢 النطق أبطأ الآن', '🐢 Speech is slower now'));
  }, true);

  /* ---------- مقارنة النصوص ---------- */
  function norm(t) { return String(t || '').toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  S.similar = function (target, heard) {
    var a = norm(target), b = norm(heard); if (!a || !b) return 0;
    if (a === b) return 1;
    return Math.max(0, 1 - lev(a, b) / Math.max(a.length, b.length));
  };
  S.best_sim = function (target, alts) { var m = 0; (alts || []).forEach(function (h) { m = Math.max(m, S.similar(target, h)); }); return m; };

  /* ---------- التعرّف على صوت الطالب ---------- */
  S.listen = function (cb) {
    if (!SR) { cb('unsupported', []); return { stop: function () {} }; }
    S.stop();
    var r, done = false, t;
    function fin(err, alts) { if (done) return; done = true; clearTimeout(t); try { r.abort(); } catch (e) {} cb(err, alts || []); }
    try {
      r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 4; r.continuous = false;
      r.onresult = function (e) { var a = [], res = e.results && e.results[0]; if (res) for (var k = 0; k < res.length; k++) a.push(res[k].transcript); fin(null, a); };
      r.onerror = function (e) { fin((e && e.error) || 'error'); };
      r.onend = function () { fin('no-speech'); };
      t = setTimeout(function () { fin('no-speech'); }, 9000);
      r.start();
    } catch (e) { fin('error'); }
    return { stop: function () { try { r.stop(); } catch (e) {} } };
  };

  /* ---------- أسئلة الإملاء: كلمات مغلوطة التهجئة ---------- */
  function misspell(w) {
    var s = w, out = [], k;
    function add(x) { if (x && x !== s && x.toLowerCase() !== s.toLowerCase() && out.indexOf(x) < 0) out.push(x); }
    var m = /([a-z])\1/i.exec(s); if (m) add(s.slice(0, m.index) + s.slice(m.index + 1));
    var V = { a: 'e', e: 'a', i: 'y', o: 'u', u: 'o', y: 'i' };
    for (k = 1; k < s.length - 1; k++) { var ch = s[k].toLowerCase(); if (V[ch]) { add(s.slice(0, k) + V[ch] + s.slice(k + 1)); break; } }
    if (s.length > 3) add(s.slice(0, s.length - 2) + s[s.length - 1] + s[s.length - 2]);
    for (k = 2; k < s.length - 1; k++) if (!/[aeiou]/i.test(s[k]) && s[k] !== s[k + 1] && s[k] !== s[k - 1]) { add(s.slice(0, k) + s[k] + s.slice(k)); break; }
    if (/tion$/i.test(s)) add(s.replace(/tion$/i, 'sion')); if (/ei/i.test(s)) add(s.replace(/ei/i, 'ie')); else if (/ie/i.test(s)) add(s.replace(/ie/i, 'ei'));
    if (/ph/i.test(s)) add(s.replace(/ph/i, 'f'));
    if (s.length > 4) add(s.slice(0, 2) + s.slice(3));
    return out;
  }

  /* ---------- CSS ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.st-head{position:relative}.slowq{position:absolute;inset-inline-end:0;top:0;border:1px solid var(--cardBd,#e9dfc8);background:var(--panel,#fff);color:var(--text,#222);border-radius:999px;font:700 .72rem var(--fb,inherit);padding:.3rem .6rem;cursor:pointer;touch-action:manipulation;min-height:34px}' +
    '.slowq[aria-pressed="true"]{background:var(--gold,#ffc107);color:#222;border-color:var(--gold,#ffc107)}' +
    '.nosay .slowq,.nosay [data-lm="listen"],.nosay [data-lm="lch"],.nosay [data-lm="say"],.nosay [data-lm="dict"],.nosay [data-pl]{display:none!important}' +
    '.modes{overflow-x:auto;gap:2px!important;grid-auto-columns:minmax(44px,1fr)!important}' +
    '.se-q .qopts button{text-align:center;font-weight:700;font-size:1.05rem}' +
    '.se-q .qopts button.ok{border-color:#2fbf71;background:rgba(47,191,113,.18)}.se-q .qopts button.no{border-color:#d9534f;background:rgba(217,83,79,.14)}' +
    '.se-big{font:700 1.9rem/1.3 var(--fb,inherit);direction:ltr;text-align:center;margin:.3rem 0}.se-ar{text-align:center;color:var(--muted,#666);margin-bottom:.4rem}' +
    '.se-row{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap;margin:.5rem 0}' +
    '.se-mic{width:76px;height:76px;border-radius:50%;border:3px solid var(--gold,#ffc107);background:var(--panel,#fff);font-size:2rem;cursor:pointer;touch-action:manipulation}' +
    '.se-mic.on{background:#d9534f;border-color:#d9534f;animation:sePulse 1s ease-in-out infinite}' +
    '@keyframes sePulse{50%{transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.se-mic.on{animation:none}}' +
    '.se-heard{direction:ltr;text-align:center;font:700 1rem var(--fb,inherit);color:var(--muted,#666);min-height:1.4em}' +
    '.se-seg{display:flex;gap:6px;justify-content:center;margin:.2rem 0 .6rem}.se-seg button{border:1px solid var(--cardBd,#e9dfc8);background:var(--panel,#fff);color:var(--text,#222);border-radius:999px;padding:.35rem .9rem;font:700 .85rem var(--fb,inherit);cursor:pointer}' +
    '.se-seg button[aria-pressed="true"]{background:var(--gold,#ffc107);color:#222;border-color:var(--gold,#ffc107)}';
  document.head.appendChild(css);

  /* ---------- الأنشطة ---------- */
  function pickItems(ctx, n, filter) {
    var v = (ctx.items || []).filter(function (w) { return w && w.en && (!filter || filter(w)); });
    return ctx.shuffle(v).slice(0, n);
  }
  function result(root, ctx, pct, msg, again) {
    var got = pct >= 60 ? ctx.xp() : false;
    if (pct >= 60 && ctx.confetti) ctx.confetti(30);
    root.innerHTML = '<div class="card result"><span class="big">' + pct + '%</span><p>' + msg + (got ? ' +10 XP' : '') + '</p><div class="btns"></div></div>';
    root.querySelector('.btns').appendChild(ctx.nextBtn(T('أعِد المحاولة', 'Try again'), again));
  }

  /* استمع واختر / اكتب */
  function listenChoose(root, ctx) {
    var mode = 'choose', idx = 0, score = 0, list = [];
    function start() { list = pickItems(ctx, 8, function (w) { return w.en.length >= 3; }); idx = 0; score = 0; show(); }
    function seg() {
      return '<div class="se-seg"><button type="button" data-sm="choose" aria-pressed="' + (mode === 'choose') + '">' + T('اختر', 'Choose') + '</button>' +
        '<button type="button" data-sm="type" aria-pressed="' + (mode === 'type') + '">' + T('اكتب', 'Type') + '</button></div>';
    }
    function bindSeg() {
      root.querySelectorAll('[data-sm]').forEach(function (b) { b.addEventListener('click', function () { if (mode !== b.dataset.sm) { mode = b.dataset.sm; idx = 0; score = 0; show(); } }); });
    }
    function show() {
      if (list.length < 3) { root.innerHTML = '<div class="card empty">' + T('لا كلمات كافية لهذا النشاط.', 'Not enough words for this activity.') + '</div>'; return; }
      if (idx >= list.length) {
        var pct = Math.round(score / list.length * 100);
        result(root, ctx, pct, pct >= 80 ? T('أذن ممتازة! 🌟', 'Excellent ears! 🌟') : pct >= 50 ? T('جيّد، كرّر لتتحسّن 💪', 'Good — try again to improve 💪') : T('استمع أكثر ثم أعد المحاولة 🎧', 'Listen more and try again 🎧'), start);
        return;
      }
      var w = list[idx], first = true, tries = 0;
      var head = '<div class="card qbox se-q"><div class="qtop"><span>' + T('استمع ', 'Listen ') + '<bdi dir="ltr">' + (idx + 1) + ' / ' + list.length + '</bdi></span></div>' + seg() +
        '<div class="qhint">' + (mode === 'choose' ? T('استمع ثم اختر الإملاء الصحيح', 'Listen, then pick the correct spelling') : T('استمع ثم اكتب الكلمة', 'Listen, then type the word')) + '</div>' +
        '<div class="se-row"><button class="btn gold" type="button" id="sePlay">🔊 ' + T('استمع', 'Listen') + '</button></div>';
      var opts = [], ans = 0;
      if (mode === 'choose') {
        var dis = misspell(w.en).slice(0, 2), others = ctx.shuffle((ctx.items || []).filter(function (x) { return x.en.toLowerCase() !== w.en.toLowerCase(); }));
        for (var k = 0; dis.length < 3 && k < others.length; k++) if (dis.indexOf(others[k].en) < 0) dis.push(others[k].en);
        opts = ctx.shuffle([w.en].concat(dis.slice(0, 3)));
        ans = opts.indexOf(w.en);
        head += '<div class="qopts" dir="ltr">' + opts.map(function (x, k) { return '<button type="button" data-k="' + k + '">' + ctx.esc(x) + '</button>'; }).join('') + '</div>';
      } else {
        head += '<input class="field tin" id="seIn" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + T('اكتب هنا…', 'Type here…') + '" style="text-align:center">' +
          '<div class="btns"><button class="btn gold" type="button" id="seChk">' + T('تحقّق', 'Check') + '</button></div>';
      }
      root.innerHTML = head + '<div id="seFb"></div></div>';
      bindSeg(); S.refresh();
      var c = root.querySelector('.qbox'), fb = root.querySelector('#seFb');
      function play(r) { ctx.speak([[w.en, 'en']], null, r ? { rate: r } : undefined); }
      root.querySelector('#sePlay').addEventListener('click', function () { play(); });
      function ok() {
        if (first) score++; ctx.beep(true);
        fb.innerHTML = '<div class="cheer ok">' + (first ? T('صحيح! ', 'Correct! ') : T('أحسنت! ', 'Well done! ')) + '</div><div class="dfb"><bdi dir="ltr">' + ctx.esc(w.en) + '</bdi> = ' + ctx.esc(w.ar || '') + '</div>';
        c.querySelectorAll('[data-k],#seChk,#seIn').forEach(function (x) { x.disabled = true; });
        c.appendChild(ctx.nextBtn(idx + 1 < list.length ? T('التالي', 'Next') : T('النتيجة', 'Result'), function () { idx++; show(); }));
      }
      function bad() {
        ctx.beep(false);
        if (first && ctx.rec) ctx.rec({ q: 'Which is the correct spelling of “' + (w.ar || w.en) + '”?', o: opts.length ? opts : [w.en], a: opts.length ? ans : 0, why: w.en + ' = ' + (w.ar || '') });
        first = false;
      }
      if (mode === 'choose') {
        c.querySelectorAll('[data-k]').forEach(function (b) {
          b.addEventListener('click', function () {
            if (+b.dataset.k === ans) { b.classList.add('ok'); ok(); }
            else { b.classList.add('no'); b.disabled = true; bad(); fb.innerHTML = '<div class="cheer no">' + T('ليست هذه، استمع مرة أخرى 💪', 'Not this one — listen again 💪') + '</div>'; play(); }
          });
        });
      } else {
        var inp = root.querySelector('#seIn');
        function chk() {
          var v = norm(inp.value); if (!v) { if (cfg.toast) cfg.toast(T('اكتب ما سمعته أولاً', 'Type what you heard first')); return; }
          tries++;
          if (v === norm(w.en)) { ok(); return; }
          bad();
          if (tries >= 2) {
            fb.innerHTML = '<div class="cheer no">' + T('الكلمة الصحيحة:', 'The correct word:') + '</div><div class="dfb"><bdi dir="ltr">' + ctx.esc(w.en) + '</bdi></div>';
            c.querySelectorAll('#seChk,#seIn').forEach(function (x) { x.disabled = true; });
            c.appendChild(ctx.nextBtn(idx + 1 < list.length ? T('التالي', 'Next') : T('النتيجة', 'Result'), function () { idx++; show(); }));
          } else fb.innerHTML = '<div class="cheer no">' + T('حاول مرة أخرى 💪', 'Try again 💪') + '</div>';
        }
        root.querySelector('#seChk').addEventListener('click', chk);
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') chk(); });
      }
      setTimeout(function () { play(); }, 120);
    }
    start();
  }

  /* قلها بصوتك */
  function sayIt(root, ctx) {
    var list = [], idx = 0, pass = 0, tries = 0, micOff = false;
    function start() { list = pickItems(ctx, 8, function (w) { return w.en.split(' ').length <= 4; }); idx = 0; pass = 0; show(); }
    function show() {
      if (list.length < 2) { root.innerHTML = '<div class="card empty">' + T('لا كلمات كافية لهذا النشاط.', 'Not enough words for this activity.') + '</div>'; return; }
      if (idx >= list.length) {
        var pct = Math.round(pass / list.length * 100);
        result(root, ctx, pct, pct >= 80 ? T('نطقٌ رائع! 🌟', 'Great pronunciation! 🌟') : pct >= 50 ? T('جيّد، كرّر لتتحسّن 💪', 'Good — try again to improve 💪') : T('استمع للكلمات ثم أعد المحاولة 🎧', 'Listen to the words and try again 🎧'), start);
        return;
      }
      var w = list[idx]; tries = 0; var settled = false, handle = null;
      root.innerHTML = '<div class="card qbox se-q"><div class="qtop"><span>' + T('قلها بصوتك ', 'Say it ') + '<bdi dir="ltr">' + (idx + 1) + ' / ' + list.length + '</bdi></span></div>' +
        '<div class="se-big">' + ctx.esc(w.en) + '</div><div class="se-ar">' + ctx.esc(w.ar || '') + '</div>' +
        '<div class="se-row"><button class="btn" type="button" id="seHear">🔊 ' + T('استمع أولاً', 'Listen first') + '</button></div>' +
        '<div class="se-row"><button class="se-mic" type="button" id="seMic" aria-label="' + T('تحدّث', 'Speak') + '">🎤</button></div>' +
        '<div class="qhint" id="seHint">' + T('اضغط الميكروفون ثم قل الكلمة', 'Tap the microphone, then say the word') + '</div>' +
        '<div class="se-heard" id="seHeard"></div><div id="seFb"></div>' +
        '<div class="btns"><button class="btn" type="button" id="seSkip">' + T('تخطَّ', 'Skip') + '</button></div></div>';
      var mic = root.querySelector('#seMic'), fb = root.querySelector('#seFb'), heard = root.querySelector('#seHeard');
      function goNext() { if (handle) handle.stop(); idx++; show(); }
      root.querySelector('#seHear').addEventListener('click', function () { if (handle) handle.stop(); ctx.speak([[w.en, 'en']]); });
      root.querySelector('#seSkip').addEventListener('click', goNext);
      function settle(okk) {
        settled = true; mic.disabled = true;
        root.querySelector('#seSkip').remove();
        root.querySelector('.qbox').appendChild(ctx.nextBtn(idx + 1 < list.length ? T('التالي', 'Next') : T('النتيجة', 'Result'), goNext));
      }
      mic.addEventListener('click', function () {
        if (settled) return;
        if (mic.classList.contains('on')) { if (handle) handle.stop(); return; }
        mic.classList.add('on'); fb.innerHTML = ''; heard.textContent = T('أسمعك…', 'Listening…');
        handle = S.listen(function (err, alts) {
          mic.classList.remove('on');
          if (err) {
            heard.textContent = '';
            var m = err === 'not-allowed' || err === 'service-not-allowed' ? T('اسمح للمتصفّح باستخدام الميكروفون ثم حاول', 'Allow the microphone in your browser, then try again')
              : err === 'network' ? T('النطق بصوتك يحتاج إلى اتصال بالإنترنت', 'Speaking needs an internet connection')
              : err === 'audio-capture' ? T('لم أجد ميكروفوناً في جهازك', 'No microphone found')
              : T('لم أسمعك جيداً، قرّب الميكروفون وحاول مجدداً 🎤', 'I did not hear you — move closer and try again 🎤');
            fb.innerHTML = '<div class="cheer no">' + m + '</div>';
            return;
          }
          tries++;
          var sim = S.best_sim(w.en, alts);
          heard.innerHTML = T('سمعتُ: ', 'I heard: ') + '<bdi dir="ltr">' + ctx.esc(alts[0] || '') + '</bdi>';
          if (sim >= 0.8) {
            pass += tries === 1 ? 1 : 0.5; ctx.beep(true);
            fb.innerHTML = '<div class="cheer ok">' + (sim >= 0.95 ? T('نطقٌ ممتاز! 🌟', 'Excellent! 🌟') : T('جيّد جداً! 👏', 'Very good! 👏')) + '</div>';
            settle(true);
          } else if (sim >= 0.55 && tries < 3) {
            ctx.beep(false); fb.innerHTML = '<div class="cheer no">' + T('قريب جداً! استمع وحاول مرة أخرى 💪', 'So close! Listen and try again 💪') + '</div>';
          } else if (tries >= 3) {
            ctx.beep(false); fb.innerHTML = '<div class="cheer no">' + T('لا بأس، استمع إلى الكلمة وانتقل 🌱', 'No worries — listen to the word and move on 🌱') + '</div>';
            ctx.speak([[w.en, 'en']]); settle(false);
          } else {
            ctx.beep(false); fb.innerHTML = '<div class="cheer no">' + T('حاول مرة أخرى 💪', 'Try again 💪') + '</div>';
          }
        });
      });
    }
    start();
  }

  /*WDICT*/
  /* إملاء الكلمات: استمع واكتب، بتلميحات متدرّجة (المعنى ← اختيارات ← الحروف الأولى)، ثم إعادة للكلمات التي تعثّر بها الطالب */
  function wordDictation(root, ctx) {
    var base = [], round = 1, queue = [], idx = 0, firstClean = 0, struggled = {}, order = [], phase = 'choose', cidx = 0;
    var MAXR = 4;
    function start() {
      base = pickItems(ctx, 8, function (w) { return w.en.length >= 2 && w.en.length <= 18; });
      base.forEach(function (w) { w.chooseMiss = false; w.done = false; });
      round = 1; queue = []; idx = 0; cidx = 0; firstClean = 0; struggled = {}; order = []; phase = 'choose'; showChoose();
    }
    /* المرحلة ١ (صفحة مستقلّة): استمع واختر الإملاء الصحيح؛ ثم تُفتح مرحلة الكتابة في صفحة أخرى منعاً للنقل */
    function showChoose() {
      if (base.length < 3) { root.innerHTML = '<div class="card empty">' + T('لا كلمات كافية لهذا النشاط.', 'Not enough words for this activity.') + '</div>'; return; }
      if (cidx >= base.length) { interlude(); return; }
      var w = base[cidx], key = w.en.toLowerCase(), first = true;
      var dis = misspell(w.en).slice(0, 2), others = ctx.shuffle((ctx.items || []).filter(function (x) { return x.en.toLowerCase() !== key; }));
      for (var k = 0; dis.length < 3 && k < others.length; k++) if (dis.indexOf(others[k].en) < 0) dis.push(others[k].en);
      var os = ctx.shuffle([w.en].concat(dis.slice(0, 3))), ans = os.indexOf(w.en);
      root.innerHTML = '<div class="card qbox se-q"><div class="qtop"><span>1️⃣ ' + T('اختر الإملاء ', 'Choose the spelling ') + '<bdi dir="ltr">' + (cidx + 1) + ' / ' + base.length + '</bdi></span></div>' +
        '<div class="qhint">' + T('استمع ثم اختر الكلمة الصحيحة', 'Listen, then pick the correct spelling') + '</div>' +
        '<div class="se-row"><button class="btn gold" type="button" id="wcPlay">🔊 ' + T('استمع', 'Listen') + '</button><button class="btn" type="button" id="wcSlow">🐢 ' + T('أبطأ', 'Slower') + '</button></div>' +
        '<div class="qopts" dir="ltr">' + os.map(function (x, i) { return '<button type="button" data-k="' + i + '">' + ctx.esc(x) + '</button>'; }).join('') + '</div><div id="wcFb"></div></div>';
      S.refresh();
      var c = root.querySelector('.qbox'), fb = c.querySelector('#wcFb');
      function play(r) { ctx.speak([[w.en, 'en']], null, r ? { rate: r } : undefined); }
      c.querySelector('#wcPlay').addEventListener('click', function () { play(); });
      c.querySelector('#wcSlow').addEventListener('click', function () { play(.65); });
      c.querySelectorAll('[data-k]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (+b.dataset.k === ans) {
            b.classList.add('ok'); ctx.beep(true);
            c.querySelectorAll('[data-k]').forEach(function (x) { x.disabled = true; });
            fb.innerHTML = '<div class="cheer ok">' + (first ? T('صحيح! ', 'Correct! ') : T('أحسنت! ', 'Well done! ')) + '</div>';
            c.appendChild(ctx.nextBtn(cidx + 1 < base.length ? T('التالي', 'Next') : T('إلى مرحلة الكتابة ▸', 'On to writing ▸'), function () { cidx++; showChoose(); }));
          } else {
            b.classList.add('no'); b.disabled = true; ctx.beep(false);
            if (first) { w.chooseMiss = true; if (ctx.rec) ctx.rec({ q: 'Which is the correct spelling of “' + (w.ar || w.en) + '”?', o: os, a: ans, why: w.en + ' = ' + (w.ar || '') }); }
            first = false; fb.innerHTML = '<div class="cheer no">' + T('ليست هذه، استمع مرة أخرى 💪', 'Not this one — listen again 💪') + '</div>'; play();
          }
        });
      });
      setTimeout(function () { play(); }, 120);
    }
    function interlude() {
      var missed = base.filter(function (w) { return w.chooseMiss; }).length;
      root.innerHTML = '<div class="card result"><span class="big">✍️</span><p><b>' + T('أنهيتَ مرحلة الاختيار', 'Choosing stage complete') + '</b><br>' +
        T('الآن مرحلة الكتابة في صفحة جديدة: ستسمع الكلمات وتكتبها بنفسك. لن تظهر الاختيارات، وإن احتجت فلك تلميحات: المعنى ثم الحروف الأولى.', 'Now the writing stage on a new page: you will hear the words and type them yourself. No choices this time — you can ask for hints: the meaning, then the first letters.') +
        (missed ? '<br><small>' + T('ستتكرّر معك ' + missed + ' كلمات أخطأتَ في اختيارها.', missed + ' words you missed will be repeated.') + '</small>' : '') + '</p><div class="btns"></div></div>';
      root.querySelector('.btns').appendChild(ctx.nextBtn(T('ابدأ الكتابة ✍️', 'Start writing ✍️'), function () {
        phase = 'type'; queue = ctx.shuffle(base.slice()); idx = 0; round = 1;
        base.forEach(function (w) { if (w.chooseMiss) { var k = w.en.toLowerCase(); if (!struggled[k]) { struggled[k] = w; order.push(k); } } });
        show();
      }));
    }
    function mask(w, n) {                                   /* أوّل n حرفاً ظاهرة، والباقي شُرطات */
      var shown = 0, out = '';
      for (var i = 0; i < w.length; i++) {
        var ch = w.charAt(i);
        if (/[a-z0-9]/i.test(ch)) { out += (shown < n ? ch : '_') + ' '; shown++; } else out += (ch === ' ' ? '  ' : ch + ' ');
      }
      return out.trim();
    }
    function finish() {
      var pct = Math.round(firstClean / base.length * 100), hard = order.filter(function (k) { return struggled[k]; });
      var list = hard.length ? '<div class="card" style="margin:.6rem 0"><b>' + T('كلمات تعثّرتَ بها:', 'Words you struggled with:') + '</b><div dir="ltr" style="margin-top:.3rem">' +
        hard.map(function (k) { var w = struggled[k]; return '<div><bdi>' + ctx.esc(w.en) + '</bdi> — ' + ctx.esc(w.ar || '') + '</div>'; }).join('') + '</div></div>' : '';
      var msg = (pct >= 80 ? T('إملاء ممتاز! 🌟', 'Excellent spelling! 🌟') : pct >= 50 ? T('جيّد، وراجعتَ كلماتك الصعبة 💪', 'Good — and you reviewed your tricky words 💪') : T('كرّر النشاط لتتقن كلماتك 🔁', 'Do it again to master your words 🔁')) + list;
      result(root, ctx, pct, msg, start);
    }
    function nextRound() {
      var again = order.filter(function (k) { return struggled[k] && !struggled[k].done; }).map(function (k) { return struggled[k]; });
      if (!again.length || round >= MAXR) { finish(); return; }
      round++; queue = ctx.shuffle(again.slice()); idx = 0; show(true);
    }
    function show(retryBanner) {
      if (base.length < 3) { root.innerHTML = '<div class="card empty">' + T('لا كلمات كافية لهذا النشاط.', 'Not enough words for this activity.') + '</div>'; return; }
      if (idx >= queue.length) { nextRound(); return; }
      var w = queue[idx], key = w.en.toLowerCase(), wrong = 0, hint = 0, letters = 0, helped = false, locked = false;
      var head = '<div class="card qbox se-q"><div class="qtop"><span>' + (round > 1 ? '🔁 ' + T('إعادة ' + (round - 1), 'Retry ' + (round - 1)) : T('2️⃣ كتابة ', 'Writing ')) +
        ' <bdi dir="ltr">' + (idx + 1) + ' / ' + queue.length + '</bdi></span></div>' +
        (round > 1 && idx === 0 ? '<div class="qhint">' + T('نعيد الكلمات التي تعثّرتَ بها حتى تتقنها', 'Replaying the words you struggled with until you master them') + '</div>' : '') +
        '<div class="qhint">' + T('استمع ثم اكتب الكلمة. اطلب تلميحاً إن احتجت', 'Listen, then type the word. Ask for a hint if you need one') + '</div>' +
        '<div class="se-row"><button class="btn gold" type="button" id="wdPlay">🔊 ' + T('استمع', 'Listen') + '</button><button class="btn" type="button" id="wdSlow">🐢 ' + T('أبطأ', 'Slower') + '</button></div>' +
        '<div id="wdClue" class="se-ar" style="min-height:1.6em"></div><div id="wdOpts"></div>' +
        '<input class="field tin" id="wdIn" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + T('اكتب هنا…', 'Type here…') + '" style="text-align:center">' +
        '<div id="wdFb"></div><div class="btns"><button class="btn gold" type="button" id="wdChk">' + T('تحقّق', 'Check') + '</button><button class="btn" type="button" id="wdHint">💡 ' + T('تلميح', 'Hint') + '</button></div></div>';
      root.innerHTML = head; S.refresh();
      var c = root.querySelector('.qbox'), fb = c.querySelector('#wdFb'), clue = c.querySelector('#wdClue'), opts = c.querySelector('#wdOpts'),
          inp = c.querySelector('#wdIn'), hb = c.querySelector('#wdHint');
      function play(r) { ctx.speak([[w.en, 'en']], null, r ? { rate: r } : undefined); }
      c.querySelector('#wdPlay').addEventListener('click', function () { play(); });
      c.querySelector('#wdSlow').addEventListener('click', function () { play(.65); });
      function hintLabel() {
        hb.textContent = '💡 ' + (hint === 0 ? T('تلميح: المعنى', 'Hint: meaning') : letters === 0 ? T('تلميح: أوّل حرف', 'Hint: first letter') : T('حرف آخر', 'One more letter'));
      }
      hintLabel();
      function mark() { if (!struggled[key]) { struggled[key] = w; order.push(key); } }
      function solved() {
        locked = true; var clean = !helped && wrong === 0;
        if (round === 1 && clean && !w.chooseMiss) firstClean++;
        if (!clean || (round === 1 && w.chooseMiss)) mark();
        if (round > 1 && clean) w.done = true;               /* أتقنها بلا تلميح ولا خطأ في جولة الإعادة */
        ctx.beep(true);
        fb.innerHTML = '<div class="cheer ok">' + (clean ? T('صحيح من أوّل مرة! 🌟', 'Perfect first try! 🌟') : T('أحسنت! 👏', 'Well done! 👏')) + '</div><div class="dfb"><bdi dir="ltr">' + ctx.esc(w.en) + '</bdi> = ' + ctx.esc(w.ar || '') + '</div>';
        opts.innerHTML = ''; clue.textContent = ''; inp.disabled = true; c.querySelector('#wdChk').disabled = true; hb.disabled = true;
        c.appendChild(ctx.nextBtn(idx + 1 < queue.length ? T('التالي', 'Next') : T('التالي ▸', 'Next ▸'), function () { idx++; show(); }));
      }
      function bad() {
        ctx.beep(false); wrong++; mark();
        if (wrong === 1 && ctx.rec && round === 1) ctx.rec({ q: 'Spell the word that means “' + (w.ar || w.en) + '”', o: [w.en], a: 0, why: w.en + ' = ' + (w.ar || '') });
        if (wrong >= 4) {                                   /* لئلّا يعلق الطالب: تُكشف الكلمة بعد أربع محاولات خاطئة */
          locked = true; fb.innerHTML = '<div class="cheer no">' + T('الكلمة الصحيحة:', 'The correct word:') + '</div><div class="dfb"><bdi dir="ltr">' + ctx.esc(w.en) + '</bdi> = ' + ctx.esc(w.ar || '') + '</div>';
          play(); opts.innerHTML = ''; inp.disabled = true; c.querySelector('#wdChk').disabled = true; hb.disabled = true;
          c.appendChild(ctx.nextBtn(T('التالي', 'Next'), function () { idx++; show(); }));
        } else fb.innerHTML = '<div class="cheer no">' + T('حاول مرة أخرى 💪 — جرّب تلميحاً', 'Try again 💪 — try a hint') + '</div>';
      }
      function chk() {
        if (locked) return; var v = norm(inp.value);
        if (!v) { if (cfg.toast) cfg.toast(T('اكتب ما سمعته أولاً', 'Type what you heard first')); return; }
        if (v === norm(w.en)) solved(); else bad();
      }
      c.querySelector('#wdChk').addEventListener('click', chk);
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') chk(); });
      hb.addEventListener('click', function () {
        if (locked) return; helped = true; mark();
        if (hint === 0) { hint = 1; clue.innerHTML = '💡 ' + T('المعنى: ', 'Meaning: ') + '<b>' + ctx.esc(w.ar || '—') + '</b>'; }
        else {
          hint = 2; letters = Math.min(letters + 1, w.en.replace(/[^a-z0-9]/ig, '').length);
          clue.innerHTML = '💡 ' + T('المعنى: ', 'Meaning: ') + '<b>' + ctx.esc(w.ar || '—') + '</b><div class="se-big" dir="ltr" style="font-size:1.35rem;letter-spacing:.08em;white-space:nowrap;overflow-x:auto">' + ctx.esc(mask(w.en, letters)) + '</div>';
        }
        hintLabel(); inp.focus();
      });
      setTimeout(function () { play(); }, 120);
    }
    start();
  }

  S.activity = function (name, root, ctx) {
    if (name === 'wdict') wordDictation(root, ctx);
    else if (name === 'lch') listenChoose(root, ctx);
    else if (name === 'say') sayIt(root, ctx);
  };
})();
