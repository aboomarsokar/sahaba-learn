/* اختبار العمل بلا إنترنت فعلياً: يسجّل عامل الخدمة، يحمّل التطبيق، ينتظر التخزين المسبق، ثم context.setOffline(true)،
   يعيد التحميل، ويفتح درساً واختباراً. يُسجَّل كلّ طلبٍ محلّي فشل أثناء الانقطاع (= ملفّ لم يُخزَّن). */
const L = require('./lib.js');
const { FAMILY, familyOf, clickText } = require('./smoke.js');
const sleep = (p, ms) => p.waitForTimeout(ms);
const need = (c, m) => { if (!c) throw new Error(m); };

const DEFAULT = ['math5', 'science8', 'english10', 'arabic9', 'islamic10', 'physics10'];

const QUIZ = {
  template: async p => { await p.evaluate(() => { location.hash = '#lesson/0/0/99'; }); await sleep(p, 600); await p.click('#deck .lv >> nth=0'); await sleep(p, 500); need(await p.$('#ops .op'), 'لم يبدأ الاختبار'); },
  english: async p => { await p.evaluate(() => { location.hash = '#home'; }); await sleep(p, 500); await clickText(p, /^\s*الاختبارات\s*$/).catch(() => clickText(p, 'Tests')); need((await p.evaluate(() => document.body.innerText.length)) > 150, 'صفحة الاختبارات فارغة'); },
  arabic: async p => { await clickText(p, 'اختبار الوحدة'); await sleep(p, 500); need((await p.evaluate(() => document.body.innerText.length)) > 200, 'اختبار الوحدة فارغ'); },
  islamic: async p => { await clickText(p, /تحدّي/); await sleep(p, 500); need((await p.evaluate(() => document.body.innerText.length)) > 150, 'التحدّي فارغ'); },
  pcb: async p => { await clickText(p, /مستكشف/); await sleep(p, 700); need((await p.evaluate(() => document.body.innerText.length)) > 150, 'الاختبار فارغ'); },
  math10: async () => {},
};

async function offlineApp(browser, origin, app, cold) {
  const res = { id: app.id, ok: false, stages: [], failedReqs: [], cached: 0, total: 0, errors: [] };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const p = await ctx.newPage();
  const cur = { name: 'تحميل' };
  p.on('pageerror', e => res.errors.push(`[${cur.name}] pageerror: ${e.message.slice(0, 120)}`));
  p.on('console', m => { if (m.type() === 'error' && !L.allowed(m.text()) && !/ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(m.text())) res.errors.push(`[${cur.name}] console.error: ${m.text().slice(0, 120)}`); });
  p.on('requestfailed', r => { if (r.url().startsWith(origin) && ctxOffline.v && !/precache\.json$/.test(r.url())) res.failedReqs.push(decodeURI(r.url().slice(origin.length))); });
  const ctxOffline = { v: false };
  await p.addInitScript(L.initScript(app));
  const stage = async (name, fn) => { cur.name = name; try { await fn(); res.stages.push([name, true]); } catch (e) { res.stages.push([name, false, String(e.message).split('\n')[0].slice(0, 150)]); throw e; } };
  const fam = familyOf(app), base = origin + app.url;
  try {
    await stage('تسجيل عامل الخدمة والتخزين المسبق', async () => {
      await p.goto(base, { waitUntil: 'load' }); await sleep(p, 1200); await L.passGate(p);
      const reg = await p.evaluate(async () => { if (!('serviceWorker' in navigator)) return 'no-sw'; const r = await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(() => r(null), 12000))]); if (!r) return 'timeout'; if (r.active) r.active.postMessage({ type: 'precache' }); return 'ok'; });
      need(reg === 'ok', 'عامل الخدمة لم يُسجَّل: ' + reg);
      // ننتظر امتلاء الذاكرة (أو توقّف التقدّم)
      let last = -1, still = 0, have = 0, total = 0;
      for (let i = 0; i < 80; i++) {
        const st = await p.evaluate(async base => {
          const names = (await caches.keys()), out = { n: 0 };
          let list = null; try { list = (await (await fetch(base + 'precache.json', { cache: 'no-store' })).json()).files; } catch (e) {}
          let have = 0, total = list ? list.length : 0;
          if (list) for (const f of list) { if (await caches.match(new URL(f, base).href, { ignoreSearch: true })) have++; }
          return { have, total, names };
        }, base);
        have = st.have; total = st.total;
        if (!total || have >= total) break;
        still = have > last ? 0 : still + 1; last = have; if (still > 12) break;
        await sleep(p, 500);
      }
      res.cached = have; res.total = total;
      need(!total || have >= total, `التخزين المسبق ناقص: ${have}/${total}`);
      // تأكّد أن الصفحة مضبوطة بعامل الخدمة (controller) وإلا أعد تحميلها مرّة
      const ctl = await p.evaluate(() => !!navigator.serviceWorker.controller);
      if (!ctl) { await p.reload({ waitUntil: 'load' }); await sleep(p, 800); }
    });
    // نمرّ على الدرس مرّةً واحدة متّصلين ليُخزَّن ما يُحمَّل عند الطلب (صور/ملفات كسولة) — سلوك الطالب الفعلي
    if (!cold) await stage('زيارة أولى متّصلة (تسخين)', async () => { const steps = async (n, fn) => { try { await fn(); } catch (e) {} }; await FAMILY[fam](p, steps); });
    await stage('انقطاع الشبكة وإعادة التحميل', async () => {
      await ctx.setOffline(true); ctxOffline.v = true;
      await p.goto(base, { waitUntil: 'load', timeout: 20000 }); await sleep(p, 1200); await L.passGate(p);
      need((await p.evaluate(() => document.body.innerText.length)) > 60, 'الصفحة فارغة بلا إنترنت');
    });
    await stage('فتح الوحدة والدرس بلا إنترنت', async () => {
      const bad = []; const steps = async (n, fn) => { try { await fn(); } catch (e) { bad.push(n + ': ' + String(e.message).split('\n')[0].slice(0, 80)); } };
      await FAMILY[fam](p, steps); need(!bad.length, bad.join(' ; '));
    });
    await stage('الاختبار بلا إنترنت', async () => { await QUIZ[fam](p); });
    res.ok = !res.errors.length;
  } catch (e) { res.ok = false; }
  res.failedReqs = [...new Set(res.failedReqs)];
  if (res.failedReqs.length) res.ok = false;
  await ctx.close();
  return res;
}

async function runOffline({ browser, origin, targets = DEFAULT, cold = false }) {
  const out = [];
  await Promise.all(targets.map(async id => { const a = L.apps().find(x => x.id === id); if (a) out.push(await offlineApp(browser, origin, a, cold)); }));
  return out.sort((a, b) => a.id.localeCompare(b.id));
}
module.exports = { runOffline, DEFAULT };
if (require.main === module) (async () => {
  const s = await L.serve(L.ROOT), b = await L.launch();
  const t = process.argv.slice(2).filter(x => !x.startsWith('--'));
  const r = await runOffline({ browser: b, origin: s.origin, targets: t.length ? t : (process.argv.includes('--all') ? L.apps().map(a => a.id) : DEFAULT), cold: process.argv.includes('--cold') });
  for (const x of r) {
    console.log(x.ok ? '✔' : '✘', x.id.padEnd(11), `ذاكرة ${x.cached}/${x.total}`, x.stages.filter(y => !y[1]).map(y => `{${y[0]}: ${y[2]}}`).join(' '), x.errors.slice(0, 2).join(' | '));
    if (x.failedReqs.length) console.log('    طلبات فشلت بلا إنترنت (' + x.failedReqs.length + '):', x.failedReqs.slice(0, 8).join('  '));
  }
  await b.close(); s.close(); process.exit(r.every(x => x.ok) ? 0 : 1);
})();
