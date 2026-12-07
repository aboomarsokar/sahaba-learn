/* عامل خدمة الفيزياء: يعمل التطبيق بعد أول زيارة حتى بلا إنترنت. يحذف ذاكرته وحدها (phy10-). */
const P = "phy10-";
const V = P + "v51";
const own = (q, o) => caches.open(V).then(c => c.match(q, o));   /* ذاكرة هذا التطبيق وحدها: caches.match يبحث في ذواكر كل المواد فيعيد نسخاً قديمة من shared/ */
const CORE = ["./ch_adapter.js", "../../shared/challenges_config.js", "../../shared/challenges.js", "../../shared/mistakes_pcb.js", "./sfx_cfg.js", "../../shared/sfx10.js", "./sims.js", "../../shared/sims.js", "../../shared/pcb_sims.js", "./game.js", "../../shared/games.js", "../../shared/pcb_game.js", "./glossary.js", "../../shared/glossary.js", "./", "./index.html", "./manifest.webmanifest", "../../shared/icons/portal-192.png", "../../shared/icons/portal-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.location.origin)) return;   /* الروابط الخارجية تمرّ كما هي */
  if (r.cache === "no-store") return;                              /* فحص التحديث: يذهب إلى الشبكة مباشرةً */
  if (/\.mp4$/.test(r.url)) { e.respondWith(videoFromCache(r).catch(() => fetch(r))); return; }
  const isDoc = r.mode === "navigate" || r.destination === "document";
  if (isDoc) {                                                     /* الصفحة: الشبكة أولاً بمهلة 2.5 ثانية ثم النسخة المحفوظة */
    e.respondWith((async () => { const hit = await own(r, { ignoreSearch: true }), cached = hit && !hit.redirected ? hit : null; const net = fetch(r).then(x => { if (x.ok && !x.redirected) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }); if (!cached) return net.catch(() => own("./index.html")); return Promise.race([net.catch(() => cached), new Promise(res => setTimeout(() => res(cached), 2500))]); })());
    return;
  }
  /* بقية الملفات (دروس وصور ومكتبات): نعرض المحفوظ فوراً ونحدّثه في الخلفية */
  e.respondWith(own(r).then(m => { const net = fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }).catch(() => m); return m || net; }));
});

/* الفيديو: المتصفّح يطلبه بنطاقات (Range) فنخدمه من الذاكرة بردّ 206 ليعمل بلا إنترنت */
async function videoFromCache(r) {
  const c = await caches.open(V);
  let full = await own(r.url);
  if (!full) { full = await fetch(r.url); if (full.ok) c.put(r.url, full.clone()); }
  const range = r.headers.get("range");
  if (!range || !full.ok) return full;
  const buf = await full.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range);
  const start = m && m[1] ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { "Content-Type": "video/mp4", "Accept-Ranges": "bytes",
    "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`, "Content-Length": String(end - start + 1) } });
}

/* العمل بلا إنترنت: بعد أول فتح (وبصمت) تُخزَّن ملفات التطبيق من precache.json */
async function precacheAll() {
  const c = await caches.open(V);
  let list = [];
  try { list = (await (await fetch("./precache.json", { cache: "no-store" })).json()).files; } catch (e) { return; }
  const todo = [];
  for (const u of list) if (!(await c.match(u))) todo.push(u);
  let i = 0;
  await Promise.all(Array.from({ length: 2 }, async () => {
    while (i < todo.length) { const u = todo[i++]; try { const r = await fetch(u, { cache: "reload" }); if (r.ok) await c.put(u, r); } catch (e) {} }
  }));
}
self.addEventListener("message", e => { if (e.data && e.data.type === "precache") e.waitUntil(precacheAll()); });
