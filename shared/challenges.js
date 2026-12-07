/* التحديات 🏆 — وحدة مشتركة لكل التطبيقات.
   تتطلّب أن يعرّف التطبيق:  window.CH_ADAPTER = { app:'math/5', questions(seed, n) → [{q, o:[..], a:index, h?}] }  (حتميّة بالبذرة).
   الأنواع: ⚡ سباق (الأسرع بإجابة صحيحة يأخذ السؤال)، 🧠 الأذكى (الجميع يجيبون نفس الأسئلة: الدرجة ثم الزمن)، ⏱ الصاعق (دقيقة منفردة).
   السباق الحيّ عبر Supabase RPC (انظر tools/challenges/schema.sql) بلا مكتبات. */
(function () {
  "use strict";
  if (window.CH) return;
  var CFG = window.CH_CFG || {}, LIVE = !!(CFG.url && CFG.key);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var AD = function () { return window.CH_ADAPTER; };
  var KEYS = { race: "⚡ سباق", smart: "🧠 الأذكى", blitz: "⏱ الصاعق" };

  /* ---------- أدوات ---------- */
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffled(arr, r) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } return null; }
  function myName() { try { var p = JSON.parse(localStorage.getItem("sahaba-portal-profile") || "{}"); return (p.first || "").trim() || "بطل"; } catch (e) { return "بطل"; } }
  function token() { var t = store("ch:tok"); if (!t) { t = Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2); store("ch:tok", t); } return t; }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function rpc(fn, args) {
    return fetch(CFG.url.replace(/\/$/, "") + "/rest/v1/rpc/" + fn, { method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.key, Authorization: "Bearer " + CFG.key }, body: JSON.stringify(args) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function beep(ok) { try { if (localStorage.getItem("sahaba-fx-mute") === "1") return; var C = window.AudioContext || window.webkitAudioContext, c = new C(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = ok ? 880 : 220; o.type = ok ? "sine" : "square"; g.gain.value = 0.06; o.connect(g); g.connect(c.destination); o.start(); setTimeout(function () { o.stop(); c.close(); }, ok ? 140 : 220); } catch (e) { } }
  function confetti(host) { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; var cs = ["🎉", "⭐", "✨", "🏆", "🎊"]; for (var i = 0; i < 18; i++) { var s = el("span", "ch-cf", cs[i % cs.length]); s.style.left = Math.random() * 100 + "%"; s.style.animationDelay = Math.random() * 0.6 + "s"; host.appendChild(s); } }

  /* ---------- الأنماط ---------- */
  var css = ".ch-fab{position:fixed;right:12px;bottom:84px;z-index:9990;display:flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;background:linear-gradient(135deg,#ffc107,#ff9800);color:#4a2c00;border:2px solid #fff;font:700 15px inherit;font-family:inherit;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}" +
    ".ch-ov{position:fixed;inset:0;z-index:10000;background:#FAF6EB;overflow:auto;direction:rtl;font-family:inherit;color:#0a5230}" +
    ".ch-w{max-width:560px;margin:0 auto;padding:14px 16px 40px;min-height:100%}" +
    ".ch-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.ch-top b{font-size:20px}" +
    ".ch-x{border:0;background:#fff;border:2px solid #e9dfc8;border-radius:12px;padding:6px 12px;font:inherit;cursor:pointer;color:#0a5230}" +
    ".ch-card{background:#fff;border:2px solid #e9dfc8;border-radius:18px;padding:14px;margin:10px 0}" +
    ".ch-big{display:flex;gap:10px}.ch-big button{flex:1;padding:18px 8px;border-radius:18px;border:3px solid #ffc107;background:#fff;font:700 17px inherit;font-family:inherit;color:#0a5230;cursor:pointer}" +
    ".ch-big button small{display:block;font-weight:400;font-size:12px;margin-top:4px;opacity:.8}" +
    ".ch-btn{display:block;width:100%;padding:13px;border:0;border-radius:14px;background:linear-gradient(135deg,#00c853,#00a152);color:#fff;font:700 16px inherit;font-family:inherit;margin:8px 0;cursor:pointer}.ch-btn.alt{background:#fff;color:#0a5230;border:2px solid #00a152}.ch-btn:disabled{opacity:.5}" +
    ".ch-q{font-size:20px;line-height:1.7;font-weight:700;margin:10px 0}.ch-o{display:block;width:100%;text-align:right;padding:13px;margin:7px 0;border-radius:14px;border:2px solid #e9dfc8;background:#fff;font:inherit;font-size:17px;color:#0a5230;cursor:pointer}" +
    ".ch-o.ok{background:#c8f7d6;border-color:#00a152}.ch-o.no{background:#ffd9d9;border-color:#e53935}.ch-bar{height:8px;border-radius:6px;background:#e9dfc8;overflow:hidden;margin:6px 0}.ch-bar i{display:block;height:100%;background:#00a152;transition:width .3s}" +
    ".ch-code{font:800 40px monospace;letter-spacing:8px;text-align:center;color:#00a152;direction:ltr;margin:6px 0}.ch-in{width:100%;padding:12px;border-radius:12px;border:2px solid #e9dfc8;font:700 22px monospace;text-align:center;letter-spacing:6px;text-transform:uppercase;direction:ltr;box-sizing:border-box}" +
    ".ch-pl{display:flex;justify-content:space-between;padding:8px 10px;border-radius:12px;background:#fff8e1;margin:5px 0}.ch-me{background:#c8f7d6}.ch-sc{display:flex;gap:6px;flex-wrap:wrap}.ch-sc span{padding:4px 10px;border-radius:999px;background:#fff;border:2px solid #ffc107;font-size:14px}" +
    ".ch-ban{text-align:center;font-size:18px;font-weight:700;padding:10px;border-radius:12px;background:#fff8e1;margin:8px 0}.ch-cf{position:absolute;top:-20px;font-size:26px;animation:chf 2.4s ease-in forwards;pointer-events:none}@keyframes chf{to{transform:translateY(105vh) rotate(360deg)}}" +
    ".ch-ex ol{padding-inline-start:20px;line-height:1.9;margin:6px 0}@media (prefers-reduced-motion:reduce){.ch-cf{display:none}}";
  var st = el("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- الواجهة ---------- */
  var ov, W, poll, tick;
  function close() { clearInterval(poll); clearInterval(tick); if (ov) { ov.remove(); ov = null; } showFab(true); }
  function open(then) {
    if (!AD()) return;
    showFab(false); ov = el("div", "ch-ov"); W = el("div", "ch-w"); ov.appendChild(W); document.body.appendChild(ov); (then || home)();
  }
  function screen(title, back, keep) {
    if (!keep) { clearInterval(poll); clearInterval(tick); } W.textContent = "";
    var t = el("div", "ch-top"), b = el("b", null, title), x = el("button", "ch-x", back ? "‹ رجوع" : "✕ إغلاق"); x.onclick = back || close; t.appendChild(b); t.appendChild(x); W.appendChild(t); return W;
  }
  function btn(txt, fn, alt) { var b = el("button", "ch-btn" + (alt ? " alt" : ""), txt); b.onclick = fn; return b; }

  function home() {
    screen("🏆 التحديات");
    var ex = el("div", "ch-card ch-ex"); ex.innerHTML = "<b>كيف تعمل التحديات؟</b><ol><li><b>تحدَّ نفسك:</b> أسئلة من مادتك، وتحاول أن تتجاوز رقمك السابق.</li><li><b>تحدَّ صديقاً:</b> تحصل على <b>رمز</b> من ٥ أحرف وتعطيه لصديقك، فتلعبان الأسئلة نفسها في اللحظة نفسها.</li><li>في <b>⚡ السباق</b>: من يجيب <b>صحيحاً أولاً</b> يأخذ السؤال وينتقل الجميع للتالي — فالفائز هو الأسرع ذهناً وفهماً.</li><li>في <b>🧠 الأذكى</b>: الكل يجيب كل الأسئلة؛ الفوز بالدرجة ثم بالزمن.</li></ol>";
    W.appendChild(ex);
    var big = el("div", "ch-big"), a = el("button", null, "🎯 تحدَّ نفسك"), b = el("button", null, "🤝 تحدَّ صديقاً");
    a.appendChild(el("small", null, "أسئلة منفردة")); b.appendChild(el("small", null, LIVE ? "برمز وسباق مباشر" : "قريباً"));
    a.onclick = selfMenu; b.onclick = friendMenu; big.appendChild(a); big.appendChild(b); W.appendChild(big);
    var bests = ["smart", "blitz"].map(function (m) { var v = store("ch:best:" + AD().app + ":" + m); return v ? KEYS[m] + ": " + ar(v) : ""; }).filter(Boolean);
    if (bests.length) W.appendChild(el("div", "ch-ban", "🏅 أفضل أرقامك — " + bests.join("  ·  ")));
  }

  /* ----- تحدَّ نفسك ----- */
  function selfMenu() {
    screen("🎯 تحدَّ نفسك", home);
    var c = el("div", "ch-card"); c.appendChild(el("p", null, "اختر نوع التحدي:")); W.appendChild(c);
    c.appendChild(btn("🧠 الأذكى — ١٠ أسئلة (الدرجة ثم الزمن)", function () { runSolo("smart"); }));
    c.appendChild(btn("⏱ الصاعق — دقيقة، كم سؤالاً تحلّ؟", function () { runSolo("blitz"); }));
  }
  function runSolo(mode) {
    var seed = Math.floor(Math.random() * 1e9), score = 0, done = 0, q = 0, qs = AD().questions(seed, 10), t0 = Date.now(), left = 60, ended = false;
    function fin() {
      if (ended) return; ended = true; clearInterval(tick);
      var ms = Date.now() - t0, key = "ch:best:" + AD().app + ":" + mode, prev = store(key) || 0, rec = score > prev;
      if (rec) store(key, score);
      screen("النتيجة", home);
      var c = el("div", "ch-card"); c.style.position = "relative";
      c.appendChild(el("div", "ch-ban", (score >= (mode === "smart" ? 8 : 6) ? "🌟 ممتاز! " : "👏 أحسنت! ") + "أجبت " + ar(score) + " صحيحاً من " + ar(done) + (mode === "smart" ? " في " + ar(Math.round(ms / 1000)) + " ث" : "")));
      if (rec) { c.appendChild(el("div", "ch-ban", "🏅 رقم قياسي جديد!")); confetti(c); }
      W.appendChild(c);
      try { var d = new Date().toISOString().slice(0, 10), k = "ch:d:" + AD().app; if (score >= 6 && store(k) !== d && window.Durra && Durra.earn) { store(k, d); Durra.earn(3, "تحدّي"); c.appendChild(el("div", "ch-ban", "💎 +٣ دُرّات")); } } catch (e) { }
      W.appendChild(btn("🔁 أعد المحاولة", function () { runSolo(mode); })); W.appendChild(btn("‹ القائمة", home, true));
    }
    function next() {
      if (mode === "smart" && q >= qs.length) return fin();
      if (mode === "blitz" && q >= qs.length) { seed++; qs = qs.concat(AD().questions(seed, 10)); }
      var Q = qs[q], hd = el("div", "ch-top"); screen(KEYS[mode], home);
      var bar = el("div", "ch-sc"); bar.appendChild(el("span", null, "✔ " + ar(score))); bar.appendChild(el("span", null, mode === "smart" ? "سؤال " + ar(q + 1) + "/" + ar(qs.length) : "⏱ " + ar(left))); W.appendChild(bar);
      W.appendChild(el("div", "ch-q", Q.q));
      var locked = false;
      Q.o.forEach(function (o, i) { var b = el("button", "ch-o", o); b.onclick = function () { if (locked) return; locked = true; var ok = i === Q.a; beep(ok); b.classList.add(ok ? "ok" : "no"); if (!ok) W.querySelectorAll(".ch-o")[Q.a].classList.add("ok"); if (ok) score++; done++; q++; setTimeout(next, ok ? 450 : 900); }; W.appendChild(b); });
      if (mode === "blitz") { clearInterval(tick); tick = setInterval(function () { left--; var s = W.querySelector(".ch-sc span:nth-child(2)"); if (s) s.textContent = "⏱ " + ar(left); if (left <= 0) fin(); }, 1000); }
    }
    t0 = Date.now(); next();
  }

  /* ----- تحدَّ صديقاً ----- */
  function friendMenu() {
    screen("🤝 تحدَّ صديقاً", home);
    if (!LIVE) { var c = el("div", "ch-card"); c.appendChild(el("p", null, "🚧 السباق الحيّ بين الأصدقاء قريباً. جرّب «تحدَّ نفسك» الآن.")); W.appendChild(c); return; }
    var c1 = el("div", "ch-card"); c1.appendChild(el("b", null, "أنشئ تحدياً"));
    c1.appendChild(btn("⚡ سباق — الأسرع بإجابة صحيحة يأخذ السؤال", function () { create("race"); }));
    c1.appendChild(btn("🧠 الأذكى — الدرجة ثم الزمن", function () { create("smart"); }, true)); W.appendChild(c1);
    var c2 = el("div", "ch-card"); c2.appendChild(el("b", null, "لدي رمز")); var inp = el("input", "ch-in"); inp.maxLength = 5; inp.placeholder = "XXXXX"; c2.appendChild(inp);
    c2.appendChild(btn("انضم", function () { join(inp.value.trim()); })); W.appendChild(c2);
  }
  function err(msg) { var b = el("div", "ch-ban", "⚠ " + msg); W.insertBefore(b, W.children[1] || null); setTimeout(function () { b.remove(); }, 3500); }
  function create(mode) {
    rpc("ch_create", { p_app: AD().app, p_mode: mode, p_seed: Math.floor(Math.random() * 2e9), p_n: 10, p_name: myName(), p_token: token() })
      .then(function (code) { store("ch:slot:" + code, 1); lobby(code, true); }).catch(function () { err("تعذّر إنشاء التحدي. تحقّق من الاتصال."); });
  }
  function join(code) {
    if (code.length < 4) return err("اكتب الرمز");
    rpc("ch_join", { p_code: code, p_name: myName(), p_token: token() }).then(function (r) {
      if (r.err === "notfound") return err("الرمز غير صحيح أو انتهى التحدي");
      if (r.err === "started") return err("بدأ التحدي بالفعل");
      if (r.err === "full") return err("اكتمل عدد اللاعبين");
      store("ch:slot:" + code.toUpperCase(), r.slot); lobby(code.toUpperCase(), false);
    }).catch(function () { err("تعذّر الانضمام. تحقّق من الاتصال."); });
  }
  function link(code) { return location.origin + location.pathname + "?ch=" + code; }
  function lobby(code, host) {
    var gone = 0;
    function draw(s) {
      if (s.app !== AD().app) { screen("🤝 التحدي", home, true); W.appendChild(el("div", "ch-ban", "هذا التحدي لمادة أخرى (" + s.app + ")")); return; }
      screen("🤝 بانتظار اللاعبين", home, true);
      var c = el("div", "ch-card"); c.appendChild(el("div", null, KEYS[s.mode] + " — " + ar(s.n) + " أسئلة")); c.appendChild(el("div", "ch-code", code));
      c.appendChild(btn("📤 شارك الرمز", function () { var t = "تحدَّني في منصّة الصحابة! الرمز: " + code + "\n" + link(code); if (navigator.share) navigator.share({ text: t }).catch(function () { }); else if (navigator.clipboard) { navigator.clipboard.writeText(t); err("نُسخ الرابط"); } }, true));
      s.players.forEach(function (p) { c.appendChild(el("div", "ch-pl", "👤 " + p.name)); }); W.appendChild(c);
      if (host) { var b = btn("▶ ابدأ التحدي", function () { rpc("ch_start", { p_code: code, p_token: token() }); }); b.disabled = s.players.length < 2; W.appendChild(b); if (b.disabled) W.appendChild(el("div", "ch-ban", "ننتظر صديقاً واحداً على الأقل…")); } else W.appendChild(el("div", "ch-ban", "ننتظر أن يبدأ صاحب التحدي…"));
    }
    function step() { rpc("ch_state", { p_code: code }).then(function (s) { if (!s) { if (++gone > 3) { clearInterval(poll); err("انتهى التحدي"); } return; } if (s.status === "playing") { clearInterval(poll); return play(code, s); } if (!ov) return clearInterval(poll); draw(s); }).catch(function () { }); }
    screen("🤝 …", home); step(); poll = setInterval(step, 1200);
  }

  /* ----- اللعب الحيّ ----- */
  function play(code, s0) {
    var qs = AD().questions(s0.seed, s0.n), mode = s0.mode, state = s0, my = null, t0 = Date.now(), shownQ = -1, lastRes = 0, resBanner = "", busy = false, started = Date.now();
    function slotOf() { return store("ch:slot:" + code); }
    function ans(q) { return state.answers.filter(function (a) { return a.q === q; }); }
    function resolved(q) { var a = ans(q); return mode === "race" ? (a.some(function (x) { return x.ok; }) || a.length >= state.players.length) : false; }
    function curRace() { for (var i = 0; i < state.n; i++) if (!resolved(i)) return i; return state.n; }
    function mine(q) { return state.answers.filter(function (a) { return a.q === q && a.slot === my; })[0]; }
    function curSmart() { for (var i = 0; i < state.n; i++) if (!mine(i)) return i; return state.n; }
    function nm(slot) { var p = state.players.filter(function (x) { return x.slot === slot; })[0]; return p ? p.name : "؟"; }
    function score() { return "<div class=ch-sc>" + state.players.map(function (p) { return "<span>" + (p.slot === my ? "أنت" : p.name) + ": " + ar(p.score) + "</span>"; }).join("") + "</div>"; }
    function render() {
      if (!ov) return;
      var done = mode === "race" ? curRace() >= state.n : state.players.every(function (p) { return p.done >= state.n; });
      var myDone = mode === "smart" && curSmart() >= state.n;
      if (done || (myDone && Date.now() - started > 0 && state.players.every(function (p) { return p.done >= state.n; }))) return result();
      var q = mode === "race" ? curRace() : curSmart();
      if (q >= state.n) { screen("🧠 الأذكى", null, true); var d = el("div"); d.innerHTML = score(); W.appendChild(d); W.appendChild(el("div", "ch-ban", "✅ أنهيت أسئلتك. ننتظر البقية…")); W.appendChild(btn("عرض النتيجة الآن", result, true)); return; }
      if (q !== shownQ) { shownQ = q; t0 = Date.now(); busy = false; }
      var Q = qs[q], a = mine(q);
      screen(KEYS[mode] + " — " + ar(q + 1) + "/" + ar(state.n), null, true);
      var sc = el("div"); sc.innerHTML = score(); W.appendChild(sc);
      if (resBanner && Date.now() - lastRes < 1600) W.appendChild(el("div", "ch-ban", resBanner));
      W.appendChild(el("div", "ch-q", Q.q));
      Q.o.forEach(function (o, i) {
        var b = el("button", "ch-o", o);
        if (a) { b.disabled = true; if (i === Q.a) b.classList.add("ok"); }
        b.onclick = function () {
          if (busy || mine(q)) return; busy = true; var ok = i === Q.a; beep(ok); b.classList.add(ok ? "ok" : "no");
          rpc("ch_answer", { p_code: code, p_token: token(), p_q: q, p_ok: ok, p_ms: Date.now() - t0 }).then(function (r) {
            if (r === "late") { resBanner = "⚡ سبقك " + "صديقك إلى هذا السؤال"; lastRes = Date.now(); }
            else if (r === "won" && mode === "race") { resBanner = "🎉 أخذتَ السؤال!"; lastRes = Date.now(); }
            fetchNow();
          }).catch(function () { busy = false; });
        };
        W.appendChild(b);
      });
      if (a) W.appendChild(el("div", "ch-ban", mode === "race" ? (a.ok ? "🎉 أخذتَ السؤال!" : "❌ إجابة خاطئة… ننتظر الآخرين") : "✔ سُجّلت إجابتك. التالي…"));
    }
    function fetchNow() { return rpc("ch_state", { p_code: code }).then(function (s) { if (!s) return; var prev = curRace(); state = s; if (my == null) my = slotOf(); if (mode === "race") { var n = curRace(); if (n !== prev && !resBanner) { var w = ans(prev).filter(function (x) { return x.ok; })[0]; if (w && w.slot !== my) { resBanner = "⚡ " + nm(w.slot) + " أخذ السؤال"; lastRes = Date.now(); } } } render(); }).catch(function () { }); }
    function result() {
      clearInterval(poll); screen("🏁 النتيجة", home);
      var ps = state.players.slice().sort(function (a, b) { return b.score - a.score || a.ms - b.ms; });
      var c = el("div", "ch-card"); c.style.position = "relative";
      var win = ps[0] && ps[0].slot === my && (ps.length < 2 || ps[0].score > ps[1].score || ps[0].ms <= ps[1].ms);
      c.appendChild(el("div", "ch-ban", win ? "🏆 أنت الفائز! ما شاء الله" : "👏 تحدٍّ جميل! الفائز: " + (ps[0] ? ps[0].name : "")));
      ps.forEach(function (p, i) { c.appendChild(el("div", "ch-pl" + (p.slot === my ? " ch-me" : ""), (["🥇", "🥈", "🥉", "4"][i] || "") + " " + p.name + " — " + ar(p.score) + " صحيحة" + (mode === "smart" ? " · " + ar(Math.round(p.ms / 1000)) + " ث" : ""))); });
      W.appendChild(c); if (win) { confetti(c); beep(true); try { var d = new Date().toISOString().slice(0, 10), k = "ch:w:" + AD().app; if (store(k) !== d && window.Durra && Durra.earn) { store(k, d); Durra.earn(5, "فوز بتحدٍّ"); W.appendChild(el("div", "ch-ban", "💎 +٥ دُرّات")); } } catch (e) { } }
      W.appendChild(btn("🔁 تحدٍّ جديد", friendMenu)); W.appendChild(btn("‹ القائمة", home, true));
    }
    my = slotOf(); fetchNow(); poll = setInterval(fetchNow, 900);
  }

  /* ---------- الزرّ العائم والرابط ---------- */
  var fab;
  function showFab(on) { if (fab) fab.style.display = on ? "flex" : "none"; }
  function init() {
    if (!AD() || fab) return;
    fab = el("button", "ch-fab", "🏆 التحديات"); fab.setAttribute("aria-label", "التحديات"); fab.onclick = function () { open(); }; document.body.appendChild(fab);
    try { var m = /[?&]ch=([A-Za-z0-9]{4,6})/.exec(location.search); if (m && LIVE) { open(function () { screen("🤝 التحدي", close); join(m[1]); }); history.replaceState(null, "", location.pathname + location.hash); } } catch (e) { }
  }
  window.CH = { rng: rng, shuffled: shuffled, open: open, init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 400); }); else setTimeout(init, 400);
})();
