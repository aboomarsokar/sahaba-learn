/* أنشطة تفاعلية للغة الإنجليزية (الخامس والثامن والتاسع والعاشر — Lexora).
   تُبنى كلّها تلقائياً من محتوى الدرس نفسه (مفرداته وجمل أمثلته وقواعده وتمارينه)؛ لا نصوص من خارجه.
   الاستعمال:  EnActivities.open(lesson, {T, addXP, beep, toast, confetti, key})
              EnActivities.count(lesson) ← عدد الأنشطة المتاحة لهذا الدرس
   الأنشطة: ملء الفراغ من بنك كلمات · ترتيب جملة · وصل · بطاقات ذاكرة · تصنيف بالسحب · صحّح الخطأ.
   (الاستماع والنطق يُتجاوزان: الصوت متوقّف في هذه التطبيقات.)
   السحب بـPointer Events (فأرة ولمس) مع بديلٍ بالضغط؛ يعمل على 360px ويحترم prefers-reduced-motion. */
(function () {
  'use strict';
  var XP = 5;

  /* ---------- أدوات ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plain(s) { return String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(); }
  function isEn(s) { return !/[؀-ۿ]/.test(s); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().replace(/[.,!?;:"“”]/g, '').trim(); }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* كلّ أسئلة الدرس (القواعد + الإتقان + ورقة الوحدة) */
  function allQs(L) {
    var q = [];
    (L.rules || []).forEach(function (r) { (r.questions || []).forEach(function (x) { q.push(x); }); });
    (L.mastery || []).forEach(function (x) { q.push(x); });
    try {
      var ws = (window.LEXORA_PRACTICE || {}).worksheets || {}, w = ws[L.unit];
      if (w) (w.sections || []).forEach(function (s) { (s.questions || []).forEach(function (x) { q.push(x); }); });
    } catch (e) { /* لا ورقة */ }
    return q;
  }
  function isMcq(x) { return x && !x.type && !x.tf && x.o && x.o.length >= 2 && x.a != null && typeof x.q === 'string'; }
  function ovr(L, w) { return (window.LEXORA_HL || {})[L.id + '|' + w.en] || {}; }
  /* العبارة التي تمثّل الكلمة داخل جملة مثالها (كما يفعل التطبيق عند التلوين) */
  function phraseIn(L, w) {
    var ex = w.ex || '', o = ovr(L, w);
    if (!ex) return null;
    if (o.e && ex.indexOf(o.e) > -1) return o.e;
    var base = w.en.length > 4 ? w.en.slice(0, -1) : w.en;
    var m = new RegExp('\\b(' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*)', 'i').exec(ex);
    return m ? m[1] : null;
  }

  /* ---------- بناء بيانات كلّ نشاط ---------- */
  function dataCloze(L) {
    var voc = [], rul = [], seen = {};
    (L.vocab || []).forEach(function (w) {
      var ph = phraseIn(L, w);
      if (!ph || !w.ex || w.ex.split(ph).length !== 2 || w.ex.split(/\s+/).length < 4) return;
      voc.push({ text: w.ex.replace(ph, '___'), ans: ph, clue: w.exAr || '', why: w.en + ' = ' + w.ar, wrong: [] });
    });
    allQs(L).forEach(function (x) {
      if (!isMcq(x) || !isEn(x.q) || x.q.split('___').length !== 2 || seen[x.q]) return;
      var ans = String(x.o[x.a]); if (ans.split(/\s+/).length > 3) return;
      seen[x.q] = 1;
      rul.push({ text: x.q, ans: ans, clue: '', why: x.why || '', wrong: x.o.filter(function (_, i) { return i !== x.a; }).map(String) });
    });
    var items = pick(voc, 3).concat(pick(rul, 3));
    if (items.length < 6) { var more = shuffle(voc.concat(rul)).filter(function (i) { return items.indexOf(i) < 0; }); items = items.concat(more.slice(0, 6 - items.length)); }
    if (items.length < 3) return null;
    var bank = items.map(function (i) { return i.ans; }), have = {};
    bank.forEach(function (b) { have[norm(b)] = 1; });
    var dis = [];
    items.forEach(function (i) { i.wrong.forEach(function (w) { if (!have[norm(w)] && dis.indexOf(w) < 0) dis.push(w); }); });
    bank = bank.concat(pick(dis, 2));
    return { items: shuffle(items), bank: shuffle(bank) };
  }

  function dataOrder(L) {
    var out = [], seen = {};
    function add(words, clue) {
      if (words.length < 4 || words.length > 12) return;
      var k = words.join(' ').toLowerCase(); if (seen[k]) return; seen[k] = 1;
      out.push({ words: words, clue: clue || '' });
    }
    allQs(L).forEach(function (x) {
      if (x.type === 'order' && x.words) {
        var m = /[«"“]([^»"”]+)[»"”]/.exec(x.q || '');
        add(x.words.map(String), m ? m[1] : '');
      }
    });
    var first = out.length;
    (L.vocab || []).forEach(function (w) { if (w.ex && isEn(w.ex)) add(plain(w.ex).split(' '), w.exAr || ''); });
    (L.rules || []).forEach(function (r) { (r.examples || []).forEach(function (e) { var s = plain(e.en); if (isEn(s)) add(s.split(' '), ''); }); });
    if (out.length < 3) return null;
    return { items: pick(out.slice(0, first), 3).concat(pick(out.slice(first), 5)).slice(0, 5) };
  }

  function dataMatch(L) {
    var rounds = [], vocab = L.vocab || [], i;
    var mean = vocab.filter(function (w) { return w.en && w.ar; }).map(function (w) { return [w.en, w.ar]; });
    allQs(L).forEach(function (x) { if (x.type === 'match' && x.pairs) x.pairs.forEach(function (p) { if (isEn(p[0]) && !isEn(p[1])) mean.push([p[0], p[1]]); }); });
    var u = {}; mean = mean.filter(function (p) { var k = p[0].toLowerCase(); if (u[k]) return false; u[k] = 1; return true; });
    var seenAr = {}; mean = mean.filter(function (p) { if (seenAr[p[1]]) return false; seenAr[p[1]] = 1; return true; });
    if (mean.length >= 3) rounds.push({ t: 'الكلمة ومعناها', te: 'Word and meaning', pairs: pick(mean, 6), rtl: true });
    /* الإيموجي: يُقبل ما لا يتكرّر في الدرس فقط */
    var cnt = {}; vocab.forEach(function (w) { if (w.em) cnt[w.em] = (cnt[w.em] || 0) + 1; });
    var em = vocab.filter(function (w) { return w.em && cnt[w.em] === 1 && w.en.split(' ').length <= 3; }).map(function (w) { return [w.en, w.em]; });
    if (em.length >= 4) rounds.push({ t: 'الكلمة وصورتها', te: 'Word and picture', pairs: pick(em, 5), emoji: true });
    /* الأضداد من أسئلة الدرس نفسها */
    var opp = [], os = {};
    allQs(L).forEach(function (x) {
      var m = /opposite of\s*['"“‘]?\s*([A-Za-z][A-Za-z' -]*?)\s*['"”’]?(?:\s*\([^)]*\))?\s*(?:is|=|:)/i.exec(x.q || '');
      if (!m) return;
      var a = null;
      if (isMcq(x)) a = String(x.o[x.a]); else if (x.type === 'type' && x.a && x.a[0]) a = String(x.a[0]);
      if (a && isEn(a) && !os[m[1].toLowerCase()]) { os[m[1].toLowerCase()] = 1; opp.push([m[1], a]); }
    });
    allQs(L).forEach(function (x) { if (x.type === 'match' && x.pairs && x.pairs.every(function (p) { return isEn(p[0]) && isEn(p[1]); })) x.pairs.forEach(function (p) { if (!os[p[0].toLowerCase()]) { os[p[0].toLowerCase()] = 1; opp.push([p[0], p[1]]); } }); });
    if (opp.length >= 3) rounds.push({ t: 'الكلمة وعكسها', te: 'Opposites', pairs: pick(opp, 5) });
    return rounds.length ? { rounds: rounds } : null;
  }

  function dataMemory(L) {
    var v = (L.vocab || []).filter(function (w) { return w.en && w.ar && w.ar.length <= 16 && w.en.length <= 18; });
    if (v.length < 4) v = (L.vocab || []).filter(function (w) { return w.en && w.ar; });
    if (v.length < 4) return null;
    return { pairs: pick(v, 6).map(function (w) { return [w.en, w.ar]; }) };
  }

  function dataSort(L) {
    var rounds = [];
    var rs = (L.rules || []).map(function (r) {
      var ex = []; (r.examples || []).forEach(function (e) { var s = plain(e.en); if (isEn(s) && s.split(' ').length >= 3 && ex.indexOf(s) < 0) ex.push(s); });
      return { label: (r.title || r.titleAr || '').replace(/\s*[:：].*$/, ''), full: r.titleAr || r.title, ex: ex };
    }).filter(function (r) { return r.ex.length >= 2; });
    var taken = {}; rs = rs.filter(function (r) { var k = r.label.toLowerCase(); if (taken[k]) return false; taken[k] = 1; return true; }).slice(0, 3);
    if (rs.length >= 2) {
      var items = [];
      rs.forEach(function (r, bi) { pick(r.ex, 3).forEach(function (s) { items.push({ t: s, bin: bi }); }); });
      /* جملة تتكرّر في قاعدتين تُحذف */
      var cnt = {}; items.forEach(function (i) { cnt[i.t] = (cnt[i.t] || 0) + 1; });
      items = items.filter(function (i) { return cnt[i.t] === 1; });
      rounds.push({ t: 'صنّف الجمل حسب القاعدة', te: 'Sort by grammar rule', bins: rs.map(function (r) { return { label: r.label, sub: '' }; }), items: shuffle(items).slice(0, 8), en: true });
    }
    var tf = [], seen = {};
    allQs(L).forEach(function (x) { if (typeof x.tf === 'boolean' && isEn(x.q) && !seen[x.q]) { seen[x.q] = 1; tf.push({ t: x.q, bin: x.tf ? 0 : 1 }); } });
    var t0 = tf.filter(function (i) { return i.bin === 0; }), t1 = tf.filter(function (i) { return i.bin === 1; });
    if (tf.length >= 4 && t0.length && t1.length) rounds.push({ t: 'صواب أم خطأ؟', te: 'True or false?', bins: [{ label: 'True', sub: 'صواب ✓' }, { label: 'False', sub: 'خطأ ✗' }], items: shuffle(pick(t0, 4).concat(pick(t1, 4))), en: true });
    return rounds.length ? { rounds: rounds } : null;
  }

  /* فرق الكلمات بين جملتين (LCS): كلمات الجملة الخاطئة التي ليست في الصحيحة */
  function diffWords(bad, good) {
    var a = bad.map(norm), b = good.map(norm), n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d.push([]); for (j = 0; j <= m; j++) d[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    var bad_i = {}; i = 0; j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) { bad_i[i] = 1; i++; } else j++; }
    while (i < n) { bad_i[i] = 1; i++; }
    return Object.keys(bad_i).map(Number);
  }
  function dataFix(L) {
    var items = [], seen = {};
    allQs(L).forEach(function (x) {
      if (!isMcq(x) || !isEn(x.q) || seen[x.q] || /\([^)]*\)/.test(x.q)) return;
      seen[x.q] = 1;
      var good, bad, wrongIdx;
      if (x.q.split('___').length === 2) {
        var ans = String(x.o[x.a]), w = String(x.o[(x.a + 1 + Math.floor(Math.random() * (x.o.length - 1))) % x.o.length]);
        if (norm(w) === norm(ans)) return;
        var pre = x.q.split('___')[0].trim().split(/\s+/).filter(Boolean), post = x.q.split('___')[1].trim().split(/\s+/).filter(Boolean);
        var punct = post.length && /^[.,?!;:]+$/.test(post[0]) ? post[0] : ''; if (punct) post = post.slice(1);
        var glue = function (m) { m = m.slice(); m[m.length - 1] += punct; return m; };
        var mid = glue(w.split(/\s+/)), midGood = glue(ans.split(/\s+/));
        bad = pre.concat(mid, post); wrongIdx = mid.map(function (_, i) { return pre.length + i; });
        good = pre.concat(midGood, post).join(' ');
      } else if (/correct sentence/i.test(x.q) && x.o.every(function (o) { return isEn(String(o)); })) {
        good = String(x.o[x.a]);
        var wr = x.o.filter(function (_, i) { return i !== x.a; }); bad = String(wr[Math.floor(Math.random() * wr.length)]).split(/\s+/);
        wrongIdx = diffWords(bad, good.split(/\s+/)); if (!wrongIdx.length || wrongIdx.length > 3) return;
      } else return;
      if (bad.length < 3 || bad.length > 16) return;
      items.push({ words: bad, wrong: wrongIdx, good: good, why: x.why || '' });
    });
    if (items.length < 3) return null;
    return { items: pick(items, 6) };
  }

  var KINDS = [
    { id: 'cloze', ic: '🧩', ar: 'املأ الفراغ', en: 'Word bank', d: 'اسحب الكلمة إلى مكانها في الجملة', make: dataCloze },
    { id: 'order', ic: '🔀', ar: 'رتّب الجملة', en: 'Build the sentence', d: 'رتّب الكلمات المبعثرة', make: dataOrder },
    { id: 'match', ic: '🔗', ar: 'صِل وطابق', en: 'Match up', d: 'الكلمة بمعناها وصورتها وعكسها', make: dataMatch },
    { id: 'memory', ic: '🃏', ar: 'بطاقات الذاكرة', en: 'Memory cards', d: 'اقلب البطاقات وجد الأزواج', make: dataMemory },
    { id: 'sort', ic: '🗂️', ar: 'صنّف بالسحب', en: 'Sort it', d: 'ضع كلّ جملة في مكانها', make: dataSort },
    { id: 'fix', ic: '🔍', ar: 'صحّح الخطأ', en: 'Spot the mistake', d: 'اضغط على الكلمة الخاطئة', make: dataFix }
  ];
  function build(L) {
    var out = [];
    KINDS.forEach(function (k) { var d = null; try { d = k.make(L); } catch (e) { d = null; } if (d) out.push({ k: k, data: d }); });
    return out;
  }

  /* ---------- الأنماط ---------- */
  function css() {
    if (document.getElementById('ea-css')) return;
    var s = document.createElement('style'); s.id = 'ea-css';
    s.textContent = [
      '.ea{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;direction:rtl;color:var(--text);font-family:var(--fb);background:linear-gradient(160deg,var(--bg2,#FAF6EB),var(--bg1,#F4EDE5));overscroll-behavior:contain}',
      '.ea *{box-sizing:border-box}',
      '.ea-top{display:flex;align-items:center;gap:.6rem;padding:.7rem 16px;border-bottom:2px solid #ffc107;background:var(--bg3,#fff)}',
      '.ea-top b{flex:1;font:700 1.05rem var(--fh);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.ea-x{border:2px solid var(--cardBd);background:var(--bg3,#fff);color:var(--text);border-radius:12px;width:40px;height:40px;font:700 1.1rem var(--fb);cursor:pointer;flex:none}',
      '.ea-body{flex:1;overflow-y:auto;padding:14px 16px 28px;max-width:640px;width:100%;margin:0 auto;-webkit-overflow-scrolling:touch}',
      '.ea-menu{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
      '.ea-tile{position:relative;border:2px solid var(--cardBd);background:var(--bg3,#fff);color:var(--text);border-radius:18px;padding:14px 8px 12px;text-align:center;cursor:pointer;font:inherit;min-height:128px;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:0 4px 14px var(--shadow,rgba(0,0,0,.1))}',
      '.ea-tile:hover{border-color:#ffc107}.ea-tile .i{font-size:2rem}.ea-tile b{font:700 1rem var(--fh)}.ea-tile small{color:var(--muted);font-size:.78rem;line-height:1.35}',
      '.ea-tile .ok{position:absolute;top:6px;inset-inline-start:8px;font-size:1rem}.ea-tile .xp{position:absolute;top:6px;inset-inline-end:8px;font:700 .68rem var(--fb);background:#ffc107;color:#3a2a00;border-radius:99px;padding:1px 7px}',
      '.ea-hint{text-align:center;color:var(--muted);font-size:.9rem;margin:2px 0 12px}',
      '.ea-prog{display:flex;align-items:center;gap:8px;margin-bottom:10px;font:700 .85rem var(--fb);color:var(--muted)}.ea-prog i{flex:1;height:8px;border-radius:99px;background:var(--cardBd);overflow:hidden;display:block}.ea-prog i u{display:block;height:100%;background:#00a152;width:0;transition:width .3s}',
      '.ea-title{font:700 1.05rem var(--fh);text-align:center;margin:2px 0 10px}',
      '.ea-chip{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.45rem .85rem;border-radius:12px;border:2px solid var(--cardBd);background:var(--bg3,#fff);color:var(--text);font:700 1rem var(--fb);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;direction:ltr}',
      '.ea-chip.sel{border-color:#ffc107;box-shadow:0 0 0 3px rgba(255,193,7,.45)}.ea-chip.off{opacity:.35;pointer-events:none}',
      '.ea-chip.good,.ea-cell.good{background:#d9f3e4;border-color:#00a152;color:#0a5230}.ea-chip.bad,.ea-cell.bad{background:#fde4e2;border-color:#e53935;color:#8a1c18}',
      '.ea-ghost{position:fixed;z-index:120;pointer-events:none;opacity:.92;transform:translate(-50%,-50%) scale(1.06);box-shadow:0 8px 22px rgba(0,0,0,.28)}',
      '.ea-bank.stick{position:sticky;bottom:-28px;z-index:5;margin:10px -4px 0;background:var(--bg2,#FAF6EB);box-shadow:0 -6px 14px rgba(0,0,0,.12);border:2px solid #ffc107}',
      '.ea-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0;padding:10px;border-radius:16px;background:rgba(255,193,7,.14);min-height:64px;direction:ltr}',
      '.ea-sent{background:var(--bg3,#fff);border:2px solid var(--cardBd);border-radius:14px;padding:10px 12px;margin-bottom:10px;direction:ltr;text-align:left;line-height:2;font-size:1.02rem}',
      '.ea-sent .clue{display:block;direction:rtl;text-align:right;color:var(--muted);font-size:.82rem;line-height:1.5;margin-top:2px}',
      '.ea-blank{display:inline-block;min-width:78px;min-height:34px;vertical-align:middle;border:2px dashed #c9902f;border-radius:10px;margin:0 3px;padding:0 8px;text-align:center;line-height:30px;font-weight:700}',
      '.ea-blank.hot{background:rgba(255,193,7,.35);border-style:solid}.ea-blank.good{border:2px solid #00a152;background:#d9f3e4;color:#0a5230}.ea-blank.bad{border-color:#e53935;background:#fde4e2}',
      '.ea-line{display:flex;flex-wrap:wrap;gap:8px;min-height:70px;padding:10px;border:2px dashed #c9902f;border-radius:14px;background:var(--bg3,#fff);direction:ltr;align-items:flex-start;align-content:flex-start}',
      '.ea-line.hot{background:rgba(255,193,7,.25)}.ea-line:empty::before{content:attr(data-ph);color:var(--muted);font-size:.85rem;margin:auto;direction:rtl}',
      '.ea-clue{text-align:center;direction:rtl;margin:0 0 10px;font-weight:700;line-height:1.7}',
      '.ea-msg{min-height:1.6em;text-align:center;font-weight:700;margin:10px 0;line-height:1.6}.ea-msg.good{color:#0a7a3c}.ea-msg.bad{color:#c62828}.ea-msg bdi{direction:ltr;unicode-bidi:isolate}',
      '.ea-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}',
      '.ea-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:.55rem 1.4rem;border-radius:999px;border:0;background:linear-gradient(180deg,#ffd54f,#ffc107);color:#3a2a00;font:700 1rem var(--fb);cursor:pointer}',
      '.ea-btn.alt{background:var(--bg3,#fff);border:2px solid var(--cardBd);color:var(--text)}.ea-btn:disabled{opacity:.4;cursor:not-allowed}',
      '.ea-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ea-col{display:flex;flex-direction:column;gap:8px}',
      '.ea-cell{min-height:50px;border:2px solid var(--cardBd);background:var(--bg3,#fff);color:var(--text);border-radius:12px;padding:6px 8px;font:700 .98rem var(--fb);cursor:pointer;text-align:center;display:flex;align-items:center;justify-content:center;line-height:1.35}',
      '.ea-cell.sel{border-color:#ffc107;box-shadow:0 0 0 3px rgba(255,193,7,.45)}.ea-cell.done{pointer-events:none}.ea-cell.en{direction:ltr}.ea-cell.emo{font-size:1.7rem}',
      '.ea-mem{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
      '.ea-card{aspect-ratio:1/1.05;perspective:600px;border:0;background:none;padding:0;cursor:pointer;font:inherit}',
      '.ea-card i{position:absolute;inset:0;border-radius:14px;border:2px solid var(--cardBd);display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;backface-visibility:hidden;-webkit-backface-visibility:hidden;font:700 .95rem var(--fb);line-height:1.3;font-style:normal;transition:transform .35s}',
      '.ea-card{position:relative}.ea-card .f{background:var(--bg3,#fff);color:var(--text);transform:rotateY(180deg)}.ea-card .b{background:linear-gradient(135deg,#00a152,#0a7a3c);color:#ffc107;font-size:1.6rem}',
      '.ea-card.up .f{transform:rotateY(0)}.ea-card.up .b{transform:rotateY(-180deg)}.ea-card.hit .f{background:#d9f3e4;border-color:#00a152;color:#0a5230}.ea-card .f.en{direction:ltr}',
      '.ea-bins{display:grid;gap:10px;margin:14px 0}.ea-bin{border:2px dashed #c9902f;border-radius:16px;background:var(--bg3,#fff);padding:12px 8px;text-align:center;font:700 .95rem var(--fb);min-height:62px;cursor:pointer;color:var(--text);direction:ltr;line-height:1.35}',
      '.ea-bin small{display:block;color:var(--muted);font-weight:400}.ea-bin.hot{background:rgba(255,193,7,.3);border-style:solid}.ea-bin.good{background:#d9f3e4;border-color:#00a152}.ea-bin.bad{background:#fde4e2;border-color:#e53935}',
      '.ea-item{display:block;margin:6px auto;max-width:92%;text-align:center;line-height:1.6;white-space:normal;padding:.7rem 1rem}',
      '.ea-words{display:flex;flex-wrap:wrap;gap:6px;direction:ltr;justify-content:center;margin:10px 0}.ea-words .ea-chip{cursor:pointer;touch-action:manipulation}',
      '.ea-res{text-align:center;padding:18px 8px}.ea-res .big{font-size:3rem;letter-spacing:4px}.ea-res h3{font:700 1.3rem var(--fh);margin:6px 0}.ea-res p{color:var(--muted);margin:4px 0}',
      '@keyframes ea-sh{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.ea .shake{animation:ea-sh .3s}',
      '@media (prefers-reduced-motion:reduce){.ea *{animation:none!important;transition:none!important}}',
      '@media (max-width:380px){.ea-body{padding:12px 12px 24px}.ea-menu{gap:9px}.ea-chip{padding:.4rem .65rem;font-size:.95rem}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- سحب بـPointer Events مع بديلٍ بالضغط ---------- */
  function draggable(node, o) {
    var sx, sy, ghost, moved, pid, dead;
    function hotOf(x, y) {
      if (ghost) ghost.style.display = 'none';
      var t = document.elementFromPoint(x, y);
      if (ghost) ghost.style.display = '';
      return t && t.closest ? t.closest('[data-drop]') : null;
    }
    node.addEventListener('pointerdown', function (e) {
      if (dead || (e.pointerType === 'mouse' && e.button !== 0)) return;
      sx = e.clientX; sy = e.clientY; moved = false; pid = e.pointerId;
      try { node.setPointerCapture(pid); } catch (_) { /* لا شيء */ }
    });
    node.addEventListener('pointermove', function (e) {
      if (pid !== e.pointerId) return;
      if (!moved && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 8) return;
      if (!moved) {
        moved = true; ghost = node.cloneNode(true); ghost.classList.add('ea-ghost'); ghost.removeAttribute('id');
        ghost.style.width = node.offsetWidth + 'px'; document.body.appendChild(ghost); node.style.opacity = '.35';
        if (o.start) o.start();
      }
      e.preventDefault();
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
      var h = hotOf(e.clientX, e.clientY);
      document.querySelectorAll('.ea [data-drop].hot').forEach(function (n) { if (n !== h) n.classList.remove('hot'); });
      if (h) h.classList.add('hot');
    });
    function end(e, cancel) {
      if (pid !== e.pointerId) return; pid = null;
      try { node.releasePointerCapture(e.pointerId); } catch (_) { /* لا شيء */ }
      document.querySelectorAll('.ea [data-drop].hot').forEach(function (n) { n.classList.remove('hot'); });
      if (!moved) { if (!cancel && o.tap) o.tap(); return; }
      var h = cancel ? null : hotOf(e.clientX, e.clientY);
      if (ghost) { ghost.remove(); ghost = null; } node.style.opacity = '';
      if (h && o.drop) o.drop(h, e.clientX, e.clientY);
    }
    node.addEventListener('pointerup', function (e) { end(e, false); });
    node.addEventListener('pointercancel', function (e) { end(e, true); });
    return { kill: function () { dead = true; } };
  }

  /* ---------- المشغّلات ---------- */
  function Session(host, ctx, kind, data, finish) {
    var S = { mistakes: 0, total: 0 };
    S.prog = function (i, n) { var p = host.querySelector('.ea-prog'); if (p) { p.querySelector('u').style.width = Math.round(i / n * 100) + '%'; p.querySelector('span').innerHTML = '<bdi dir="ltr">' + i + ' / ' + n + '</bdi>'; } };
    S.frame = function (title, n) {
      host.innerHTML = '<div class="ea-prog"><span><bdi dir="ltr">0 / ' + n + '</bdi></span><i><u></u></i></div><div class="ea-title">' + esc(title) + '</div><div id="eaPlay"></div>';
      return host.querySelector('#eaPlay');
    };
    S.ok = function () { ctx.beep && ctx.beep(true); };
    S.no = function () { S.mistakes++; ctx.beep && ctx.beep(false); };
    S.soft = function () { ctx.beep && ctx.beep(false); };
    S.end = function (total) { finish(Math.max(0, 1 - S.mistakes / Math.max(1, total))); };
    return S;
  }
  function shake(n) { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); }

  var PLAY = {};

  PLAY.cloze = function (host, S, d) {
    var area = S.frame('اسحب الكلمة إلى مكانها في الجملة', d.items.length), left = d.items.length, selChip = null;
    var html = d.items.map(function (it, i) {
      var p = it.text.split('___');
      return '<div class="ea-sent">' + esc(p[0]) + '<span class="ea-blank" data-drop="' + i + '" data-i="' + i + '"></span>' + esc(p[1]) + (it.clue ? '<span class="clue">' + esc(it.clue) + '</span>' : '') + '</div>';
    }).join('');
    area.innerHTML = html + '<div class="ea-msg" id="cM"></div><div class="ea-bank stick" id="cB"></div>';
    var bank = area.querySelector('#cB'), msg = area.querySelector('#cM');
    function tryPut(chip, blank) {
      var it = d.items[+blank.dataset.i];
      if (blank.classList.contains('good')) return;
      if (norm(chip.dataset.w) === norm(it.ans)) {
        blank.textContent = it.ans; blank.classList.add('good'); chip.classList.add('off'); chip.style.visibility = 'hidden';
        S.ok(); left--; S.prog(d.items.length - left, d.items.length); msg.className = 'ea-msg good'; msg.innerHTML = it.why ? '✓ ' + esc(it.why) : '✓';
        if (selChip === chip) selChip = null;
        if (!left) setTimeout(function () { S.end(d.items.length); }, 700);
      } else {
        S.no(); shake(blank); blank.classList.add('bad'); setTimeout(function () { blank.classList.remove('bad'); }, 600);
        msg.className = 'ea-msg bad'; msg.innerHTML = '✗ <bdi>' + esc(chip.dataset.w) + '</bdi> ' + 'لا تناسب هذه الجملة، جرّب غيرها';
      }
    }
    d.bank.forEach(function (w) {
      var c = el('button', 'ea-chip', esc(w)); c.type = 'button'; c.dataset.w = w; bank.appendChild(c);
      draggable(c, {
        tap: function () { if (selChip) selChip.classList.remove('sel'); selChip = selChip === c ? null : c; if (selChip) c.classList.add('sel'); },
        drop: function (h) { if (h.classList.contains('ea-blank')) tryPut(c, h); }
      });
    });
    area.querySelectorAll('.ea-blank').forEach(function (b) { b.addEventListener('click', function () { if (selChip) { var c = selChip; c.classList.remove('sel'); selChip = null; tryPut(c, b); } else { msg.className = 'ea-msg'; msg.textContent = 'اختر كلمة من الأسفل أو اسحبها إلى الفراغ'; } }); });
  };

  PLAY.order = function (host, S, d) {
    var idx = 0, n = d.items.length;
    function round() {
      var it = d.items[idx], tries = 0, finished = false;
      var area = S.frame('رتّب الكلمات لتكوّن جملة صحيحة', n); S.prog(idx, n);
      area.innerHTML = (it.clue ? '<div class="ea-clue">«' + esc(it.clue) + '»</div>' : '') + '<div class="ea-line" id="oL" data-drop="line" data-ph="اضغط على الكلمات أو اسحبها إلى هنا بالترتيب"></div><div class="ea-bank" id="oB"></div><div class="ea-msg" id="oM"></div><div class="ea-row"><button class="ea-btn" id="oC" type="button" disabled>تحقّق ✓</button></div>';
      var line = area.querySelector('#oL'), bank = area.querySelector('#oB'), msg = area.querySelector('#oM'), chk = area.querySelector('#oC');
      function sync() { chk.disabled = bank.children.length > 0 || finished; }
      function nearest(x, y) {
        var kids = [].slice.call(line.children).filter(function (c) { return !c.classList.contains('ea-ghost'); }), best = null, bd = 1e9;
        kids.forEach(function (c) { var r = c.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dd = Math.abs(cy - y) * 3 + Math.abs(cx - x); if (dd < bd) { bd = dd; best = { c: c, after: x > cx && Math.abs(cy - y) < r.height } ; } });
        return best;
      }
      function put(c, x, y) {
        if (finished) return;
        if (x != null) { var nb = nearest(x, y); if (nb) { line.insertBefore(c, nb.after ? nb.c.nextSibling : nb.c); sync(); return; } }
        line.appendChild(c); sync();
      }
      shuffle(it.words.map(function (w, i) { return { w: w, i: i }; })).forEach(function (o) {
        var c = el('button', 'ea-chip', esc(o.w)); c.type = 'button'; bank.appendChild(c);
        draggable(c, {
          tap: function () { if (finished) return; if (c.parentNode === line) { bank.appendChild(c); } else { line.appendChild(c); } c.classList.remove('bad', 'good'); sync(); },
          drop: function (h, x, y) { if (h === line || line.contains(h)) put(c, x, y); else if (h === bank || bank.contains(h)) { bank.appendChild(c); sync(); } }
        });
      });
      bank.setAttribute('data-drop', 'bank');
      chk.addEventListener('click', function () {
        var got = [].map.call(line.children, function (c) { return c.textContent; });
        var okAll = got.length === it.words.length && got.every(function (w, i) { return w === it.words[i]; });
        if (okAll) {
          finished = true; [].forEach.call(line.children, function (c) { c.classList.add('good'); });
          S.ok(); msg.className = 'ea-msg good'; msg.textContent = '✓ ممتاز!'; chk.disabled = true; S.prog(idx + 1, n);
          nextBtn();
        } else {
          tries++; S.no(); shake(line);
          [].forEach.call(line.children, function (c, i) { c.classList.toggle('bad', c.textContent !== it.words[i]); });
          if (tries >= 2) {
            finished = true; msg.className = 'ea-msg bad'; msg.innerHTML = 'الجملة الصحيحة: <bdi>' + esc(it.words.join(' ')) + '</bdi>'; chk.disabled = true; nextBtn();
          } else { msg.className = 'ea-msg bad'; msg.textContent = 'الكلمات الحمراء ليست في مكانها، أعد ترتيبها'; }
        }
      });
      function nextBtn() {
        var b = el('button', 'ea-btn', idx + 1 < n ? 'التالي ◀' : 'إنهاء'); b.type = 'button';
        b.addEventListener('click', function () { if (idx + 1 < n) { idx++; round(); } else S.end(n * 2); });
        area.querySelector('.ea-row').appendChild(b);
      }
    }
    round();
  };

  PLAY.match = function (host, S, d) {
    var ri = 0, totalPairs = d.rounds.reduce(function (a, r) { return a + r.pairs.length; }, 0);
    function round() {
      var R = d.rounds[ri], left = R.pairs.length, sel = null;
      var area = S.frame(R.t + (d.rounds.length > 1 ? '  ·  ' + (ri + 1) + '/' + d.rounds.length : ''), d.rounds.length); S.prog(ri, d.rounds.length);
      area.innerHTML = '<p class="ea-hint">اضغط على عنصرٍ من العمود الأول ثم على ما يطابقه من الثاني</p><div class="ea-cols"><div class="ea-col" id="mA"></div><div class="ea-col" id="mB"></div></div><div class="ea-msg" id="mM"></div>';
      var A = area.querySelector('#mA'), B = area.querySelector('#mB'), msg = area.querySelector('#mM');
      function cell(txt, k, col, cls) { var c = el('button', 'ea-cell ' + cls, esc(txt)); c.type = 'button'; c.dataset.k = k; col.appendChild(c); c.addEventListener('click', function () { click(c, col); }); return c; }
      function click(c, col) {
        if (c.classList.contains('done')) return;
        if (!sel) { sel = { c: c, col: col }; c.classList.add('sel'); return; }
        if (sel.col === col) { sel.c.classList.remove('sel'); sel = sel.c === c ? null : { c: c, col: col }; if (sel) c.classList.add('sel'); return; }
        var a = sel.c, b = c; sel.c.classList.remove('sel'); sel = null;
        if (a.dataset.k === b.dataset.k) {
          [a, b].forEach(function (x) { x.classList.add('good', 'done'); }); S.ok(); left--; msg.className = 'ea-msg good'; msg.textContent = '✓';
          if (!left) setTimeout(function () { if (ri + 1 < d.rounds.length) { ri++; round(); } else S.end(totalPairs); }, 650);
        } else { S.no(); [a, b].forEach(function (x) { x.classList.add('bad'); shake(x); }); setTimeout(function () { [a, b].forEach(function (x) { x.classList.remove('bad'); }); }, 550); msg.className = 'ea-msg bad'; msg.textContent = 'ليسا متطابقين، حاول مجدداً'; }
      }
      var L = shuffle(R.pairs.map(function (p, i) { return { t: p[0], k: i }; })), Rr = shuffle(R.pairs.map(function (p, i) { return { t: p[1], k: i }; }));
      L.forEach(function (o) { cell(o.t, o.k, A, 'en'); });
      Rr.forEach(function (o) { cell(o.t, o.k, B, R.emoji ? 'emo' : R.rtl ? '' : 'en'); });
    }
    round();
  };

  PLAY.memory = function (host, S, d) {
    var cards = [], pairs = d.pairs.length, found = 0, moves = 0, open = [], lock = false;
    d.pairs.forEach(function (p, i) { cards.push({ t: p[0], k: i, en: true }); cards.push({ t: p[1], k: i, en: false }); });
    cards = shuffle(cards);
    var area = S.frame('اقلب بطاقتين: كلمة ومعناها', pairs);
    area.innerHTML = '<div class="ea-mem" id="mG"></div><div class="ea-msg" id="mM">الحركات: 0</div>';
    var grid = area.querySelector('#mG'), msg = area.querySelector('#mM');
    cards.forEach(function (c) {
      var b = el('button', 'ea-card', '<i class="b">؟</i><i class="f' + (c.en ? ' en' : '') + '">' + esc(c.t) + '</i>'); b.type = 'button'; b.dataset.k = c.k; grid.appendChild(b);
      b.addEventListener('click', function () {
        if (lock || b.classList.contains('up') || b.classList.contains('hit')) return;
        b.classList.add('up'); open.push({ b: b, c: c });
        if (open.length < 2) return;
        moves++; msg.className = 'ea-msg'; msg.textContent = 'الحركات: ' + moves;
        var x = open[0], y = open[1]; open = [];
        if (x.c.k === y.c.k && x.c.en !== y.c.en) {
          x.b.classList.add('hit'); y.b.classList.add('hit'); S.ok(); found++; S.prog(found, pairs);
          if (found === pairs) { S.mistakes = Math.min(pairs, Math.max(0, moves - pairs)); setTimeout(function () { S.end(pairs); }, 700); }
        } else {
          lock = true; S.soft();
          setTimeout(function () { x.b.classList.remove('up'); y.b.classList.remove('up'); lock = false; }, 800);
        }
      });
    });
  };

  PLAY.sort = function (host, S, d) {
    var ri = 0, totalItems = d.rounds.reduce(function (a, r) { return a + r.items.length; }, 0);
    function round() {
      var R = d.rounds[ri], i = 0;
      function next() {
        if (i >= R.items.length) { if (ri + 1 < d.rounds.length) { ri++; round(); } else S.end(totalItems); return; }
        var it = R.items[i], area = S.frame(R.t, R.items.length); S.prog(i, R.items.length);
        area.innerHTML = '<p class="ea-hint">اسحب البطاقة إلى مكانها أو اضغط على المكان الصحيح</p><div style="min-height:92px;display:flex;align-items:center;justify-content:center"><div class="ea-chip ea-item" id="sI" dir="ltr">' + esc(it.t) + '</div></div><div class="ea-bins" style="grid-template-columns:repeat(' + (R.bins.length === 3 ? 1 : R.bins.length) + ',1fr)" id="sB"></div><div class="ea-msg" id="sM"></div>';
        var card = area.querySelector('#sI'), bins = area.querySelector('#sB'), msg = area.querySelector('#sM'), busy = false;
        R.bins.forEach(function (b, bi) {
          var n = el('button', 'ea-bin', esc(b.label) + (b.sub ? '<small>' + esc(b.sub) + '</small>' : '')); n.type = 'button'; n.dataset.drop = 'b'; n.dataset.b = bi; bins.appendChild(n);
          n.addEventListener('click', function () { choose(n); });
        });
        function choose(n) {
          if (busy) return; busy = true;
          if (+n.dataset.b === it.bin) { n.classList.add('good'); S.ok(); msg.className = 'ea-msg good'; msg.textContent = '✓'; i++; setTimeout(next, 600); }
          else {
            S.no(); n.classList.add('bad'); shake(card); msg.className = 'ea-msg bad';
            msg.innerHTML = '✗ مكانها الصحيح: <bdi>' + esc(R.bins[it.bin].label) + '</bdi>'; bins.children[it.bin].classList.add('good'); i++; setTimeout(next, 1700);
          }
        }
        draggable(card, { drop: function (h) { if (h.dataset.b != null) choose(h); } });
      }
      next();
    }
    round();
  };

  PLAY.fix = function (host, S, d) {
    var idx = 0, n = d.items.length;
    function round() {
      var it = d.items[idx], tries = 0, done = false;
      var area = S.frame('اضغط على الكلمة الخاطئة في الجملة', n); S.prog(idx, n);
      area.innerHTML = '<div class="ea-words" id="fW"></div><div class="ea-msg" id="fM"></div><div class="ea-row"></div>';
      var box = area.querySelector('#fW'), msg = area.querySelector('#fM');
      it.words.forEach(function (w, i) {
        var c = el('button', 'ea-chip', esc(w)); c.type = 'button'; box.appendChild(c);
        c.addEventListener('click', function () {
          if (done) return;
          if (it.wrong.indexOf(i) > -1) {
            done = true; it.wrong.forEach(function (j) { box.children[j].classList.add('good'); }); S.ok(); S.prog(idx + 1, n);
            msg.className = 'ea-msg good'; msg.innerHTML = '✓ الصواب: <bdi>' + esc(it.good) + '</bdi>' + (it.why ? '<br><small>' + esc(it.why) + '</small>' : ''); nextBtn();
          } else {
            tries++; S.no(); c.classList.add('bad'); shake(c);
            if (tries >= 2) { done = true; it.wrong.forEach(function (j) { box.children[j].classList.add('good'); }); msg.className = 'ea-msg bad'; msg.innerHTML = 'الخطأ هنا. الصواب: <bdi>' + esc(it.good) + '</bdi>' + (it.why ? '<br><small>' + esc(it.why) + '</small>' : ''); nextBtn(); }
            else { msg.className = 'ea-msg bad'; msg.textContent = 'هذه الكلمة صحيحة، ابحث عن غيرها'; }
          }
        });
      });
      function nextBtn() { var b = el('button', 'ea-btn', idx + 1 < n ? 'التالي ◀' : 'إنهاء'); b.type = 'button'; b.addEventListener('click', function () { if (idx + 1 < n) { idx++; round(); } else S.end(n * 2); }); area.querySelector('.ea-row').appendChild(b); }
    }
    round();
  };

  /* ---------- الواجهة العامة ---------- */
  var doneKey = null;
  function loadDone(key) { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; } }
  function saveDone(key, o) { try { localStorage.setItem(key, JSON.stringify(o)); } catch (e) { /* لا تخزين */ } }

  var cur = null;
  function close() {
    if (!cur) return;
    document.removeEventListener('keydown', cur.key); cur.root.remove(); document.documentElement.style.overflow = cur.ov; cur = null;
    document.querySelectorAll('.ea-ghost').forEach(function (g) { g.remove(); });
  }

  function open(L, ctx) {
    css(); close(); ctx = ctx || {};
    var acts = build(L), key = ctx.key || 'en-activities', all = loadDone(key), mine = all[L.id] = all[L.id] || {};
    var root = el('div', 'ea'); root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
    root.innerHTML = '<div class="ea-top"><button class="ea-x" type="button" aria-label="رجوع">✕</button><b></b></div><div class="ea-body"></div>';
    var title = root.querySelector('b'), body = root.querySelector('.ea-body'), x = root.querySelector('.ea-x');
    document.body.appendChild(root);
    var ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    var onKey = function (e) { if (e.key === 'Escape') back(); };
    document.addEventListener('keydown', onKey);
    cur = { root: root, key: onKey, ov: ov };
    var mode = 'menu';
    function back() { if (mode === 'menu') close(); else menu(); }
    x.addEventListener('click', back);

    function menu() {
      mode = 'menu'; title.textContent = '🎮 نشاط تفاعلي — ' + (L.titleAr || L.title); x.textContent = '✕';
      if (!acts.length) { body.innerHTML = '<p class="ea-hint">لا أنشطة متاحة لهذا الدرس بعد.</p>'; return; }
      body.innerHTML = '<p class="ea-hint">اختر نشاطاً، كلّها من كلمات هذا الدرس وجمله وقواعده</p><div class="ea-menu"></div>';
      var g = body.querySelector('.ea-menu');
      acts.forEach(function (a) {
        var t = el('button', 'ea-tile', '<span class="i">' + a.k.ic + '</span><b>' + esc(a.k.ar) + '</b><small>' + esc(a.k.d) + '</small>' + (mine[a.k.id] ? '<span class="ok">✅</span>' : '<span class="xp">+' + XP + ' XP</span>'));
        t.type = 'button'; t.addEventListener('click', function () { play(a); }); g.appendChild(t);
      });
    }
    function play(a) {
      mode = 'play'; title.textContent = a.k.ic + ' ' + a.k.ar; body.scrollTop = 0;
      var d = a.k.make(L) || a.data;                              /* بيانات جديدة في كلّ مرة */
      var S = Session(body, ctx, a.k, d, function (score) { result(a, score); });
      PLAY[a.k.id](body, S, d);
    }
    function result(a, score) {
      mode = 'res'; var stars = score >= .85 ? 3 : score >= .55 ? 2 : 1, first = !mine[a.k.id];
      if (first) { mine[a.k.id] = 1; all[L.id] = mine; saveDone(key, all); if (ctx.addXP) ctx.addXP(XP); }
      if (ctx.confetti) ctx.confetti(first ? 30 : 14);
      body.innerHTML = '<div class="ea-res"><div class="big">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><h3>' + (stars === 3 ? 'ممتاز! 🎉' : stars === 2 ? 'أحسنت!' : 'محاولة جيدة، أعد المحاولة لتتحسّن') + '</h3><p>' + esc(a.k.ar) + (first ? ' · +' + XP + ' XP' : '') + '</p></div><div class="ea-row"><button class="ea-btn" id="eaAgain" type="button">🔁 مرّة أخرى</button><button class="ea-btn alt" id="eaMenu" type="button">كل الأنشطة</button></div>';
      body.querySelector('#eaAgain').addEventListener('click', function () { play(a); });
      body.querySelector('#eaMenu').addEventListener('click', menu);
    }
    menu();
  }

  window.EnActivities = { open: open, close: close, count: function (L) { try { return build(L).length; } catch (e) { return 0; } }, _build: build };
})();
