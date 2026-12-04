/* فحوص ساكنة بلا متصفّح: سلامة التخزين المؤقّت لكل تطبيق، وحجم الموقع، وبادئات الذواكر. */
const fs = require('fs'), path = require('path');
const { ROOT } = require('./lib.js');

const SKIPDIR = new Set(['_site', '.git', 'node_modules', '__pycache__', 'tools']);
function findSw(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIPDIR.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) findSw(p, out);
    else if (e.name === 'sw.js') out.push(dir);
  }
  return out;
}
const rel = d => path.relative(ROOT, d) || '.';

/** يستخرج مصفوفة نصوص من تعريف CORE في sw.js */
function coreOf(sw) {
  const m = sw.match(/(?:const|,)\s*(?:CORE|FILES)\s*=\s*\[([\s\S]*?)\]\s*[;,]/);
  return m ? [...m[1].matchAll(/["']([^"']+)["']/g)].map(x => x[1]) : [];
}
const norm = f => f.replace(/^\.\//, '').split('?')[0].split('#')[0];

/** ملفات الصفحة المحلية (script src / link href / img src) من index.html */
function localRefs(html) {
  const refs = new Set();
  for (const m of html.matchAll(/<(script|link|img|source|audio|video)\b([^>]*?)\b(?:src|href)\s*=\s*["']([^"'#]+)["']/gi)) {
    const u = m[3];
    if (m[1].toLowerCase() === 'link' && /apple-touch-icon|rel=["']?(alternate|canonical|prefetch|dns-prefetch|preconnect)/i.test(m[2] + html.slice(m.index, m.index + m[0].length + 80))) continue;
    if (u.endsWith('/') || /[+{}$]|'\s*\+/.test(u)) continue;   /* مجلّد أو قالب نصّي مولَّد بالجافاسكربت */
    if (/^(https?:|data:|\/\/|mailto:|javascript:|blob:)/i.test(u)) continue;
    refs.add(norm(decodeURI(u)));
  }
  return [...refs];
}

function cacheIntegrity() {
  const rows = [], prefixes = [];
  const dirs = findSw(ROOT).sort();
  for (const d of dirs) {
    const name = rel(d), issues = [], notes = [];
    const sw = fs.readFileSync(path.join(d, 'sw.js'), 'utf8');
    if (/unregister\(\)/.test(sw) && !/addEventListener\(\s*["']fetch/.test(sw)) { rows.push({ name, P: '(متقاعد)', V: '-', files: 0, mb: 0, issues: [], notes: ['تطبيق متقاعد: يمسح ذاكرته ويُلغي نفسه'] }); continue; }
    const P = (sw.match(/const\s+P\s*=\s*["']([^"']+)["']/) || sw.match(/startsWith\(\s*["']([\w-]+-)["']\s*\)/) || [])[1];
    const Vm = sw.match(/(?:const|,)\s*V\s*=\s*(?:P\s*\+\s*)?["']([^"']+)["']/);
    if (!P) issues.push('لا بادئة P');
    if (!Vm) issues.push('لا V');
    if (/(^|[^.\w])caches\.match\(/.test(sw.replace(/\/\*[\s\S]*?\*\//g, ''))) issues.push('caches.match العامة (تبحث في ذواكر كل المواد)');
    if (!/\bown\s*=\s*\(/.test(sw) && !/caches\.open\(V\)\.then\(c\s*=>\s*c\.match/.test(sw)) issues.push('لا own()');
    if (P && !new RegExp('startsWith\\(\\s*(P|["\']' + P.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '["\'])\\s*\\)').test(sw)) issues.push('الحذف لا يقيَّد ببادئة المادة');
    if (/k\s*!==\s*V\s*\)/.test(sw) && !/startsWith/.test(sw)) issues.push('k !== V وحدها');
    if (P) prefixes.push({ P, dir: name });
    // الملفّات: CORE + precache.json
    const core = coreOf(sw), pcf = path.join(d, 'precache.json');
    let pc = null;
    if (fs.existsSync(pcf)) {
      try { pc = JSON.parse(fs.readFileSync(pcf, 'utf8')).files || []; } catch (e) { issues.push('precache.json غير صالح'); }
    } else if (name !== '.') notes.push('بلا precache.json');
    const listed = [...core.map(x => ['CORE', x]), ...(pc || []).map(x => ['precache', x])];
    let missing = 0;
    for (const [k, f] of listed) {
      const f2 = norm(f);
      if (f2 === '' || f2 === '.' || f2.endsWith('/')) { if (!fs.existsSync(path.join(d, f2, 'index.html'))) { issues.push(`${k}: مجلّد بلا index.html «${f}»`); missing++; } continue; }
      if (!fs.existsSync(path.resolve(d, decodeURI(f2)))) { if (missing++ < 4) issues.push(`${k}: ملف مفقود «${f}»`); }
    }
    if (missing > 4) issues.push(`… و${missing - 4} ملفاً مفقوداً آخر`);
    if (pc) { const dup = pc.length - new Set(pc.map(norm)).size; if (dup) notes.push(`${dup} مكرّر`); }
    // كل ملف محلي في index.html يجب أن يكون في CORE أو precache (وإلا لن يعمل التطبيق بلا إنترنت)
    const ix = path.join(d, 'index.html');
    let bytes = 0, count = 0;
    if (pc) {
      for (const f of pc) { try { bytes += fs.statSync(path.resolve(d, decodeURI(norm(f)))).size; count++; } catch (e) {} }
      if (fs.existsSync(ix)) {
        const have = new Set([...core, ...pc].map(norm).map(x => path.posix.normalize(x)));
        const miss = localRefs(fs.readFileSync(ix, 'utf8')).filter(r => !have.has(path.posix.normalize(r)) && r !== 'index.html');
        // السكربتات المؤجَّلة بعد الحمل (كسولة) لا تُفحص هنا؛ نبلّغ عن الباقي
        if (miss.length) issues.push('في index.html ولا في precache: ' + miss.slice(0, 4).join('، ') + (miss.length > 4 ? ` (+${miss.length - 4})` : ''));
      }
    }
    // ملفّات في مجلّد التطبيق لم تدخل precache (لن تعمل بلا إنترنت إن طُلبت): ننبّه فقط
    if (pc) {
      const listedSet = new Set(pc.map(f => path.resolve(d, decodeURI(norm(f)))).concat(core.map(f => path.resolve(d, decodeURI(norm(f)))))), extra = [];
      (function walk(x) { for (const e of fs.readdirSync(x, { withFileTypes: true })) { const f = path.join(x, e.name); if (e.isDirectory()) { if (!['_src', 'node_modules'].includes(e.name)) walk(f); } else if (!listedSet.has(f) && !/(^|\/)(sw\.js|precache\.json)$|\.(py|md|txt)$/.test(f)) extra.push(path.relative(d, f)); } })(d);
      if (extra.length) notes.push(`${extra.length} ملفاً غير مخزَّن مسبقاً: ${extra.slice(0, 3).join('، ')}`);
    }
    rows.push({ name, P, V: Vm ? Vm[1] : null, files: count || (pc ? pc.length : 0), mb: +(bytes / 1048576).toFixed(2), issues, notes });
  }
  // تضارب البادئات: متطابقة، أو إحداها بادئة الأخرى، أو تطابق قائمة DEAD في البوابة
  const gl = [];
  for (let i = 0; i < prefixes.length; i++) for (let j = i + 1; j < prefixes.length; j++) {
    const a = prefixes[i], b = prefixes[j];
    if (a.P.startsWith(b.P) || b.P.startsWith(a.P)) gl.push(`تضارب بادئتين: «${a.P}» (${a.dir}) و«${b.P}» (${b.dir})`);
  }
  const root = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const dead = ((root.match(/const\s+DEAD\s*=\s*\[([^\]]*)\]/) || [])[1] || '').match(/["']([^"']+)["']/g) || [];
  for (const dd of dead.map(x => x.slice(1, -1))) for (const p of prefixes) if (p.P.startsWith(dd)) gl.push(`DEAD في sw.js الجذر («${dd}») يحذف ذاكرة تطبيقٍ حيّ «${p.P}» (${p.dir})`);
  return { rows, global: gl };
}

function siteSize() {
  const out = path.join(ROOT, '_site');
  if (!fs.existsSync(out)) return null;
  const sizes = {}; let total = 0;
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else { const s = fs.statSync(p).size; total += s; const r = path.relative(out, p).split(path.sep); const k = r.length > 2 ? r[0] + '/' + r[1] : r[0]; sizes[k] = (sizes[k] || 0) + s; }
    }
  })(out);
  const top = Object.entries(sizes).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => [k, +(v / 1048576).toFixed(1)]);
  return { totalMB: +(total / 1048576).toFixed(1), top };
}

module.exports = { cacheIntegrity, siteSize, findSw };
if (require.main === module) {
  const r = cacheIntegrity();
  for (const x of r.rows) console.log((x.issues.length ? '✘' : '✔').padEnd(2), x.name.padEnd(22), (x.P || '?').padEnd(10), String(x.V).padEnd(8), `${x.files} ملف ${x.mb}MB`, x.issues.join(' ; '), x.notes.join(' ; '));
  r.global.forEach(g => console.log('✘', g));
  console.log(JSON.stringify(siteSize()));
}
