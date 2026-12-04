/* دخان وظيفي: (١) قفل التقدّم بين بطاقات الدرس، (٢) إجابة خاطئة في اختبار مستوى تدخل «دفتر الأخطاء» S.mist.
   يعمل على تطبيقات القالب المشترك (math/5..9 وscience/5..9)؛ الافتراضي math/5 وscience/8. */
const L = require('./lib.js');
const need = (c, m) => { if (!c) throw new Error(m); };
const sleep = (p, ms) => p.waitForTimeout(ms);

async function open(browser, origin, app) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message.slice(0, 140)));
  p.on('console', m => { if (m.type() === 'error' && !L.allowed(m.text())) errs.push('console.error: ' + m.text().slice(0, 140)); });
  await p.addInitScript(L.initScript(app));
  await p.goto(origin + app.url, { waitUntil: 'load' }); await sleep(p, 800); await L.passGate(p);
  return { ctx, p, errs };
}

/** القفل: نمرّ على بطاقات الدرس الأول حتى نجد بطاقةً بعناصر تفاعلية/كشفٍ تدريجي؛ يجب أن يكون «التالي» معطَّلاً ولا ينتقل عند الضغط. */
async function lockTest(browser, origin, app) {
  const { ctx, p, errs } = await open(browser, origin, app); const notes = [];
  try {
    for (const lesson of ['#lesson/0/0', '#lesson/0/1', '#lesson/1/0']) {
      await p.evaluate(h => { location.hash = h; }, lesson); await sleep(p, 600);
      if (!(await p.$('#deck .dc'))) continue;
      for (let i = 0; i < 25; i++) {
        const st = await p.evaluate(() => {
          const c = document.querySelector('#deck .dc'), nb = document.querySelector('#nx2');
          if (!c || !nb) return null;
          return { dis: nb.disabled, ia: c.querySelectorAll('[data-ia],.pk,.od,.mt,.cz').length, rv: c.querySelectorAll('.rvh').length, sig: c.innerText.slice(0, 60) + '|' + c.innerText.length, last: getComputedStyle(nb).display === 'none' };
        });
        if (!st) break;
        if ((st.ia || st.rv) && !st.last) {
          need(st.dis, `بطاقة بعناصر تفاعلية (${st.ia}) أو كشفٍ (${st.rv}) و«التالي» غير معطَّل في ${lesson} بطاقة ${i + 1}`);
          await p.click('#nx2', { force: true, timeout: 1500 }).catch(() => {}); await sleep(p, 250);
          const sig2 = await p.evaluate(() => { const c = document.querySelector('#deck .dc'); return c ? c.innerText.slice(0, 60) + '|' + c.innerText.length : ''; });
          notes.push(`${lesson} بطاقة ${i + 1}: مقفل ✔ (تفاعلي ${st.ia}، كشف ${st.rv})`);
          // الضغط على «التالي» لا يغيّر رأس البطاقة (إن لم يتغيّر طولها بسبب الكشف التدريجي نقارن الرأس فقط)
          const head = s => s.split('|')[0];
          need(head(sig2) === head(st.sig), 'انتقلت البطاقة رغم القفل');
          return { ok: true, notes, errs };
        }
        if (st.last) break;
        // بطاقة بلا عناصر: ننتقل
        await p.click('#nx2', { timeout: 1500 }).catch(() => {}); await sleep(p, 200);
      }
    }
    throw new Error('لم أجد بطاقةً بعناصر تفاعلية في أول ثلاثة دروس');
  } finally { await ctx.close(); }
}

/** حلقة التصحيح: اختبار مستوى بإجاباتٍ نختارها حتى يحدث خطأ؛ ثم S.mist["0-0"] يحوي عدد الأخطاء نفسه. */
async function mistakeTest(browser, origin, app) {
  const { ctx, p, errs } = await open(browser, origin, app);
  try {
    const key = await p.evaluate(() => window.SCI && window.SCI.cfg && window.SCI.cfg.key);
    need(key, 'لا SCI.cfg.key');
    await p.evaluate(h => { location.hash = h; }, '#lesson/0/0/99'); await sleep(p, 700);
    need(await p.$('#deck .lv'), 'لا أزرار مستويات الاختبار (.lv)');
    await p.click('#deck .lv >> nth=0'); await sleep(p, 500);
    need(await p.$('#ops .op'), 'لم يبدأ الاختبار');
    let bad = 0, n = 0;
    for (let i = 0; i < 40; i++) {
      if (!(await p.$('#ops .op'))) break;
      await p.click('#ops .op >> nth=' + (n % 2)); n++; await sleep(p, 120);
      bad += await p.evaluate(() => document.querySelectorAll('#ops .op.bad').length);
      await p.click('#nx', { timeout: 2000 }); await sleep(p, 150);
    }
    need(n > 2, 'اختبارٌ قصير جداً');
    need(bad > 0, 'لم تقع أيّ إجابة خاطئة (غير متوقّع إحصائياً)');
    await sleep(p, 400);
    const st = await p.evaluate(k => { const o = JSON.parse(localStorage.getItem(k) || '{}'); return { mist: (o.mist && o.mist['0-0'] || []).length, badge: (o.p && o.p['0-0'] && o.p['0-0'].b) || 0 }; }, key);
    need(st.mist === bad, `S.mist["0-0"] فيه ${st.mist} وأخطاء الاختبار ${bad}`);
    need(!st.badge, 'مُنح وسام الدرس رغم وجود أخطاء في الدفتر');
    // صفحة دفتر الأخطاء تعرضها
    await p.evaluate(h => { location.hash = h; }, '#mist'); await sleep(p, 500);
    need((await p.evaluate(() => document.body.innerText)).includes('أخطاء') || (await p.evaluate(() => document.body.innerText.length)) > 80, 'صفحة دفتر الأخطاء فارغة');
    return { ok: true, notes: [`${bad} خطأ من ${n} إجابة ← S.mist["0-0"]=${st.mist}`], errs };
  } finally { await ctx.close(); }
}

async function runFunc({ browser, origin, targets = ['math5', 'science8'] }) {
  const out = [];
  for (const id of targets) {
    const app = L.apps().find(a => a.id === id);
    for (const [name, fn] of [['قفل التقدّم', lockTest], ['حلقة التصحيح', mistakeTest]]) {
      const r = { id, test: name, ok: false, msg: '' };
      try { const x = await fn(browser, origin, app); r.ok = !x.errs.length; r.msg = x.notes.join('; ') + (x.errs.length ? ' | ' + x.errs.join(' | ') : ''); }
      catch (e) { r.msg = String(e.message).split('\n')[0]; }
      out.push(r);
    }
  }
  return out;
}
module.exports = { runFunc };
if (require.main === module) (async () => {
  const s = await L.serve(L.ROOT), b = await L.launch();
  const r = await runFunc({ browser: b, origin: s.origin, targets: process.argv.slice(2).length ? process.argv.slice(2) : undefined });
  r.forEach(x => console.log(x.ok ? '✔' : '✘', x.id, x.test, x.msg));
  await b.close(); s.close(); process.exit(r.every(x => x.ok) ? 0 : 1);
})();
