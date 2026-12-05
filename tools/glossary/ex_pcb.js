// يستخرج بيانات مادّةٍ من lib/app.js في تطبيقات الفيزياء/الكيمياء/الأحياء (العاشر): node ex_pcb.js <مجلّد التطبيق> PHYS|CHEM|BIO
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = process.argv[2], name = process.argv[3], s = fs.readFileSync(path.join(dir, "lib", "app.js"), "utf8");
function lit(from) { let i = s.indexOf("=", from) + 1, d = 0, q = null, j = i;
  for (; j < s.length; j++) { const c = s[j];
    if (q) { if (c === "\\") j++; else if (c === q) q = null; }
    else if (c === '"' || c === "'" || c === "`") q = c;
    else if (c === "[" || c === "{") d++;
    else if (c === "]" || c === "}") { d--; if (d === 0) { j++; break; } } }
  return s.slice(i, j); }
const g = (n) => { const m = new RegExp("\\bvar " + n + "\\s*=").exec(s); return m ? vm.runInNewContext("(" + lit(m.index) + ")") : null; };
let data = g(name);
// تعديلات لاحقة على الجدول (مثل PHYS[1]=[...]) تُطبَّق بالترتيب
const re = new RegExp("^" + name + "\\[(\\d+)\\]\\s*=", "gm"); let m;
while ((m = re.exec(s))) { data[+m[1]] = vm.runInNewContext("(" + lit(m.index) + ")"); }
process.stdout.write(JSON.stringify({ units: g("U"), data }));
