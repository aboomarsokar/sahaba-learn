"""يتحقّق من ملفّات رياضيات الخامس: python3 tools/content5/check_math5.py [math5-N.json ...]  (بلا وسائط: كلّها).
قواعد check.py (٢٤ سؤالاً لكلّ درس بمستوياتٍ ثلاثة...) + عدم التكرار: لا سؤالان بنصٍّ واحد، ولا أكثر من سؤالين بقالبٍ واحد (الأرقام وحدها تختلف) في الدرس."""
import json
import re
import subprocess
import sys
from pathlib import Path

D = Path(__file__).resolve().parent
files = [Path(a) for a in sys.argv[1:]] or sorted(D.glob("math5-[0-9].json"))
err = []
seen, tpl_all = {}, {}
TASH = re.compile(r"[ً-ٰٟـ]")
for f in files:
    r = subprocess.run([sys.executable, str(D.parent / "content8" / "check.py"), str(f), "--part"], capture_output=True, text=True)
    if r.returncode:
        err += [f"{f.name}: {l.strip()}" for l in r.stdout.splitlines() if "✗" in l]
    d = json.load(open(f, encoding="utf-8"))
    for u in d["units"]:
        for l in u["lessons"]:
            tpl = {}
            for q in l["quiz"]:
                n = re.sub(r"\s+", " ", TASH.sub("", q["q"])).strip()
                if n in seen:
                    err.append(f"{f.name}: سؤال مكرّر مع {seen[n]}: {q['q'][:50]}")
                seen[n] = f"{f.name}/{l['t']}"
                t = re.sub(r"[0-9٠-٩]+([.,٫][0-9٠-٩]+)?", "#", n)
                tpl[t] = tpl.get(t, 0) + 1
                tpl_all[t] = tpl_all.get(t, 0) + 1
            for t, c in tpl.items():
                if c > 2:
                    err.append(f"{f.name}/{l['t']}: {c} أسئلة بقالبٍ واحد (الأرقام وحدها تختلف): {t[:50]}")
            for q in l["quiz"]:
                if q["k"] == "p" and len(q["q"]) < 12:
                    err.append(f"{f.name}/{l['t']}: سؤال عملي قصير: {q['q']}")
    uq = [x[1] for u in d["units"] for x in u.get("unit_quiz", [])]
    for x in uq:
        n = re.sub(r"\s+", " ", TASH.sub("", x)).strip()
        if n in seen and not seen[n].endswith("/uq"):
            err.append(f"{f.name}: سؤال وحدة يكرّر سؤال درس: {x[:50]}")
        seen[n] = f.name + "/uq"
print("ملفّات:", len(files), "| أخطاء:", len(err))
for e in err[:60]:
    print(" ✗", e)
sys.exit(1 if err else 0)
