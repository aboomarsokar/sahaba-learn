/* «هيا نصحّح أخطاءنا» لتطبيقات الإنجليزية (english/5 و8 و9 و10): دفتر الأخطاء + حلقة التصحيح + مراجعة اليوم.
   مكيَّفٌ من القالب المشترك (tools/pack8_app.html) لمحرّك Lexora: الأسئلة {q,o,a,why} وصواب/خطأ {tf,q} وترتيب/كتابة/توصيل.
   التخزين في prog.mist (دفتر الأخطاء لكلّ درس، والمفتاح "_g" لما عداه) وprog.rev (المراجعة المتباعدة +2 ثم +7 ثم +21 يوماً) وprog.fx (عدّاد ما صُحّح).
   يستدعيه التطبيق: EnMis.init({...}) ثم EnMis.rec(q) من runQs عند أوّل خطأ، وEnMis.count(lk) لقفل الشهادة.
   لا مكتبات ولا ملفات صوت: SVG بالكود وWebAudio عبر ما يوفّره التطبيق (beep/confetti مع الكتم من الإعدادات). */
(function () {
  'use strict';
  var C = null, fx = null, rv = null, TR = null;
  var AR = /[؀-ۿ]/;

  /* ---------- أدوات ---------- */
  function $(i) { return document.getElementById(i); }
  function esc(s) { return C ? C.esc(s) : String(s == null ? '' : s); }
  function dayNum() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); }
  function db() { var p = C.prog(); if (!p.mist) p.mist = {}; if (!p.rev) p.rev = []; return p; }
  function save() { C.saveProg(); }
  function typeOf(q) { return q.type || (q.tf != null ? 'tf' : 'mc'); }
  function qid(q) {
    return String(q.q || '') + '§' + typeOf(q) + '§' + (q.o ? q.o.join('|') : '') + (q.words ? q.words.join(' ') : '') + (q.pairs ? JSON.stringify(q.pairs) : '') + (q.tf != null ? q.tf : '');
  }
  function copyQ(q) {
    var o = {}; ['q', 'o', 'a', 'tf', 'why', 'lv', 'type', 'words', 'pairs'].forEach(function (k) { if (q[k] != null) o[k] = q[k]; }); return o;
  }
  function keyNow() {
    var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    var m = /^lesson=([^&]+)/.exec(h); if (m) return m[1];
    m = /^sheet=[^&]*&from=([^&]+)/.exec(h); if (m) return m[1];
    return '_g';
  }
  function shuf(a) { return C.shuffle(a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function lkTitle(lk) {
    if (lk === '_g') return 'أسئلة متفرّقة (اختبارات وتحدّيات)';
    var L = null; try { L = C.findLesson(lk); } catch (e) {}
    return L ? ('الوحدة ' + (L.unit || '') + ' — ' + (L.titleAr || L.title)) : lk;
  }
  function lkBack(lk) { return lk === '_g' ? 'mist' : 'lesson=' + lk; }

  /* ---------- الدفتر ---------- */
  function count(lk) { var l = (db().mist || {})[lk]; return l ? l.length : 0; }
  function countAll() { var n = 0, m = db().mist; for (var k in m) n += m[k].length; return n; }
  function due() { var d = dayNum(); return db().rev.filter(function (x) { return x.due <= d; }); }
  function addMist(lk, q) {
    var d = db(), L = d.mist[lk] || (d.mist[lk] = []), id = qid(q);
    if (!L.some(function (x) { return x.id === id; })) L.push({ id: id, q: copyQ(q) });
    d.rev = d.rev.filter(function (r) { return r.id !== id; });
  }
  function rec(q) { if (!C || !q) return; addMist(keyNow(), q); save(); }
  function fixed(lk, m) {
    var d = db(), id = qid(m);
    d.mist[lk] = (d.mist[lk] || []).filter(function (x) { return x.id !== id; });
    if (!d.mist[lk].length) delete d.mist[lk];
    d.rev = d.rev.filter(function (r) { return r.id !== id; });
    d.rev.push({ lk: lk, id: id, q: copyQ(m), due: dayNum() + 2, step: 0 });
    d.fx = (d.fx || 0) + 1; save();
  }
  function fixedCount() { return (C && C.prog().fx) || 0; }

  /* ---------- صورة الطالب (نفس رسم القالب المشترك، بحالاتٍ: wink / think / cheer) ---------- */
  function stu(m, s) {
    s = s || 110;
    var SK = '#f6c796', SD = '#b9733f', DK = '#2b2118', G = '#00a152', Y = '#ffc107', HR = '#3b2a20',
      eye = function (x, dx, dy) { return '<ellipse cx="' + x + '" cy="62" rx="4.4" ry="5.6" fill="' + DK + '"/><circle cx="' + (x + 1.6 + (dx || 0)) + '" cy="' + (60 + (dy || 0)) + '" r="1.7" fill="#fff"/>'; },
      smile = '<path d="M46 72 Q60 90 74 72 Z" fill="#8b2f2f" stroke="' + DK + '" stroke-width="2" stroke-linejoin="round"/><path d="M49 73 Q60 78 71 73 L70 72 L50 72Z" fill="#fff"/><ellipse cx="60" cy="82" rx="6" ry="3.2" fill="#ff8f8f"/>',
      ey = '', br = '', mo = smile, hand = '', ex = '';
    if (m === 'wink') {
      ey = eye(47) + '<path d="M67 64 Q73 55 79 64" stroke="' + DK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      br = '<path d="M41 53 Q47 49 53 53 M67 49 Q73 45 79 49" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      hand = '<g class="thb"><rect x="95" y="68" width="10" height="28" rx="5" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><rect x="86" y="88" width="27" height="24" rx="10" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M90 96 H108 M90 103 H108" stroke="' + SD + '" stroke-width="1.6" stroke-linecap="round"/></g>';
      ex = '<path d="M110 62 l4 -6 M114 72 l7 -2 M106 54 l1 -7" stroke="' + Y + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (m === 'think') {
      ey = eye(47, 1.2, -2) + eye(73, 1.2, -2);
      br = '<path d="M41 54 Q47 51 53 54" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M67 48 Q73 44 79 49" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      mo = '<path d="M52 79 Q60 74 68 79" stroke="' + DK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      hand = '<rect x="73" y="76" width="7" height="22" rx="3.5" fill="' + SK + '" stroke="' + SD + '" stroke-width="2" transform="rotate(-8 75 94)"/><ellipse cx="68" cy="97" rx="11" ry="8" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M60 92 H76 M60 97 H74" stroke="' + SD + '" stroke-width="1.5" stroke-linecap="round"/>';
      ex = '<circle cx="86" cy="36" r="2.6" fill="#fff" stroke="' + SD + '" stroke-width="1.5"/><circle cx="92" cy="28" r="3.6" fill="#fff" stroke="' + SD + '" stroke-width="1.5"/><ellipse cx="103" cy="14" rx="14" ry="11" fill="#fff" stroke="' + SD + '" stroke-width="2"/><text x="103" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="' + G + '" font-family="inherit">؟</text>';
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
      '<circle cx="37" cy="72" r="6" fill="#ff8f7a" opacity=".45"/><circle cx="83" cy="72" r="6" fill="#ff8f7a" opacity=".45"/>' + br + ey + mo + ex + hand + '</svg>';
  }

  /* ---------- نصوص السؤال والجواب ---------- */
  function ansText(m) {
    var ty = typeOf(m);
    if (ty === 'tf') return m.tf ? 'صح (True)' : 'خطأ (False)';
    if (ty === 'type') return [].concat(m.a)[0];
    if (ty === 'order') return m.words.join(' ');
    if (ty === 'match') return m.pairs.map(function (p) { return p[0] + ' = ' + p[1]; }).join(' · ');
    return m.o[m.a];
  }
  function qHtml(m, fill) {
    var ty = typeOf(m), s = esc(m.q || '');
    if (/___/.test(m.q || '')) return s.replace(/___/g, fill && (ty === 'mc' || ty === 'type') ? '<span class="mx-fill">' + esc(ansText(m)) + '</span>' : '<span class="blank"></span>');
    return s;
  }
  function speakText(m) {
    var ty = typeOf(m), q = m.q || '';
    if (ty === 'tf') return q;
    if (ty === 'order') return m.words.join(' ');
    if (ty === 'match') return '';
    var a = ansText(m);
    if (/___/.test(q)) return q.replace(/_{3,}/g, a);
    if (AR.test(a)) { var w = /["“]([^"”]+)["”]/.exec(q); return w ? w[1] : ''; }
    return AR.test(q) ? a : (q + ' ' + a);
  }
  function normS(s) { return String(s).toLowerCase().replace(/[’']/g, "'").replace(/[.,!?"]/g, '').replace(/\s+/g, ' ').trim(); }
  function trans(m) {   /* ترجمة عربية للجملة إن وُجدت في أمثلة المفردات */
    var ty = typeOf(m);
    if (ty === 'match' || ty === 'order' && false) return '';
    var s = speakText(m); if (!s || AR.test(s)) return '';
    if (!TR) {
      TR = {};
      try {
        var U = (window.LEXORA_DATA || {}).units || {};
        Object.keys(U).forEach(function (u) {
          (U[u].lessons || []).forEach(function (l) { (l.vocab || []).forEach(function (w) { if (w.ex && w.exAr) TR[normS(w.ex)] = w.exAr; }); });
        });
      } catch (e) {}
    }
    return TR[normS(s)] || '';
  }
  function sayBtn(t) {
    return t ? '<button class="sayb" type="button" data-mxsay="' + esc(t) + '" aria-label="استمع">🔊</button>' : '';
  }
  function bindSay(root) {
    root.querySelectorAll('[data-mxsay]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); C.speak(b.getAttribute('data-mxsay'), 'en'); });
    });
  }
  function fallbackHint(m) {
    var ty = typeOf(m);
    return ty === 'tf' ? 'اقرأ الجملة بتمهّل وقارنها بما في الدرس.' : ty === 'mc' && m.o && AR.test(m.o[m.a]) ? 'تذكّر معنى الكلمة من بطاقات المفردات.' : 'راجع هذه النقطة في قسم القواعد أو المفردات من الدرس.';
  }

  /* ---------- هيكل الشاشات ---------- */
  var CSS = '' +
    '.stu{display:block;margin:0 auto;overflow:visible;animation:mxB 2.6s ease-in-out infinite;transform-origin:50% 100%}' +
    '.stu .thb{animation:mxT 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes mxB{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
    '@keyframes mxT{0%,100%{transform:rotate(0)}50%{transform:rotate(-9deg) translateY(-2px)}}' +
    '.mx-l{display:flex;align-items:center;gap:10px;margin-bottom:10px}' +
    '.mx-bub{flex:1;background:#fff6dc;color:#0a5230;border:2px solid #ffc107;border-radius:18px;padding:10px 14px;font-weight:700;line-height:1.7}' +
    '.mx-ans{background:#e5f6ec;color:#0a5230;border:2px solid #00a152;border-radius:16px;padding:10px 14px;margin:10px 0;display:flex;align-items:center;gap:10px;flex-wrap:wrap}' +
    '.mx-ans small{display:block;width:100%;opacity:.8}.mx-ans b{flex:1;font-size:1.15rem;line-height:1.6;min-width:0;overflow-wrap:anywhere}' +
    '.mx-fill{background:#e5f6ec;color:#0a5230;border-radius:8px;padding:0 8px;font-weight:700;box-shadow:inset 0 -3px 0 #00a152}' +
    '.mx-w{color:#d84315;font-weight:700;margin:6px 0}.mx-tr{margin:6px 0;color:var(--muted);line-height:1.8}' +
    '.mx-kk{display:inline-block;background:#fff6dc;color:#0a5230;border:2px solid #ffc107;border-radius:999px;padding:.15rem .8rem;font-weight:700;font-size:.85rem;margin-bottom:8px}' +
    '.mx-prog{height:10px;border-radius:99px;background:var(--cardBd);overflow:hidden}.mx-prog i{display:block;height:100%;background:linear-gradient(90deg,#00a152,#ffc107);border-radius:99px;transition:width .4s}' +
    '.mx-pre{box-shadow:0 0 0 4px rgba(0,161,82,.25);animation:mxP 1.2s ease-in-out infinite}@keyframes mxP{50%{box-shadow:0 0 0 9px rgba(0,161,82,.08)}}' +
    '.mx-ok{display:flex;align-items:center;gap:10px;margin:10px 0;background:#e5f6ec;color:#0a5230;border:2px solid #00a152;border-radius:16px;padding:8px 12px;font-weight:700}' +
    '.mx-bad{margin:10px 0;background:#fff6dc;color:#0a5230;border:2px solid #ffc107;border-radius:16px;padding:10px 14px;font-weight:700;line-height:1.7}' +
    '.mx-fxc{background:#fff6dc;color:#0a5230;border:2px solid #ffc107;border-radius:20px;padding:14px 12px;margin:12px 0;text-align:center}' +
    '.mx-fxc h3{margin:6px 0 4px;font-size:1.1rem;line-height:1.7}.mx-fxc p{margin:0 0 8px;opacity:.85}' +
    '.mx-fxc .btn{margin:0 auto}' +
    '.mx-row{display:flex;align-items:center;gap:12px;width:100%;text-align:start;cursor:pointer;border:2px solid #ffc107}.mx-row>span:first-child{font-size:1.7rem}.mx-row b{display:block}.mx-row small{color:var(--muted)}' +
    '.mx-row.rv{border-color:#00a152}' +
    '.mx-res{text-align:center}.mx-res h2{margin:6px 0;font-family:var(--fh)}.mx-stat{display:flex;gap:10px;justify-content:center;margin:10px 0}.mx-stat div{background:var(--card);border:1px solid var(--cardBd);border-radius:14px;padding:8px 18px;text-align:center}.mx-stat b{display:block;font-size:1.3rem;color:#00a152}' +
    '@media (prefers-reduced-motion:reduce){.stu,.stu .thb,.mx-pre{animation:none}}';

  function mk(name, titleId) {
    var m = document.createElement('main');
    m.className = 'page'; m.id = 'mx-' + name; m.setAttribute('data-screen', name); m.hidden = true;
    m.innerHTML = '<div class="topbar"><button class="icon-btn" type="button" data-mxback aria-label="رجوع"><svg><use href="#i-back"/></svg></button><h2 id="mx-t-' + name + '"></h2><span style="width:46px"></span></div><div class="wrap" id="mx-b-' + name + '"></div>';
    document.body.appendChild(m);
    m.querySelector('[data-mxback]').addEventListener('click', function () {
      if (name === 'fix') { C.go(fx ? fx.back : 'mist'); fx = null; } else if (name === 'review') { rv = null; C.go('home'); } else C.go('home');
    });
    return m;
  }
  function body(name, title) { $('mx-t-' + name).textContent = title; var b = $('mx-b-' + name); b.innerHTML = ''; window.scrollTo(0, 0); return b; }
  function btn(label, fn, cls) {
    var b = document.createElement('button'); b.type = 'button'; b.className = cls || 'btn gold next'; b.innerHTML = '<span>' + label + '</span>'; b.addEventListener('click', fn); return b;
  }
  function cheerFx(big) { try { C.beep(true); C.confetti(big ? 40 : 14); } catch (e) {} }

  /* ---------- السؤال (محاولة) ---------- */
  /* mode: 'fix' أو 'review'. t: رقم المحاولة 0..2. onAns(ok,chosen) وقت الجواب، وonNext() عند «التالي». */
  function ask(box, m, t, mode, it, onAns, onNext) {
    var ty = typeOf(m);
    if (ty !== 'mc' && ty !== 'tf') return askSpecial(box, m, t, mode, onAns, onNext);
    var opts, label;
    if (ty === 'tf') {
      opts = [{ s: 'صح ✔  True', ok: !!m.tf }, { s: 'خطأ ✖  False', ok: !m.tf }];
      if (t === 2) opts = opts.filter(function (x) { return x.ok; });
    } else {
      opts = m.o.map(function (x, k) { return { s: x, ok: k === m.a }; });
      var ans = opts.filter(function (x) { return x.ok; })[0];
      if (t === 1) {
        var wr = opts.filter(function (x) { return !x.ok; }), w = it && it.w && wr.filter(function (x) { return x.s === it.w; })[0];
        opts = [ans, w || pick(wr)];
      } else if (t === 2) opts = [ans];
      opts = shuf(opts);
    }
    if (mode === 'fix') label = t === 0 ? (ty === 'tf' ? 'صح أم خطأ؟' : 'كلّ الخيارات (' + arNum(opts.length) + ')') : t === 1 ? (ty === 'tf' ? 'مع تلميح' : 'خياران فقط') : 'الجواب أمامك';
    var arO = opts.some(function (x) { return AR.test(x.s); });
    var h = (mode === 'fix' ? '<span class="mx-kk">🎯 المحاولة ' + arNum(t + 1) + ' من ٣ — ' + label + '</span>' : '<span class="mx-kk">🔁 مراجعة متباعدة</span>') +
      '<div class="card qbox"><div class="qtext" dir="auto">' + qHtml(m, false) + '</div>' +
      (t === 1 && ty === 'tf' ? '<div class="why">💡 ' + esc(m.why || fallbackHint(m)) + '</div>' : '') +
      (t === 2 ? '<div class="why">👇 الجواب الصحيح ظاهر أمامك، اضغط عليه</div>' : '') +
      '<div class="qopts">' + opts.map(function (x, k) { return '<button type="button" data-k="' + k + '" class="' + (arO ? 'ar' : '') + (t === 2 ? ' mx-pre' : '') + '">' + esc(x.s) + '</button>'; }).join('') + '</div>' +
      '<div class="mx-fb" id="mxfb"></div></div>';
    box.innerHTML = h;
    var locked = false, bs = box.querySelectorAll('[data-k]');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        if (locked) return; locked = true;
        var k = +b.dataset.k, ok = opts[k].ok, fb = box.querySelector('#mxfb');
        bs.forEach(function (x, j) { x.disabled = true; x.classList.remove('mx-pre'); if (opts[j].ok) x.classList.add('ok'); else if (j === k) x.classList.add('no'); });
        onAns(ok, opts[k].s);
        if (ok) {
          cheerFx(false);
          fb.innerHTML = '<div class="mx-ok">' + stu('wink', 64) + '<span>' + pick(['أحسنت! 👍', 'ممتاز، فهمتها! 🌟', 'يا بطل! 💪', 'صحيح! أنت تتقدّم 🚀']) + '</span></div>';
          fb.appendChild(btn(mode === 'fix' ? (it && it.last ? 'إنهاء ✓' : 'التالي ←') : 'التالي ←', onNext));
        } else {
          try { C.beep(false); } catch (e) {}
          if (mode === 'fix') {
            fb.innerHTML = '<div class="mx-bad">لا بأس، الخطأ أوّل طريق الإتقان 💪</div>';
            fb.appendChild(btn('نتعلّم من الخطأ ←', onNext));
          } else {
            fb.innerHTML = '<div class="mx-bad">💡 ' + esc(m.why || ('الجواب الصحيح: «' + ansText(m) + '»')) + '<br><small>أُعيد هذا السؤال إلى دفتر أخطائك لنصحّحه معاً.</small></div>';
            fb.appendChild(btn('التالي ←', onNext));
          }
        }
      });
    });
  }
  function askSpecial(box, m, t, mode, onAns, onNext) {
    var ty = typeOf(m), q = copyQ(m), tip = '';
    if (t === 1) {
      if (ty === 'order') tip = ' — تلميح: تبدأ الجملة بـ «' + m.words[0] + '»';
      else if (ty === 'type') { var a0 = [].concat(m.a)[0]; tip = ' — تلميح: تبدأ الإجابة بالحرف «' + a0.charAt(0) + '» (' + a0.length + ' حرفاً)'; }
      else if (ty === 'match') tip = ' — تلميح: ابدأ بـ «' + m.pairs[0][0] + '» = ' + m.pairs[0][1];
    } else if (t === 2) tip = ' — ✅ الجواب: ' + ansText(m);
    var base = q.q || (ty === 'order' ? 'رتّب الكلمات لتكوّن جملة صحيحة' : ty === 'match' ? 'صِل كلّ كلمة بمعناها' : '');
    if (ty === 'order' || ty === 'match') q.q = base + tip; else q.q = (q.q || '') + tip;
    var lab = mode === 'fix' ? '<span class="mx-kk">🎯 المحاولة ' + arNum(t + 1) + ' من ٣ — ' + (t === 0 ? 'بلا مساعدة' : t === 1 ? 'مع تلميح' : 'الجواب أمامك') + '</span>' : '<span class="mx-kk">🔁 مراجعة متباعدة</span>';
    box.innerHTML = lab + '<div id="mxrun"></div>';
    C.runQs(box.querySelector('#mxrun'), [q], { retry: t === 2, noRec: true }, function (sc) {
      var ok = t === 2 || sc === 1;
      onAns(ok, '');
      if (!ok) { onNext(); return; }
      cheerFx(false);
      box.innerHTML = '<div class="mx-ok">' + stu('wink', 64) + '<span>' + pick(['أحسنت! 👍', 'ممتاز، فهمتها! 🌟', 'يا بطل! 💪']) + '</span></div>';
      box.appendChild(btn('التالي ←', onNext));
    });
  }

  /* ---------- حلقة التصحيح #fix=<lk> ---------- */
  function startFix(lk) {
    var L = (db().mist[lk] || []).slice();
    if (!L.length) { fx = null; return false; }
    fx = { lk: lk, back: lkBack(lk), total: L.length, done: 0, gain: 0, st: 'learn', why: false, q: shuf(L).map(function (x) { return { m: x.q, t: 0, w: null, seen: 0 }; }) };
    return true;
  }
  function fxRender() {
    if (!fx) { C.go('mist'); return; }
    var f = fx, it = f.q[0];
    if (!it) { fxEnd(); return; }
    it.last = f.q.length === 1;
    var b = body('fix', 'نصحّح أخطاءنا');
    b.innerHTML = '<div class="mx-prog"><i style="width:' + Math.round(f.done * 100 / f.total) + '%"></i></div><small style="color:var(--muted)">صحّحنا ' + arNum(f.done) + ' من ' + arNum(f.total) + '</small><div id="mxbox"></div>';
    var box = b.querySelector('#mxbox');
    if (f.st === 'learn') return fxLearn(box, f, it);
    ask(box, it.m, it.t, 'fix', it,
      function (ok, w) { if (ok) { fixed(f.lk, it.m); f.gain++; } else { it.w = w || it.w; it.t = Math.min(2, it.t + 1); } },
      function () {
        if (it.okd === undefined && f.q[0] === it) { /* تقدّم */ }
        if (isFixed(f.lk, it.m)) { f.q.shift(); f.done++; var n = f.q[0]; f.st = n && !n.seen ? 'learn' : 'ask'; f.why = false; }
        else { f.st = 'learn'; f.why = true; }
        fxRender();
      });
  }
  function isFixed(lk, m) { var id = qid(m); return !(db().mist[lk] || []).some(function (x) { return x.id === id; }); }
  function fxLearn(box, f, it) {
    var m = it.m, ty = typeOf(m), tr = trans(m), say = speakText(m);
    box.innerHTML = '<div class="mx-l">' + stu('think', 92) + '<div class="mx-bub">' + (f.why ? 'لنفهم معاً لماذا لا يصلح اختيارك 🤔' : 'لنتعلّم الصواب أولاً 🎓') + '</div></div>' +
      '<div class="card"><div class="qtext" dir="auto">' + (ty === 'order' || ty === 'match' ? esc(m.q || (ty === 'order' ? 'رتّب الكلمات لتكوّن جملة صحيحة' : 'صِل كلّ كلمة بمعناها')) : qHtml(m, true)) + '</div>' +
      (f.why && it.w ? '<div class="mx-w">اخترتَ: «' + esc(it.w) + '»</div>' : '') +
      '<div class="mx-ans"><small>✅ الجواب الصحيح</small><b dir="auto">' + esc(ansText(m)) + '</b>' + sayBtn(say) + '</div>' +
      (tr ? '<div class="mx-tr">🌐 ' + esc(tr) + '</div>' : '') +
      '<div class="why">💡 ' + esc(m.why || fallbackHint(m)) + (f.why ? '<br>ركّز على الجواب المظلَّل ثم جرّبني من جديد.' : '') + '</div></div>';
    bindSay(box);
    box.appendChild(btn('فهمت، جرّبني! 💪', function () {
      it.seen = 1;
      if (f.why) { f.q.shift(); f.q.splice(Math.min(1, f.q.length), 0, it); f.why = false; }   /* يُعاد بعد سؤالٍ آخر */
      var n = f.q[0]; f.st = n && n.seen ? 'ask' : 'learn'; fxRender();
    }));
  }
  function fxEnd() {
    var f = fx, d = C.prog(), r = f.lk !== '_g' && d.lessons && d.lessons[f.lk], certOpen = r && r.st && r.st[4] && !r.done && !count(f.lk);
    var xp = f.gain * 2; if (xp) C.addXP(xp);
    var b = body('fix', 'أحسنت!');
    b.innerHTML = '<div class="mx-res">' + stu('wink', 140) + '<h2>أحسنت! صحّحتَ كل أخطائك</h2><p style="color:var(--muted)">أتقنتَ ' + arNum(f.total) + (f.total === 1 ? ' سؤالاً' : ' أسئلة') + ' كنتَ تخطئ فيها، وستعود إليك في «مراجعة اليوم» لتثبت 🔁</p>' +
      '<div class="mx-stat"><div><b>' + arNum(f.total) + '</b>صُحّح</div><div><b>+' + arNum(xp) + '</b>XP</div></div></div>' +
      (certOpen ? '<div class="mx-fxc"><h3>🏆 شهادة الدرس جاهزة الآن!</h3><p>أتممتَ تصحيح أخطاء هذا الدرس.</p></div>' : '');
    var lk = f.lk, back = f.back, more = countAll();
    if (certOpen) b.appendChild(btn('🏆 استلم شهادتك', function () { fx = null; C.go('lesson=' + lk + '&s=5'); }));
    b.appendChild(btn(lk === '_g' ? 'العودة' : 'العودة إلى الدرس', function () { fx = null; C.go(back); }, certOpen ? 'btn' : 'btn gold next'));
    if (more) b.appendChild(btn('📒 دفتر أخطائي (' + arNum(more) + ')', function () { fx = null; C.go('mist'); }, 'btn'));
    cheerFx(true); fx = null;
  }

  /* ---------- دفتر أخطائي #mist ---------- */
  function mistPage() {
    var ks = Object.keys(db().mist), dn = due().length, n = countAll(), b = body('mist', 'دفتر أخطائي');
    var h = (dn ? '<button type="button" class="card mx-row rv" data-mxrv><span>🔁</span><span><b>مراجعة اليوم (' + arNum(dn) + ')</b><small>أسئلة صحّحتَها من قبل، ثبّتها الآن</small></span></button>' : '') +
      (n ? ks.map(function (k) { var c = count(k); return '<button type="button" class="card mx-row" data-mxk="' + esc(k) + '"><span>🛠️</span><span><b>' + esc(lkTitle(k)) + '</b><small>' + arNum(c) + (c === 1 ? ' خطأ ينتظر التصحيح' : ' أخطاء تنتظر التصحيح') + '</small></span></button>'; }).join('')
        : '<div class="card mx-res">' + stu('wink', 120) + '<h2>دفترك نظيف!</h2><p style="color:var(--muted)">لا أخطاء معلّقة. أنت بطل 👍</p></div>') +
      '<div class="card" style="text-align:center"><small style="color:var(--muted)">أخطاء صحّحتَها حتى الآن</small><br><b style="font-size:1.5rem;color:#00a152">' + arNum(fixedCount()) + '</b></div>';
    b.innerHTML = h;
    b.querySelectorAll('[data-mxk]').forEach(function (x) { x.addEventListener('click', function () { C.go('fix=' + x.getAttribute('data-mxk')); }); });
    var r = b.querySelector('[data-mxrv]'); if (r) r.addEventListener('click', function () { rv = null; C.go('review'); });
  }

  /* ---------- مراجعة اليوم #review ---------- */
  function reviewRender() {
    if (!rv) {
      var d = due().slice(0, 10);
      if (!d.length) { C.go('mist'); return; }
      rv = { q: shuf(d), i: 0, ok: 0, bad: 0, gain: 0 };
    }
    var r = rv, e = r.q[r.i];
    if (!e) { reviewEnd(); return; }
    var b = body('review', 'مراجعة اليوم');
    b.innerHTML = '<div class="mx-prog"><i style="width:' + Math.round(r.i * 100 / r.q.length) + '%"></i></div><small style="color:var(--muted)">' + arNum(r.i + 1) + ' / ' + arNum(r.q.length) + '</small><div id="mxbox"></div>';
    ask(b.querySelector('#mxbox'), e.q, 0, 'review', null,
      function (ok) {
        var d = db(); d.rev = d.rev.filter(function (x) { return x.id !== e.id; });
        if (ok) { r.ok++; r.gain += 2; if (e.step < 2) d.rev.push({ lk: e.lk, id: e.id, q: e.q, due: dayNum() + [7, 21][e.step], step: e.step + 1 }); }
        else { r.bad++; addMist(e.lk, e.q); }
        save();
      },
      function () { r.i++; reviewRender(); });
  }
  function reviewEnd() {
    var r = rv, all = r.ok === r.q.length; rv = null;
    if (r.gain) C.addXP(r.gain);
    var b = body('review', 'مراجعة اليوم');
    b.innerHTML = '<div class="mx-res">' + stu(r.ok >= r.bad ? 'wink' : 'cheer', 130) + '<h2>' + (all ? 'ذاكرة قوية! كلّها صحيحة' : 'أحسنت، أكملتَ المراجعة') + '</h2>' +
      '<div class="mx-stat"><div><b>' + arNum(r.ok) + ' / ' + arNum(r.q.length) + '</b>الصحيح</div><div><b>+' + arNum(r.gain) + '</b>XP</div></div>' +
      (r.bad ? '<div class="mx-bad">أُعيد ' + arNum(r.bad) + (r.bad === 1 ? ' سؤال' : ' أسئلة') + ' إلى دفتر أخطائك لنصحّحها معاً 🛠️</div>' : '') + '</div>';
    if (r.bad) b.appendChild(btn('📒 دفتر أخطائي', function () { C.go('mist'); }));
    b.appendChild(btn('الرئيسية', function () { C.go('home'); }, 'btn'));
    if (r.ok >= r.bad) cheerFx(all);
  }

  /* ---------- بطاقات تُحقن في الواجهات ---------- */
  function card(lk, why) {   /* بطاقة «هيا نصحّح أخطاءنا» داخل شاشة الدرس/نتيجة ورقة العمل */
    var n = count(lk), d = document.createElement('div');
    if (!n) return d;
    d.className = 'mx-fxc';
    d.innerHTML = stu('cheer', 104) + '<h3>هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪</h3><p>' + (why || 'نتعلّم من كلّ خطأ فنصير أقوى.') + '</p>';
    d.appendChild(btn('ابدأ التصحيح (' + arNum(n) + ')', function () { C.go('fix=' + lk); }));
    return d;
  }
  function homeHtml() {
    var n = countAll(), dn = due().length, h = '';
    if (dn) h += '<button type="button" class="card mx-row rv" data-mxgo="review"><span>🔁</span><span><b>مراجعة اليوم (' + arNum(dn) + ')</b><small>ثبّت ما صحّحتَه من أخطاء</small></span></button>';
    if (n) h += '<button type="button" class="card mx-row" data-mxgo="mist"><span>🛠️</span><span><b>لديك ' + arNum(n) + (n === 1 ? ' خطأ' : ' أخطاء') + ' للتصحيح</b><small>دفتر أخطائي ←</small></span></button>';
    return h;
  }

  /* ---------- التهيئة ---------- */
  function init(ctx) {
    if (C) return; C = ctx;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    mk('fix'); mk('mist'); mk('review');
    var R = C.renders;
    R.fix = function (lk) {
      if (!fx || fx.lk !== lk) { if (!startFix(lk)) { C.go(lkBack(lk) === 'mist' ? 'mist' : lkBack(lk)); return; } }
      fxRender();
    };
    R.mist = mistPage;
    R.review = function () { reviewRender(); };
    var oh = R.home;
    R.home = function () {
      var r = oh.apply(this, arguments), w = document.querySelector('#home .wrap'), box = $('mxHome');
      if (w && !box) { box = document.createElement('div'); box.id = 'mxHome'; box.style.cssText = 'display:flex;flex-direction:column;gap:.7rem'; var sq = w.querySelector('.squares'); if (sq && sq.nextSibling) w.insertBefore(box, sq.nextSibling); else w.appendChild(box); }
      if (box) {
        box.innerHTML = homeHtml();
        box.querySelectorAll('[data-mxgo]').forEach(function (x) { x.addEventListener('click', function () { rv = null; C.go(x.getAttribute('data-mxgo')); }); });
      }
      return r;
    };
    /* بند في القائمة الجانبية */
    var anchor = document.querySelector('.menu-item[data-go="streak"]') || document.querySelector('.menu-item[data-go="achieve"]');
    if (anchor) {
      var mi = document.createElement('button'); mi.type = 'button'; mi.className = 'menu-item'; mi.innerHTML = '<svg><use href="#i-edit"/></svg><span>دفتر أخطائي 📒</span>';
      mi.addEventListener('click', function () { C.go('mist'); }); anchor.parentNode.insertBefore(mi, anchor.nextSibling);
    }
  }

  window.EnMis = { init: init, rec: rec, count: count, countAll: countAll, card: card, fixed: fixedCount, due: function () { return C ? due().length : 0; }, stu: stu };
})();
