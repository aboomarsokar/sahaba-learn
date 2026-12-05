/* فحص محتوى التربية الإسلامية للسابع: node tools/content_i7/check.js [ملفّات u*.js]  (بلا وسائط: كلّ u*.js هنا) */
const fs = require("fs"), path = require("path");
global.window = {};
const dir = __dirname, S = JSON.parse(fs.readFileSync(path.join(dir, "structure.json"), "utf8"));
const ids = {}; S.terms.forEach(t => t.units.forEach(u => u.lessons.forEach(l => ids[l.id] = u.id)));
const files = process.argv.slice(2).length ? process.argv.slice(2).map(f => path.resolve(f)) : fs.readdirSync(dir).filter(f => /^u\d+\.js$/.test(f)).map(f => path.join(dir, f));
files.forEach(f => require(f));
const L = window.ISL_LESSONS || {}, bad = [], seen = {};
const TASH = /[ً-ٰٟـ]/g, norm = s => String(s).replace(TASH, "").replace(/[^؀-ۿ\w\s]/g, " ").replace(/\s+/g, " ").trim();
function cnt(a) { const c = {}; (a || []).forEach(q => c[q.t] = (c[q.t] || 0) + 1); return c; }
function chk(id, set, qs) {
  qs.forEach((q, i) => {
    const w = m => bad.push(`${id}.${set}[${i}] ${m}`);
    if (!q.q) { w("no q"); return; }
    if (q.t === "mc" || q.t === "fill") {
      if (!Array.isArray(q.o) || q.o.length !== 4) w("options≠4"); else { if (!(q.a >= 0 && q.a < 4)) w("answer index"); if (new Set(q.o.map(norm)).size !== 4) w("duplicate options"); }
      if (q.t === "fill" && q.q.indexOf("____") < 0) w("fill بلا ____");
    } else if (q.t === "tf") { if (typeof q.a !== "boolean") w("tf answer"); }
    else if (q.t === "match") { if (!Array.isArray(q.pairs) || q.pairs.length < 3) w("pairs<3"); else { if (new Set(q.pairs.map(p => p[1])).size !== q.pairs.length) w("dup right"); if (new Set(q.pairs.map(p => p[0])).size !== q.pairs.length) w("dup left"); } }
    else if (q.t === "order") { if (!Array.isArray(q.items) || q.items.length < 3) w("order items<3"); }
    else w("unknown type " + q.t);
    if (!q.why || q.why.length < 8) w("why قصير");
    const k = norm(q.q);
    if (seen[k]) w("سؤال مكرّر مع " + seen[k]); else seen[k] = `${id}.${set}[${i}]`;
  });
}
Object.keys(L).forEach(id => {
  const d = L[id];
  if (!ids[id]) { bad.push(id + ": معرّف غير موجود في structure.json"); return; }
  if (!d.goals || d.goals.length < 3) bad.push(id + " goals<3");
  if (!d.learn || d.learn.length < 12) bad.push(id + " learn<12");
  let terms = 0;
  (d.learn || []).forEach((b, i) => {
    if (!["text", "verse", "terms", "list", "think"].includes(b.k)) bad.push(`${id}.learn[${i}] kind ${b.k}`);
    if (b.k === "verse" && (!b.v || !Array.isArray(b.v.a) || !b.v.a.length)) bad.push(`${id}.learn[${i}] verse`);
    if (b.k === "terms") { terms++; if (!Array.isArray(b.t) || b.t.length < 3) bad.push(`${id}.learn[${i}] terms<3`); }
    if (b.k === "text" && (!b.p || !b.p.length)) bad.push(`${id}.learn[${i}] text بلا p`);
  });
  if (!terms) bad.push(id + ": بلا بطاقات مراجعة (terms)");
  const c = cnt(d.ch), m = cnt(d.ms);
  if ((d.ch || []).length < 8 || (c.mc || 0) < 3 || (c.tf || 0) < 2 || (c.match || 0) < 1 || (c.fill || 0) < 1) bad.push(`${id} ch: ${JSON.stringify(c)}`);
  if ((d.ms || []).length < 10 || (m.mc || 0) < 4 || (m.tf || 0) < 2 || (m.order || 0) < 1) bad.push(`${id} ms: ${JSON.stringify(m)}`);
  chk(id, "ch", d.ch || []); chk(id, "ms", d.ms || []);
  (d.learn || []).filter(b => b.k === "think").forEach((b, i) => { const k = norm(b.q); if (seen[k]) bad.push(`${id}.think[${i}] مكرّر`); seen[k] = id + ".think"; });
  console.log(id, "learn", d.learn.length, "ch", JSON.stringify(c), "ms", JSON.stringify(m));
});
console.log(bad.length ? "\nمشاكل (" + bad.length + "):\n" + bad.slice(0, 60).join("\n") : "\n✔ البنية سليمة ولا تكرار");
process.exit(bad.length ? 1 : 0);
