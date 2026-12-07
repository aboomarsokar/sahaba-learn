/* يولّد shared/challenges_math10.js: مهايئ تحديات رياضيات العاشر + بنك أسئلة من «اختبار-الوحدة-*.html» و«ورقة-عمل-الوحدة-*.html».
   كلّ سؤالٍ في البنك دالّة (بعضها يولّد أرقاماً عشوائية)، فتُستدعى هنا عدّة مرّات بمولّد حتمي وتُحفظ النسخ المختلفة نصّاً بسيطاً.
   التشغيل:  node tools/challenges/make_math10_bank.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const D = path.join(__dirname, '..', '..', 'math', '10');
const files = fs.readdirSync(D).filter(f => /^اختبار-الوحدة-.*\.html$/.test(f)).sort();
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', n: 'ⁿ' };
function txt(s) {
  s = String(s).replace(/<sup>([^<]*)<\/sup>/g, (_, t) => [...t].map(c => SUP[c] || '^' + c).join(''))
    .replace(/<sub>([^<]*)<\/sub>/g, '_$1').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&le;/g, '≤').replace(/&ge;/g, '≥')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  return s;
}
const out = [], seen = new Set();
function numOpts(a, dg) {
  const o = [String(a)]; Object.keys(dg || {}).forEach(k => { if (!o.includes(k)) o.push(k); });
  for (const d of [1, -1, 2, -2, 10, -10, 3]) { if (o.length >= 4) break; const v = String(Math.round((a + d) * 1000) / 1000); if (!o.includes(v)) o.push(v); }
  return o.slice(0, 4).map(x => x.replace('-', '−'));
}
function push(q, o, h) {
  const qq = txt(q); o = o.map(txt); const key = qq + '|' + o[0];
  if (!qq || /السابق|نفسه|نفسها|الآتي ــ/.test(qq) || o.some(x => !x) || new Set(o).size !== o.length || seen.has(key)) return;
  seen.add(key); const it = { q: qq, o }; if (h) it.h = txt(h); out.push(it);
}
function mkctx() {
  let seed = 12345; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const proxy = () => new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : proxy(), apply: () => proxy(), set: () => true });
  const ctx = { document: proxy(), window: proxy(), localStorage: { getItem: () => null, setItem() { } }, navigator: {}, setInterval() { }, clearInterval() { }, setTimeout() { }, location: {}, Math: Object.create(Math), console };
  ctx.Math.random = rnd; ctx.globalThis = ctx; vm.createContext(ctx); return ctx;
}
for (const f of files) {
  const h = fs.readFileSync(path.join(D, f), 'utf8');
  const src = h.slice(h.indexOf('<script>') + 8, h.indexOf('function makeQuiz'));
  const ctx = mkctx();
  vm.runInContext(src + '\n;globalThis.__BANK=BANK;', ctx, { filename: f });
  const B = ctx.__BANK;
  for (const t in B) B[t].forEach(fn => {
    for (let i = 0; i < 4; i++) {
      let q; try { q = fn(); } catch (e) { continue; }
      if (!q) continue;
      if (q.type === 'mc' && q.opts && q.opts.length >= 2) push(q.q, q.opts, q.ex);
      else if (q.type === 'num' && typeof q.a === 'number') push(q.q, numOpts(q.a), q.ex);
    }
  });
}
for (const f of fs.readdirSync(D).filter(f => /^ورقة-عمل-الوحدة-.*\.html$/.test(f)).sort()) {
  const h = fs.readFileSync(path.join(D, f), 'utf8'), a = h.indexOf('<script>') + 8, b = h.indexOf('const ALLIDS');
  if (b < 0) continue;
  const ctx = mkctx(); vm.runInContext(h.slice(a, b) + '\n;globalThis.__TK=TK;', ctx, { filename: f });
  ctx.__TK.forEach(t => { if (t.t === 'mc' && t.o) push(t.q, t.o, t.h); else if (t.t === 'num' && typeof t.a === 'number') push(t.q, numOpts(t.a, t.dg), t.h); });
}
const js = `/* مهايئ التحديات 🏆 لرياضيات العاشر (مولَّد بـ tools/challenges/make_math10_bank.js — لا تعدّله يدوياً).
   البنك: أسئلة الاختيار من اختبارات الوحدات الأربع؛ الجواب الصحيح أوّلاً ويُخلط حتمياً بالبذرة. */
(function () {
  "use strict";
  var BANK = ${JSON.stringify(out)};
  window.CH_ADAPTER = {
    app: "math/10",
    questions: function (seed, n) {
      var r = CH.rng(seed), idx = BANK.map(function (_, i) { return i; });
      for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      return idx.slice(0, n).map(function (k) {
        var b = BANK[k], ord = b.o.map(function (_, i) { return i; });
        for (var i = ord.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = ord[i]; ord[i] = ord[j]; ord[j] = t; }
        var q = { q: b.q, o: ord.map(function (i) { return b.o[i]; }), a: ord.indexOf(0) };
        if (b.h) q.h = b.h;
        return q;
      });
    }
  };
})();
`;
fs.writeFileSync(path.join(__dirname, '..', '..', 'shared', 'challenges_math10.js'), js);
console.log('questions:', out.length);
