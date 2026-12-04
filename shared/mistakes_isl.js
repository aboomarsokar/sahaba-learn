/* هيا نصحّح أخطاءنا — مشترك لتطبيقات التربية الإسلامية (islamic/5 و islamic/9 و islamic/10).
   يحفظ أسئلة الدرس التي أخطأ فيها الطالب في «دفتر الأخطاء» (S.mist)، ويعلّمه إياها بتدرّج (بطاقة تعلّم ← محاولة ١ ← ٢ ← ٣)،
   ويقفل وسام الدرس (مكافآت الإتقان) حتى يفرغ دفتر الدرس، ثم «مراجعة اليوم» بعد ٢ ثم ٧ ثم ٢١ يوماً (S.rev).
   الربط بالتطبيق: tools/islamic_mist/wire.py (آمن للتكرار). النصوص المقدَّسة (الآيات والأحاديث) تُعرض كما وردت في الدرس بلا أيّ تغيير.
   الحالة داخل S (المحفوظ في localStorage الخاص بالتطبيق): S.mist = {معرّف الدرس: [{k,q}]} و S.rev = [{lid,k,q,due,step}] و S.fxn = عدد ما صُحّح. */
(function () {
  "use strict";
  var C = null, fx = null, rv = null, ac = null, okN = 0;

  /* ---------------- أدوات ---------------- */
  function St() { var s = C.getS(); if (!s.mist) s.mist = {}; if (!s.rev) s.rev = []; return s; }
  function esc(s) { return C.esc(s); }
  function ar(n) { return C.toAr(n); }
  function $(q, r) { return (r || document).querySelector(q); }
  function dayNum() { return Math.floor(Date.now() / 864e5); }
  function reduced() { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function muted() { try { return localStorage.getItem("sahaba-fx-mute") === "1"; } catch (e) { return false; } }
  function setMuted(v) { try { localStorage.setItem("sahaba-fx-mute", v ? "1" : "0"); } catch (e) {} }
  function solemn(q) { return /[﴿﴾]|قال تعالى|قال رسول|ﷺ/.test(JSON.stringify(q)); }

  /* ---------------- نغمات قصيرة (WebAudio) وقصاصات ---------------- */
  function tone(f, d, at, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (at || 0);
      o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) {}
  }
  function sfx(k) {
    if (muted()) return;
    if (k === "ok") { tone(660, 0.14, 0); tone(880, 0.2, 0.11); }
    else if (k === "bad") { tone(260, 0.22, 0, 0.08); }
    else if (k === "win") { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.26, i * 0.1); }); }
  }
  function confetti(n) {
    if (reduced()) return;
    var cols = ["#ffc107", "#00a152", "#ffffff", "#0a5230", "#ffd54f"], box = document.createElement("div"); box.className = "fx-conf";
    for (var i = 0; i < (n || 28); i++) {
      var p = document.createElement("i"); p.style.cssText = "left:" + Math.round(Math.random() * 100) + "%;background:" + cols[i % cols.length] + ";animation-delay:" + (Math.random() * 0.4).toFixed(2) + "s;--dx:" + Math.round(Math.random() * 120 - 60) + "px;--r:" + Math.round(Math.random() * 540) + "deg";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { if (box.parentNode) box.remove(); }, 2200);
  }

  /* ---------------- صورة الطالب الغامز (SVG) ---------------- */
  function stu(m, s) {
    s = s || 110; var SK = "#f6c796", SD = "#b9733f", DK = "#2b2118", G = "#00a152", Y = "#ffc107", HR = "#3b2a20",
      eye = function (x, dx, dy) { return '<ellipse cx="' + x + '" cy="62" rx="4.4" ry="5.6" fill="' + DK + '"/><circle cx="' + (x + 1.6 + (dx || 0)) + '" cy="' + (60 + (dy || 0)) + '" r="1.7" fill="#fff"/>'; },
      smile = '<path d="M46 72 Q60 90 74 72 Z" fill="#8b2f2f" stroke="' + DK + '" stroke-width="2" stroke-linejoin="round"/><path d="M49 73 Q60 78 71 73 L70 72 L50 72Z" fill="#fff"/><ellipse cx="60" cy="82" rx="6" ry="3.2" fill="#ff8f8f"/>',
      ey = "", br = "", mo = smile, hand = "", ex = "";
    if (m === "wink") {
      ey = eye(47) + '<path d="M67 64 Q73 55 79 64" stroke="' + DK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      br = '<path d="M41 53 Q47 49 53 53 M67 49 Q73 45 79 49" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      hand = '<g class="thb"><rect x="95" y="68" width="10" height="28" rx="5" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><rect x="86" y="88" width="27" height="24" rx="10" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M90 96 H108 M90 103 H108" stroke="' + SD + '" stroke-width="1.6" stroke-linecap="round"/></g>';
      ex = '<path d="M110 62 l4 -6 M114 72 l7 -2 M106 54 l1 -7" stroke="' + Y + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (m === "think") {
      ey = eye(47, 1.2, -2) + eye(73, 1.2, -2);
      br = '<path d="M41 54 Q47 51 53 54" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M67 48 Q73 44 79 49" stroke="' + DK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      mo = '<path d="M52 79 Q60 74 68 79" stroke="' + DK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      hand = '<rect x="73" y="76" width="7" height="22" rx="3.5" fill="' + SK + '" stroke="' + SD + '" stroke-width="2" transform="rotate(-8 75 94)"/><ellipse cx="68" cy="97" rx="11" ry="8" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M60 92 H76 M60 97 H74" stroke="' + SD + '" stroke-width="1.5" stroke-linecap="round"/>';
      ex = '<circle cx="86" cy="36" r="2.6" fill="#fff" stroke="' + SD + '" stroke-width="1.5"/><circle cx="92" cy="28" r="3.6" fill="#fff" stroke="' + SD + '" stroke-width="1.5"/><ellipse cx="103" cy="14" rx="14" ry="11" fill="#fff" stroke="' + SD + '" stroke-width="2"/><text x="103" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="' + G + '" font-family="Tajawal,Cairo,sans-serif">؟</text>';
    } else {
      ey = eye(47) + eye(73);
      br = '<path d="M41 54 Q47 50 53 53 M67 53 Q73 50 79 54" stroke="' + DK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      hand = '<path d="M30 112 Q15 98 19 76" stroke="' + G + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M19 80 L18 58" stroke="' + SK + '" stroke-width="11" fill="none" stroke-linecap="round"/><g class="thb"><rect x="7" y="34" width="22" height="24" rx="9" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><path d="M10 43 H26 M10 50 H26" stroke="' + SD + '" stroke-width="1.6" stroke-linecap="round"/></g>';
      ex = '<path d="M6 26 l-3 -7 M18 22 l0 -8 M30 26 l4 -6" stroke="' + Y + '" stroke-width="3" stroke-linecap="round"/>';
    }
    return '<svg class="stu stu-' + m + '" viewBox="0 0 120 124" width="' + s + '" height="' + Math.round(s * 124 / 120) + '" role="img" aria-label="طالب">' +
      '<path d="M16 124 Q16 94 60 94 Q104 94 104 124Z" fill="' + G + '"/><path d="M36 96 L40 124 M84 96 L80 124" stroke="#0a5230" stroke-width="7" stroke-linecap="round"/><rect x="36" y="108" width="8" height="6" rx="2" fill="' + Y + '"/><rect x="76" y="108" width="8" height="6" rx="2" fill="' + Y + '"/>' +
      '<rect x="52" y="82" width="16" height="18" rx="7" fill="#e5ae7a"/><path d="M47 96 L60 109 L73 96" fill="none" stroke="' + Y + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="30" cy="62" r="6" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/><circle cx="90" cy="62" r="6" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/>' +
      '<ellipse cx="60" cy="58" rx="30" ry="31" fill="' + SK + '" stroke="' + SD + '" stroke-width="2"/>' +
      '<path d="M30 52 Q37 55 36 66 Q30 62 30 52Z M90 52 Q83 55 84 66 Q90 62 90 52Z" fill="' + HR + '"/>' +
      '<path d="M29 50 Q27 15 60 15 Q93 15 91 50 Q76 38 60 38 Q44 38 29 50Z" fill="' + G + '" stroke="#0a5230" stroke-width="2" stroke-linejoin="round"/><path d="M29 50 Q44 38 60 38 Q76 38 91 50" fill="none" stroke="' + Y + '" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="14" r="4.5" fill="' + Y + '" stroke="#0a5230" stroke-width="1.5"/>' +
      '<circle cx="37" cy="72" r="6" fill="#ff8f7a" opacity=".45"/><circle cx="83" cy="72" r="6" fill="#ff8f7a" opacity=".45"/>' + br + ey + mo + ex + hand + "</svg>";
  }

  /* ---------------- الأنماط ---------------- */
  function css() {
    if (document.getElementById("fx-css")) return;
    var s = document.createElement("style"); s.id = "fx-css";
    s.textContent =
      ".stu{display:block;margin:0 auto;overflow:visible;animation:stuB 2.6s ease-in-out infinite;transform-origin:50% 100%}.stu .thb{animation:stuT 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}" +
      "@keyframes stuB{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes stuT{0%,100%{transform:rotate(0)}50%{transform:rotate(-9deg) translateY(-2px)}}" +
      ".fx-card{background:#fff6dc;border:2px solid #ffc107;border-radius:20px;padding:14px 12px;margin:12px 0;text-align:center;color:#0a5230}.fx-card h3{margin:6px 0 4px;color:#0a5230;font-size:1.12rem;line-height:1.7}.fx-card p{margin:0 0 8px;color:#4b7a5f}" +
      ".fx-card .btn{background:#00a152;color:#fff}a.btn{text-decoration:none}" +
      ".fx-h{display:flex;align-items:center;gap:12px;border:2px solid #ffc107!important;background:#fff6dc!important;color:#0a5230;text-decoration:none;margin-bottom:12px}.fx-h>span:first-child{font-size:1.8rem}.fx-h b{display:block}.fx-h small{color:#4b7a5f}.fx-h.rv{background:#e9f7ef!important;border-color:#00a152!important}" +
      ".fx-l{display:flex;align-items:center;gap:10px;margin-bottom:8px}.fx-bub{flex:1;background:#fff;border:2px solid #ffc107;border-radius:18px;padding:10px 14px;font-weight:700;color:#0a5230}" +
      ".fx-a{background:#e5f6ec;border:2px solid #1f9d5c;border-radius:16px;padding:10px 14px;margin:8px 0;color:#0a5230}.fx-a small{display:block;color:#4b7a5f}.fx-a b{display:block;font-size:1.1rem;margin-top:2px;line-height:1.9}" +
      ".fx-w{color:#c9443b;margin:2px 0 4px;font-weight:700}.fx-ex{background:#fff6dc;border-inline-start:5px solid #ffc107;border-radius:12px;padding:9px 12px;margin:8px 0;color:#3b2a00;line-height:1.9}" +
      ".fx-kk{display:inline-block;background:#fff6dc;border:1.5px solid #ffc107;color:#0a5230;border-radius:999px;padding:1px 12px;font-weight:700;font-size:.85rem;margin-bottom:8px}" +
      ".opt.pre,.mi.pre{border-color:#1f9d5c;background:#e5f6ec;box-shadow:0 0 0 4px rgba(0,161,82,.18);animation:fxP 1.2s ease-in-out infinite}@keyframes fxP{50%{box-shadow:0 0 0 8px rgba(0,161,82,.08)}}" +
      ".fx-fb{margin-top:10px}.fx-ok{background:#e5f6ec;color:#14633a;border-radius:14px;padding:10px 12px;font-weight:700}.fx-no{background:#fff6dc;color:#6a4a00;border-radius:14px;padding:10px 12px;font-weight:700}" +
      ".fx-st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.fx-st div{background:var(--card);border:1.5px solid var(--bd);border-radius:14px;padding:8px;text-align:center}.fx-st b{display:block;font-size:1.4rem;color:var(--pri2)}" +
      ".fx-badge{text-align:center;border:2px solid #ffc107!important;background:#fff6dc!important;color:#0a5230}.fx-badge .em{font-size:2.2rem;display:block}.fx-badge b{display:block;font-size:1.1rem}.fx-badge small{color:#4b7a5f}" +
      ".fx-lr{display:flex;align-items:center;gap:10px;width:100%;text-align:start;border:2px solid #ffc107;background:var(--card);border-radius:18px;padding:11px;margin-bottom:9px;text-decoration:none;color:inherit}.fx-lr b{display:block;font-size:.97rem;line-height:1.5}.fx-lr small{color:var(--mut)}.fx-lr .go{margin-inline-start:auto;color:#00a152;font-weight:700;white-space:nowrap}" +
      ".fx-conf{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}.fx-conf i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:fxC 1.7s ease-in forwards}@keyframes fxC{to{transform:translate(var(--dx),105vh) rotate(var(--r));opacity:.9}}" +
      "@media (prefers-reduced-motion:reduce){.stu,.stu .thb,.opt.pre,.mi.pre{animation:none}.fx-conf{display:none}}";
    document.head.appendChild(s);
  }

  /* ---------------- دفتر الأخطاء ---------------- */
  function qkey(lid, q) { return lid + "|" + q.q; }
  function count(lid) { return (St().mist[lid] || []).length; }
  function total() { var n = 0, m = St().mist; for (var k in m) n += m[k].length; return n; }
  function locked(lid) { return count(lid) > 0; }
  function dueList() { var d = dayNum(); return St().rev.filter(function (x) { return x.due <= d; }); }
  function removeRev(k) { var s = St(); s.rev = s.rev.filter(function (x) { return x.k !== k; }); }
  function addLedger(lid, q) {
    var s = St(), L = s.mist[lid] || (s.mist[lid] = []), k = qkey(lid, q);
    if (!L.some(function (y) { return y.k === k; })) L.push({ k: k, q: JSON.parse(JSON.stringify(q)) });
    removeRev(k);
  }
  /* يُستدعى من recordMistakes: qs عناصر {q0,id} و idx فهارس الأسئلة الخاطئة */
  function record(qs, idx) {
    if (!idx || !idx.length) return;
    idx.forEach(function (i) { var x = qs[i]; if (x && x.q0) addLedger(String(x.id).split(":")[0], x.q0); });
    C.save();
  }
  function fixed(lid, e) {
    var s = St(); s.mist[lid] = (s.mist[lid] || []).filter(function (y) { return y.k !== e.k; }); if (!s.mist[lid].length) delete s.mist[lid];
    removeRev(e.k); s.rev.push({ lid: lid, k: e.k, q: e.q, due: dayNum() + 2, step: 0 }); s.fxn = (s.fxn || 0) + 1; C.save();
  }
  /* أفضل نتيجة معتمدة للدرس: ما دام في دفتره أخطاء لا يُحتسب وسامٌ لم يُنل بعد */
  function eff(lid) {
    var s = C.getS().L[lid] || {}, m = s.msBest || 0;
    if (!locked(lid)) return m;
    return s.m90 ? 90 : s.m70 ? 70 : Math.min(m, 69);
  }
  /* مكافآت الإتقان ووسام الدرس وإتمام الوحدة؛ لا تُمنح والدفتر غير فارغ */
  function award(lid) {
    var S0 = C.getS(), s = S0.L[lid]; if (!s || locked(lid)) return { badge: false };
    var got = false, gold = false;
    if (s.msBest >= 70 && !s.m70) { s.m70 = 1; got = true; C.gain(15, "إتقان الدرس (٧٠٪+)"); }
    if (s.msBest >= 90 && !s.m90) { s.m90 = 1; got = true; gold = true; C.gain(10, "تفوّق في الإتقان (٩٠٪+)"); }
    var meta = C.lessonMeta(lid), u = meta && C.UNITS.filter(function (x) { return x.id === meta.unit; })[0];
    if (u && !S0.unitDone[u.id] && u.lessons.every(function (l) { return ((S0.L[l.id] || {}).msBest >= 70) && !locked(l.id); })) { S0.unitDone[u.id] = 1; C.gain(50, "إنهاء وحدة: " + u.t); }
    C.save(); return { badge: got, gold: gold };
  }

  /* ---------------- نصوص الجواب ---------------- */
  function ansText(q) {
    if (q.t === "tf") return q.a ? "صحيحة" : "خاطئة";
    if (q.t === "match") return q.pairs.map(function (p) { return esc(p[0]) + " ← " + esc(p[1]); }).join("<br>");
    if (q.t === "order") return q.items.map(function (t, i) { return ar(i + 1) + ". " + esc(t); }).join("<br>");
    return esc(q.o[q.a]);
  }
  var OKS = ["أحسنتَ! إجابة صحيحة ✅", "بارك الله فيك، أصبتَ ✅", "ممتاز! تعلّمتَها ✅", "رائع، استمرّ ✅"];
  function okMsg() { return OKS[okN++ % OKS.length]; }

  /* ---------------- محرّك سؤالٍ واحد: t = ٠ عادي، ١ أسهل، ٢ الجواب ظاهر ---------------- */
  function label(q, t) {
    var ty = q.t;
    if (ty === "match") return t === 0 ? "طابق كل الأزواج" : t === 1 ? "نصف الأزواج جاهز" : "زوجٌ واحد فقط بقي";
    if (ty === "order") return t === 0 ? "رتّب العناصر" : t === 1 ? "العنصر الأول موضوعٌ لك" : "الترتيب الصحيح أمامك";
    if (ty === "tf") return t === 0 ? "صحيحة أم خاطئة؟" : t === 1 ? "الخياران بترتيبٍ جديد" : "الجواب أمامك";
    return t === 0 ? "أربعة خيارات" : t === 1 ? "خياران فقط" : "الجواب أمامك";
  }
  /* cb(ok, اختيارٌ خاطئ أو null) */
  function ask(box, q, t, other, cb) {
    var ty = q.t, locked1 = false;
    if (ty === "mc" || ty === "fill" || ty === "tf") {
      var list;
      if (ty === "tf") { list = [{ t: "صحيحة", v: q.a === true }, { t: "خاطئة", v: q.a === false }]; if (t === 1) list.reverse(); }
      else {
        var ans = q.o[q.a], oth = other && other !== ans ? other : C.shuffle(q.o.filter(function (x) { return x !== ans; }))[0];
        var base = t === 0 ? q.o.map(function (x, k) { return { t: x, v: k === q.a }; }) : t === 1 ? [{ t: ans, v: true }, { t: oth, v: false }] : [{ t: ans, v: true }];
        list = C.shuffle(base);
      }
      box.innerHTML = list.map(function (x, k) { return '<button class="opt' + (t === 2 && x.v ? " pre" : "") + '" type="button" data-k="' + k + '">' + esc(x.t) + "</button>"; }).join("");
      box.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () {
          if (locked1) return; locked1 = true; var x = list[+b.dataset.k];
          box.querySelectorAll(".opt").forEach(function (z, j) { z.classList.remove("pre"); if (list[j].v) z.classList.add("ok"); else if (z === b) z.classList.add("no"); });
          cb(x.v, x.v ? null : x.t);
        });
      });
    } else if (ty === "match") {
      var n = q.pairs.length, pre = t === 0 ? 0 : t === 1 ? Math.floor(n / 2) : n - 1, sel = null, got = pre, err = 0, doneCb = false;
      var Lh = q.pairs.map(function (p, k) { return { t: p[0], k: k }; }), Rr = C.shuffle(q.pairs.map(function (p, k) { return { t: p[1], k: k }; }));
      box.innerHTML = '<div class="mt"><div id="fml">' + Lh.map(function (x) { return '<button class="mi' + (x.k < pre ? " done" : "") + '" type="button" style="width:100%;margin-bottom:8px" data-k="' + x.k + '">' + esc(x.t) + "</button>"; }).join("") + '</div><div id="fmr">' + Rr.map(function (x) { return '<button class="mi' + (x.k < pre ? " done" : "") + '" type="button" style="width:100%;margin-bottom:8px" data-k="' + x.k + '">' + esc(x.t) + "</button>"; }).join("") + "</div></div>";
      function finishM() { if (doneCb) return; doneCb = true; cb(t === 2 || err === 0, null); }
      if (got >= n) finishM();
      box.querySelectorAll("#fml .mi").forEach(function (b) { b.addEventListener("click", function () { if (b.classList.contains("done")) return; box.querySelectorAll("#fml .mi").forEach(function (z) { z.classList.remove("sel"); }); b.classList.add("sel"); sel = b; }); });
      box.querySelectorAll("#fmr .mi").forEach(function (b) {
        b.addEventListener("click", function () {
          if (!sel || b.classList.contains("done")) return;
          if (sel.dataset.k === b.dataset.k) { sel.classList.remove("sel"); sel.classList.add("done"); b.classList.add("done"); sel = null; got++; if (got === n) finishM(); }
          else { err++; b.classList.add("bad"); setTimeout(function () { b.classList.remove("bad"); }, 450); }
        });
      });
    } else if (ty === "order") {
      var pool = C.shuffle(q.items.map(function (x, k) { return { t: x, k: k }; })), seq = [];
      if (t === 1) { var f0 = pool.filter(function (x) { return x.k === 0; })[0]; seq.push(f0); }
      function drawO() {
        box.innerHTML = (t === 2 ? '<div class="fx-a"><small>✅ الترتيب الصحيح</small><b>' + ansText(q) + "</b></div>" : "") +
          '<p style="margin:0 0 8px;color:var(--mut);font-size:.9rem">اضغط العناصر بالترتيب الصحيح:</p><div>' + (seq.length ? seq.map(function (x, i) { return '<div class="li"><span class="n">' + ar(i + 1) + '</span><span class="t">' + esc(x.t) + "</span></div>"; }).join("") : '<div class="empty" style="padding:6px">لم تختر شيئاً بعد</div>') + '</div><div id="fpool" style="margin-top:8px">' +
          pool.filter(function (x) { return seq.indexOf(x) < 0; }).map(function (x) { return '<button class="opt" type="button" data-k="' + x.k + '">' + esc(x.t) + "</button>"; }).join("") + '</div><div class="row"><button class="btn ghost" type="button" id="fund"' + (seq.length > (t === 1 ? 1 : 0) ? "" : " disabled") + '>↶ تراجع</button><button class="btn" type="button" id="fchk"' + (seq.length === pool.length ? "" : " disabled") + ">تحقّق ✓</button></div>";
        box.querySelectorAll("#fpool .opt").forEach(function (b) { b.addEventListener("click", function () { seq.push(pool.filter(function (x) { return String(x.k) === b.dataset.k; })[0]); drawO(); }); });
        $("#fund", box).addEventListener("click", function () { seq.pop(); drawO(); });
        $("#fchk", box).addEventListener("click", function () { var good = seq.every(function (x, i) { return x.k === i; }); $("#fchk", box).disabled = true; $("#fund", box).disabled = true; cb(good, null); });
      }
      drawO();
    }
  }

  /* ---------------- واجهة مشتركة ---------------- */
  function top(title, exit, k, sub) {
    return '<div class="top"><a class="ib" id="fxx" href="' + exit + '" aria-label="خروج">✕</a><h1>' + esc(title) + '</h1><button class="ib" type="button" id="fxm" aria-label="تشغيل أو كتم الصوت">' + (muted() ? "🔇" : "🔊") + "</button></div>" +
      (k != null ? '<div class="bar" style="margin:-2px 0 6px"><i style="width:' + k + '%"></i></div>' : "") + (sub ? '<div class="qtop"><span>' + sub + "</span></div>" : "");
  }
  function bindTop() {
    var m = $("#fxm"); if (m) m.addEventListener("click", function () { setMuted(!muted()); m.textContent = muted() ? "🔇" : "🔊"; if (!muted()) sfx("ok"); });
    var x = $("#fxx"); if (x) x.addEventListener("click", function () { fx = null; rv = null; });
  }
  function lessonTitle(lid) { var m = C.lessonMeta(lid); return m ? m.t : lid; }

  /* ---------------- حلقة التصحيح ---------------- */
  function hashLid() { var h = decodeURIComponent(location.hash.slice(1)), r = ""; h.split("&").forEach(function (x) { if (x.indexOf("l=") === 0) r = x.slice(2); }); return r; }
  function vFix(app) {
    var lid = hashLid(), L = (St().mist[lid] || []).slice();
    if (!L.length) { fx = null; location.hash = "mist"; return; }
    fx = { lid: lid, app: app, total: L.length, done: 0, st: "learn", why: false, gain: 0, q: L.map(function (e) { return { e: e, t: 0, w: null, seen: 0 }; }) };
    fxRender();
  }
  function fxRender() { if (!fx) return; var it = fx.q[0]; if (!it) return fxEnd(); if (fx.st === "learn") fxLearn(fx, it); else fxAsk(fx, it); }
  function fxLearn(f, it) {
    var q = it.e.q, pc = Math.round(f.done * 100 / f.total), sol = solemn(q);
    f.app.innerHTML = top("نصحّح أخطاءنا", "#mist", pc, "صحّحنا " + ar(f.done) + " من " + ar(f.total)) +
      '<div class="fx-l">' + stu("think", 92) + '<div class="fx-bub">' + (f.why ? "لنفهم معاً لماذا لا يصلح اختيارك" + (sol ? "" : " 🤔") : "تعلّم" + (sol ? "" : " 🎓")) + "</div></div>" +
      '<div class="q"><div class="qq" style="margin:0">' + esc(q.q) + "</div></div>" +
      (f.why && it.w ? '<div class="fx-w">اخترتَ: «' + esc(it.w) + "»</div>" : "") +
      '<div class="fx-a"><small>✅ الجواب الصحيح</small><b>' + ansText(q) + "</b></div>" +
      '<div class="fx-ex">' + (sol ? "" : "💡 ") + esc(q.why || (f.why ? "هذا الاختيار لا يطابق ما في الدرس؛ ركّز على الجواب المظلَّل وراجع شرح الدرس." : "راجع شرح الدرس لتفهم سبب هذا الجواب.")) + "</div>" +
      '<div class="row"><a class="btn ghost" href="#lesson=' + encodeURIComponent(f.lid) + '&m=learn" id="fxrl">📖 راجع الدرس</a><button class="btn" type="button" id="fxg">فهمتُ، جرّبني!</button></div>';
    bindTop(); window.scrollTo(0, 0);
    var rl = $("#fxrl"); if (rl) rl.addEventListener("click", function () { fx = null; });
    $("#fxg").addEventListener("click", function () {
      it.seen = 1;
      if (f.why) { f.q.shift(); f.q.splice(Math.min(1, f.q.length), 0, it); f.why = false; }
      var n = f.q[0]; f.st = n && !n.seen ? "learn" : "ask"; fxRender();
    });
  }
  function fxAsk(f, it) {
    var q = it.e.q, t = it.t, pc = Math.round(f.done * 100 / f.total);
    f.app.innerHTML = top("نصحّح أخطاءنا", "#mist", pc, "صحّحنا " + ar(f.done) + " من " + ar(f.total)) +
      '<span class="fx-kk">🎯 المحاولة ' + ar(t + 1) + " من ٣ — " + label(q, t) + '</span><div class="q"><div class="qq" style="margin:0">' + esc(q.q) + '</div></div><div style="height:10px"></div><div id="fxbox"></div><div class="fx-fb" id="fxfb"></div>';
    bindTop(); window.scrollTo(0, 0);
    ask($("#fxbox"), q, t, it.w, function (ok, wrong) {
      var fb = $("#fxfb");
      if (ok) {
        fixed(f.lid, it.e); f.gain++; sfx("ok");
        fb.innerHTML = '<div class="fx-ok">' + okMsg() + '</div><div class="row"><button class="btn" type="button" id="fxn">' + (f.q.length > 1 ? "التالي ‹" : "إنهاء ✓") + "</button></div>";
        $("#fxn").addEventListener("click", function () { f.q.shift(); f.done++; var n = f.q[0]; f.st = n && !n.seen ? "learn" : "ask"; f.why = false; fxRender(); });
      } else {
        sfx("bad"); it.w = wrong || it.w; it.t = Math.min(2, t + 1);
        fb.innerHTML = '<div class="fx-no">لا بأس، الخطأ أوّل طريق الإتقان' + (solemn(q) ? "." : " 💪") + '</div><div class="row"><button class="btn" type="button" id="fxn">نتعلّم من الخطأ ‹</button></div>';
        $("#fxn").addEventListener("click", function () { f.st = "learn"; f.why = true; fxRender(); });
      }
      var nb = $("#fxn"); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: "nearest" });
    });
  }
  function fxEnd() {
    var f = fx, aw = C.getS().L[f.lid] && !locked(f.lid) ? award(f.lid) : { badge: false }, s = C.getS().L[f.lid] || {}, more = total();
    if (f.gain) C.gain(f.gain, "تصحيح الأخطاء");
    sfx("win"); confetti(aw.badge ? 60 : 30);
    f.app.innerHTML = top("أحسنت!", "#mist") +
      '<div class="card res">' + stu("wink", 140) + "<h3>أحسنت! صحّحتَ كل أخطائك في هذا الدرس</h3><p>أتقنتَ " + ar(f.total) + (f.total === 1 ? " سؤالاً" : " أسئلة") + " كنتَ تخطئ فيها، وستعود إليك في «مراجعة اليوم» لتثبت بإذن الله.</p>" +
      '<div class="fx-st"><div><b>' + ar(f.total) + "</b>صُحّح</div><div><b>+" + ar(f.gain) + "</b>دُرّة</div></div>" +
      (aw.badge ? '<div class="card fx-badge"><span class="em">🏅</span><b>نلتَ وسام «' + esc(lessonTitle(f.lid)) + "»" + (aw.gold ? " الذهبي" : "") + '!</b><small>فُتحت لك مكافآت إتقان الدرس</small></div>' : (!(s.m70) ? '<div class="card" style="text-align:center">أتقِن اختبار الدرس بنسبة ٧٠٪ فأكثر لتنال وسامه 🏅</div>' : "")) +
      '<div class="row"><a class="btn gold" href="#lesson=' + encodeURIComponent(f.lid) + '&m=ms" id="fxa">🏆 إلى اختبار الإتقان</a>' + (more ? '<a class="btn ghost" href="#mist">📒 دفتر أخطائي (' + ar(more) + ")</a>" : "") + "</div></div>";
    bindTop(); fx = null; window.scrollTo(0, 0);
  }

  /* ---------------- دفتر أخطائي ---------------- */
  function cards() {
    var h = "", n = total(), d = dueList().length;
    if (d) h += '<a class="card fx-h rv" href="#review"><span>🔁</span><span><b>مراجعة اليوم (' + ar(d) + ')</b><small>ثبّت ما صحّحتَه من أخطاء</small></span></a>';
    if (n) h += '<a class="card fx-h" href="#mist"><span>🛠️</span><span><b>لديك ' + ar(n) + (n === 1 ? " خطأ" : " أخطاء") + " للتصحيح</b><small>دفتر أخطائي ‹</small></span></a>";
    return h;
  }
  function vMist(app) {
    var m = St().mist, ks = Object.keys(m).filter(function (k) { return m[k].length; }), d = dueList().length;
    app.innerHTML = '<div class="top"><button class="ib" type="button" data-back aria-label="رجوع">›</button><h1>دفتر أخطائي</h1></div>' +
      (d ? '<a class="card fx-h rv" href="#review"><span>🔁</span><span><b>مراجعة اليوم (' + ar(d) + ')</b><small>أسئلة صحّحتَها من قبل، ثبّتها الآن</small></span></a>' : "") +
      (ks.length ? '<div class="card fx-card" style="margin-top:0">' + stu("cheer", 96) + "<h3>هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪</h3><p>اختر درساً وصحّح أخطاءه؛ وبعدها يُفتح وسام الدرس.</p></div>" +
        ks.map(function (k) { return '<a class="fx-lr" href="#fix&l=' + encodeURIComponent(k) + '"><span style="font-size:1.5rem">🛠️</span><span><b>' + esc(lessonTitle(k)) + "</b><small>" + ar(m[k].length) + (m[k].length === 1 ? " خطأ ينتظر التصحيح" : " أخطاء تنتظر التصحيح") + '</small></span><span class="go">ابدأ ‹</span></a>'; }).join("")
        : '<div class="card res">' + stu("wink", 120) + "<h3>دفترك نظيف!</h3><p>لا أخطاء معلّقة. بارك الله فيك 👍</p></div>") +
      '<div class="card" style="text-align:center"><small style="color:var(--mut)">أخطاء صحّحتَها حتى الآن</small><br><b style="font-size:1.4rem;color:var(--pri2)">' + ar(C.getS().fxn || 0) + "</b></div>";
    var b = $("[data-back]", app); if (b) b.addEventListener("click", function () { history.length > 1 ? history.back() : (location.hash = "home"); });
  }

  /* ---------------- مراجعة اليوم ---------------- */
  function vReview(app) {
    var d = dueList().slice(0, 10);
    if (!d.length) { rv = null; location.hash = "mist"; return; }
    rv = { app: app, q: d, i: 0, ok: 0, bad: 0, gain: 0 }; rvRender();
  }
  function rvRender() {
    var r = rv, e = r.q[r.i]; if (!e) return rvEnd();
    r.app.innerHTML = top("مراجعة اليوم", "#home", Math.round(r.i * 100 / r.q.length), ar(r.i + 1) + " / " + ar(r.q.length)) +
      '<span class="fx-kk">🔁 مراجعة متباعدة</span><div class="q"><div class="qq" style="margin:0">' + esc(e.q.q) + '</div></div><div style="height:10px"></div><div id="fxbox"></div><div class="fx-fb" id="fxfb"></div>';
    bindTop(); window.scrollTo(0, 0);
    ask($("#fxbox"), e.q, 0, null, function (ok) {
      var s = St(); removeRev(e.k);
      if (ok) { r.ok++; r.gain++; sfx("ok"); if (e.step < 2) s.rev.push({ lid: e.lid, k: e.k, q: e.q, due: dayNum() + [7, 21][e.step], step: e.step + 1 }); }
      else { r.bad++; sfx("bad"); addLedger(e.lid, e.q); }
      C.save();
      $("#fxfb").innerHTML = (ok ? '<div class="fx-ok">' + okMsg() + "</div>" : '<div class="fx-no">الجواب الصحيح: ' + ansText(e.q) + (e.q.why ? "<br><small>" + esc(e.q.why) + "</small>" : "") + '<br><small>أُعيد هذا السؤال إلى دفتر أخطائك لنصحّحه معاً.</small></div>') +
        '<div class="row"><button class="btn" type="button" id="fxn">' + (r.i + 1 < r.q.length ? "التالي ‹" : "النتيجة") + "</button></div>";
      $("#fxn").addEventListener("click", function () { r.i++; rvRender(); });
      var nb = $("#fxn"); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: "nearest" });
    });
  }
  function rvEnd() {
    var r = rv, all = r.ok === r.q.length; if (r.gain) C.gain(r.gain, "مراجعة اليوم");
    if (r.ok >= r.bad) { sfx("win"); confetti(all ? 50 : 24); }
    r.app.innerHTML = top("مراجعة اليوم", "#home") + '<div class="card res">' + (r.ok >= r.bad ? stu("wink", 130) : stu("cheer", 120)) + "<h3>" + (all ? "ذاكرة قوية! كلّها صحيحة" : "أحسنت، أكملتَ المراجعة") + '</h3><div class="fx-st"><div><b>' + ar(r.ok) + " / " + ar(r.q.length) + "</b>الصحيح</div><div><b>+" + ar(r.gain) + "</b>دُرّة</div></div>" +
      (r.bad ? "<p>أُعيد " + ar(r.bad) + (r.bad === 1 ? " سؤال" : " أسئلة") + " إلى دفتر أخطائك لنصحّحها معاً.</p>" : "") + '<div class="row">' + (r.bad ? '<a class="btn" href="#mist">📒 دفتر أخطائي</a>' : "") + '<a class="btn ghost" href="#home">الرئيسية</a></div></div>';
    bindTop(); rv = null;
  }

  /* ---------------- بطاقة نهاية التحدّي/الإتقان ---------------- */
  function attach(body, lid) {
    var res = body.querySelector(".card.res"), n = count(lid); if (!res || !n) return;
    var s = C.getS().L[lid] || {}, pend = s.msBest >= 70 && !s.m70, el = document.createElement("div"); el.className = "fx-card";
    el.innerHTML = stu("cheer", 110) + "<h3>هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪</h3><p>" + (pend ? "وسام الدرس ينتظرك بعد التصحيح 🏅" : "نتعلّم من كل خطأ فنصير أقوى.") + '</p><a class="btn" href="#fix&l=' + encodeURIComponent(lid) + '">ابدأ التصحيح (' + ar(n) + ")</a>";
    var row = res.querySelector(".row"); res.insertBefore(el, row || null);
  }

  window.IslMist = {
    init: function (cfg) { C = cfg; css(); St(); },
    record: record, locked: locked, count: count, total: total, eff: eff, award: award, attach: attach, cards: cards,
    vMist: vMist, vFix: vFix, vReview: vReview, stu: stu
  };
})();
