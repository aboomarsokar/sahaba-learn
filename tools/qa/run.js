#!/usr/bin/env node
/* حزمة فحص الجودة الآلية — أمر واحد:  node tools/qa/run.js [--fast] [--no-build] [--only a,b] [--json out.json]
   المراحل: build · size · cache · tts · content · unit · smoke · func · quizdata · swupdate · offline
   --fast: يختصر مرحلة «بلا إنترنت» إلى ٣ تطبيقات (تُشغَّل الباقي بلا اختصار) ويتخطّى فحص المحتوى الثقيل؛ الهدف ≤ دقيقتين.
   رمز الخروج: 0 كلّها نجحت، 1 فشلٌ واحدٌ على الأقل. */
const { spawnSync } = require('child_process');
const fs = require('fs'), path = require('path');
const L = require('./lib.js');
const ST = require('./static.js');

const args = process.argv.slice(2), FAST = args.includes('--fast');
const only = (args.find(a => a.startsWith('--only=')) || (args.includes('--only') ? '--only=' + args[args.indexOf('--only') + 1] : '')).slice(7).split(',').filter(Boolean);
const want = k => (!only.length || only.includes(k)) && !(k === 'build' && args.includes('--no-build'));
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const T0 = Date.now(), results = [];   // {stage, name, ok, detail}
const rec = (stage, name, ok, detail = '') => { results.push({ stage, name, ok, detail }); };
const sec = t => console.log('\n━━ ' + t + ' ' + '━'.repeat(Math.max(0, 70 - t.length)));
const run = (cmd, argv, opts = {}) => spawnSync(cmd, argv, { cwd: L.ROOT, encoding: 'utf8', timeout: opts.timeout || 120000, env: { ...process.env, NODE_PATH: process.env.NODE_PATH || '/opt/node-tools/node_modules' } });
const lastLine = r => ((r.stdout || '') + (r.stderr || '')).trim().split('\n').filter(Boolean).slice(-1)[0] || '';

(async () => {
  // ١) البناء + الحجم
  if (want('build')) {
    sec('البناء وحجم الموقع');
    const r = run('python3', ['tools/build_site.py'], { timeout: 300000 });
    const ok = r.status === 0; rec('build', 'python3 tools/build_site.py', ok, ok ? lastLine(r) : lastLine(r));
    console.log(ok ? '✔ ' + lastLine(r) : '✘ فشل البناء\n' + (r.stderr || r.stdout).slice(-600));
  }
  if (want('build') || want('size')) {
    const sz = ST.siteSize();
    if (sz) {
      const ok = sz.totalMB < 1024 * 0.9;
      rec('size', 'حجم الموقع < 1 غ.ب', ok, `${sz.totalMB} م.ب`);
      console.log(`${ok ? '✔' : '✘'} حجم _site: ${sz.totalMB} م.ب (الحدّ 1024)؛ الأكبر: ` + sz.top.map(([k, v]) => `${k} ${v}`).join('، '));
    }
  }
  // ٢) سلامة التخزين المؤقّت
  if (want('cache')) {
    sec('سلامة عامل الخدمة والتخزين المسبق');
    const c = ST.cacheIntegrity(); let bad = 0;
    for (const x of c.rows) {
      const ok = !x.issues.length; if (!ok) bad++;
      rec('cache', x.name, ok, x.issues.join(' ; '));
      console.log((ok ? '✔' : '✘').padEnd(2), x.name.padEnd(20), (x.P || '?').padEnd(10), String(x.V).padEnd(10), `${String(x.files).padStart(3)} ملف ${String(x.mb).padStart(5)}MB`, x.issues.join(' ; '), x.notes.length ? '· ' + x.notes.join(' ; ') : '');
    }
    for (const g of c.global) { rec('cache', 'بادئات', false, g); console.log('✘', g); }
    if (!c.global.length) rec('cache', 'بادئات الذواكر غير متضاربة', true);
    console.log(`مجموع ما يملؤه precache: ${c.rows.reduce((a, x) => a + x.mb, 0).toFixed(1)} م.ب عبر ${c.rows.reduce((a, x) => a + x.files, 0)} ملفاً`);
  }
  // ٣) التشكيل
  if (want('tts') && process.env.QA_TTS) {   // القراءة الصوتية أُزيلت من العربية/العلوم/الرياضيات؛ يُفعَّل بـ QA_TTS=1 إن أُعيدت
    sec('اتّساق التشكيل (tashkeel ↔ units ↔ tts-map)');
    const r = run('python3', ['-I', 'tools/qa/tts_consistency.py']);
    console.log((r.stdout || '').trim()); const ok = r.status === 0; rec('tts', 'tts_consistency.py', ok, lastLine(r));
  }
  // ٤) فحوص المحتوى والوحدات
  if (want('content') || want('unit')) {
    sec('فحوص المحتوى والاختبارات الوحدوية');
    const jobs = [];
    const add = (f, cmd, a) => { if (fs.existsSync(path.join(L.ROOT, f))) jobs.push([cmd + ' ' + a.join(' '), cmd, a]); };
    if (want('unit') !== false) { add('tools/tts_data/test_fix.js', 'node', ['tools/tts_data/test_fix.js']); add('tools/check_islamic.js', 'node', ['tools/check_islamic.js']); }
    if (!FAST || want('content')) {
      add('tools/content5/check_math5.py', 'python3', ['tools/content5/check_math5.py']);
      add('tools/content4/check_math4.py', 'python3', ['tools/content4/check_math4.py']);
      add('tools/content6/check_math6.py', 'python3', ['tools/content6/check_math6.py']);
      for (const s of ['physics', 'chemistry', 'biology']) add('tools/content8/' + s + '.json', 'python3', ['tools/content8/check.py', 'tools/content8/' + s + '.json']);
      for (const s of ['a', 'b', 'c', 'd']) add('tools/content8/math-' + s + '.json', 'python3', ['tools/content8/check.py', 'tools/content8/math-' + s + '.json', '--part']);
      for (const s of ['u1a', 'u1b', 'u2']) add('tools/content9/' + s + '.json', 'python3', ['tools/content9/check.py', 'tools/content9/' + s + '.json', '--part']);
      for (const s of ['1a', '1b', '2a', '2b', '3a', '3b', '4a', '4b']) add('tools/content9/math-' + s + '.json', 'python3', ['tools/content9/check_math.py', 'tools/content9/math-' + s + '.json']);
      add('tools/content_a5/check.py', 'python3', ['tools/content_a5/check.py']);
      add('tools/content_a7/check.py', 'python3', ['tools/content_a7/check.py']);
      add('tools/content_cell/check.py', 'python3', ['tools/content_cell/check.py']);
      add('tools/content_e5/check_e5.py', 'python3', ['tools/content_e5/check_e5.py']);
      add('tools/content_e6/check_e6.py', 'python3', ['tools/content_e6/check_e6.py']);
      add('tools/content_e7/check_e7.py', 'python3', ['tools/content_e7/check_e7.py']);
      add('tools/content_i5/check.js', 'node', ['tools/content_i5/check.js']);
    }
    for (const [name, cmd, a] of jobs) {
      const r = run(cmd, a), ok = r.status === 0; rec('content', name, ok, ok ? '' : lastLine(r));
      console.log((ok ? '✔' : '✘').padEnd(2), name.padEnd(70), ok ? '' : lastLine(r).slice(0, 100));
    }
  }
  // ٥-٧) المتصفّح
  const needBrowser = ['smoke', 'func', 'quizdata', 'swupdate', 'offline'].some(want);
  if (needBrowser) {
    const srv = await L.serve(L.ROOT), browser = await L.launch();
    try {
      if (want('smoke')) {
        sec('اختبار الدخان بالمتصفّح (كل التطبيقات)');
        const { runSmoke } = require('./smoke.js'), t = Date.now();
        const rs = await runSmoke({ browser, origin: srv.origin, concurrency: 8 });
        for (const r of rs) {
          rec('smoke', r.id, r.ok, [...r.steps.filter(x => !x[1]).map(x => `${x[0]}: ${x[2]}`), ...r.errors].join(' | '));
          console.log((r.ok ? '✔' : '✘').padEnd(2), r.id.padEnd(12), r.fam.padEnd(9), (r.ms / 1000).toFixed(1).padStart(5) + 's', r.steps.length + ' خطوات', r.ok ? '' : [...r.steps.filter(x => !x[1]).map(x => `{${x[0]}: ${x[2]}}`), ...r.errors].join(' | ').slice(0, 220));
        }
        console.log(`(${((Date.now() - t) / 1000).toFixed(0)} ث)`);
      }
      if (want('func')) {
        sec('دخان وظيفي: قفل التقدّم وحلقة التصحيح');
        const { runFunc } = require('./func.js');
        for (const r of await runFunc({ browser, origin: srv.origin })) { rec('func', `${r.id} ${r.test}`, r.ok, r.ok ? '' : r.msg); console.log((r.ok ? '✔' : '✘').padEnd(2), r.id.padEnd(9), r.test.padEnd(14), r.msg.slice(0, 160)); }
      }
      if (want('quizdata')) {
        sec('سلامة بيانات الأسئلة (SCI) في تطبيقات القالب');
        const { runQuizData } = require('./quizdata.js');
        for (const r of await runQuizData({ browser, origin: srv.origin })) { rec('quizdata', r.id, r.ok, r.bad.slice(0, 3).join(' ; ')); console.log((r.ok ? '✔' : '✘').padEnd(2), r.id.padEnd(9), `${r.nl} درساً، ${r.nq} سؤالاً، ${r.unitQ} سؤال وحدة`, r.bad.length ? r.bad.slice(0, 3).join(' ; ') : ''); }
      }
      if (want('swupdate')) {
        sec('وصول التحديث: رفع V يحذف الذاكرة القديمة وحدها');
        const { runSwUpdate } = require('./swupdate.js');
        for (const r of await runSwUpdate({ browser })) { rec('swupdate', r.id, r.ok, r.ok ? '' : r.msg); console.log((r.ok ? '✔' : '✘').padEnd(2), r.id.padEnd(10), r.msg); }
      }
      if (want('offline')) {
        sec('العمل بلا إنترنت فعلياً (setOffline) — زيارةٌ باردة بلا تسخين');
        const { runOffline } = require('./offline.js');
        const targets = FAST ? ['math5', 'science8', 'english10', 'arabic9', 'islamic10'] : L.apps().map(a => a.id);
        const rs = await runOffline({ browser, origin: srv.origin, targets, cold: true });
        for (const r of rs) {
          const d = [...r.stages.filter(x => !x[1]).map(x => `${x[0]}: ${x[2]}`), ...r.errors.slice(0, 2), r.failedReqs.length ? 'طلبات فاشلة: ' + r.failedReqs.slice(0, 5).join(' ') : ''].filter(Boolean).join(' | ');
          rec('offline', r.id, r.ok, d); console.log((r.ok ? '✔' : '✘').padEnd(2), r.id.padEnd(12), `ذاكرة ${r.cached}/${r.total}`.padEnd(14), d.slice(0, 220));
        }
      }
    } finally { await browser.close(); srv.close(); }
  }
  // الخلاصة
  sec('الخلاصة');
  const stages = [...new Set(results.map(r => r.stage))];
  console.log('المرحلة'.padEnd(10), 'ناجح'.padEnd(6), 'فاشل');
  for (const s of stages) { const rs = results.filter(r => r.stage === s); console.log(s.padEnd(10), String(rs.filter(r => r.ok).length).padEnd(6), rs.filter(r => !r.ok).length); }
  const fails = results.filter(r => !r.ok);
  if (fails.length) { console.log('\nالأعطال:'); fails.forEach(f => console.log(` ✘ [${f.stage}] ${f.name} — ${f.detail}`)); }
  console.log(`\n${fails.length ? 'فشل' : 'نجح'} — ${results.length - fails.length}/${results.length} في ${((Date.now() - T0) / 1000).toFixed(0)} ثانية${FAST ? ' (--fast)' : ''}`);
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify({ at: new Date().toISOString(), fast: FAST, results }, null, 1));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('خطأ في الحزمة:', e); process.exit(2); });
