// يُخرج مفردات الدروس (والمفاتيح) من arabic/<صف>/data/curriculum.js بصيغة JSON — يستعمله wire.py
const fs = require("fs");
const s = fs.readFileSync(process.argv[2], "utf8");
const w = {};
new Function("window", "var CONTENT;" + s.replace("window.CONTENT =", "CONTENT = window.CONTENT =") + ";")(w);
const out = {};
for (const k of Object.keys(w.CONTENT)) {
  const c = w.CONTENT[k], v = [];
  (c.sec || []).forEach(x => (x.vocab || []).forEach(p => v.push(p)));
  out[k] = { vocab: v, n: (c.x || "").length + (c.sec ? 1 : 0) };
}
process.stdout.write(JSON.stringify(out));
