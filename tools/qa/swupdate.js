/* اختبار وصول التحديث: يرفع V في نسخةٍ مؤقّتة من sw.js ويتأكّد أن العامل الجديد يتسلّم الصفحة، وأن ذاكرة النسخة القديمة تُحذف،
   وأن ذواكر المواد الأخرى (بادئات مختلفة) لا تُمسّ. لا يعدّل المستودع (ينسخ sw.js وحده إلى مجلّد مؤقّت ويربط الباقي برموز). */
const fs = require('fs'), path = require('path'), os = require('os');
const L = require('./lib.js');
const DEFAULT = ['math5', 'english10', 'islamic10', 'physics10'];

function mirror(app) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-sw-'));
  fs.symlinkSync(path.join(L.ROOT, 'shared'), path.join(tmp, 'shared'));
  const src = path.join(L.ROOT, app.dir), dst = path.join(tmp, app.dir);
  (function cp(s, d) {
    fs.mkdirSync(d, { recursive: true });
    for (const e of fs.readdirSync(s, { withFileTypes: true })) {
      const a = path.join(s, e.name), b = path.join(d, e.name);
      if (e.isDirectory()) cp(a, b); else if (e.name === 'sw.js') fs.copyFileSync(a, b); else fs.symlinkSync(a, b);
    }
  })(src, dst);
  return { tmp, sw: path.join(dst, 'sw.js') };
}

async function updateTest(browser, app) {
  const m = mirror(app), srv = await L.serve(m.tmp), res = { id: app.id, ok: false, msg: '' };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } }), p = await ctx.newPage();
  try {
    await p.addInitScript(L.initScript(app));
    await p.goto(srv.origin + app.url, { waitUntil: 'load' });
    const P = fs.readFileSync(m.sw, 'utf8').match(/const\s+P\s*=\s*["']([^"']+)["']/)[1];
    await p.evaluate(async () => { await navigator.serviceWorker.ready; });
    await p.waitForTimeout(800);
    await p.evaluate(async () => { await caches.open('zzz-other-v1'); });   // ذاكرة «مادة أخرى» يجب ألّا تُحذف
    const before = await p.evaluate(async P => (await caches.keys()).filter(k => k.startsWith(P)), P);
    if (before.length !== 1) throw new Error('ذواكر المادة قبل التحديث: ' + before.join(','));
    // رفع V
    const txt = fs.readFileSync(m.sw, 'utf8'), nv = txt.replace(/(const\s+V\s*=\s*P\s*\+\s*")([^"]+)(")/, '$1v-qa-9999$3');
    if (nv === txt) throw new Error('لم أجد تعريف V = P + "…"');
    fs.writeFileSync(m.sw, nv);
    let reloaded = false; p.on('framenavigated', f => { if (f === p.mainFrame()) reloaded = true; });
    const safe = async (fn, arg) => { for (let k = 0; k < 6; k++) { try { return await p.evaluate(fn, arg); } catch (e) { if (!/context was destroyed|navigation/i.test(e.message)) throw e; await p.waitForTimeout(400); } } return null; };
    await safe(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); });
    let after = [];
    for (let i = 0; i < 40; i++) { await p.waitForTimeout(250); after = (await safe(async () => (await caches.keys()))) || []; if (after.includes(P + 'v-qa-9999') && !after.includes(before[0])) break; }
    if (!after.includes(P + 'v-qa-9999')) throw new Error('لم تُنشأ ذاكرة النسخة الجديدة: ' + after.join(','));
    if (after.includes(before[0])) throw new Error('ذاكرة النسخة القديمة لم تُحذف: ' + before[0]);
    if (!after.includes('zzz-other-v1')) throw new Error('حُذفت ذاكرة مادةٍ أخرى! ' + after.join(','));
    res.ok = true; res.msg = `${before[0]} ← ${P}v-qa-9999؛ ذاكرة المادة الأخرى سليمة` + (reloaded ? '؛ أُعيد تحميل الصفحة تلقائياً' : '');
  } catch (e) { res.msg = String(e.message).split('\n')[0].slice(0, 160); }
  await ctx.close(); srv.close(); try { fs.rmSync(m.tmp, { recursive: true, force: true }); } catch (e) {}
  return res;
}
async function runSwUpdate({ browser, targets = DEFAULT }) {
  const out = [];
  for (const id of targets) { const a = L.apps().find(x => x.id === id); if (a) out.push(await updateTest(browser, a)); }
  return out;
}
module.exports = { runSwUpdate };
if (require.main === module) (async () => {
  const b = await L.launch(), t = process.argv.slice(2);
  const r = await runSwUpdate({ browser: b, targets: t.length ? t : undefined });
  r.forEach(x => console.log(x.ok ? '✔' : '✘', x.id.padEnd(10), x.msg));
  await b.close(); process.exit(r.every(x => x.ok) ? 0 : 1);
})();
