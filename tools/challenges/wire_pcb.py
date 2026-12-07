"""يربط «🏆 التحديات» (shared/challenges.js) بتطبيقات الفيزياء والكيمياء والأحياء (العاشر).

الاستعمال (من جذر المستودع):   python3 tools/challenges/wire_pcb.py [physics chemistry biology]      (بلا وسائط = الثلاثة)
آمنٌ للتكرار (علامة <!--pcb-ch--> في index.html). يُستدعى من make_pcb_apps.py أخيراً لأنّ المولِّد يعيد كتابة index.html.
لا تعدّل الحقن يدوياً. يفعل:
  - يولّد <المادة>/10/ch_adapter.js: يسحب الأسئلة (حتمياً بالبذرة) من بنوك التطبيق الموجودة وحدها:
    أسئلة الدروس LQ (للمادة فقط) + اختبارات الوحدات QN[المادة] + بنك المادة العام (QP/QC/QB)؛ أسئلة اختيار من متعدّد فقط.
  - يحقن الوسوم أسفل <body>: ch_adapter.js ثم shared/challenges_config.js ثم shared/challenges.js (بهذا الترتيب).
  - sw.js: يضيف الملفّات إلى CORE ويرفع V؛ precache.json: يضيفها.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--pcb-ch-->"
SUBJ = {"physics": (0, "QP"), "chemistry": (1, "QC"), "biology": (2, "QB")}
SHARED = ["../../shared/challenges_config.js", "../../shared/challenges.js"]
LOCAL = "./ch_adapter.js"

ADAPTER = r'''/* مولَّد بـtools/challenges/wire_pcb.py — لا تعدّله يدوياً. مهايئ التحديات لـ%(d)s/10: أسئلة من بنوك التطبيق الموجودة (LQ وQN وبنك المادة العام). */
(function () {
  var SI = %(si)d, GEN = "%(gen)s";
  var pool = null;
  function build() {
    if (pool) return pool;
    var out = [], seen = {};
    function add(q, o, a) {
      if (!q || !o || o.length < 2 || typeof a !== "number" || !o[a]) return;
      for (var i = 0; i < o.length; i++) if (typeof o[i] !== "string" && typeof o[i] !== "number") return;
      var k = String(q).replace(/^[^؀-ۿA-Za-z0-9]+/, "").trim();
      if (seen[k]) return; seen[k] = 1;
      out.push({ q: String(q), o: o.map(String), a: a });
    }
    try { if (typeof LQ !== "undefined") Object.keys(LQ).sort().forEach(function (t) { var x = LQ[t]; if (x && x.s === SI) (x.q || []).forEach(function (r) { add(LVE_(r[0]) + " " + r[1], r[2], r[3]); }); }); } catch (e) { }
    try { if (typeof QN !== "undefined" && QN[SI]) QN[SI].forEach(function (x) { add(x.q, x.o, x.a); }); } catch (e) { }
    try { var G = window[GEN] || (typeof %(gen)s !== "undefined" ? %(gen)s : null); if (G) G.forEach(function (x) { add(x.q, x.o, x.a); }); } catch (e) { }
    pool = out; return out;
  }
  function LVE_(l) { return ["🟢", "🟡", "🔴"][l] || ""; }
  window.CH_ADAPTER = {
    app: "%(d)s/10",
    questions: function (seed, n) {
      var P = build(), r = CH.rng(seed), idx = CH.shuffled(P.map(function (_, i) { return i; }), r), res = [];
      for (var i = 0; i < idx.length && res.length < n; i++) {
        var s = P[idx[i]], perm = CH.shuffled(s.o.map(function (_, j) { return j; }), r);
        res.push({ q: s.q.replace(/^[🟢🟡🔴]\s*/u, ""), o: perm.map(function (j) { return s.o[j]; }), a: perm.indexOf(s.a) });
      }
      return res;
    }
  };
})();
'''


def wire(d):
    app = ROOT / d / "10"
    si, gen = SUBJ[d]
    changed = False
    (app / "ch_adapter.js").write_text(ADAPTER % {"d": d, "si": si, "gen": gen}, encoding="utf-8")
    p = app / "index.html"
    s = p.read_text(encoding="utf-8")
    if MARK not in s:
        tag = MARK + '<script src="ch_adapter.js" defer></script>' + "".join('<script src="%s" defer></script>' % x for x in SHARED)
        assert s.count("</body>") == 1
        p.write_text(s.replace("</body>", tag + "\n</body>"), encoding="utf-8"); changed = True
    sw = app / "sw.js"
    t0 = t = sw.read_text(encoding="utf-8")
    files = [LOCAL] + SHARED
    if LOCAL not in t:
        t = t.replace("const CORE = [", "const CORE = [" + ", ".join('"%s"' % f for f in files) + ", ", 1)
        v = re.search(r'const V = P \+ "v(\d+)"', t)
        t = t.replace(v.group(0), 'const V = P + "v%d"' % (int(v.group(1)) + 1))
    if t != t0:
        sw.write_text(t, encoding="utf-8")
    pc = app / "precache.json"
    j = json.loads(pc.read_text(encoding="utf-8"))
    for f in files:
        if f not in j["files"]:
            j["files"].append(f)
    pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s/10: التحديات %s" % (d, "رُبطت الآن" if changed else "مربوطة سابقاً"))


if __name__ == "__main__":
    for d in sys.argv[1:] or list(SUBJ):
        wire(d)
