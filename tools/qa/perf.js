/* قياس الأداء على هاتفٍ ضعيف: معالج ×4 أبطأ وشبكة 3G بطيئة (CDP)، خادم يضغط gzip كـGitHub Pages.
   الاستعمال: node tools/qa/perf.js [تطبيقات…] [--json]   (الافتراضي: math9 science7 english10 arabic9 physics10)
   يقيس لكلّ تطبيقٍ: زمن أول طلاء (FCP) وأكبر طلاء (LCP) وحدث load وظهور المحتوى وزمن فتح أول درس بعد النقر، ومجموع الحجم المنقول وعدد الطلبات، والمهامّ الطويلة. أولاً بلا ذاكرة (زيارة أولى) ثم بزيارةٍ ثانية بعد عامل الخدمة. */
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const L = require('./lib.js');
const { FAMILY, familyOf } = require('./smoke.js');
const sleep = (p, ms) => p.waitForTimeout(ms);
const SLOW3G = { offline: false, latency: 400, downloadThroughput: 400 * 1024 / 8, uploadThroughput: 400 * 1024 / 8 };
const FAST3G = { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 };

async function measure(browser, origin, app, net, cpu, warm) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, serviceWorkers: warm ? 'allow' : 'block' });
  const p = await ctx.newPage(); await p.addInitScript(L.initScript(app));
  await p.addInitScript(() => {
    window.__m = { lcp: 0, long: 0, lt: 0, content: 0 };
    try { const chk = () => { if (!window.__m.content && document.body && document.body.innerText.length > 150) window.__m.content = performance.now(); }; new MutationObserver(chk).observe(document, { childList: true, subtree: true, characterData: true }); document.addEventListener('DOMContentLoaded', chk); window.addEventListener('load', chk); } catch (e) {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__m.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) { window.__m.long += Math.max(0, e.duration - 50); window.__m.lt++; } }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  });
  if (warm) {   // زيارة أولى سريعة بلا خنق لتسجيل العامل وتعبئة ذاكرته
    await p.goto(origin + app.url, { waitUntil: 'load' }); await sleep(p, 1500);
    await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; r.active && r.active.postMessage({ type: 'precache' }); }).catch(() => {});
    await sleep(p, 6000);
  }
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', net); await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  let bytes = 0, reqs = 0; const sizes = [];
  const reqUrl = {}; cdp.on('Network.responseReceived', e => { reqUrl[e.requestId] = e.response.url; });
  cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength || 0; reqs++; if (!(reqUrl[e.requestId] || '').startsWith('data:')) sizes.push([decodeURI((reqUrl[e.requestId] || '').replace(origin, '')), e.encodedDataLength || 0]); });
  const t0 = Date.now();
  await p.goto(origin + app.url, { waitUntil: 'load', timeout: 180000 });
  p.setDefaultTimeout(20000);
  const loadMs = Date.now() - t0;
  const nav = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0], f = performance.getEntriesByName('first-contentful-paint')[0]; return { ttfb: n.responseStart, dcl: n.domContentLoadedEventEnd, load: n.loadEventEnd, fcp: f ? f.startTime : 0 }; });
  // ظهور المحتوى: نص كافٍ في الصفحة (بعد تمرير بوابة الحكمة إن وُجدت)
  await L.passGate(p);
  await p.waitForFunction(() => window.__m.content > 0, null, { timeout: 30000 }).catch(() => {});
  const contentMs = await p.evaluate(() => window.__m.content);
  // زمن التفاعل: النقر على أول وحدة/درس حتى ظهور المحتوى
  let openMs = null;
  try {
    const fam = familyOf(app); let first = true;
    const steps = async (n, fn) => { if (!first) return; first = false; };
    const tStart = Date.now();
    if (fam === 'template') { await p.evaluate(() => { location.hash = '#lesson/0/0'; }); await p.waitForSelector('#deck .dc', { timeout: 30000 }); }
    else if (fam === 'english') { await p.locator('text=الفصل الأول >> visible=true').first().click(); await p.waitForTimeout(100); await p.locator('text=/UNIT 1\\b/ >> visible=true').first().click(); await p.waitForFunction(() => /lesson/.test(location.hash), null, { timeout: 30000 }); }
    else if (fam === 'pcb') { await p.locator('text=/•\\s*0%/').first().click(); await p.waitForTimeout(200); await p.locator('text=/شرح تفاعلي/').first().click(); await p.waitForTimeout(500); }
    else if (fam === 'arabic') { const e = await p.$('text=/^\\s*ادخل\\s*$/ >> visible=true'); if (e) { await p.getByText(/^\s*[^\s]+ ١\s*$/).first().click().catch(() => {}); await e.click(); await sleep(p, 300); } await p.locator('text=الفصل الأول >> visible=true').first().click(); await p.waitForFunction(() => /unit/.test(location.hash), null, { timeout: 30000 }); }
    else if (fam === 'islamic') { await p.locator('text=/الوحدة\\s*[١1]\\s*:/ >> visible=true').first().click(); await p.waitForTimeout(500); }
    openMs = Date.now() - tStart;
  } catch (e) { openMs = null; }
  await sleep(p, 600);
  const m = await p.evaluate(() => window.__m);
  await ctx.close();
  return { ttfb: Math.round(nav.ttfb), dcl: Math.round(nav.dcl), fcp: Math.round(nav.fcp), lcp: Math.round(m.lcp), load: Math.round(nav.load), loadWall: loadMs, content: Math.round(contentMs), open: openMs, kb: Math.round(bytes / 1024), reqs, top: sizes.sort((a, b) => b[1] - a[1]).slice(0, 4).map(([u, n]) => u + ' ' + Math.round(n / 1024) + 'KB'), tbt: Math.round(m.long), longTasks: m.lt };
}

function staticSizes() {
  const out = {};
  for (const a of L.apps()) {
    const dir = path.join(L.ROOT, a.dir, a.publish || '');
    const ix = path.join(dir, 'index.html'); if (!fs.existsSync(ix)) continue;
    const raw = fs.readFileSync(ix); const gz = zlib.gzipSync(raw, { level: 6 }).length;
    let total = 0, files = 0, big = [];
    (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== '_src') walk(f); } else { const s = fs.statSync(f).size; total += s; files++; big.push([path.relative(dir, f), s]); } } })(dir);
    big.sort((x, y) => y[1] - x[1]);
    let pcb = 0, pcn = 0; const pcf = path.join(dir, 'precache.json');
    if (fs.existsSync(pcf)) for (const f of JSON.parse(fs.readFileSync(pcf, 'utf8')).files) { try { pcb += fs.statSync(path.resolve(dir, decodeURI(f.split('?')[0]))).size; pcn++; } catch (e) {} }
    out[a.id] = { indexKB: Math.round(raw.length / 1024), indexGzKB: Math.round(gz / 1024), totalMB: +(total / 1048576).toFixed(2), files, precacheMB: +(pcb / 1048576).toFixed(2), precacheFiles: pcn, top: big.slice(0, 3).map(([n, s]) => `${n} ${Math.round(s / 1024)}KB`) };
  }
  return out;
}
module.exports = { measure, staticSizes, SLOW3G, FAST3G };

if (require.main === module) (async () => {
  const args = process.argv.slice(2), ids = args.filter(a => !a.startsWith('--'));
  const targets = ids.length ? ids : ['math9', 'science7', 'english10', 'arabic9', 'physics10'];
  const s = await L.serve(L.ROOT, { gzip: true }), b = await L.launch();
  const sz = staticSizes(), res = {};
  for (const id of targets) {
    const app = L.apps().find(a => a.id === id);
    const cold = await measure(b, s.origin, app, SLOW3G, 4, false).catch(e => ({ err: String(e.message).slice(0, 100) }));
    const warm = await measure(b, s.origin, app, SLOW3G, 4, true).catch(e => ({ err: String(e.message).slice(0, 100) }));
    res[id] = { static: sz[id], cold, warm };
    console.error(id, JSON.stringify({ cold, warm }));
  }
  if (args.includes('--json')) console.log(JSON.stringify({ sizes: sz, res }, null, 1));
  else { console.log('| التطبيق | index KB (gz) | حجم المجلد MB | precache MB | FCP | LCP | load | المحتوى | فتح درس | ك.ب منقول | TBT |'); for (const id of targets) { const r = res[id], st = r.static, c = r.cold; console.log(`| ${id} | ${st.indexKB} (${st.indexGzKB}) | ${st.totalMB} | ${st.precacheMB} | ${c.fcp} | ${c.lcp} | ${c.load} | ${c.content} | ${c.open} | ${c.kb} | ${c.tbt} |`); } }
  await b.close(); s.close();
})();
