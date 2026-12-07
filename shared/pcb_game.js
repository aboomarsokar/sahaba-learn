/* ألعاب المحطات لتطبيقات الفيزياء والكيمياء والأحياء (العاشر): لعبةٌ لكلّ ثلاثة دروس تظهر في صفحة الوحدة التي فيها آخر درس من المجموعة،
   مقفلةٌ حتى تُفتح الدروس الثلاثة. البيانات window.PCB_GAMES (من <التطبيق>/game.js ← tools/content_game/wire_pcb.py) والمحرّك shared/games.js. */
(function () {
  if (typeof draw !== "function" || !window.PCB_GAMES || !window.SGames) return;
  var APP = (location.pathname.match(/\/(physics|chemistry|biology)\//) || [0, "pcb"])[1], KEY = "pcbG-" + APP;
  var css = document.createElement("style");
  css.textContent = ".pgr{display:flex;align-items:center;gap:10px;background:#fffdf0;border:2px solid #ffc107;border-radius:16px;padding:12px;margin:10px 0;cursor:pointer}.pgr.lk{opacity:.6}.pgr .ib{font-size:1.6rem}.pgr .x{flex:1}.pgr small{display:block;color:#7a6a40}"
    + "#pgm{position:fixed;inset:0;z-index:9999;background:#FAF6EB;overflow:auto;padding:16px;direction:rtl}#pgm .pgx{display:block;margin:0 auto 12px;max-width:520px}#pgm .pgx button{font-family:inherit;background:#fff;border:2px solid #e9dfc8;border-radius:12px;padding:8px 14px;font-weight:700;cursor:pointer}#pgm .gm{max-width:520px;margin:0 auto}";
  document.head.appendChild(css);
  function st() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function where(t) { for (var s = 0; s < DATA.length; s++) for (var u = 0; u < DATA[s].length; u++) for (var l = 0; l < DATA[s][u].length; l++) if (DATA[s][u][l].t === t) return [s, u, l]; return null; }
  function visited(p) { try { return (JSON.parse(localStorage.getItem("pcbP-" + APP)) || { d: {} }).d[p.join("-")]; } catch (e) { return 0; } }
  var G = window.PCB_GAMES.map(function (g, i) { return { g: g, i: i, w: g.lessons.map(where) }; }).filter(function (x) { return x.w.every(Boolean); });
  function open(x) {
    var ov = document.createElement("div"); ov.id = "pgm"; var cl = document.createElement("div"); cl.className = "pgx"; var b = document.createElement("button"); b.textContent = "‹ إغلاق"; b.type = "button"; b.onclick = function () { ov.remove(); }; cl.appendChild(b);
    var h = document.createElement("div"); ov.append(cl, h); document.body.appendChild(ov);
    SGames.run(h, x.g, function (s) { var d = st(), first = !d[x.i];
      var ix = G.indexOf(x), nx = G[ix + 1], bn = document.createElement("button"); bn.type = "button"; bn.style.cssText = "display:block;width:100%;margin-top:12px;padding:14px;border:none;border-radius:16px;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font:700 1.1rem inherit;font-family:inherit;box-shadow:0 5px 0 #0a5230;cursor:pointer";
      var okn = nx && nx.w.every(visited); bn.textContent = okn ? "التالي ‹ " + nx.g.title : "التالي ‹ العودة إلى الدروس"; bn.onclick = function () { ov.remove(); if (okn) open(nx); }; h.appendChild(bn); if (s > (d[x.i] || 0)) d[x.i] = s; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} if (first) try { Durra.earn(10, "لعبة المحطة"); } catch (e) {} });
  }
  /* بطاقة «🎯 نشاط تفاعلي» في أسفل صفحة كلّ درسٍ من المجموعة (لا آخر درسٍ فقط): مقفلةٌ حتى تُفتح دروس المجموعة الثلاثة وإلا تفتح اللعبة */
  function lessonCard(col) {
    var seen = {}; if (col.querySelector(".pgc")) return;
    G.forEach(function (x) { var gk = x.g.lessons.join("|"); if (seen[gk]) return;
      if (!x.w.some(function (w) { return w[0] === si && w[1] === ui && w[2] === li; })) return; seen[gk] = 1;
      var stars = G.filter(function (y) { return y.g.lessons.join("|") === gk && st()[y.i]; }).length, rem = x.w.filter(function (w) { return !visited(w); }).length, ok = !rem, s = stars, r = document.createElement(ok ? "button" : "div"); r.className = "pgr pgc" + (ok ? "" : " lk"); if (ok) r.type = "button";
      r.style.cssText = "width:100%;box-sizing:border-box;text-align:right;font-family:inherit;color:#fff;border:3px solid #ffc107;border-radius:18px;margin:14px 0 4px;background:linear-gradient(135deg,#00c853,#00a152);box-shadow:0 5px 0 #0a5230" + (ok ? "" : ";background:linear-gradient(135deg,#7bbf94,#5aa578);box-shadow:0 5px 0 #3f7d58;opacity:1");
      r.innerHTML = '<div class="ib">' + (ok ? "🎯" : "🔒") + '</div><div class="x"><b>🎯 نشاط تفاعلي</b><small style="color:#fff">' + (ok ? "لعبةٌ تجمع دروس المجموعة" + (s ? " • أنجزتَ " + s + " من 3" : "") : "أنهِ " + (rem === 1 ? "درساً واحداً" : rem + " دروس") + " من المجموعة لتفتح النشاط") + '</small></div><span>' + (ok ? "‹" : "") + '</span>';
      if (ok) r.onclick = function () { open(x); }; col.appendChild(r); });
  }
  var _d = draw;
  draw = function () {
    _d.apply(this, arguments);
    try {
      if (V === "lesson") { var lc = document.querySelector("#app .col"); if (lc) lessonCard(lc); return; }
      if (V !== "unit") return; var col = document.querySelector("#app .col"); if (!col || col.querySelector(".pgr")) return;
      G.forEach(function (x) { var last = x.w[x.w.length - 1]; if (last[0] !== si || last[1] !== ui) return;
        var ok = x.w.every(visited), s = st()[x.i] || 0, r = document.createElement("div"); r.className = "pgr" + (ok ? "" : " lk");
        r.innerHTML = '<div class="ib">' + (x.g.icon || "🎯") + '</div><div class="x"><b>🎯 نشاط تفاعلي: ' + x.g.title.replace(/[<>&]/g, "") + '</b><small>' + (ok ? "يجمع دروس المجموعة" : "أنهِ دروس المجموعة لتفتح النشاط") + '</small></div><span>' + (ok ? (s ? "⭐".repeat(s) : "‹") : "🔒") + '</span>';
        r.onclick = function () { if (ok) open(x); }; col.appendChild(r); });
    } catch (e) { try { console.error(e); } catch (z) {} }
  };
})();
