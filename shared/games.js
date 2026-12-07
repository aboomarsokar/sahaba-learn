/* ألعاب المحطات (كل ثلاثة دروس لعبة): SGames.run(el, spec, done(stars)) — الأنواع: memory وmatch وsort وorder وrace وcloze وtf وwho.
   البيانات تُكتب يدوياً من نصّ الدروس الثلاثة وحدها (tools/content_game/<التطبيق>.json) ويفحصها tools/content_game/check.py. بلا مكتبات. */
(function () {
  var css = document.createElement("style");
  css.textContent = ".gm{background:#fff;border:2px solid #ffc107;border-radius:20px;padding:14px;margin:10px 0}.gm h3{margin:0 0 4px;color:#0a5230;font-size:1.2rem}.gm .gi{color:#7a6a40;font-size:.9rem;margin-bottom:10px}"
    + ".gm button{font-family:inherit;cursor:pointer}.gm .gb{background:#fff;border:2px solid #e9dfc8;border-radius:14px;padding:11px 12px;font-weight:700;font-size:1.02rem;color:#1b2b22;margin:4px;min-width:64px}"
    + ".gm .gb.on{border-color:#ffc107;background:#fff8dc}.gm .gb.ok{background:#dff5e8;border-color:#1f9d55;color:#0a5230}.gm .gb.no{background:#fde9e9;border-color:#d64545}.gm .gb:disabled{opacity:.85}"
    + ".gm .gg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gm .gg .gb{margin:0;min-height:62px;font-size:.95rem}.gm .gg .gb.cv{background:#00a152;color:#00a152;border-color:#00a152}"
    + ".gm .gt{background:#fffdf0;border:3px solid #ffc107;border-radius:16px;padding:16px 10px;text-align:center;font-size:1.2rem;font-weight:700;margin:8px 0;line-height:1.8}"
    + ".gm .gc{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.gm .gc .gb{border-color:#00a152;color:#0a5230;margin:0}.gm .gc small{display:block;font-weight:400;color:#7a6a40;font-size:.8rem;margin-top:4px}"
    + ".gm .gw .gb{display:block;width:100%;margin:6px 0;text-align:right}.gm .gl{display:flex;gap:10px;justify-content:space-between}.gm .gl>div{flex:1;display:flex;flex-direction:column;gap:6px}.gm .gl .gb{margin:0}"
    + ".gm .gf{min-height:28px;font-weight:700;color:#0a5230;margin-top:8px}.gm .gbar{height:8px;background:#efe6cf;border-radius:8px;overflow:hidden;margin-bottom:10px}.gm .gbar i{display:block;height:100%;background:#00a152;transition:width .3s}"
    + ".gm .gs{text-align:center;padding:14px 0}.gm .gs b{display:block;font-size:2.2rem;letter-spacing:6px}.gm .shk{animation:gshk .35s}@keyframes gshk{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}"
    + ".gm .gsl{display:flex;flex-direction:column;gap:6px;margin:8px 0}.gm .gsl div{min-height:40px;border:2px dashed #e9dfc8;border-radius:12px;padding:6px 10px;display:flex;gap:8px;align-items:center}.gm .gsl div.on{border:2px solid #1f9d55;background:#eaf8ef}.gm .gsl i{font-style:normal;font-weight:700;color:#7a6a40}";
  document.head.appendChild(css);
  var OKM = ["أحسنت!", "ممتاز!", "رائع! 👏", "إجابة دقيقة"], NOM = ["حاول مرة أخرى", "قريب! فكّر قليلاً", "ليست هذه"], z = 0;
  function E(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function shk(x) { x.classList.remove("shk"); void x.offsetWidth; x.classList.add("shk"); }
  function ok() { return OKM[(z++) % OKM.length]; } function no() { return NOM[(z++) % NOM.length]; }
  function stars(m, lim) { return m <= lim[0] ? 3 : m <= lim[1] ? 2 : 1; }

  /* صوت «تك» ومؤثرات حماسية في أنشطة الصف العاشر فقط (WebAudio بلا ملفات)، ويحترم كتم الصوت sahaba-fx-mute وتقليل الحركة */
  var G10 = /\/10\//.test(location.pathname), AC = null;
  function muted() { try { return localStorage.getItem("sahaba-fx-mute") == "1"; } catch (e) { return false; } }
  function tone(f, t0, d, ty, v) { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state == "suspended") AC.resume(); var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (t0 || 0); o.type = ty || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.12, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} }
  var SFX = {
    tick: function () { tone(1500, 0, 0.035, "square", 0.05); },
    good: function () { tone(660, 0, 0.12, "triangle", 0.14); tone(990, 0.09, 0.2, "triangle", 0.14); },
    bad: function () { tone(180, 0, 0.22, "sawtooth", 0.1); tone(140, 0.12, 0.25, "sawtooth", 0.08); },
    win: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * 0.11, 0.28, "triangle", 0.15); }); tone(1568, 0.6, 0.5, "sine", 0.12); },
    ok: function () { tone(523, 0, 0.15, "triangle", 0.13); tone(659, 0.13, 0.15, "triangle", 0.13); tone(784, 0.26, 0.3, "triangle", 0.13); }
  };
  function sfx(n) { if (G10 && !muted() && SFX[n]) SFX[n](); }
  function confetti(host) { if (!G10 || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return; var w = E("div"); w.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:99999"; var cs = ["#00a152", "#ffc107", "#ff7043", "#42a5f5", "#ab47bc"];
    for (var i = 0; i < 48; i++) { var p = E("i"); p.style.cssText = "position:absolute;top:-12px;left:" + Math.random() * 100 + "%;width:9px;height:14px;background:" + cs[i % 5] + ";border-radius:2px;transform:rotate(" + Math.random() * 360 + "deg);transition:transform " + (1.6 + Math.random() * 1.4) + "s ease-in,top " + (1.6 + Math.random() * 1.4) + "s ease-in,opacity 1s 1.6s"; w.appendChild(p); setTimeout(function (q) { return function () { q.style.top = "105%"; q.style.transform = "rotate(" + Math.random() * 900 + "deg) translateX(" + (Math.random() * 80 - 40) + "px)"; q.style.opacity = 0; }; }(p), 30 + i * 12); }
    document.body.appendChild(w); setTimeout(function () { w.remove(); }, 3600); }
  var T = {
    memory: function (s, F) { var cards = []; s.pairs.forEach(function (p, i) { cards.push([p[0], i]); cards.push([p[1], i]); }); cards = sh(cards); var g = E("div", "gg"), op = [], mis = 0, left = s.pairs.length;
      cards.forEach(function (c) { var b = E("button", "gb cv", c[0]); b.type = "button"; b.onclick = function () { if (b.classList.contains("ok") || op.length > 1 || op.indexOf(b) > -1) return; b.classList.remove("cv"); op.push(b); b._k = c[1];
        if (op.length == 2) { var a = op[0], d = op[1]; if (a._k == d._k) { a.classList.add("ok"); d.classList.add("ok"); op = []; F.say(ok()); if (!--left) F.end(stars(mis, [s.pairs.length, s.pairs.length * 2])); } else { mis++; setTimeout(function () { a.classList.add("cv"); d.classList.add("cv"); op = []; }, 800); F.say(no()); } } }; g.appendChild(b); });
      F.body.appendChild(g); F.info("اقلب بطاقتين لتجد الزوج المتطابق (المصطلح وتعريفه)"); },
    match: function (s, F) { var L = E("div"), R = E("div"), w = E("div", "gl"), sel = null, left = s.pairs.length, mis = 0; w.append(L, R);
      sh(s.pairs.map(function (p, i) { return [p[0], i]; })).forEach(function (p) { var b = E("button", "gb", p[0]); b.type = "button"; b._k = p[1]; b.onclick = function () { if (b.disabled) return; if (sel) sel.classList.remove("on"); sel = b; b.classList.add("on"); }; L.appendChild(b); });
      sh(s.pairs.map(function (p, i) { return [p[1], i]; })).forEach(function (p) { var b = E("button", "gb", p[0]); b.type = "button"; b._k = p[1]; b.onclick = function () { if (!sel || b.disabled) return;
        if (sel._k == b._k) { sel.classList.remove("on"); sel.classList.add("ok"); b.classList.add("ok"); sel.disabled = b.disabled = true; sel = null; F.say(ok()); if (!--left) F.end(stars(mis, [1, 3])); } else { mis++; shk(w); F.say(no()); } }; R.appendChild(b); });
      F.body.appendChild(w); F.info("اضغط عنصراً من اليمين ثم ما يناسبه من اليسار"); },
    sort: function (s, F) { var all = []; s.cats.forEach(function (c, i) { c.v.forEach(function (x) { all.push([x, i]); }); }); all = sh(all); var k = 0, mis = 0, card = E("div", "gt"), cs = E("div", "gc");
      function show() { card.textContent = all[k][0]; } s.cats.forEach(function (c, i) { var b = E("button", "gb", c.n); b.type = "button"; b.onclick = function () { if (k >= all.length) return;
        if (all[k][1] == i) { b.appendChild(E("small", "", all[k][0])); k++; F.say(ok()); if (k == all.length) { card.textContent = "🎉"; F.end(stars(mis, [1, 3])); } else show(); } else { mis++; shk(card); F.say(no()); } }; cs.appendChild(b); });
      show(); F.body.append(card, cs); F.info("اقرأ البطاقة ثم اضغط المجموعة الصحيحة"); },
    order: function (s, F) { var n = s.steps.length, k = 0, mis = 0, sl = E("div", "gsl"), bank = E("div"), slots = []; s.steps.forEach(function (_, i) { var d = E("div"); d.append(E("i", "", String(i + 1)), E("span")); sl.appendChild(d); slots.push(d); });
      var idx = s.steps.map(function (_, i) { return i; }), r = sh(idx); if (r.join() == idx.join()) r.reverse();
      r.forEach(function (i) { var b = E("button", "gb", s.steps[i]); b.type = "button"; b.onclick = function () { if (b.disabled) return; if (i == k) { slots[k].lastChild.textContent = s.steps[i]; slots[k].classList.add("on"); b.disabled = true; b.classList.add("ok"); k++; F.say(ok()); if (k == n) F.end(stars(mis, [1, 3])); } else { mis++; shk(bank); F.say(no()); } }; bank.appendChild(b); });
      F.body.append(sl, bank); F.info(s.q || "اضغط الخطوات بالترتيب الصحيح"); },
    race: function (s, F) { var i = 0, lives = 3, f = F; function q() { f.body.innerHTML = ""; var Q = s.qs[i], t = E("div", "gt", Q.q), w = E("div", "gw"); f.bar(i / s.qs.length); f.info("❤️".repeat(lives) + " • سؤال " + (i + 1) + " من " + s.qs.length);
        Q.o.forEach(function (o, j) { var b = E("button", "gb", o); b.type = "button"; b.onclick = function () { if (w.dis) return; w.dis = 1; if (j == Q.a) { b.classList.add("ok"); f.say(ok() + (Q.w ? " " + Q.w : "")); } else { b.classList.add("no"); w.children[Q.a].classList.add("ok"); lives--; f.say("الصحيح: " + Q.o[Q.a] + (Q.w ? " — " + Q.w : "")); }
          setTimeout(function () { i++; if (lives <= 0) { f.end(1); } else if (i >= s.qs.length) f.end(lives == 3 ? 3 : lives == 2 ? 2 : 1); else q(); }, 1100); }; w.appendChild(b); }); f.body.append(t, w); } q(); },
    cloze: function (s, F) { var cur = null, left = s.items.length, mis = 0, bank = E("div"), box = E("div"); s.items.forEach(function (it) { var p = E("div", "gt"), parts = it.s.split("___"); p.append(document.createTextNode(parts[0]), (function () { var h = E("button", "gb", "؟؟؟"); h.type = "button"; h._a = it.a; h.onclick = function () { if (!cur || h.disabled) return; if (cur.textContent == h._a) { h.textContent = h._a; h.classList.add("ok"); h.disabled = true; cur.disabled = true; cur.classList.add("ok"); cur = null; F.say(ok()); if (!--left) F.end(stars(mis, [1, 3])); } else { mis++; shk(box); F.say(no()); } }; return h; })(), document.createTextNode(parts[1] || "")); box.appendChild(p); });
      sh(s.bank).forEach(function (w) { var b = E("button", "gb", w); b.type = "button"; b.onclick = function () { if (b.disabled) return; [].forEach.call(bank.children, function (x) { x.classList.remove("on"); }); cur = b; b.classList.add("on"); }; bank.appendChild(b); });
      F.body.append(box, bank); F.info("اختر كلمة من الأسفل ثم اضغط مكانها في الجملة"); },
    tf: function (s, F) { var i = 0, mis = 0, items = sh(s.items); function q() { F.body.innerHTML = ""; F.bar(i / items.length); var Q = items[i], t = E("div", "gt", Q.s), r = E("div", "gw"); F.info("صواب أم خطأ؟ (" + (i + 1) + "/" + items.length + ")");
        [["صواب ✓", true], ["خطأ ✗", false]].forEach(function (o) { var b = E("button", "gb", o[0]); b.type = "button"; b.onclick = function () { if (r.dis) return; r.dis = 1; if (o[1] === Q.t) { b.classList.add("ok"); F.say(ok() + " " + (Q.why || "")); } else { mis++; b.classList.add("no"); F.say("لا — " + (Q.why || "")); } setTimeout(function () { i++; if (i >= items.length) F.end(stars(mis, [1, 3])); else q(); }, 1300); }; r.appendChild(b); }); F.body.append(t, r); } q(); },
    who: function (s, F) { var i = 0, pts = 0, cards = s.cards; function q() { F.body.innerHTML = ""; F.bar(i / cards.length); var Q = cards[i], c = 1, t = E("div", "gt"), w = E("div", "gw"), shown = E("div"); F.info("من أنا؟ (" + (i + 1) + "/" + cards.length + ") — كلّما قلّت التلميحات زادت نجومك");
        function clue() { shown.textContent = ""; Q.clues.slice(0, c).forEach(function (x, j) { shown.appendChild(E("div", "", (j + 1) + ") " + x)); }); } var more = E("button", "gb", "تلميح آخر 💡"); more.type = "button"; more.onclick = function () { if (c < Q.clues.length) { c++; clue(); } if (c >= Q.clues.length) more.disabled = true; };
        Q.o.forEach(function (o, j) { var b = E("button", "gb", o); b.type = "button"; b.onclick = function () { if (w.dis || b.disabled) return; if (j == Q.a) { w.dis = 1; b.classList.add("ok"); pts += c <= 1 ? 3 : c == 2 ? 2 : 1; F.say(ok()); setTimeout(function () { i++; if (i >= cards.length) F.end(pts >= cards.length * 2.4 ? 3 : pts >= cards.length * 1.6 ? 2 : 1); else q(); }, 900); } else { b.disabled = true; b.classList.add("no"); F.say(no()); shk(w); } }; w.appendChild(b); });
        clue(); t.appendChild(shown); F.body.append(t, more, w); } q(); }
  };
  window.SGames = { types: Object.keys(T), run: function (host, spec, done) {
    host.innerHTML = ""; var box = E("div", "gm"), h = E("h3", "", (spec.icon || "🎮") + " " + spec.title), info = E("div", "gi"), bar = E("div", "gbar"), bi = E("i"), body = E("div"), fb = E("div", "gf"); bar.appendChild(bi); box.append(h, info, bar, body, fb); host.appendChild(box);
    box.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("button")) sfx("tick"); }, true);
    var F = { body: body, say: function (m) { fb.textContent = m; if (G10 && m) { if (OKM.some(function (o) { return m.indexOf(o) === 0; })) sfx("good"); else if (/^(حاول|قريب|ليست|الصحيح|لا )/.test(m)) sfx("bad"); } }, info: function (m) { info.textContent = m; }, bar: function (p) { bi.style.width = Math.round(p * 100) + "%"; },
      end: function (st) { bi.style.width = "100%"; sfx(st >= 2 ? "win" : "ok"); if (st >= 2) confetti(); setTimeout(function () { body.innerHTML = ""; var r = E("div", "gs"); r.appendChild(E("b", "", "⭐".repeat(st) + "☆".repeat(3 - st))); r.appendChild(E("div", "", st == 3 ? "ممتاز! أتقنتَ الدروس الثلاثة" : st == 2 ? "جيد جداً، حاول مرة أخرى لنجمة إضافية" : "أحسنت! أعد اللعب لتحسّن نتيجتك")); body.appendChild(r); fb.textContent = ""; try { if (done) done(st); } catch (e) {} }, 500); } };
    (T[spec.type] || T.race)(spec, F); } };
})();
