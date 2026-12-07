/* مؤثرات الإنجليزية (العاشر): كلّ تصحيحٍ في التطبيق (أسئلة الدروس والاختبارات وأوراق العمل والأنشطة ودفتر الأخطاء) يمرّ بدالة beep(ok) التي تولّد نغمة
   880 هرتز (صواب) أو 220 (خطأ). نعترض تلك النغمة بعينها (قبل أن تبدأ) ونستبدلها بـ Sfx.good()/Sfx.bad()، فتُصدَر نغمةٌ واحدة لكلّ تصحيح،
   وتحترم إعداد «المؤثرات» في التطبيق (إن أُطفئ لا تُنشأ النغمة أصلاً). وشاشات النتيجة والشهادة: فانفار (≥٥٠٪) أو نغمة تشجيع. لا شيء يُصدر عند فتح الصفحة. */
(function () {
  if (!window.Sfx || !Sfx.on) return;
  var BC = window.BaseAudioContext || window.AudioContext;
  if (BC && BC.prototype && BC.prototype.createOscillator && !BC.prototype.__sfxEn) {
    var orig = BC.prototype.createOscillator;
    BC.prototype.createOscillator = function () {
      var o = orig.apply(this, arguments), st = o.start;
      o.start = function () {
        var f = 0; try { f = o.frequency.value; } catch (e) {}
        if (f === 880 && o.type === "sine") { Sfx.good(); return; }
        if (f === 220 && o.type === "square") { Sfx.bad(); return; }
        return st.apply(o, arguments);
      };
      var sp = o.stop; o.stop = function () { try { return sp.apply(o, arguments); } catch (e) {} };
      return o;
    };
    BC.prototype.__sfxEn = 1;
  }
  /* شاشة النتيجة (.card.result) وشهادة الدرس (#cv) */
  var seen = new WeakSet();
  function res(el) {
    if (seen.has(el)) return; seen.add(el);
    var b = el.querySelector(".big"), t = b ? b.textContent.trim() : "", m;
    if (/عُد غداً|Come back tomorrow/.test(el.textContent)) return;                 /* بطاقة «أنجزتَ تحدّيات اليوم» الثابتة عند فتح الصفحة */
    if (t === "📝") return;                                              /* مقدّمة ورقة العمل لا نتيجة */
    if ((m = /(\d+)\s*\/\s*(\d+)/.exec(t))) { if (+m[2] && +m[1] / +m[2] < 0.5) Sfx.ok(); else Sfx.win(); }
    else if ((m = /^(\d+)\s*%$/.exec(t))) { if (+m[1] < 50) Sfx.ok(); else Sfx.win(); }
    else if (t === "😅") Sfx.ok();
    else Sfx.win();
  }
  function chk(n) {
    if (!n || n.nodeType != 1) return;
    if (n.id === "cv" || (n.querySelector && n.querySelector("canvas#cv") && !seen.has(n))) { var c = n.id === "cv" ? n : n.querySelector("canvas#cv"); if (c && !seen.has(c)) { seen.add(c); Sfx.win(); } }
    var l = n.matches && n.matches(".card.result") ? [n] : n.querySelectorAll ? n.querySelectorAll(".card.result") : [];
    Array.prototype.forEach.call(l, res);
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(chk); }); }).observe(document.documentElement, { subtree: true, childList: true });
})();
