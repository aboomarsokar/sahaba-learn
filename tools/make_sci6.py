"""يولّد تطبيق العلوم العامة للصف السادس (science/6) من القالب tools/pack8_app.html.

الاستعمال:   python3 tools/make_sci6.py
المصدر:      tools/content_sci6/u1..u4.py (محتوى رزمة «العلوم والحياة» للسادس) + unitq.py (أسئلة الوحدات)
يكتب أيضاً tools/content_sci6/sci6-<1..4>.json ويتحقّق منها بـ tools/content8/check.py --part.
المخرجات مولَّدة في science/6/ ولا تُعدَّل يدوياً.
"""
import importlib.util
import json
import random
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "content_sci6"
ICONS = ["cell", "atom", "plant", "bolt"]


def load(name):
    spec = importlib.util.spec_from_file_location(name, SRC / f"{name}.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def compile_lesson(les, seed):
    rnd = random.Random(seed)
    quiz = []
    pos = [i % 4 for i in range(24)]
    rnd.shuffle(pos)
    assert len(les["quiz"]) >= 24, les["t"]
    for i, (q, right, w1, w2, w3) in enumerate(les["quiz"][:24]):
        opts = [w1, w2, w3]
        a = pos[i]
        opts.insert(a, right)
        quiz.append({"l": i // 8, "k": "n" if i < 8 else "p", "q": q, "o": opts, "a": a})
    qs = [x["q"] for x in quiz]
    hints = {qs[i]: h for i, h in les["hints"].items()}
    return {"t": les["t"], "e": les["e"], "q": les["q"], "quiz": quiz, "hints": hints}


def compile_uq(rows, seed):
    rnd = random.Random(seed)
    out = []
    pos = [i % 4 for i in range(len(rows))]
    rnd.shuffle(pos)
    for i, (lv, q, right, w1, w2, w3) in enumerate(rows):
        opts = [w1, w2, w3]
        opts.insert(pos[i], right)
        out.append([lv, q, opts, pos[i]])
    return out


def main():
    UQ = load("unitq").UQ
    cfg_units = []
    for n in range(1, 5):
        u = load(f"u{n}").UNIT
        lessons = [compile_lesson(l, n * 100 + i) for i, l in enumerate(u["lessons"])]
        uq = compile_uq(UQ[n - 1], n * 7)
        data = {"subject": "science", "units": [{"title": u["title"], "icon": "🔬", "sym": "ع", "lessons": lessons, "unit_quiz": uq}]}
        fp = SRC / f"sci6-{n}.json"
        fp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        r = subprocess.run([sys.executable, "-I", str(ROOT / "tools" / "content8" / "check.py"), str(fp), "--part"], capture_output=True, text=True)
        print(f"وحدة {n}:", r.stdout.strip())
        if r.returncode:
            sys.exit(1)
        cfg_units.append({"title": u["title"], "ic": ICONS[n - 1], "color": "#cfe2b0", "uq": uq,
                          "lessons": [{"t": l["t"], "e": l["e"], "q": l["q"], "quiz": l["quiz"], "hints": l.get("hints", {})} for l in lessons]})
    build(cfg_units)


def build(units):
    sys.path.insert(0, str(ROOT / "tools"))
    import make_pack8 as mp
    c = {"dir": "science/6", "grade": "6", "gradeName": "الصف السادس", "gradeFor": "للصف السادس", "name": "العلوم العامة", "short": "العلوم",
         "hello": "أهلاً يا بطل العلوم!", "unitsTitle": "وحدات العلوم", "theme": "sci", "key": "sci6:st", "wid": "science", "kxid": "science6",
         "student": "طالب العلوم", "packT": "رزمة العلوم والحياة", "widgets": True, "pack": mp.LINKS.get("science6"), "pre": "sci6-",
         "unitsHint": "أربع وحدات من رزمة العلوم والحياة: المجهر والكائنات الدقيقة وتركيب المادة، والعناصر والحركة والقوّة، والدوران والبناء الضوئي، والكهرباء والتمغنط. اضغط وحدة لترى دروسها."}
    cfg = {k: c.get(k, False) for k in ("widgets", "name", "hello", "unitsTitle", "unitsHint", "theme", "key", "wid", "kxid", "student", "packT", "dir", "gradeName", "gradeFor")}
    cfg["primary"] = True
    units = mp.apply_games("science6", mp.apply_acts("science6", units))
    imgs, imgsrc = mp.cell_imgs(c)   # صور درس الخلية (بكتيريا)
    data = {"cfg": cfg, "units": units, "pack": c["pack"], "books": [], "imgs": imgs}
    out = ROOT / c["dir"]
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)
    html = (ROOT / "tools" / "pack8_app.html").read_text(encoding="utf-8")
    assert html.count("/*DATA*/") == 1
    html = html.replace("/*PRIMARY*/", mp.primary_js("science6"))
    html = html.replace("/*GLOSS*/", mp.gloss_js("science6"))
    html = html.replace("/*W3MORE*/", mp.cell_js(c))
    html = html.replace("/*W3GRADE*/", mp.w3grade(c["dir"]))
    html = html.replace("/*DATA*/", "window.SCI=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";").replace("__NAME__", c["name"]).replace("__GRADE__", c["gradeName"])
    (out / "index.html").write_text(html, encoding="utf-8")
    if imgs:
        (out / "images").mkdir()
        for n in sorted(set(imgs.values())):
            shutil.copy(imgsrc[n], out / "images" / f"{n}.webp")
    (out / "manifest.webmanifest").write_text(json.dumps({
        "name": f"{c['name']} — {c['gradeName']}", "short_name": c["short"], "lang": "ar", "dir": "rtl", "start_url": "./", "scope": "./", "display": "standalone",
        "background_color": "#FAF6EB", "theme_color": "#0a5230",
        "icons": [{"src": "../../shared/icons/portal-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable"},
                  {"src": "../../shared/icons/portal-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]}, ensure_ascii=False, indent=2), encoding="utf-8")
    (out / "sw.js").write_text(mp.SW.replace("sci8-", c["pre"]).replace("العلوم العامة (الثامن)", c["name"] + " (السادس)").replace('P + "v4"', 'P + "v22"'), encoding="utf-8")
    files = ["./index.html", "./manifest.webmanifest", "../../shared/durra.js", "../../shared/wisdom.js", "../../shared/intro.js", "../../shared/kinex.jpg",
             "../../shared/update-notify.js", "../../shared/challenges_config.js", "../../shared/challenges.js", "../../shared/offline.js", "../../shared/motion.js", "../../shared/games.js", "../../shared/fonts/IBMPlexSansArabic-Regular.woff2", "../../shared/fonts/IBMPlexSansArabic-Bold.woff2",
             "../../shared/icons/portal-192.png", "../../shared/icons/portal-512.png"] + [f"./images/{n}.webp" for n in sorted(set(imgs.values()))]
    (out / "precache.json").write_text(json.dumps({"files": files}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    n = sum(len(u["lessons"]) for u in units)
    print(f"▶ {c['name']} ({c['gradeName']}): {len(units)} وحدات، {n} دروس، {(out / 'index.html').stat().st_size // 1024} ك.ب")


if __name__ == "__main__":
    main()
