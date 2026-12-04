/* أدوات مشتركة لحزمة الفحص: خادم ثابت، تحميل Playwright، قائمة التطبيقات. */
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.resolve(__dirname, '..', '..');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { try { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); } catch (e2) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); } }

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf' };

/** خادم ثابت على مجلّد (الجذر أو _site). الاستجابة بلا ترويسات تخزين فيتحقّق الفحص من عامل الخدمة وحده. */
function serve(dir, opts = {}) {
  const delay = opts.delay || 0, gz = !!opts.gzip, gzc = new Map();   /* gzip يحاكي GitHub Pages (يضغط النصوص فقط) */
  const TEXT = new Set(['.html', '.js', '.json', '.css', '.svg', '.webmanifest']);
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(dir, p);
      if (!f.startsWith(dir)) { rsp.writeHead(403); return rsp.end(); }
      fs.stat(f, (e, st) => {
        if (e || !st.isFile()) { rsp.writeHead(404); return rsp.end('not found'); }
        const ext = path.extname(f), ct = MIME[ext] || 'application/octet-stream';
        const send = () => {
          if (gz && TEXT.has(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) {
            let buf = gzc.get(f); if (!buf) { buf = zlib.gzipSync(fs.readFileSync(f), { level: 6 }); gzc.set(f, buf); }
            rsp.writeHead(200, { 'content-type': ct, 'content-encoding': 'gzip', 'content-length': buf.length }); return rsp.end(buf);
          }
          rsp.writeHead(200, { 'content-type': ct, 'content-length': st.size }); fs.createReadStream(f).pipe(rsp);
        };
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

/** سكربت تهيئة: ملفّ شخصي تجريبي، وتجاوز الغلاف والجولة وبوابة الحكمة لأيّ id (يُعترض getItem للمفاتيح المعروفة). */
function initScript(app) {
  return `(()=>{try{
  localStorage.setItem('sahaba-portal-profile',JSON.stringify({first:'تجربة',father:'أ',family:'ب'}));
  var P=/^(kx-tour:|sahaba-cover:|sw-gate:)/;
  [Storage.prototype].forEach(function(pr){var g=pr.getItem;pr.getItem=function(k){if(P.test(String(k)))return '1';return g.call(this,k)}});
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
