/* مركز الألعاب لتطبيقات الإسلامية والعربية والإنجليزية: زرّ 🎮 عائم يفتح قائمة «ألعاب المحطات» (لعبةٌ لكلّ ثلاثة دروس تقريباً) ويشغّلها بـshared/games.js.
   البيانات window.HUB_GAMES = [{title, icon, lessons:[عناوين], type, …}] من <التطبيق>/hub_games.js (tools/content_game/wire_hub.py). النجوم في localStorage['hubG:<التطبيق>']. */
(function () {
  if (!window.HUB_GAMES || !window.SGames) return;
  var APP = (location.pathname.match(/\/([a-z]+\/\d+)\//) || [0, "app"])[1], KEY = "hubG:" + APP;
  var css = document.createElement("style");
  css.textContent = ".hgb{position:fixed;left:12px;bottom:150px;z-index:90;display:flex;align-items:center;gap:6px;height:48px;padding:0 16px;border-radius:26px;border:3px solid #ffc107;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font:700 1.05rem 'IBM Plex Sans Arabic',system-ui,sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.28);cursor:pointer}.hgb span{font-size:1.4rem}.hgb:active{transform:scale(.96)}.hgn{display:block;width:100%;margin:12px 0 0;padding:14px;border:none;border-radius:16px;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font:700 1.1rem inherit;font-family:inherit;box-shadow:0 5px 0 #0a5230;cursor:pointer}.hgn.alt{background:#fff;color:#0a5230;border:2px solid #00a152;box-shadow:none}.hgg{margin:16px 0 4px;color:#0a5230;font-weight:700;font-size:.95rem;border-bottom:2px solid #ffc107;padding-bottom:4px}"
    + ".hgo{position:fixed;inset:0;z-index:300;background:#FAF6EB;color:#1b2b22;overflow:auto;padding:14px;direction:rtl;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif}.hgo .in{max-width:520px;margin:0 auto}.hgo h2{color:#0a5230;margin:0 0 4px}.hgo .cl{background:#fff;border:2px solid #e9dfc8;border-radius:12px;padding:8px 14px;font-weight:700;cursor:pointer;font-family:inherit;margin-bottom:10px}"
    + ".hgr.lk{opacity:.62}.hgr{display:flex;gap:10px;align-items:center;background:#fffdf0;border:2px solid #ffc107;border-radius:16px;padding:12px;margin:10px 0;cursor:pointer;width:100%;text-align:right;font-family:inherit;color:inherit}.hgr .i{font-size:1.7rem}.hgr .x{flex:1}.hgr small{display:block;color:#7a6a40;margin-top:2px}"
    + "body.hgc-on .hgb{display:none}.hgc{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:16px 0 12px;padding:12px 14px;border:3px solid #ffc107;border-radius:18px;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;text-align:right;direction:rtl;box-shadow:0 5px 0 #0a5230;cursor:pointer}.hgc:active{transform:translateY(2px);box-shadow:0 3px 0 #0a5230}.hgc .i{font-size:1.9rem;line-height:1}.hgc .x{flex:1;min-width:0}.hgc b{display:block;font-size:1.05rem}.hgc small{display:block;margin-top:2px;font-size:.82rem;line-height:1.5;opacity:.95}.hgc .go{font-size:1.4rem;font-weight:700}.hgc.lk{background:linear-gradient(135deg,#7bbf94,#5aa578);border-color:#e9dfc8;box-shadow:0 5px 0 #3f7d58;cursor:default}"
    + "#view.hgv:not([hidden]){display:flex;flex-direction:column}#view.hgv iframe{flex:1;height:auto;min-height:0}#view .hgc{flex:none;margin:0;border-radius:0;border-width:3px 0 0;padding:8px 14px;box-shadow:none}";
  document.head.appendChild(css);
  function st() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function E(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  /* القفل: window.HUB_DONE(عنوان الدرس) يعيد true إن أُنجز الدرس (يُولَّد من tools/content_game/hubdone/*.js)؛ بلا الدالة تبقى الأنشطة مفتوحة */
  function opn(g) { try { return !window.HUB_DONE || g.lessons.every(function (t) { return window.HUB_DONE(t); }); } catch (e) { return true; } }
  var ov = null;
  function close() { if (ov) { ov.remove(); ov = null; } }
  function list(scope) {
    if (typeof scope !== "string") scope = ""; close(); ov = E("div", "hgo"); var inn = E("div", "in"), cl = E("button", "cl", "‹ إغلاق"); cl.type = "button"; cl.onclick = close;
    inn.append(cl, E("h2", "", "🎯 الأنشطة التفاعلية"), E("div", "", "أنشطةٌ متنوّعة لكلّ مجموعة دروس؛ تُفتح بعد أن تنهي دروسها. اضغط «التالي» لتنتقل من نشاطٍ إلى الذي بعده."));
    var d = st();
    var last = "";
    if (scope) { var al = E("button", "hgn alt", "عرض أنشطة كلّ الدروس"); al.type = "button"; al.onclick = function () { list(); }; inn.appendChild(al); }
    window.HUB_GAMES.forEach(function (g, i) { var k = g.lessons.join("|"); if (scope && k !== scope) return;
      if (k !== last) { last = k; inn.appendChild(E("div", "hgg", "📚 " + g.lessons.join(" • "))); }
      var o = opn(g), b = E("button", "hgr" + (o ? "" : " lk")); b.type = "button"; var s = d[i] || 0;
      b.append(E("span", "i", g.icon || "🎯")); var x = E("span", "x"); x.append(E("b", "", g.title)); if (!o) x.append(E("small", "", "أنهِ دروس المجموعة لتفتح هذا النشاط")); b.append(x, E("span", "", !o ? "🔒" : s ? "⭐".repeat(s) : "‹"));
      b.onclick = function () { if (o) play(g, i, scope); }; inn.appendChild(b); });
    ov.appendChild(inn); document.body.appendChild(ov);
  }
  function play(g, i, scope) {
    close(); ov = E("div", "hgo"); var inn = E("div", "in"), cl = E("button", "cl", "‹ رجوع إلى الأنشطة"); cl.type = "button"; cl.onclick = function () { list(scope); }; var h = E("div"); inn.append(cl, h); ov.appendChild(inn); document.body.appendChild(ov);
    SGames.run(h, g, function (s) { var d = st(), first = !d[i];
      var nx = window.HUB_GAMES[i + 1]; if (nx && (!opn(nx) || (scope && nx.lessons.join("|") !== scope))) nx = null; var bn = E("button", "hgn" + (nx ? "" : " alt"), nx ? "التالي ‹ " + nx.title : "‹ كلّ الأنشطة"); bn.type = "button"; bn.onclick = function () { if (nx) play(nx, i + 1, scope); else list(scope); }; h.appendChild(bn); if (s > (d[i] || 0)) d[i] = s; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} if (first) try { Durra.earn(10, "لعبة المحطة"); } catch (e) {} });
  }

  /* ===== بطاقة «🎯 نشاط تفاعلي» في أسفل صفحة كلّ درس (لكلّ درسٍ في مجموعة): مقفلةٌ حتى تُنجَز دروس المجموعة وإلا تفتح أنشطتها الثلاثة ===== */
  function nrm(t) { return String(t || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/[\s "'«»()،:]+/g, "").toLowerCase(); }
  function toAr(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function groupsOf(title) {
    var n = nrm(title), by = {}, out = [];
    window.HUB_GAMES.forEach(function (g, i) { var k = g.lessons.join("|"); if (!by[k]) { by[k] = { k: k, ls: g.lessons, gs: [] }; out.push(by[k]); } by[k].gs.push({ g: g, i: i }); });
    return out.filter(function (G) { return G.ls.some(function (t) { return nrm(t) === n; }); });
  }
  function $q(s) { return document.querySelector(s); }
  function appTitle(sel, root) { var h = $q(sel); return h ? h.textContent.trim() : ""; }
  var FAM = APP.split("/")[0], RES = {
    islamic: function () { if (!/^#lesson=/.test(location.hash)) return null; var a = $q("#app"); return a && { t: appTitle("#app .top h1"), m: a }; },
    arabic: function () { if (!/^#unit\//.test(location.hash)) return null; var a = $q("#app"); return a && { t: appTitle("#app .top h1"), m: a }; },
    english: function () { var s = $q('[data-screen="lesson"]'); if (!s || s.hidden) return null; return { t: appTitle("#lsTitle"), m: s }; },
    math: function () { var v = $q("#view"); if (!v || v.hidden || !v.querySelector("iframe")) return null; var id = window.__hubL; if (!id && history.state) id = history.state.l; var key; try { key = L[id].key; } catch (e) { return null; }
      try { window.HUB_DONE("") } catch (e) {} var M = window.HUB_KEYMAP || {}, t = ""; Object.keys(M).some(function (x) { if (M[x][0] === key) { t = x; return true; } });
      return t ? { t: t, m: v, cls: "hgv" } : null; }
  };
  var lastSig = "";
  function sync() {
    var r = null, G = [], old = document.querySelector(".hgc");
    try { if (RES[FAM]) r = RES[FAM](); if (r && r.t) G = groupsOf(r.t); } catch (e) { r = null; }
    if (!r || !G.length) { if (old) old.remove(); document.body.classList.remove("hgc-on"); var mv = $q("#view.hgv"); if (mv) mv.classList.remove("hgv"); lastSig = ""; return; }
    var d = st(), sig = r.t + "#" + G.map(function (x) { var o = x.ls.filter(function (t) { return !window.HUB_DONE || window.HUB_DONE(t); }).length; return o + "/" + x.gs.map(function (y) { return d[y.i] || 0; }).join(""); }).join(",");
    if (old && old.parentNode === r.m && sig === lastSig) { document.body.classList.add("hgc-on"); return; }
    if (old) old.remove(); lastSig = sig; document.body.classList.add("hgc-on"); if (r.cls) r.m.classList.add(r.cls);
    G.forEach(function (x) {
      var rem = x.ls.filter(function (t) { return window.HUB_DONE && !window.HUB_DONE(t); }), open = !rem.length, stars = x.gs.reduce(function (a, y) { return a + (d[y.i] ? 1 : 0); }, 0);
      var b = E("button", "hgc" + (open ? "" : " lk")); b.type = "button";
      var tx = E("span", "x"); tx.append(E("b", "", "🎯 نشاط تفاعلي"));
      tx.append(E("small", "", open ? toAr(x.gs.length) + " أنشطة تجمع دروس المجموعة" + (stars ? " • أنجزتَ " + toAr(stars) + " منها" : "") : "أنهِ " + (rem.length === 1 ? "درس «" + rem[0] + "»" : toAr(rem.length) + " دروس من المجموعة") + " لتفتح الأنشطة"));
      b.append(E("span", "i", open ? "🎯" : "🔒"), tx, E("span", "go", open ? "‹" : ""));
      b.setAttribute("aria-label", open ? "افتح الأنشطة التفاعلية لهذه المجموعة" : "الأنشطة التفاعلية مقفلة حتى تنهي دروس المجموعة");
      b.onclick = function () { if (open) list(x.k); else { var sm = b.querySelector("small"); sm.style.fontWeight = "700"; setTimeout(function () { sm.style.fontWeight = ""; }, 900); } };
      r.m.appendChild(b);
    });
  }
  var tmr = 0; function later() { clearTimeout(tmr); tmr = setTimeout(sync, 90); }
  function watch() {
    if (FAM === "math") { var fr = window.frame; if (typeof fr === "function" && !fr.__h) { var w = function (id) { window.__hubL = id; return fr.apply(this, arguments); }; w.__h = 1; window.frame = w; } }
    new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === "attributes" || !(m.target.closest && m.target.closest(".hgc")) ) { later(); return; } } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("hashchange", later); window.addEventListener("popstate", later); document.addEventListener("visibilitychange", later); later();
  }
  function mount() { if (document.querySelector(".hgb")) return; var b = E("button", "hgb"); b.type = "button"; b.append(E("span", "", "🎯"), document.createTextNode("أنشطة")); b.setAttribute("aria-label", "الأنشطة التفاعلية"); b.onclick = list; document.body.appendChild(b); watch(); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
