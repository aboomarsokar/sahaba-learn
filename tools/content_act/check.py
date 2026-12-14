"""يفحص أنشطة الدروس: python3 tools/content_act/check.py [science5 science6 science7 science science9 physics chemistry biology]
القواعد: كلّ مفتاح عنوان درسٍ موجود؛ أسطر @sort/@pick/@order بالصيغة الصحيحة وبأحجامٍ معقولة؛ كلّ عنصرٍ مبنيٌّ على نصّ الدرس (تُحذَّر العناصر
التي لا ترد كلماتها فيه)؛ لا يطابق سؤالُ @pick سؤالاً من بنك أسئلة الدرس؛ وكلّ درسٍ له نشاطٌ واحدٌ على الأقل."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "tools")); sys.path.insert(0, str(ROOT / "tools" / "content_sci6"))
AR = re.compile(r"[ً-ٰۖ-ۭـ]")


def nz(s):
    return AR.sub("", s).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه").lower()


def words(s):
    return [w for w in re.findall(r"[ء-يA-Za-z0-9]+", nz(s)) if len(w) >= 3]


def units_of(key):
    import make_pack8 as M
    if key == "science6":
        import make_sci6
        got = []
        make_sci6.build = lambda u: got.append(u)
        make_sci6.main()
        return got[0]
    if key in ("physics", "chemistry", "biology"):
        import subprocess
        nm = {"physics": "PHYS", "chemistry": "CHEM", "biology": "BIO"}[key]
        d = json.loads(subprocess.run(["node", str(ROOT / "tools" / "glossary" / "ex_pcb.js"), str(ROOT / key / "10"), nm], capture_output=True, text=True, check=True).stdout)
        return [{"title": str(i), "lessons": [{"t": l["t"], "e": l["e"], "quiz": []} for l in un]} for i, un in enumerate(d["data"])]
    m = re.match(r"(islamic|arabic|english)(\d+)$", key)
    if m:
        import subprocess
        return json.loads(subprocess.run(["node", str(ROOT / "tools" / "content_game" / "extract_hub.js"), m.group(1) + "/" + m.group(2)], capture_output=True, text=True, check=True).stdout)
    if key == "math10":
        return json.load(open(ROOT / "tools" / "content_game" / "math10_src.json", encoding="utf-8"))
    if key == "math7":
        import importlib
        sys.path.insert(0, str(ROOT / "tools" / "content_math7"))
        return [{"title": importlib.import_module(f"u{i}").TITLE, "lessons": importlib.import_module(f"u{i}").L} for i in range(1, 9)]
    if key == "math6":
        _o = M.math_units
        import make_math6
        M.math_units = _o   # make_math6 يستبدلها عند الاستيراد
        return make_math6.math6_units()
    return {"math4": M.math4_units, "math5": M.math5_units, "math": M.math_units, "math9": M.math9_units, "science5": lambda: M.science5_units()[0], "science7": lambda: M.science7_units()[0], "science": M.science_units, "science9": lambda: M.science9_units()[0]}[key]()


def stem(w):
    return re.sub(r"^(وال|بال|لل|ال|و|ب|ل|ف|ك)", "", w)[:5]


def main(keys):
    bad = 0
    for key in keys:
        fp = ROOT / "tools" / "content_act" / f"{key}.json"
        if not fp.exists():
            print(f"— {key}: لا ملف"); bad += 1; continue
        acts = json.load(open(fp, encoding="utf-8"))
        lessons = {l["t"]: l for u in units_of(key) for l in u["lessons"]}
        miss = [t for t in lessons if t not in acts]
        extra = [t for t in acts if t not in lessons]
        err, warn, cnt = [], [], {"sort": 0, "pick": 0, "order": 0}
        for t, lines in acts.items():
            if t not in lessons:
                continue
            L = lessons[t]
            txt = " ".join(L["e"]) + " " + " ".join(q["q"] + " " + " ".join(q["o"]) for q in L["quiz"])
            have = {stem(w) for w in words(txt)}
            qs = {nz(q["q"]).strip() for q in L["quiz"]}
            def grounded(item):
                ws = [stem(w) for w in words(item)]
                return not ws or sum(w in have for w in ws) / len(ws) >= 0.6
            for ln in lines:
                m = re.match(r"^@(sort|pick|order):\s*(.+)$", ln)
                if not m:
                    err.append(f"{t}: سطر غير صالح: {ln[:50]}"); continue
                k, body = m.groups(); cnt[k] += 1
                parts = [x.strip() for x in body.split("|")]
                if k == "sort":
                    cats = []
                    for c in parts[1:]:
                        n, _, v = c.partition(":"); cats.append((n.strip(), [x.strip() for x in re.split(r"[،,]", v) if x.strip()]))
                    its = [i for c in cats for i in c[1]]
                    if len(cats) < 2 or len(cats) > 4 or any(len(c[1]) < 2 for c in cats) or not 4 <= len(its) <= 10 or len(set(its)) != len(its):
                        err.append(f"{t}: @sort حجم/تكرار")
                    warn += [f"{t}: «{i}» غير مبنيّ على النصّ" for i in its if not grounded(i)]
                elif k == "pick":
                    ex = parts[-1].startswith("=>"); o = parts[1:-1] if ex else parts[1:]
                    st = [x for x in o if x.endswith("*")]
                    if len(o) < 3 or len(o) > 6 or not st or len(st) == len(o):
                        err.append(f"{t}: @pick خيارات")
                    if nz(parts[0]).strip() in qs:
                        err.append(f"{t}: @pick يكرّر سؤال البنك")
                    warn += [f"{t}: «{x.rstrip('*')}» غير مبنيّ" for x in st if not grounded(x.rstrip("*"))]
                else:
                    st = parts[1:]
                    if not 3 <= len(st) <= 6 or len(set(st)) != len(st):
                        err.append(f"{t}: @order خطوات")
                    warn += [f"{t}: «{x}» غير مبنيّة" for x in st if not grounded(x)]
        print(f"{key}: دروس {len(lessons)} | بلا نشاط {len(miss)} | أنشطة {cnt} | أخطاء {len(err)} | تحذيرات {len(warn)}")
        for t in extra: print("  ✘ عنوان غير موجود:", t)
        for e in err[:40]: print("  ✘", e)
        for w in warn[:25]: print("  ⚠", w)
        for t in miss[:30]: print("  — بلا نشاط:", t)
        bad += len(err) + len(extra)
    return bad


if __name__ == "__main__":
    sys.exit(1 if main(sys.argv[1:] or ["science5", "science6", "science7", "science", "science9"]) else 0)
