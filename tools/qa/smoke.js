/* اختبار دخان بالمتصفح لكل تطبيقات subjects.json: يفتح الرئيسية بملفٍّ شخصي تجريبي، يتجاوز الغلاف/الجولة/الحكمة،
   ثم يفتح أول وحدةٍ وأول درس ويتأكّد من ظهور محتوى. يفشل عند pageerror أو console.error غير مسموح أو 404 لملفٍّ محلي. */
const L = require('./lib.js');

const TEMPLATE = new Set(['math4', 'math5', 'math6', 'math7', 'math8', 'math9', 'science5', 'science6', 'science7', 'science8', 'science9']);
const PCB = new Set(['physics10', 'chemistry10', 'biology10']);
const textLen = p => p.evaluate(() => document.body.innerText.length);
const sleep = (p, ms) => p.waitForTimeout(ms);

/** يضغط على أول عنصر ظاهر يطابق نصّاً (regex أو سلسلة) */
async function clickText(p, t, timeout = 4000) {
  const loc = typeof t === 'string' ? p.locator('text=' + t + ' >> visible=true').first() : p.getByText(t).locator('visible=true').first();
  await loc.click({ timeout });
  await sleep(p, 500);
}

/* كلّ مهايئ يعيد قائمة خطوات: [اسم، دالة، شرط اختياري] — الدالة ترمي استثناءً عند الفشل */
const need = (cond, msg) => { if (!cond) throw new Error(msg); };

const FAMILY = {
  template: async (p, steps) => {
    const hash = async (h, expectSel, minText = 60) => { await p.evaluate(x => { location.hash = x; }, h); await sleep(p, 450); if (expectSel) await p.waitForSelector(expectSel, { timeout: 4000 }); need((await textLen(p)) >= minText, 'نصّ قليل عند ' + h); };
    await steps('الرئيسية', async () => { await p.waitForSelector('#app', { timeout: 6000 }); need((await textLen(p)) > 200, 'الرئيسية شبه فارغة'); });
    await steps('قائمة الدروس', () => hash('#lessons', null, 100));
    await steps('أول درس (بطاقة)', () => hash('#lesson/0/0', '#deck .dc'));
    await steps('بطاقة الاختبارات الأخيرة', () => hash('#lesson/0/0/99', null, 60));
    await steps('الاختبارات', () => hash('#quizzes', null, 60));
    await steps('دفتر الأخطاء', () => hash('#mist', null, 20));
  },
  english: async (p, steps) => {
    await steps('الرئيسية', async () => { if (/#(lesson|units)/.test(p.url())) { await p.evaluate(() => { location.hash = '#home'; }); await sleep(p, 500); } need((await textLen(p)) > 200, 'الرئيسية شبه فارغة'); });
    await steps('قائمة الوحدات', async () => { await clickText(p, 'الفصل الأول'); need(/#units/.test(p.url()) || /UNIT/.test(await p.evaluate(() => document.body.innerText)), 'لا وحدات'); });
    await steps('أول وحدة', async () => { await clickText(p, /UNIT 1\b/); need(/lesson/.test(await p.evaluate(() => location.hash)), 'لم تُفتح الوحدة'); need((await textLen(p)) > 80, 'نصّ قليل'); });
  },
  arabic: async (p, steps) => {
    await steps('الدخول (الشعبة)', async () => {
      if (!(await p.$('text=/^\\s*ادخل\\s*$/ >> visible=true'))) { await p.evaluate(() => { location.hash = '#home'; }); await sleep(p, 500); need((await textLen(p)) > 300, 'لا شاشة دخول ولا رئيسية'); return; }   /* دخل الطالب سابقاً */
      const sec = await p.$('.sec button, button.sec, #gA, .chip, [data-sec]');
      const b = await p.getByText(/^\s*(تاسع ١|عاشر ١|سادس ١|خامس ١|ثامن ١|[^\s]+ ١)\s*$/).first();
      try { await b.click({ timeout: 1500 }); } catch (e) { if (sec) await sec.click().catch(() => {}); }
      await sleep(p, 300);
      await clickText(p, /^\s*ادخل\s*$/);
      await sleep(p, 500);
      need(/home/.test(await p.evaluate(() => location.hash)) || (await textLen(p)) > 300, 'لم يدخل الصفّ');
    });
    await steps('أول وحدة', async () => { await clickText(p, 'الفصل الأول'); need((await textLen(p)) > 300, 'الوحدة فارغة'); need(/unit/.test(await p.evaluate(() => location.hash)), 'لم تُفتح الوحدة'); });
  },
  islamic: async (p, steps) => {
    await steps('الرئيسية', async () => { need((await textLen(p)) > 300, 'الرئيسية شبه فارغة'); });
    await steps('أول وحدة', async () => {
      if (/سيُضاف قريباً/.test(await p.evaluate(() => document.body.innerText))) await clickText(p, 'الفصل الثاني');   /* islamic/9: الفصل الأول «قريباً» */
      await clickText(p, /الوحدة\s*[١1]\s*:/);
      need((await textLen(p)) > 200, 'الوحدة فارغة');
    });
    await steps('أول درس (تعلّم)', async () => { if (!(await p.getByText(/^\s*تعلّم\s*$/).count()) && /قريباً/.test(await p.evaluate(() => document.body.innerText))) return;   /* هيكلٌ بلا محتوى بعد (islamic/6) */
      await clickText(p, /^\s*تعلّم\s*$/); need((await textLen(p)) > 150, 'الدرس فارغ'); });
  },
  pcb: async (p, steps) => {
    await steps('الرئيسية', async () => { need((await textLen(p)) > 400, 'الرئيسية شبه فارغة'); });
    await steps('أول وحدة', async () => { await p.locator('text=/•\\s*0%/').first().click({ timeout: 4000 }); await sleep(p, 500); need((await textLen(p)) > 150, 'الوحدة فارغة'); });
    await steps('أول درس', async () => { await p.locator('text=/شرح تفاعلي/').first().click({ timeout: 4000 }); await sleep(p, 700); need((await textLen(p)) > 200, 'الدرس فارغ'); });
  },
  math10: async (p, steps) => {
    await steps('الرئيسية', async () => { need((await textLen(p)) > 500, 'الرئيسية شبه فارغة'); need((await p.$$('button.ls')).length > 5, 'لا دروس'); });
    await steps('أول درس', async () => {
      const [pop] = await Promise.all([p.context().waitForEvent('page', { timeout: 2500 }).catch(() => null), p.locator('button.ls').first().click()]);
      await sleep(p, 600);
      if (pop) { await pop.waitForLoadState().catch(() => {}); need((await pop.evaluate(() => document.body.innerText.length)) > 100, 'صفحة الدرس فارغة'); await pop.close(); }
      else need(p.url() !== '' && ((await textLen(p)) > 100 || (await p.$$('iframe')).length > 0), 'لم يُفتح الدرس');
    });
  },
};

function familyOf(app) {
  if (TEMPLATE.has(app.id)) return 'template';
  if (PCB.has(app.id)) return 'pcb';
  if (app.id === 'math10') return 'math10';
  return app.subject; // english | arabic | islamic
}

async function smokeApp(browser, origin, app) {
  const t0 = Date.now(), res = { id: app.id, fam: familyOf(app), ok: true, errors: [], steps: [], ms: 0 };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  const cur = { name: 'تحميل' };
  const err = m => { if (!res.errors.includes(m)) res.errors.push(`[${cur.name}] ${m}`); };
  p.on('pageerror', e => err('pageerror: ' + String(e.message).slice(0, 160)));
  p.on('console', m => { if (m.type() === 'error' && !L.allowed(m.text())) err('console.error: ' + m.text().slice(0, 160)); });
  p.on('response', r => { try { if (r.status() >= 400 && r.url().startsWith(origin)) err(`HTTP ${r.status()}: ${decodeURI(r.url().slice(origin.length))}`); } catch (e) {} });
  await p.addInitScript(L.initScript(app));
  const steps = async (name, fn) => {
    cur.name = name;
    try { await fn(); res.steps.push([name, true]); }
    catch (e) { res.steps.push([name, false, String(e.message).split('\n')[0].slice(0, 140)]); res.ok = false; }
  };
  try {
    await p.goto(origin + app.url, { waitUntil: 'load', timeout: 25000 });
    await sleep(p, 900); await L.passGate(p); await sleep(p, 300);
    await FAMILY[res.fam](p, steps);
  } catch (e) { res.ok = false; res.steps.push(['تحميل', false, String(e.message).split('\n')[0].slice(0, 140)]); }
  if (res.errors.length) res.ok = false;
  await ctx.close();
  res.ms = Date.now() - t0;
  return res;
}

async function runSmoke({ browser, origin, only, concurrency = 6 }) {
  const list = L.apps().filter(a => !only || only.includes(a.id));
  const out = new Array(list.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, list.length) }, async () => {
    while (i < list.length) { const k = i++; out[k] = await smokeApp(browser, origin, list[k]); }
  }));
  return out;
}

module.exports = { runSmoke, smokeApp, familyOf, FAMILY, clickText };
if (require.main === module) (async () => {
  const s = await L.serve(L.ROOT), b = await L.launch();
  const only = process.argv.slice(2).filter(a => !a.startsWith('--'));
  const t = Date.now(), rs = await runSmoke({ browser: b, origin: s.origin, only: only.length ? only : null });
  for (const r of rs) {
    console.log((r.ok ? '✔' : '✘'), r.id.padEnd(12), r.fam.padEnd(9), (r.ms / 1000).toFixed(1) + 's', r.steps.filter(x => !x[1]).map(x => `{${x[0]}: ${x[2]}}`).join(' '), r.errors.join(' | '));
  }
  console.log(((Date.now() - t) / 1000).toFixed(0) + 's');
  await b.close(); s.close(); process.exit(rs.every(r => r.ok) ? 0 : 1);
})();
