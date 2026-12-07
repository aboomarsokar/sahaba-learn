"""يربط أنشطة الدروس بتطبيقات الفيزياء والكيمياء والأحياء (العاشر): tools/content_act/<physics|chemistry|biology>.json ← <التطبيق>/10/act.js
ويحقن وسمي act.js وshared/pcb_act.js في index.html (علامة <!--pcb-act-->) ويضيفهما إلى sw.js (CORE) وprecache.json ويرفع V عند التغيير.
الاستعمال: python3 tools/content_act/wire_pcb.py [physics chemistry biology]   (آمنٌ للتكرار؛ يستدعيه make_pcb_apps.py بعد كلّ توليد)."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--pcb-act-->"
TAGS = MARK + '<script src="act.js" defer></script><script src="../../shared/pcb_act.js" defer></script>'


def game(d):
    app = ROOT / d / "10"; src = ROOT / "tools" / "content_game" / f"{d}.json"
    if not src.exists():
        return
    gm = json.load(open(src, encoding="utf-8"))
    js = "window.PCB_GAMES=" + json.dumps(gm, ensure_ascii=False, separators=(",", ":")) + ";\n"
    gp = app / "game.js"; changed = (not gp.exists()) or gp.read_text(encoding="utf-8") != js
    if changed: gp.write_text(js, encoding="utf-8")
    p = app / "index.html"; s = p.read_text(encoding="utf-8"); M2 = "<!--pcb-game-->"
    if M2 not in s:
        p.write_text(s.replace("</body>", M2 + '<script src="game.js" defer></script><script src="../../shared/games.js" defer></script><script src="../../shared/pcb_game.js" defer></script>\n</body>'), encoding="utf-8"); changed = True
    sw = app / "sw.js"; t = sw.read_text(encoding="utf-8")
    if '"./game.js"' not in t:
        t = t.replace("const CORE = [", 'const CORE = ["./game.js", "../../shared/games.js", "../../shared/pcb_game.js", ', 1); changed = True
    if changed:
        m = re.search(r'const V = P \+ "v(\d+)"', t); t = t.replace(m.group(0), 'const V = P + "v%d"' % (int(m.group(1)) + 1)); sw.write_text(t, encoding="utf-8")
    pc = app / "precache.json"; j = json.loads(pc.read_text(encoding="utf-8"))
    for f in ("./game.js", "../../shared/games.js", "../../shared/pcb_game.js"):
        if f not in j["files"]: j["files"].append(f)
    pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s/10: %d ألعاب%s" % (d, len(gm), " (محدَّث)" if changed else ""))


def wire(d):
    app = ROOT / d / "10"
    src = ROOT / "tools" / "content_act" / f"{d}.json"
    if not src.exists():
        print("— %s: لا ملف أنشطة" % d); return
    acts = json.load(open(src, encoding="utf-8"))
    js = "window.PCB_ACT=" + json.dumps(acts, ensure_ascii=False, separators=(",", ":")) + ";\n"
    gp = app / "act.js"
    changed = (not gp.exists()) or gp.read_text(encoding="utf-8") != js
    if changed:
        gp.write_text(js, encoding="utf-8")
    p = app / "index.html"; s = p.read_text(encoding="utf-8")
    if MARK not in s:
        assert s.count("</body>") == 1
        p.write_text(s.replace("</body>", TAGS + "\n</body>"), encoding="utf-8"); changed = True
    sw = app / "sw.js"; t = sw.read_text(encoding="utf-8")
    if '"./act.js"' not in t:
        t = t.replace("const CORE = [", 'const CORE = ["./act.js", "../../shared/pcb_act.js", ', 1); changed = True
    if changed:
        m = re.search(r'const V = P \+ "v(\d+)"', t)
        t = t.replace(m.group(0), 'const V = P + "v%d"' % (int(m.group(1)) + 1)); sw.write_text(t, encoding="utf-8")
    pc = app / "precache.json"; j = json.loads(pc.read_text(encoding="utf-8"))
    for f in ("./act.js", "../../shared/pcb_act.js"):
        if f not in j["files"]:
            j["files"].append(f)
    pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s/10: %d درساً بأنشطة%s" % (d, len(acts), " (محدَّث)" if changed else ""))


if __name__ == "__main__":
    for d in sys.argv[1:] or ["physics", "chemistry", "biology"]:
        wire(d)
        game(d)
