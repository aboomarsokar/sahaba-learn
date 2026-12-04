"""يولّد تطبيق إنجليزية الصف الأول (english/1) من القالب tools/english1_app.html ومحرّكات الألعاب tools/english1_engines.js
وأنماط tools/english1_style.css ومحتوى tools/content_e1/units.json (يُولَّد بـ tools/content_e1/make_units.py: ١٤ وحدة × ٦ أنشطة).
الاستعمال: python3 tools/make_english1.py   — لا تعدّل english/1 يدوياً."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
T = ROOT / "tools"
OUT = ROOT / "english" / "1"
CFG = {"dir": "english/1", "name": "اللغة الإنجليزية", "gradeName": "الصف الأول", "key": "eng1:st", "wid": "english", "kxid": "eng1"}

SW = r'''/* عامل خدمة الإنجليزية (الأول): يعمل بعد أول زيارة بلا إنترنت. يحذف ذاكرته وحدها (eng1-). */
const P = "eng1-";
const V = P + "v1";
const own = (q, o) => caches.open(V).then(c => c.match(q, o));   /* ذاكرة هذا التطبيق وحدها: caches.match يبحث في ذواكر كل المواد فيعيد نسخاً قديمة من shared/ */
const CORE = ["./", "./index.html", "./manifest.webmanifest", "../../shared/icons/portal-192.png", "../../shared/icons/portal-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.location.origin)) return;
  if (r.cache === "no-store") return;
  if (r.mode === "navigate" || r.destination === "document") {
    e.respondWith((async () => { const hit = await own(r, { ignoreSearch: true }), cached = hit && !hit.redirected ? hit : null; const net = fetch(r).then(x => { if (x.ok && !x.redirected) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }); if (!cached) return net.catch(() => own("./index.html")); return Promise.race([net.catch(() => cached), new Promise(res => setTimeout(() => res(cached), 2500))]); })());
    return;
  }
  e.respondWith(own(r).then(m => { const net = fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }).catch(() => m); return m || net; }));
});
async function precacheAll() {
  const c = await caches.open(V);
  let list = [];
  try { list = (await (await fetch("./precache.json", { cache: "no-store" })).json()).files; } catch (e) { return; }
  for (const u of list) { if (!(await c.match(u))) { try { const r = await fetch(u, { cache: "reload" }); if (r.ok) await c.put(u, r); } catch (e) {} } }
}
self.addEventListener("message", e => { if (e.data && e.data.type === "precache") e.waitUntil(precacheAll()); });
'''


def main() -> None:
    content = json.loads((T / "content_e1" / "units.json").read_text(encoding="utf-8"))
    units = content["units"]
    html = (T / "english1_app.html").read_text(encoding="utf-8")
    eng = (T / "english1_engines.js").read_text(encoding="utf-8")
    css = (T / "english1_style.css").read_text(encoding="utf-8")
    assert html.count("/*DATA*/") == 1 and html.count("/*ENGINES*/") == 1 and html.count("/*CSS*/") == 1
    html = html.replace("/*CSS*/", css)
    # الإصدار الحالي من sw (V) يُحفظ ويُرفع تلقائياً إن تغيّر index.html
    old_sw = OUT / "sw.js"
    ver = 1
    if old_sw.exists():
        m = re.search(r'P \+ "v(\d+)"', old_sw.read_text(encoding="utf-8"))
        ver = int(m.group(1)) if m else 1
        old_idx = (OUT / "index.html").read_text(encoding="utf-8") if (OUT / "index.html").exists() else ""
    data = {"cfg": CFG, "units": units, "vocab": content["vocab"]}
    html = html.replace("/*DATA*/", "window.E1=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";").replace("/*ENGINES*/", eng)
    OUT.mkdir(parents=True, exist_ok=True)
    if old_sw.exists() and old_idx != html:
        ver += 1
    (OUT / "index.html").write_text(html, encoding="utf-8")
    (OUT / "manifest.webmanifest").write_text(json.dumps({
        "name": "اللغة الإنجليزية — الصف الأول", "short_name": "الإنجليزية", "lang": "ar", "dir": "rtl", "start_url": "./", "scope": "./", "display": "standalone",
        "background_color": "#FAF6EB", "theme_color": "#0a5230",
        "icons": [{"src": "../../shared/icons/portal-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable"},
                  {"src": "../../shared/icons/portal-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]}, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT / "sw.js").write_text(SW.replace('P + "v1"', f'P + "v{ver}"'), encoding="utf-8")
    files = ["./index.html", "./manifest.webmanifest", "../../shared/durra.js", "../../shared/wisdom.js", "../../shared/intro.js", "../../shared/kinex.jpg",
             "../../shared/update-notify.js", "../../shared/offline.js", "../../shared/motion.js", "../../shared/fonts/IBMPlexSansArabic-Regular.ttf", "../../shared/fonts/IBMPlexSansArabic-Bold.ttf",
             "../../shared/icons/portal-192.png", "../../shared/icons/portal-512.png"]
    (OUT / "precache.json").write_text(json.dumps({"files": files}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    n = sum(len(u["lessons"]) for u in units)
    print(f"▶ إنجليزية الأول: {len(units)} وحدات، {n} درساً، {(OUT / 'index.html').stat().st_size // 1024} ك.ب (sw v{ver})")


if __name__ == "__main__":
    main()
