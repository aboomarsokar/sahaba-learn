// يحمّل ملفّات بيانات تطبيقٍ (data/*.js المذكورة في index.html) ويطبع ما يلزم قاموساً: node ex.js <مجلّد التطبيق>
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = process.argv[2], html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const w = { console }; w.window = w; vm.createContext(w);
for (const m of html.matchAll(/<script src="(data\/[^"]+)"/g)) { try { vm.runInContext(fs.readFileSync(path.join(dir, m[1]), "utf8"), w, { filename: m[1] }); } catch (e) { /* ملفٌّ لا يلزم */ } }
// بعض الإنجليزية: lessons.js وحده
const out = { ISL: w.ISL || null, ISL_LESSONS: w.ISL_LESSONS ? Object.fromEntries(Object.entries(w.ISL_LESSONS).map(([k, v]) => [k, { terms: (v.learn || []).filter(b => b.k === "terms").flatMap(b => b.t) }])) : null,
  CONTENT: w.CONTENT ? Object.fromEntries(Object.entries(w.CONTENT).filter(([k, v]) => v && v.rule).map(([k, v]) => [k, v.rule])) : null,
  LEX: w.LEXORA_DATA ? w.LEXORA_DATA.units : null };
process.stdout.write(JSON.stringify(out));
