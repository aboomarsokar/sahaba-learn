/* اختبار «🏆 التحديات» في فيزياء/كيمياء/أحياء العاشر: الزرّ ظاهر، تحدَّ نفسك، وسباق حيّ على خادم Supabase وهميّ.
   node tools/challenges/pcb_test.js */
const http = require('http'), L = require('../qa/lib.js');
const R = {};
const st = c => { const r = R[c]; return r && { app: r.app, mode: r.mode, seed: r.seed, n: r.n, status: r.status, players: r.players.map(p => ({ slot: p.slot, name: p.name, score: r.ans.filter(a => a.slot == p.slot && a.ok).length, done: r.ans.filter(a => a.slot == p.slot).length, ms: r.ans.filter(a => a.slot == p.slot && a.ok).reduce((s, a) => s + a.ms, 0) })), answers: r.ans.map(a => ({ q: a.q, slot: a.slot, ok: a.ok })) }; };
const fns = {
  ch_create: a => { const c = 'ABCDE'; R[c] = { app: a.p_app, mode: a.p_mode, seed: a.p_seed, n: a.p_n, status: 'waiting', players: [{ slot: 1, token: a.p_token, name: a.p_name }], ans: [] }; return c; },
  ch_join: a => { const r = R[a.p_code.toUpperCase()]; if (!r) return { err: 'notfound' }; let p = r.players.find(x => x.token == a.p_token); if (!p) { p = { slot: r.players.length + 1, token: a.p_token, name: a.p_name }; r.players.push(p); } return { ok: true, slot: p.slot }; },
  ch_start: a => { R[a.p_code].status = 'playing'; return true; },
  ch_answer: a => { const r = R[a.p_code], p = r.players.find(x => x.token == a.p_token); if (r.ans.find(x => x.q == a.p_q && x.slot == p.slot)) return 'dup'; if (r.mode == 'race' && a.p_ok && r.ans.find(x => x.q == a.p_q && x.ok)) { r.ans.push({ q: a.p_q, slot: p.slot, ok: false, ms: a.p_ms }); return 'late'; } r.ans.push({ q: a.p_q, slot: p.slot, ok: a.p_ok, ms: a.p_ms }); return a.p_ok ? 'won' : 'wrong'; },
  ch_state: a => st(a.p_code)
};
(async () => {
  const mock = http.createServer((q, s) => { s.setHeader('access-control-allow-origin', '*'); s.setHeader('access-control-allow-headers', '*'); if (q.method == 'OPTIONS') { s.writeHead(204); return s.end(); } let b = ''; q.on('data', d => b += d); q.on('end', () => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(fns[q.url.split('/').pop()](JSON.parse(b)))); }); }).listen(8798);
  const srv = await L.serve(L.ROOT); const base = srv.origin;
  const b = await L.launch(); let fail = 0;
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
  async function mk(url, name, live) {
    const c = await b.newContext({ viewport: { width: 390, height: 800 } });
    await c.addInitScript(L.initScript());
    await c.addInitScript(n => { const f = localStorage.getItem; localStorage.setItem('sahaba-portal-profile', JSON.stringify({ first: n })); }, name);
    if (live) await c.route('**/challenges_config.js', r => r.fulfill({ contentType: 'text/javascript', body: "window.CH_CFG={url:'http://localhost:8798',key:'k'}" }));
    const p = await c.newPage(); p.on('pageerror', e => { console.log('PAGEERR', e.message); fail++; });
    await p.goto(url); await p.waitForSelector('.ch-fab', { timeout: 8000 }); return p;
  }
  for (const d of ['physics', 'chemistry', 'biology']) {
    const url = base + '/' + d + '/10/index.html';
    const p = await mk(url, 'أحمد', false);
    ok(true, d + ' FAB visible');
    const rects = await p.evaluate(() => [...document.querySelectorAll('.ch-fab,.hgb,.sgl-fab,#sahaba-off,.nv')].filter(e => e.offsetParent || getComputedStyle(e).position == 'fixed').map(e => { const r = e.getBoundingClientRect(); return { c: e.className || e.id, l: r.left, r: r.right, t: r.top, b: r.bottom, d: getComputedStyle(e).display }; }));
    console.log(d, JSON.stringify(rects));
    await p.screenshot({ path: '/tmp/claude-0/-home-user-sahaba-learn/9fbc839a-514c-58f5-98f5-876cf42f40b7/scratchpad/fab-' + d + '.png' });
    await p.click('.ch-fab'); await p.click('button:has-text("تحدَّ نفسك")'); await p.click('button:has-text("الأذكى")');
    const qs = await p.evaluate(() => CH_ADAPTER.questions(5, 10)), qs2 = await p.evaluate(() => CH_ADAPTER.questions(5, 10));
    ok(qs.length == 10 && JSON.stringify(qs) == JSON.stringify(qs2) && qs.every(x => x.o.length >= 2 && x.o[x.a]), d + ' deterministic ' + qs.length + 'q, opts ' + [...new Set(qs.map(x => x.o.length))]);
    for (let i = 0; i < 10; i++) { await p.waitForSelector('.ch-o'); await p.click('.ch-o >> nth=0'); await p.waitForTimeout(1000); }
    await p.waitForSelector('text=النتيجة', { timeout: 8000 }); ok(true, d + ' self challenge finished');
    await p.context().close();
  }
  // race on chemistry
  const url = base + '/chemistry/10/index.html';
  const A = await mk(url, 'أحمد', true), B = await mk(url, 'سارة', true);
  await A.click('.ch-fab'); await A.click('button:has-text("تحدَّ صديقاً")'); await A.click('button:has-text("سباق")'); await A.waitForSelector('.ch-code');
  const code = await A.textContent('.ch-code');
  await B.click('.ch-fab'); await B.click('button:has-text("تحدَّ صديقاً")'); await B.fill('.ch-in', code); await B.click('button.ch-btn:has-text("انضم")');
  await A.waitForSelector('button:has-text("ابدأ التحدي")', { timeout: 8000 }); await A.click('text=ابدأ التحدي');
  for (let q = 0; q < 10; q++) {
    const f = q % 2 ? B : A, s = q % 2 ? A : B;
    const idx = await f.evaluate(sd => CH_ADAPTER.questions(sd, 10), R.ABCDE.seed);
    cur = idx[q];
    await f.waitForFunction(t => (document.querySelector('.ch-q') || {}).textContent === t, cur.q, { timeout: 8000 });
    await f.click('.ch-o >> nth=' + (cur ? cur.a : 0)); await f.waitForTimeout(500);
  }
  await A.waitForTimeout(3000); console.log('A:', (await A.innerText('.ch-w')).replace(/\n/g,'|').slice(0,400)); await A.screenshot({path:'/tmp/claude-0/-home-user-sahaba-learn/9fbc839a-514c-58f5-98f5-876cf42f40b7/scratchpad/race.png'});
  await A.waitForSelector('text=النتيجة', { timeout: 10000 }); ok(true, 'live race finished');
  console.log((await A.innerText('.ch-card')).replace(/\n/g, ' | '));
  await b.close(); srv.close(); mock.close(); console.log(fail ? 'FAILURES ' + fail : 'ALL OK'); process.exit(fail ? 1 : 0);
})();
