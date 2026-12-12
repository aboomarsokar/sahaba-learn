"""يولّد قائمة الملفات التي يخزّنها عامل الخدمة ليعمل التطبيق بلا إنترنت.

الاستعمال (من جذر المستودع، قبل كلّ دفع يغيّر ملفات تطبيقٍ):
    python3 tools/gen_precache.py            # كل التطبيقات التي فيها sw.js
    python3 tools/gen_precache.py english/10 # تطبيقٌ بعينه

الناتج: <التطبيق>/precache.json بصيغة {"files": ["./index.html", ...]}.
يطلبه عامل الخدمة بعد أوّل فتح ويخزّن كلّ ما فيه، فلا يحتاج الطالب إلى فتح كلّ صفحةٍ مرّة بإنترنت.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {"audio", "tools", "dist", "__pycache__", ".git", "node_modules"}
SKIP_FILES = {"sw.js", "precache.json", ".gitignore", ".DS_Store", "CLAUDE.md", "README.md", "OFL.txt", "build.py"}
SKIP_EXT = {".md", ".py", ".txt"}
# ملفّاتٌ مشتركة خارج مجلّد التطبيق تحتاجها صفحاته
EXTRAS = {
    "english/10": ["../../shared/update-notify.js", "../../shared/durra.js", "../../shared/intro.js", "../../shared/kinex.jpg", "../../shared/covers/english.webp", "../../shared/fonts/IBMPlexSansArabic-Regular.woff2", "../../shared/fonts/IBMPlexSansArabic-Bold.woff2", "../../shared/wisdom.js", "../../shared/offline.js", "../../shared/motion.js", "../../shared/activities_en.js", "../../shared/mistakes_en.js", "../../shared/speech_en.js", "../../shared/challenges_config.js", "../../shared/challenges_en.js", "../../shared/challenges.js"],
    "arabic/10": ["../../shared/activities_ar.js", "../../shared/durra.js", "../../shared/intro.js", "../../shared/kinex.jpg", "../../shared/covers/arabic.webp", "../../shared/fonts/IBMPlexSansArabic-Regular.woff2", "../../shared/fonts/IBMPlexSansArabic-Bold.woff2", "../../shared/fonts/aref-ruqaa-arabic-700.woff2", "../../shared/wisdom.js", "../../shared/offline.js", "../../shared/motion.js"],
    "islamic/10": ["../../shared/update-notify.js", "../../shared/durra.js", "../../shared/intro.js", "../../shared/kinex.jpg", "../../shared/covers/islamic.webp", "../../shared/mistakes_isl.js","../../shared/fonts/IBMPlexSansArabic-Regular.woff2", "../../shared/fonts/IBMPlexSansArabic-Bold.woff2", "../../shared/fonts/aref-ruqaa-arabic-700.woff2", "../../shared/wisdom.js", "../../shared/offline.js", "../../shared/motion.js"],
}

for _k in list(EXTRAS):                 # تطبيقات التاسع والثامن تشارك ملفات العاشر المشتركة
    if _k.endswith("/10"):
        EXTRAS[_k[:-3] + "/9"] = EXTRAS[_k]
        EXTRAS[_k[:-3] + "/8"] = EXTRAS[_k]
        EXTRAS[_k[:-3] + "/7"] = EXTRAS[_k]
        EXTRAS[_k[:-3] + "/5"] = EXTRAS[_k]
        EXTRAS[_k[:-3] + "/6"] = EXTRAS[_k]

for _k in list(EXTRAS):                 # التحديات 🏆 (tools/challenges/wire_ia.py) للإسلامية والعربية
    if _k.startswith(("islamic/", "arabic/")):
        EXTRAS[_k] = EXTRAS[_k] + ["../../shared/challenges_config.js", "../../shared/challenges.js", "../../shared/ch_adapter_isl.js" if _k.startswith("islamic") else "../../shared/ch_adapter_ar.js"]


def gen(app: str) -> None:
    d = ROOT / app
    files = []
    for p in sorted(d.rglob("*")):
        if not p.is_file():
            continue
        rel = p.relative_to(d)
        if set(rel.parts[:-1]) & SKIP_DIRS or rel.name in SKIP_FILES or rel.suffix in SKIP_EXT:
            continue
        files.append("./" + rel.as_posix())
    files += EXTRAS.get(app, [])
    if (d / "glossary.js").is_file() and "../../shared/glossary.js" not in files:
        files.append("../../shared/glossary.js")   # قاموس المصطلحات المشترك
    for f in EXTRAS.get(app, []):
        assert (d / f).resolve().is_file(), f"ملف مشترك مفقود: {f}"
    total = sum((d / f).stat().st_size for f in files)
    (d / "precache.json").write_text(json.dumps({"files": files}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    print(f"✔ {app}/precache.json — {len(files)} ملفاً، {total / 1024 / 1024:.1f} م.ب")


if __name__ == "__main__":
    apps = sys.argv[1:] or [str(p.parent.relative_to(ROOT)) for p in sorted(ROOT.glob("*/*/sw.js")) if (p.parent / "index.html").is_file() and p.parent.parent.name in ("english", "islamic", "arabic")]
    for a in apps:
        gen(a)
