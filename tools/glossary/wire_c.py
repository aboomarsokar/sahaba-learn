"""قاموس المصطلحات للتربية الإسلامية والعربية والإنجليزية (shared/glossary.js).
الاستعمال: python3 tools/glossary/wire_c.py [التطبيقات…]   (بلا وسائط = كلّها). آمنٌ للتكرار.
لكلّ تطبيق: يولّد <التطبيق>/glossary.js من بيانات التطبيق نفسها (لا تعريفات من خارجها)، ويحقن الوسمين في index.html
(علامة <!--gloss-->)، ويضيفهما إلى sw.js (CORE) مع رفع V إن تغيّر شيء، ثم يعيد precache.json.
 - الإسلامية: بطاقات «terms» في الدروس. - العربية: حقل «rule» (اسم القاعدة وتعريفها). - الإنجليزية: مفردات الدروس (vocab).
شغّله بعد أيّ توليد لهذه التطبيقات (المولِّدات تعيد كتابة index.html وsw.js)."""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--gloss-->"
TAGS = MARK + '<script src="glossary.js" defer></script><script src="../../shared/glossary.js" defer></script>'
APPS = ["islamic/5", "islamic/6", "islamic/7", "islamic/8", "islamic/9", "islamic/10", "arabic/5", "arabic/6", "arabic/7", "arabic/8", "arabic/9", "arabic/10",
        "english/5", "english/6", "english/7", "english/8", "english/9", "english/10", "physics/10", "chemistry/10", "biology/10"]
AR = re.compile(r"[ً-ٰۖ-ۭـ]")


def norm(s):
    return AR.sub("", s).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه").lower().strip()


def load(app):
    r = subprocess.run(["node", str(ROOT / "tools" / "glossary" / "ex.js"), str(ROOT / app)], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def islamic(d):
    titles = {}
    for t in d["ISL"]["terms"]:
        for u in t["units"]:
            for l in u["lessons"]:
                titles[l["id"]] = l["t"]
    items = []
    for lid, v in (d["ISL_LESSONS"] or {}).items():
        for row in v["terms"]:
            if len(row) >= 2 and row[0] and row[1]:
                items.append({"t": row[0].strip(), "d": row[1].strip(), "r": titles.get(lid, "")})
    return "مصطلحاتي", "ar", items


def arabic(d):
    items = []
    for k, r in (d["CONTENT"] or {}).items():
        if r.get("n") and r.get("d") and not r["n"].startswith("الأخطاء"):
            items.append({"t": r["n"].strip(), "d": r["d"].strip(), "r": k.split("|", 1)[-1]})
    return "قواعدي", "ar", items


def english(d):
    items = []
    for un, u in (d["LEX"] or {}).items():
        for ls in u.get("lessons", []):
            for v in ls.get("vocab", []):
                if v.get("en") and v.get("ar"):
                    items.append({"t": v["en"].strip(), "d": v["ar"].strip(), "r": "الوحدة %s: %s" % (un, u.get("titleAr") or u.get("title", ""))})
    return "Words & Grammar", "en", items


PCB_DROP = ("تطبيقاته", "المساحة (", "الحجم (", "مواصفات", "تحضّر", "حوّل", "يتفاعل", "يكوّن", "بعبارة", "تعتمد", "للتمييز", "الحاجة", "المقصود", "الغرض",
            "المكونات الأساسية", "الوظيفة", "التركيب", "وظائفها", "العلاقة", "علاقته", "أهميته", "تركيبها", "مراحلها", "الشكلي", "الجيني", "التسمية", "التشكل",
            "الخصائص", "التفاعلات", "الخشنة", "كيميائياً", "العامل المؤثر", "موقعه", "توزيعه", "الحالة واللون", "متطابقة", "غير متطابقة", "المعلومات الوراثية",
            "السلسلتان", "مواقع الارتباط", "النظام cgs", "النظام الأمريكي", "مكونات السيتوسول")


def pcb(app):
    sys.path.insert(0, str(ROOT / "tools" / "glossary"))
    import make_primary as MP
    nm = {"physics": "PHYS", "chemistry": "CHEM", "biology": "BIO"}[app.split("/")[0]]
    r = subprocess.run(["node", str(ROOT / "tools" / "glossary" / "ex_pcb.js"), str(ROOT / app), nm], capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    items = []
    for un in d["data"]:
        for ls in un:
            for ln in ls["e"]:
                if ln[:2] in ("? ", "# ") or ln.startswith("|"):
                    continue
                m = re.match(r"^(?:[-!]\s*)?([^:：]{2,40})[:：]\s*(.{14,})$", ln)
                t = MP.ok_term(m.group(1)) if m else None
                if t and not any(t.startswith(x) for x in PCB_DROP):
                    items.append({"t": t, "d": MP.clip(m.group(2)), "r": ls["t"]})
    return "مصطلحاتي", "ar", items


def dedupe(items):
    seen, out = set(), []
    for e in items:
        k = norm(e["t"])
        if k in seen:
            continue
        seen.add(k)
        out.append(e)
    return out


def wire(app):
    fam = app.split("/")[0]
    title, lang, items = {"islamic": islamic, "arabic": arabic, "english": english, "physics": pcb, "chemistry": pcb, "biology": pcb}[fam](app if fam in ("physics", "chemistry", "biology") else load(app))
    items = dedupe(items)
    if not items:
        print("— %s: لا مصطلحات" % app); return
    d = ROOT / app
    js = "window.SAHABA_GLOSS=" + json.dumps({"title": title, "lang": lang, "items": items}, ensure_ascii=False, separators=(",", ":")) + ";\n"
    gp = d / "glossary.js"
    changed = (not gp.exists()) or gp.read_text(encoding="utf-8") != js
    if changed:
        gp.write_text(js, encoding="utf-8")
    p = d / "index.html"; s = p.read_text(encoding="utf-8")
    if MARK not in s:
        assert s.count("</body>") == 1, app
        p.write_text(s.replace("</body>", TAGS + "\n</body>"), encoding="utf-8"); changed = True
    sw = d / "sw.js"; t = sw.read_text(encoding="utf-8")
    if '"./glossary.js"' not in t:
        assert "const CORE = [" in t, app
        t = t.replace("const CORE = [", 'const CORE = ["./glossary.js", "../../shared/glossary.js", ', 1); changed = True
    if changed:
        m = re.search(r'const V = P \+ "v(\d+)"', t)
        t = t.replace(m.group(0), 'const V = P + "v%d"' % (int(m.group(1)) + 1))
        sw.write_text(t, encoding="utf-8")
    pc = d / "precache.json"      # نضيف الملفّين فقط (لا نعيد التوليد: بعض التطبيقات تكتب precache بمولِّدها)
    j = json.loads(pc.read_text(encoding="utf-8"))
    for f in ("./glossary.js", "../../shared/glossary.js"):
        if f not in j["files"]:
            j["files"].append(f)
    pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s: %d مصطلحاً%s" % (app, len(items), " (محدَّث)" if changed else ""))


if __name__ == "__main__":
    for a in sys.argv[1:] or APPS:
        wire(a)
