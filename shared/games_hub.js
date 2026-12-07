/* مركز الألعاب لتطبيقات الإسلامية والعربية والإنجليزية: زرّ 🎮 عائم يفتح قائمة «ألعاب المحطات» (لعبةٌ لكلّ ثلاثة دروس تقريباً) ويشغّلها بـshared/games.js.
   البيانات window.HUB_GAMES = [{title, icon, lessons:[عناوين], type, …}] من <التطبيق>/hub_games.js (tools/content_game/wire_hub.py). النجوم في localStorage['hubG:<التطبيق>']. */
(function () {
  if (!window.HUB_GAMES || !window.SGames) return;
  var APP = (location.pathname.match(/\/([a-z]+\/\d+)\//) || [0, "app"])[1], KEY = "hubG:" + APP;
  var css = document.createElement("style");
  css.textContent = ".hgb{position:fixed;left:12px;bottom:150px;z-index:90;display:flex;align-items:center;gap:6px;height:48px;padding:0 16px;border-radius:26px;border:3px solid #ffc107;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font:700 1.05rem 'IBM Plex Sans Arabic',system-ui,sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.28);cursor:pointer}.hgb span{font-size:1.4rem}.hgb:active{transform:scale(.96)}.hgn{display:block;width:100%;margin:12px 0 0;padding:14px;border:none;border-radius:16px;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font:700 1.1rem inherit;font-family:inherit;box-shadow:0 5px 0 #0a5230;cursor:pointer}.hgn.alt{background:#fff;color:#0a5230;border:2px solid #00a152;box-shadow:none}.hgg{margin:16px 0 4px;color:#0a5230;font-weight:700;font-size:.95rem;border-bottom:2px solid #ffc107;padding-bottom:4px}"
    + ".hgo{position:fixed;inset:0;z-index:300;background:#FAF6EB;color:#1b2b22;overflow:auto;padding:14px;direction:rtl;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif}.hgo .in{max-width:520px;margin:0 auto}.hgo h2{color:#0a5230;margin:0 0 4px}.hgo .cl{background:#fff;border:2px solid #e9dfc8;border-radius:12px;padding:8px 14px;font-weight:700;cursor:pointer;font-family:inherit;margin-bottom:10px}"
    + ".hgr.lk{opacity:.62}.hgr{display:flex;gap:10px;align-items:center;background:#fffdf0;border:2px solid #ffc107;border-radius:16px;padding:12px;margin:10px 0;cursor:pointer;width:100%;text-align:right;font-family:inherit;color:inherit}.hgr .i{font-size:1.7rem}.hgr .x{flex:1}.hgr small{display:block;color:#7a6a40;margin-top:2px}";
  document.head.appendChild(css);
  function st() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function E(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  /* القفل: window.HUB_DONE(عنوان الدرس) يعيد true إن أُنجز الدرس (يُولَّد من tools/content_game/hubdone/*.js)؛ بلا الدالة تبقى الأنشطة مفتوحة */
  function opn(g) { try { return !window.HUB_DONE || g.lessons.every(function (t) { return window.HUB_DONE(t); }); } catch (e) { return true; } }
  var ov = null;
  function close() { if (ov) { ov.remove(); ov = null; } }
  function list() {
    close(); ov = E("div", "hgo"); var inn = E("div", "in"), cl = E("button", "cl", "‹ إغلاق"); cl.type = "button"; cl.onclick = close;
    inn.append(cl, E("h2", "", "🎯 الأنشطة التفاعلية"), E("div", "", "أنشطةٌ متنوّعة لكلّ مجموعة دروس؛ تُفتح بعد أن تنهي دروسها. اضغط «التالي» لتنتقل من نشاطٍ إلى الذي بعده."));
    var d = st();
    var last = "";
    window.HUB_GAMES.forEach(function (g, i) { var k = g.lessons.join("|");
      if (k !== last) { last = k; inn.appendChild(E("div", "hgg", "📚 " + g.lessons.join(" • "))); }
      var o = opn(g), b = E("button", "hgr" + (o ? "" : " lk")); b.type = "button"; var s = d[i] || 0;
      b.append(E("span", "i", g.icon || "🎯")); var x = E("span", "x"); x.append(E("b", "", g.title)); if (!o) x.append(E("small", "", "أنهِ دروس المجموعة لتفتح هذا النشاط")); b.append(x, E("span", "", !o ? "🔒" : s ? "⭐".repeat(s) : "‹"));
      b.onclick = function () { if (o) play(g, i); }; inn.appendChild(b); });
    ov.appendChild(inn); document.body.appendChild(ov);
  }
  function play(g, i) {
    close(); ov = E("div", "hgo"); var inn = E("div", "in"), cl = E("button", "cl", "‹ رجوع إلى الأنشطة"); cl.type = "button"; cl.onclick = list; var h = E("div"); inn.append(cl, h); ov.appendChild(inn); document.body.appendChild(ov);
    SGames.run(h, g, function (s) { var d = st(), first = !d[i];
      var nx = window.HUB_GAMES[i + 1]; if (nx && !opn(nx)) nx = null; var bn = E("button", "hgn" + (nx ? "" : " alt"), nx ? "التالي ‹ " + nx.title : "‹ كلّ الأنشطة"); bn.type = "button"; bn.onclick = function () { if (nx) play(nx, i + 1); else list(); }; h.appendChild(bn); if (s > (d[i] || 0)) d[i] = s; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} if (first) try { Durra.earn(10, "لعبة المحطة"); } catch (e) {} });
  }
  function mount() { if (document.querySelector(".hgb")) return; var b = E("button", "hgb"); b.type = "button"; b.append(E("span", "", "🎯"), document.createTextNode("أنشطة")); b.setAttribute("aria-label", "الأنشطة التفاعلية"); b.onclick = list; document.body.appendChild(b); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
