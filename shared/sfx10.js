/* مؤثرات الصف العاشر: صوت «تك» عند كلّ لمسة، ونغمة للصواب والخطأ، وفانفار وقصاصات عند الإنجاز (WebAudio بلا ملفات).
   تعمل في صفحات مسارها /10/ فقط، وتحترم كتم الصوت (localStorage['sahaba-fx-mute']=="1") وتقليل الحركة.
   الواجهة: Sfx.tick() Sfx.good() Sfx.bad() Sfx.win() Sfx.ok() Sfx.confetti()
   Sfx.watch({good:[محدِّدات CSS], bad:[…]}) تراقب ظهور/تغيّر عناصر تطابق المحدِّد (مثل .opt.correct) فتُصدر النغمة مرةً لكلّ عنصر.
   تُعدَّل الإعدادات الخاصّة بكلّ تطبيق في tools/sfx/<التطبيق>.js (ولا تُعدَّل التطبيقات يدوياً). */
(function () {
  if (window.Sfx) return;
  var ON = window.__SFX_ON || /\/10\//.test(location.pathname), AC = null, last = {};
  function muted() { try { return localStorage.getItem("sahaba-fx-mute") == "1"; } catch (e) { return false; } }
  function tone(f, t0, d, ty, v) { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state == "suspended") AC.resume(); var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (t0 || 0); o.type = ty || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.12, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} }
  var S = {
    tick: function () { tone(1500, 0, 0.035, "square", 0.05); },
    good: function () { tone(660, 0, 0.12, "triangle", 0.14); tone(990, 0.09, 0.2, "triangle", 0.14); },
    bad: function () { tone(180, 0, 0.22, "sawtooth", 0.1); tone(140, 0.12, 0.25, "sawtooth", 0.08); },
    win: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * 0.11, 0.28, "triangle", 0.15); }); tone(1568, 0.6, 0.5, "sine", 0.12); },
    ok: function () { tone(523, 0, 0.15, "triangle", 0.13); tone(659, 0.13, 0.15, "triangle", 0.13); tone(784, 0.26, 0.3, "triangle", 0.13); }
  };
  function play(n) { if (!ON || muted() || !S[n]) return; var t = Date.now(); if (last[n] && t - last[n] < 120) return; last[n] = t; S[n](); }
  function confetti() {
    if (!ON || muted() || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) || !document.body) return;
    var w = document.createElement("div"); w.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2147483000"; var cs = ["#00a152", "#ffc107", "#ff7043", "#42a5f5", "#ab47bc"];
    for (var i = 0; i < 48; i++) { var p = document.createElement("i"); p.style.cssText = "position:absolute;top:-12px;left:" + Math.random() * 100 + "%;width:9px;height:14px;background:" + cs[i % 5] + ";border-radius:2px;transform:rotate(" + Math.random() * 360 + "deg);transition:transform " + (1.6 + Math.random() * 1.4) + "s ease-in,top " + (1.6 + Math.random() * 1.4) + "s ease-in,opacity 1s 1.6s"; w.appendChild(p);
      setTimeout(function (q) { return function () { q.style.top = "105%"; q.style.transform = "rotate(" + Math.random() * 900 + "deg) translateX(" + (Math.random() * 80 - 40) + "px)"; q.style.opacity = 0; }; }(p), 30 + i * 12); }
    document.body.appendChild(w); setTimeout(function () { w.remove(); }, 3600);
  }
  // «تك» عند كلّ لمسة على عنصرٍ تفاعلي (ما عدا مركز الأنشطة فله صوته الخاصّ)
  var TICKQ = "button,a[href],[role=button],label,summary,select,input[type=checkbox],input[type=radio],.opt,.choice,.card,.row,li[onclick],div[onclick],td[onclick]";
  document.addEventListener("click", function (e) { if (!ON) return; var t = e.target; if (!t || !t.closest) return; if (t.closest(".gm,.hgo,#pgm")) return; if (t.closest(TICKQ)) play("tick"); }, true);
  var seen = typeof WeakSet == "function" ? new WeakSet() : null;
  function watch(cfg) {
    if (!ON || !window.MutationObserver) return; cfg = cfg || {}; var g = (cfg.good || []).join(","), b = (cfg.bad || []).join(","), w = cfg.win ? cfg.win.join(",") : "";
    function chk(n) { if (!n || n.nodeType != 1 || (seen && seen.has(n))) return; var k = n.matches ? (g && n.matches(g) ? "good" : b && n.matches(b) ? "bad" : w && n.matches(w) ? "win" : "") : ""; if (!k) return; if (seen) seen.add(n); if (k == "win") { play("win"); confetti(); } else play(k); }
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type == "attributes") { var n = m.target; if (seen && seen.has(n)) { var still = (g && n.matches(g)) || (b && n.matches(b)) || (w && n.matches(w)); if (!still) seen["delete"](n); } chk(n); } else m.addedNodes.forEach(function (n) { chk(n); if (n.querySelectorAll) { var sel = [g, b, w].filter(Boolean).join(","); if (sel) n.querySelectorAll(sel).forEach(chk); } }); }); })
      .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-checked", "data-state"] });
  }
  window.Sfx = { on: ON, tick: function () { play("tick"); }, good: function () { play("good"); }, bad: function () { play("bad"); }, win: function () { play("win"); confetti(); }, ok: function () { play("ok"); }, confetti: confetti, watch: watch };
})();
