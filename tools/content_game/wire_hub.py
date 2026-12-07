"""يربط ألعاب المحطات بتطبيقات الإسلامية والعربية والإنجليزية: tools/content_game/<المادة><الصف>.json (مثل islamic10) ← <المادة>/<الصف>/hub_games.js
ويحقن الوسوم (علامة <!--game-hub-->) في index.html، ويضيف الملفّات إلى sw.js (CORE) وprecache.json ويرفع V عند التغيير. آمنٌ للتكرار.
الاستعمال: python3 tools/content_game/wire_hub.py [islamic10 arabic5 …]  (بلا وسائط = كلّ ما له ملفّ)."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent.parent
MARK = "<!--game-hub-->"
TAGS = MARK + '<script src="hub_games.js" defer></script><script src="../../shared/games.js" defer></script><script src="../../shared/games_hub.js" defer></script>'
FILES = ("./hub_games.js", "../../shared/games.js", "../../shared/games_hub.js")


def wire(key):
    m = re.match(r"([a-z]+)(\d+)$", key); app = ROOT / m.group(1) / m.group(2)
    src = ROOT / "tools" / "content_game" / f"{key}.json"
    if not src.exists(): return
    gm = json.load(open(src, encoding="utf-8"))
    js = "window.HUB_GAMES=" + json.dumps(gm, ensure_ascii=False, separators=(",", ":")) + ";\n"
    hd = ROOT / "tools" / "content_game" / "hubdone"   # قفل الأنشطة حتى تُنهى الدروس: window.HUB_DONE(عنوان) من <المفتاح>.js أو <المادة>.js
    for nm in (key, m.group(1)):
        if (hd / f"{nm}.js").exists(): js += (hd / f"{nm}.js").read_text(encoding="utf-8").strip() + "\n"; break
    gp = app / "hub_games.js"; changed = (not gp.exists()) or gp.read_text(encoding="utf-8") != js
    if changed: gp.write_text(js, encoding="utf-8")
    p = app / "index.html"; s = p.read_text(encoding="utf-8")
    if MARK not in s:
        assert s.count("</body>") == 1, key
        p.write_text(s.replace("</body>", TAGS + "\n</body>"), encoding="utf-8"); changed = True
    sw = app / "sw.js"; t = sw.read_text(encoding="utf-8")
    if '"./hub_games.js"' not in t:
        assert "const CORE = [" in t, key
        t = t.replace("const CORE = [", "const CORE = [" + ", ".join('"%s"' % f for f in FILES) + ", ", 1); changed = True
    if changed:
        v = re.search(r'const V = P \+ "v(\d+)"', t); t = t.replace(v.group(0), 'const V = P + "v%d"' % (int(v.group(1)) + 1)); sw.write_text(t, encoding="utf-8")
    pc = app / "precache.json"; j = json.loads(pc.read_text(encoding="utf-8"))
    for f in FILES:
        if f not in j["files"]: j["files"].append(f)
    pc.write_text(json.dumps(j, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print("▶ %s: %d ألعاب%s" % (key, len(gm), " (محدَّث)" if changed else ""))


if __name__ == "__main__":
    keys = sys.argv[1:] or sorted(p.stem for p in (ROOT / "tools" / "content_game").glob("*.json") if re.match(r"(islamic|arabic|english)\d+$", p.stem))
    for k in keys: wire(k)
