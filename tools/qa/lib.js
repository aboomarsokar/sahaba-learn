/* أدوات مشتركة لحزمة الفحص: خادم ثابت، تحميل Playwright، قائمة التطبيقات. */
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { try { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); } catch (e2) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); } }

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf' };

/** خادم ثابت على مجلّد (الجذر أو _site). الاستجابة بلا ترويسات تخزين فيتحقّق الفحص من عامل الخدمة وحده. */
function serve(dir, opts = {}) {
  const delay = opts.delay || 0;
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(dir, p);
      if (!f.startsWith(dir)) { rsp.writeHead(403); return rsp.end(); }
      fs.stat(f, (e, st) => {
        if (e || !st.isFile()) { rsp.writeHead(404); return rsp.end('not found'); }
        const send = () => { rsp.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'content-length': st.size }); fs.createReadStream(f).pipe(rsp); };
        delay ? setTimeout(send, delay) : send();
      });
    });
    srv.listen(0, '127.0.0.1', () => res({ srv, port: srv.address().port, origin: 'http://127.0.0.1:' + srv.address().port, close: () => srv.close() }));
  });
}

/** كل تطبيقات subjects.json: {id, subject, grade, dir, publish, key} (مفتاح الجلسة = id المادة+الصف كما تقرأه الأغلفة). */
function apps() {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'subjects.json'), 'utf8'));
  const out = [];
  for (const s of d.subjects) for (const [g, e] of Object.entries(s.grades || {})) {
    if (e.shared) continue;
    out.push({ id: s.id + g, subject: s.id, grade: g, dir: e.dir, publish: e.publish || '', url: '/' + e.dir + '/' + (e.publish ? e.publish + '/' : '') });
  }
  return out;
}

/** سكربت تهيئة: ملفّ شخصي تجريبي وتجاوز الغلاف والجولة وبوابة الحكمة لكلّ المفاتيح المحتملة. */
function initScript(app) {
  const keys = [app.subject, app.subject + app.grade, app.subject + '-' + app.grade, app.dir, app.subject + '/' + app.grade, 'math', 'science', 'math5', 'math6', 'science5', 'science6'];
  return `(()=>{try{
  var ks=${JSON.stringify(keys)};
  localStorage.setItem('sahaba-portal-profile',JSON.stringify({first:'تجربة',father:'أ',family:'ب'}));
  ks.forEach(function(k){try{sessionStorage.setItem('sw-gate:'+k,'1');sessionStorage.setItem('sahaba-cover:'+k,'1');localStorage.setItem('kx-tour:'+k,'1');sessionStorage.setItem('wisdom-gate:'+k,'1')}catch(e){}});
  }catch(e){}})()`;
}

/** أخطاء console المسموحة (لا تُعدّ فشلاً): مصادر خارجية، وسجلّ شبكة عن موارد غير ضرورية. */
const ALLOW = [/favicon/i, /Failed to load resource.*(drive\.google|youtube|googleusercontent|gstatic|fonts\.g)/i, /net::ERR_(INTERNET_DISCONNECTED|NAME_NOT_RESOLVED|BLOCKED|CONNECTION|TUNNEL|PROXY|FAILED)/i, /ERR_CERT/i, /speechSynthesis/i];
const allowed = t => ALLOW.some(r => r.test(t));

async function launch(extra = {}) { return chromium.launch(extra); }

/** يمرّر بوابة الحكمة إن ظهرت. */
async function passGate(page) {
  for (let i = 0; i < 3; i++) {
    const b = await page.$('text=/^\\s*التالي\\s*[›‹>]?\\s*$/');
    if (!b) break;
    try { if (await b.isVisible()) { await b.click({ timeout: 800 }); await page.waitForTimeout(250); } else break; } catch (e) { break; }
  }
}

module.exports = { ROOT, serve, apps, initScript, allowed, launch, chromium, passGate, MIME };
