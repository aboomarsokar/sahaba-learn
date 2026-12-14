/* سلامة بيانات الأسئلة في تطبيقات القالب المشترك (math/5..9 وscience/5..9): من الصفحة نفسها (SCI) لا من ملفّات المصدر.
   لكلّ سؤال: ٤ خيارات غير فارغة ومختلفة، رقم الجواب 0..3، نصّ السؤال غير فارغ؛ لا سؤال مكرَّر (بالخيارات نفسها) داخل الدرس؛ دروس بلا أسئلة (قريباً) تُتجاوز؛ لكلّ درس ٣ مستويات. */
const L = require('./lib.js');
const IDS = ['math4', 'math5', 'math6', 'math7', 'math8', 'math9', 'science5', 'science6', 'science7', 'science8', 'science9'];

async function runQuizData({ browser, origin }) {
  const out = [];
  await Promise.all(IDS.map(async id => {
    const app = L.apps().find(a => a.id === id), ctx = await browser.newContext({ serviceWorkers: 'block' }), p = await ctx.newPage();
    await p.addInitScript(L.initScript(app));
    try {
      await p.goto(origin + app.url, { waitUntil: 'load' });
      const r = await p.evaluate(() => {
        const bad = [], S = window.SCI; let nq = 0, nl = 0, unitQ = 0;
        const chk = (q, where) => {
          nq++;
          if (!q.q || !String(q.q).trim()) bad.push(where + ': سؤال فارغ');
          const o = q.o || [];
          if (o.length !== 4) bad.push(`${where}: ${o.length} خيارات «${String(q.q).slice(0, 30)}»`);
          if (o.some(x => !String(x).trim())) bad.push(`${where}: خيار فارغ «${String(q.q).slice(0, 30)}»`);
          if (new Set(o.map(x => String(x).trim())).size !== o.length) bad.push(`${where}: خيارات مكرّرة «${String(q.q).slice(0, 30)}»`);
          if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < o.length)) bad.push(`${where}: رقم الجواب خارج النطاق «${String(q.q).slice(0, 30)}»`);
        };
        S.units.forEach((u, ui) => {
          (u.uq || []).forEach((r, i) => { unitQ++; chk({ q: r[1], o: r[2], a: r[3] }, `وحدة ${ui + 1} اختبار الوحدة #${i + 1}`); });
          u.lessons.forEach((l, li) => {
            nl++; const where = `${ui + 1}-${li + 1}`, seen = new Set(), lv = [0, 0, 0];
            (l.quiz || []).forEach(q => { chk(q, where); const k = String(q.q).trim() + '||' + (q.o || []).map(x => String(x).trim()).sort().join('|'); if (seen.has(k)) bad.push(`${where}: سؤال مكرّر بخياراته «${String(q.q).slice(0, 30)}»`); seen.add(k); if (q.l >= 0 && q.l < 3) lv[q.l]++; });
            if (lv[0] + lv[1] + lv[2] > 0 && lv.some(n => n < 3)) bad.push(`${where}: مستوى بأقلّ من ٣ أسئلة ${lv.join('/')}`);
          });
        });
        return { bad, nq, nl, unitQ };
      });
      out.push({ id, ok: r.bad.length === 0, nq: r.nq, nl: r.nl, unitQ: r.unitQ, bad: r.bad });
    } catch (e) { out.push({ id, ok: false, bad: ['تعذّر التحميل: ' + e.message.slice(0, 80)], nq: 0, nl: 0, unitQ: 0 }); }
    await ctx.close();
  }));
  return out.sort((a, b) => a.id.localeCompare(b.id));
}
module.exports = { runQuizData };
if (require.main === module) (async () => {
  const s = await L.serve(L.ROOT), b = await L.launch();
  for (const r of await runQuizData({ browser: b, origin: s.origin })) { console.log(r.ok ? '✔' : '✘', r.id.padEnd(9), `${r.nl} درساً، ${r.nq} سؤالاً، ${r.unitQ} سؤال وحدة`, r.bad.length ? r.bad.length + ' مشكلة' : ''); r.bad.slice(0, 5).forEach(x => console.log('     ', x)); }
  await b.close(); s.close();
})();
