"""يستخرج النصوص التي يقرؤها الصوت من ملفات محتوى كل تطبيق → units-<app>.json (قائمة نصوص نظيفة فريدة)."""
import json, glob, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from norm import norm
APPS = {"math5": "../content5/math5-*.json", "sci5": "../content5/sci5-*.json",
        "math6": "../content6/math6-*.json", "sci6": "../content_sci6/sci6-*.json"}
ARABIC = re.compile(r"[؀-ۿ]")
def clean_line(l):
    l = l.strip()
    if not l or l.startswith("@img:"): return []
    if l.startswith("@pick:") or l.startswith("@order:"):
        l = l.split(":", 1)[1]; parts = [p.strip(" *=>") for p in re.split(r"[|]", l)]
        return [p for p in parts if p]
    l = re.sub(r"^[#!\-?]+\s*", "", l)
    cells = [c.strip() for c in l.split("|")] if "|" in l else [l]
    out = []
    for c in cells:
        c = re.sub(r"\*\*|==|__", "", c).strip()
        if c: out.append(c)
    return out
def lesson_units(ls):
    u = []
    u.append(ls.get("t", ""))
    for l in ls.get("e", []): u += clean_line(l)
    for l in ls.get("q", []): u += clean_line(l)
    for k, v in (ls.get("words") or {}).items():
        u += [t.strip() for t in k.split("|")] + [v]
    for q in ls.get("quiz", []):
        u.append(q.get("q", "")); u += list(q.get("o", []))
    return u
def main(app):
    seen, out = set(), []
    for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), APPS[app]))):
        d = json.load(open(f, encoding="utf-8"))
        for un in d["units"]:
            for ls in un["lessons"]:
                for t in lesson_units(ls):
                    t = re.sub(r"\*\*|==", "", str(t)).strip()
                    k = norm(t)
                    if k and ARABIC.search(k) and k not in seen: seen.add(k); out.append(k)
    json.dump({"app": app, "units": out}, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f"units-{app}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(app, len(out), "نصّاً،", sum(len(x) for x in out)//1000, "ألف حرف")
if __name__ == "__main__":
    for a in (sys.argv[1:] or APPS): main(a)
