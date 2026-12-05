/* قاموس المصطلحات المشترك (التربية الإسلامية والعربية والإنجليزية والعاشر).
   يقرأ window.SAHABA_GLOSS = {title, lang:"ar"|"en", items:[{t, d, r}]} (يولّدها tools/glossary/wire_c.py في <التطبيق>/glossary.js)
   ويضيف زرّ 📖 عائماً يفتح لوحةً فيها بحثٌ وفهرسٌ بالحروف. لا يغيّر شيئاً في التطبيق نفسه. */
(function () {
  var G = window.SAHABA_GLOSS; if (!G || !G.items || !G.items.length) return;
  var en = G.lang === "en", Q = "", L = "";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nz(s) { return String(s).replace(/[ً-ٰۖ-ۭـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase().replace(/\s+/g, " ").trim(); }
  function letter(t) {
    var n = nz(t).replace(/^[^a-zء-ي]+/, "");
    if (!en) n = n.replace(/^ال(?=.)/, "");
    var c = n.charAt(0); if (!c) return "#";
    if (en) return c.toUpperCase();
    return c === "ء" ? "ا" : c === "ؤ" ? "و" : c === "ئ" ? "ي" : c;
  }
  var items = G.items.map(function (e) { return { t: e.t, d: e.d, r: e.r || "", n: nz(e.t) + " " + nz(e.d), k: letter(e.t), s: nz(e.t).replace(/^ال(?=.)/, "") }; })
    .sort(function (a, b) { return a.s.localeCompare(b.s, en ? "en" : "ar"); });
  var css = document.createElement("style");
  css.textContent = ".sgl-fab{position:fixed;left:14px;bottom:92px;z-index:90;width:52px;height:52px;border-radius:50%;border:3px solid #ffc107;background:#fff;color:#0a5230;font-size:1.5rem;box-shadow:0 5px 14px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}"
    + ".sgl-fab:active{transform:scale(.94)}"
    + ".sgl-ov{position:fixed;inset:0;z-index:300;background:#FAF6EB;color:#1b2b22;display:none;flex-direction:column;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;direction:rtl}"
    + ".sgl-ov.on{display:flex}"
    + ".sgl-h{background:#0a5230;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px;font-weight:700;font-size:1.1rem}"
    + ".sgl-h b{flex:1}.sgl-x{border:0;background:rgba(255,255,255,.18);color:#fff;border-radius:10px;font-size:1.2rem;padding:6px 12px;cursor:pointer}"
    + ".sgl-s{margin:10px 12px 6px;border:2px solid #e9dfc8;border-radius:14px;padding:11px 14px;font-size:1.05rem;font-family:inherit;background:#fff;width:calc(100% - 24px);box-sizing:border-box}"
    + ".sgl-l{display:flex;gap:6px;overflow-x:auto;padding:4px 12px 8px;flex:none}.sgl-l button{flex:none;min-width:34px;border:2px solid #e9dfc8;background:#fff;border-radius:10px;padding:5px 8px;font-family:inherit;font-weight:700;color:#0a5230;cursor:pointer}.sgl-l button.on{background:#ffc107;border-color:#ffc107}"
    + ".sgl-b{flex:1;overflow:auto;padding:4px 12px 90px}.sgl-e{background:#fff;border:1.5px solid #e9dfc8;border-radius:14px;padding:12px 14px;margin:8px 0}"
    + ".sgl-e b{display:block;color:#0a5230;font-size:1.15rem;margin-bottom:4px}.sgl-e p{margin:0;line-height:1.9;font-size:1.05rem}.sgl-e small{display:block;margin-top:6px;color:#7a6a40}.sgl-e.en b{direction:ltr;text-align:right}"
    + ".sgl-z{text-align:center;color:#7a6a40;padding:30px 10px}";
  document.head.appendChild(css);
  var fab = document.createElement("button"); fab.className = "sgl-fab"; fab.type = "button"; fab.setAttribute("aria-label", "القاموس"); fab.textContent = "📖";
  var ov = document.createElement("div"); ov.className = "sgl-ov"; ov.setAttribute("role", "dialog");
  ov.innerHTML = '<div class="sgl-h"><b>📖 ' + esc(G.title || "قاموس المصطلحات") + ' <small style="font-weight:400">(' + items.length + ')</small></b><button class="sgl-x" type="button" aria-label="إغلاق">✕</button></div>'
    + '<input class="sgl-s" type="search" placeholder="ابحث عن كلمة أو معناها…" autocomplete="off"><div class="sgl-l"></div><div class="sgl-b"></div>';
  function paint() {
    var ks = {}; items.forEach(function (e) { ks[e.k] = 1; });
    var lt = Object.keys(ks).sort(function (a, b) { return a.localeCompare(b, en ? "en" : "ar"); });
    ov.querySelector(".sgl-l").innerHTML = '<button type="button" data-k=""' + (L ? "" : ' class="on"') + '>الكل</button>' + lt.map(function (k) { return '<button type="button" data-k="' + esc(k) + '"' + (L === k ? ' class="on"' : "") + ">" + esc(k) + "</button>"; }).join("");
    var q = nz(Q), r = items.filter(function (e) { return (!L || e.k === L) && (!q || e.n.indexOf(q) >= 0); });
    ov.querySelector(".sgl-b").innerHTML = r.length ? r.map(function (e) { return '<div class="sgl-e' + (en ? " en" : "") + '"><b>' + esc(e.t) + "</b><p>" + esc(e.d) + "</p>" + (e.r ? "<small>📚 " + esc(e.r) + "</small>" : "") + "</div>"; }).join("") : '<div class="sgl-z">لا نتائج.</div>';
  }
  ov.querySelector(".sgl-s").oninput = function (e) { Q = e.target.value; paint(); };
  ov.querySelector(".sgl-l").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; L = b.dataset.k; paint(); };
  ov.querySelector(".sgl-x").onclick = function () { ov.classList.remove("on"); };
  fab.onclick = function () { ov.classList.add("on"); paint(); };
  function mount() { document.body.appendChild(fab); document.body.appendChild(ov); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
