/* مركز الألعاب لتطبيقات الإسلامية والعربية والإنجليزية: زرّ 🎮 عائم يفتح قائمة «ألعاب المحطات» (لعبةٌ لكلّ ثلاثة دروس تقريباً) ويشغّلها بـshared/games.js.
   البيانات window.HUB_GAMES = [{title, icon, lessons:[عناوين], type, …}] من <التطبيق>/hub_games.js (tools/content_game/wire_hub.py). النجوم في localStorage['hubG:<التطبيق>']. */
(function () {
  if (!window.HUB_GAMES || !window.SGames) return;
  var APP = (location.pathname.match(/\/([a-z]+\/\d+)\//) || [0, "app"])[1], KEY = "hubG:" + APP;
  var css = document.createElement("style");
  css.textContent = ".hgb{position:fixed;left:14px;bottom:156px;z-index:90;width:52px;height:52px;border-radius:50%;border:3px solid #ffc107;background:#fff;font-size:1.5rem;box-shadow:0 5px 14px rgba(0,0,0,.25);cursor:pointer}"
    + ".hgo{position:fixed;inset:0;z-index:300;background:#FAF6EB;color:#1b2b22;overflow:auto;padding:14px;direction:rtl;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif}.hgo .in{max-width:520px;margin:0 auto}.hgo h2{color:#0a5230;margin:0 0 4px}.hgo .cl{background:#fff;border:2px solid #e9dfc8;border-radius:12px;padding:8px 14px;font-weight:700;cursor:pointer;font-family:inherit;margin-bottom:10px}"
    + ".hgr{display:flex;gap:10px;align-items:center;background:#fffdf0;border:2px solid #ffc107;border-radius:16px;padding:12px;margin:10px 0;cursor:pointer;width:100%;text-align:right;font-family:inherit;color:inherit}.hgr .i{font-size:1.7rem}.hgr .x{flex:1}.hgr small{display:block;color:#7a6a40;margin-top:2px}";
  document.head.appendChild(css);
  function st() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function E(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var ov = null;
  function close() { if (ov) { ov.remove(); ov = null; } }
  function list() {
    close(); ov = E("div", "hgo"); var inn = E("div", "in"), cl = E("button", "cl", "‹ إغلاق"); cl.type = "button"; cl.onclick = close;
    inn.append(cl, E("h2", "", "🎮 ألعاب المحطات"), E("div", "", "لعبةٌ تجمع كلّ ثلاثة دروس؛ العب بعد أن تنهي دروسها."));
    var d = st();
    window.HUB_GAMES.forEach(function (g, i) { var b = E("button", "hgr"); b.type = "button"; var s = d[i] || 0;
      b.append(E("span", "i", g.icon || "🎮")); var x = E("span", "x"); x.append(E("b", "", g.title), E("small", "", g.lessons.join(" • "))); b.append(x, E("span", "", s ? "⭐".repeat(s) : "‹"));
      b.onclick = function () { play(g, i); }; inn.appendChild(b); });
    ov.appendChild(inn); document.body.appendChild(ov);
  }
  function play(g, i) {
    close(); ov = E("div", "hgo"); var inn = E("div", "in"), cl = E("button", "cl", "‹ رجوع إلى الألعاب"); cl.type = "button"; cl.onclick = list; var h = E("div"); inn.append(cl, h); ov.appendChild(inn); document.body.appendChild(ov);
    SGames.run(h, g, function (s) { var d = st(), first = !d[i]; if (s > (d[i] || 0)) d[i] = s; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} if (first) try { Durra.earn(10, "لعبة المحطة"); } catch (e) {} });
  }
  function mount() { if (document.querySelector(".hgb")) return; var b = E("button", "hgb", "🎮"); b.type = "button"; b.setAttribute("aria-label", "ألعاب المحطات"); b.onclick = list; document.body.appendChild(b); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
