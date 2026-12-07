/* محاكيات الدروس اليدوية: SIMS.register(id,{...}) ثم SIMS.mount(host, id) أو SIMS.forLesson(عنوان).
   المواصفة:
     id، lesson (عنوان الدرس كما في المنهاج)، title، goal (ماذا تلاحظ؟ جملة أو اثنتان)، note (الاستنتاج الذي يظهر بعد التفاعل)،
     controls:[{k,label,min,max,step,v,unit,fmt?}]  منزلقات تُقرأ القيم في الحالة s[k]،
     toggles:[{k,label,v}] مفاتيح، 
     readouts:[{label,fn(s)→نصّ}] قراءات حيّة،
     draw(ctx,W,H,s,t,api)  رسم على canvas (W×H منطقيان 360×240 افتراضياً؛ height في المواصفة لتغييره)،
     anim:true  لإعادة الرسم باستمرار (t بالثواني) وإلا يُعاد عند كلّ تغيير،
     tasks:[{q,ok(s)→bool}]  تحدّيات قصيرة تُتحقَّق تلقائياً (نجمة لكل تحدٍّ)،
     custom(host,api,s)  بديلٌ كامل بـDOM (للموازنة والبناء…) ويستدعي api.done(ok) عند إنجاز مهمة،
     init(s) لضبط حالة ابتدائية إضافية، reset(s).
   كلّ ما يُعرض عربيّ، والأرقام بالأرقام العربية الهندية عبر api.ar(). بلا مكتبات. */
(function () {
  var REG = {}, css = document.createElement("style");
  css.textContent = ".sim{background:#fff;border:2px solid #ffc107;border-radius:20px;padding:14px;margin:12px 0;color:#1b2b22;direction:rtl;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif}.sim h3{margin:0 0 4px;color:#0a5230;font-size:1.15rem}.sim .sg{color:#5c5030;font-size:.95rem;line-height:1.8;margin-bottom:8px}"
    + ".sim canvas{width:100%;height:auto;display:block;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px;touch-action:none}.sim .sc{display:grid;gap:8px;margin:10px 0}.sim .sr{display:flex;align-items:center;gap:8px;font-size:.95rem}.sim .sr b{min-width:96px;color:#0a5230}.sim .sr input[type=range]{flex:1;accent-color:#00a152;min-width:0}.sim .sr span{min-width:64px;text-align:left;font-weight:700;direction:ltr}"
    + ".sim .st{display:flex;flex-wrap:wrap;gap:6px}.sim .st label{display:flex;gap:6px;align-items:center;background:#fffdf0;border:2px solid #e9dfc8;border-radius:12px;padding:6px 10px;font-size:.92rem}.sim .ro{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin:8px 0}.sim .ro div{background:#eaf8ef;border-radius:12px;padding:6px 10px;font-size:.9rem}.sim .ro b{display:block;font-size:1.1rem;color:#0a5230;direction:ltr;text-align:right}"
    + ".sim .tk{margin-top:8px;display:grid;gap:6px}.sim .tk div{background:#fffdf0;border:2px dashed #e9dfc8;border-radius:12px;padding:8px 10px;font-size:.93rem}.sim .tk div.ok{background:#dff5e8;border:2px solid #1f9d55;border-style:solid}.sim .nt{margin-top:8px;background:#fff8dc;border-radius:12px;padding:8px 10px;font-weight:700;color:#0a5230;display:none}.sim .nt.on{display:block}"
    + ".sim button{font-family:inherit;cursor:pointer}.sim .bt{background:#fff;border:2px solid #00a152;color:#0a5230;border-radius:12px;padding:8px 14px;font-weight:700;margin:4px}.sim .bt:active{transform:scale(.97)}.sim .cu{margin:8px 0}";
  document.head.appendChild(css);
  var D = "٠١٢٣٤٥٦٧٨٩";
  function ar(x, d) { if (typeof x === "number") { if (!isFinite(x)) return "—"; x = (d == null ? (Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 10 ? x.toFixed(1) : x.toFixed(2)) : x.toFixed(d)).replace(/\.?0+$/, function (m) { return m.indexOf(".") === 0 && d != null ? m : ""; }); } return String(x).replace(/\d/g, function (c) { return D[+c]; }).replace(/\./g, "٫"); }
  function E(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var API = { ar: ar, el: E,
    arrow: function (c, x1, y1, x2, y2, col, w) { c.strokeStyle = c.fillStyle = col || "#0a5230"; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); var a = Math.atan2(y2 - y1, x2 - x1), h = 9 + (w || 3); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - .4), y2 - h * Math.sin(a - .4)); c.lineTo(x2 - h * Math.cos(a + .4), y2 - h * Math.sin(a + .4)); c.closePath(); c.fill(); },
    text: function (c, s, x, y, o) { o = o || {}; c.font = (o.b ? "700 " : "") + (o.size || 14) + "px 'IBM Plex Sans Arabic',system-ui,sans-serif"; c.fillStyle = o.col || "#1b2b22"; c.textAlign = o.al || "center"; c.textBaseline = o.bl || "middle"; c.direction = o.ltr ? "ltr" : "rtl"; c.fillText(s, x, y); },
    grid: function (c, W, H, st, col) { c.strokeStyle = col || "#efe6cf"; c.lineWidth = 1; c.beginPath(); for (var x = 0; x <= W; x += st) { c.moveTo(x, 0); c.lineTo(x, H); } for (var y = 0; y <= H; y += st) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke(); } };
  function mount(host, id) {
    var S = REG[id]; if (!S) return null; host.innerHTML = "";
    var box = E("div", "sim"), s = {}, api = Object.create(API), W = 360, H = S.height || 240, cv, ctx, nt, tk = [], done = 0, touched = 0, raf = 0, t0 = Date.now(), alive = true, ros = [];
    box.append(E("h3", "", "🧪 " + S.title)); if (S.goal) box.append(E("div", "sg", S.goal));
    (S.controls || []).forEach(function (c) { s[c.k] = c.v; }); (S.toggles || []).forEach(function (c) { s[c.k] = !!c.v; }); if (S.init) S.init(s);
    nt = E("div", "nt", S.note ? "💡 " + S.note : "");
    function reveal() { if (S.note && !nt.classList.contains("on") && ++touched >= 3) nt.classList.add("on"); }
    function checkTasks() { (S.tasks || []).forEach(function (k, i) { if (!tk[i].classList.contains("ok") && k.ok(s)) { tk[i].classList.add("ok"); tk[i].firstChild.textContent = "✅ "; done++; api.done && api.done(done); } }); }
    function paint(t) { if (!ctx) return; ctx.clearRect(0, 0, W, H); ctx.save(); try { S.draw(ctx, W, H, s, t, api); } catch (e) { try { console.error(e); } catch (z) {} } ctx.restore(); ros.forEach(function (r) { r[1].textContent = r[0].fn(s); }); }
    function change() { paint((Date.now() - t0) / 1000); checkTasks(); reveal(); }
    api.change = change; api.s = s; api.box = box; api.done = null; api.paint = change;
    if (S.custom) { var cu = E("div", "cu"); box.appendChild(cu); S.custom(cu, api, s); }
    else {
      cv = E("canvas"); cv.width = W * 2; cv.height = H * 2; cv.setAttribute("aria-label", S.title); ctx = cv.getContext("2d"); ctx.scale(2, 2); box.appendChild(cv); api.canvas = cv;
      if (S.pointer) { var ev = function (e) { var r = cv.getBoundingClientRect(); S.pointer(e.type, (e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height, s, api); change(); e.preventDefault(); }; ["pointerdown", "pointermove", "pointerup"].forEach(function (n) { cv.addEventListener(n, function (e) { if (n === "pointermove" && !e.buttons && e.pointerType === "mouse") return; ev(e); }); }); }
    }
    if ((S.controls || []).length) { var sc = E("div", "sc"); S.controls.forEach(function (c) { var r = E("div", "sr"), v = E("span"), i = E("input"); i.type = "range"; i.min = c.min; i.max = c.max; i.step = c.step || 1; i.value = c.v; i.setAttribute("aria-label", c.label);
        function up() { v.textContent = (c.fmt ? c.fmt(s[c.k]) : ar(s[c.k])) + (c.unit ? " " + c.unit : ""); } i.oninput = function () { s[c.k] = +i.value; up(); change(); }; up(); r.append(E("b", "", c.label), i, v); sc.appendChild(r); c._i = i; c._up = up; }); box.appendChild(sc); }
    if ((S.toggles || []).length) { var st = E("div", "st"); S.toggles.forEach(function (c) { var l = E("label"), i = E("input"); i.type = "checkbox"; i.checked = !!c.v; i.onchange = function () { s[c.k] = i.checked; change(); }; l.append(i, document.createTextNode(c.label)); st.appendChild(l); }); box.appendChild(st); }
    if ((S.readouts || []).length) { var ro = E("div", "ro"); S.readouts.forEach(function (r) { var d = E("div"), b = E("b", "", "—"); d.append(document.createTextNode(r.label), b); ro.appendChild(d); ros.push([r, b]); }); box.appendChild(ro); }
    if (S.buttons) { var bb = E("div"); S.buttons.forEach(function (b) { var x = E("button", "bt", b.label); x.type = "button"; x.onclick = function () { b.on(s, api); (S.controls || []).forEach(function (c) { if (c._i) { c._i.value = s[c.k]; c._up(); } }); change(); }; bb.appendChild(x); }); box.appendChild(bb); }
    if ((S.tasks || []).length) { var tw = E("div", "tk"); S.tasks.forEach(function (k) { var d = E("div"); d.append(document.createTextNode("⬜ "), document.createTextNode(k.q)); tw.appendChild(d); tk.push(d); }); box.appendChild(tw); }
    box.appendChild(nt); host.appendChild(box);
    if (!S.custom) { change(); if (S.anim) { (function loop() { if (!alive || !document.body.contains(box)) return; paint((Date.now() - t0) / 1000); raf = requestAnimationFrame(loop); })(); } }
    else change();
    return { box: box, state: s, api: api, destroy: function () { alive = false; cancelAnimationFrame(raf); } };
  }
  window.SIMS = { reg: REG, register: function (id, spec) { spec.id = id; REG[id] = spec; }, mount: mount, ar: ar,
    forLesson: function (t) { return Object.keys(REG).filter(function (k) { return REG[k].lesson === t; }); } };
})();
