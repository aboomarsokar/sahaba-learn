/* «هيا نصحّح أخطاءنا» للغة العربية (٥ و٦ و٨ و٩ و١٠) — وحدة مشتركة يربطها tools/arabic_act/wire_mist.py.
   لا تعدّل التطبيقات يدوياً: أيّ تغيير هنا يصل الخمسة معاً.
   ما تفعله:
   • دفتر أخطاء S.mist[<مفتاح الدرس أو _g>] = [{id,q,t,o,a,c,k}] يمتلئ من اختبارات (الدرس/الوحدة/الفصل) عند إنهائها.
   • حلقة التصحيح: بطاقة تعلّم ← محاولة ١ (كلّ الخيارات) ← ٢ (خياران) ← ٣ (الجواب ظاهر) ويُعاد الخطأ بعد سؤال آخر.
   • قفل الوسام/الشهادة: لا تُحتسب شهادة وحدةٍ ما دام في دفتر أخطاء الوحدة سؤال (locked(unitId))؛ من نالها سابقاً لا تُسحب
     لأنّ الدفتر لا يمتلئ إلا بعد الاختبار التالي.
   • مراجعة اليوم S.rev (+٢ ثم +٧ ثم +٢١ يوماً). الصفحات: #mist و#review و#fix/run.
   • نشر الإنجاز sahaba-ach:<dir> للتطبيقات التي ليس فيها pubAch (ctx.ach=true). */
(function () {
  "use strict";
  var C = null, fx = null, rv = null, pending = null, muted = false, cache = {};
  try { muted = localStorage.getItem("sahaba-mist-mute") === "1"; } catch (e) {}
  var DAY = 864e5;
  function day() { return Math.floor(Date.now() / DAY); }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(d); }); }
  function norm(s) { return String(s == null ? "" : s).replace(/[ً-ٰٟـ]/g, "").replace(/[إأآ]/g, "ا").replace(/\s+/g, " ").trim(); }
  function hash(s) { var a = 5381; for (var i = 0; i < s.length; i++) a = ((a << 5) + a + s.charCodeAt(i)) | 0; return (a >>> 0).toString(36); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function h(tag, attrs, kids) { return C.h(tag, attrs, kids); }
  function S() { return C.S; }
  function mist() { var s = S(); return s.mist || (s.mist = {}); }
  function rev() { var s = S(); return s.rev || (s.rev = []); }
  function save() { C.save(); }

function stu(m,s){s=s||110;var SK="#f6c796",SD="#b9733f",DK="#2b2118",G="#00a152",Y="#ffc107",HR="#3b2a20",o="",
 fist=function(cx,cy,r){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/>'},
 eye=function(x,dx,dy){return '<ellipse cx="'+x+'" cy="62" rx="4.4" ry="5.6" fill="'+DK+'"/><circle cx="'+(x+1.6+(dx||0))+'" cy="'+(60+(dy||0))+'" r="1.7" fill="#fff"/>'},
 smile='<path d="M46 72 Q60 90 74 72 Z" fill="#8b2f2f" stroke="'+DK+'" stroke-width="2" stroke-linejoin="round"/><path d="M49 73 Q60 78 71 73 L70 72 L50 72Z" fill="#fff"/><ellipse cx="60" cy="82" rx="6" ry="3.2" fill="#ff8f8f"/>',
 ey="",br="",mo=smile,hand="",ex="";
 if(m=="wink"){ey=eye(47)+'<path d="M67 64 Q73 55 79 64" stroke="'+DK+'" stroke-width="3.4" fill="none" stroke-linecap="round"/>';br='<path d="M41 53 Q47 49 53 53 M67 49 Q73 45 79 49" stroke="'+DK+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  hand='<g class="thb"><rect x="95" y="68" width="10" height="28" rx="5" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/><rect x="86" y="88" width="27" height="24" rx="10" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/><path d="M90 96 H108 M90 103 H108" stroke="'+SD+'" stroke-width="1.6" stroke-linecap="round"/></g>';
  ex='<path d="M110 62 l4 -6 M114 72 l7 -2 M106 54 l1 -7" stroke="'+Y+'" stroke-width="3" stroke-linecap="round"/>'}
 else if(m=="think"){ey=eye(47,1.2,-2)+eye(73,1.2,-2);br='<path d="M41 54 Q47 51 53 54" stroke="'+DK+'" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M67 48 Q73 44 79 49" stroke="'+DK+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  mo='<path d="M52 79 Q60 74 68 79" stroke="'+DK+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
  hand='<rect x="73" y="76" width="7" height="22" rx="3.5" fill="'+SK+'" stroke="'+SD+'" stroke-width="2" transform="rotate(-8 75 94)"/><ellipse cx="68" cy="97" rx="11" ry="8" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/><path d="M60 92 H76 M60 97 H74" stroke="'+SD+'" stroke-width="1.5" stroke-linecap="round"/>';
  ex='<circle cx="86" cy="36" r="2.6" fill="#fff" stroke="'+SD+'" stroke-width="1.5"/><circle cx="92" cy="28" r="3.6" fill="#fff" stroke="'+SD+'" stroke-width="1.5"/><ellipse cx="103" cy="14" rx="14" ry="11" fill="#fff" stroke="'+SD+'" stroke-width="2"/><text x="103" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="'+G+'" font-family="Tajawal,Cairo,sans-serif">؟</text>'}
 else{ey=eye(47)+eye(73);br='<path d="M41 54 Q47 50 53 53 M67 53 Q73 50 79 54" stroke="'+DK+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
  hand='<path d="M30 112 Q15 98 19 76" stroke="'+G+'" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M19 80 L18 58" stroke="'+SK+'" stroke-width="11" fill="none" stroke-linecap="round"/><g class="thb"><rect x="7" y="34" width="22" height="24" rx="9" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/><path d="M10 43 H26 M10 50 H26" stroke="'+SD+'" stroke-width="1.6" stroke-linecap="round"/></g>';
  ex='<path d="M6 26 l-3 -7 M18 22 l0 -8 M30 26 l4 -6" stroke="'+Y+'" stroke-width="3" stroke-linecap="round"/>'}
 return '<svg class="ma-stu ma-stu-'+m+'" viewBox="0 0 120 124" width="'+s+'" height="'+Math.round(s*124/120)+'" role="img" aria-label="طالب">'
 +'<path d="M16 124 Q16 94 60 94 Q104 94 104 124Z" fill="'+G+'"/><path d="M36 96 L40 124 M84 96 L80 124" stroke="#0a5230" stroke-width="7" stroke-linecap="round"/><rect x="36" y="108" width="8" height="6" rx="2" fill="'+Y+'"/><rect x="76" y="108" width="8" height="6" rx="2" fill="'+Y+'"/>'
 +'<rect x="52" y="82" width="16" height="18" rx="7" fill="#e5ae7a"/><path d="M47 96 L60 109 L73 96" fill="none" stroke="'+Y+'" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>'
 +'<circle cx="30" cy="62" r="6" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/><circle cx="90" cy="62" r="6" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/>'
 +'<ellipse cx="60" cy="58" rx="30" ry="31" fill="'+SK+'" stroke="'+SD+'" stroke-width="2"/>'
 +'<path d="M30 52 Q37 55 36 66 Q30 62 30 52Z M90 52 Q83 55 84 66 Q90 62 90 52Z" fill="'+HR+'"/>'
 +'<path d="M29 50 Q27 15 60 15 Q93 15 91 50 Q76 38 60 38 Q44 38 29 50Z" fill="'+G+'" stroke="#0a5230" stroke-width="2" stroke-linejoin="round"/><path d="M29 50 Q44 38 60 38 Q76 38 91 50" fill="none" stroke="'+Y+'" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="14" r="4.5" fill="'+Y+'" stroke="#0a5230" stroke-width="1.5"/>'
 +'<circle cx="37" cy="72" r="6" fill="#ff8f7a" opacity=".45"/><circle cx="83" cy="72" r="6" fill="#ff8f7a" opacity=".45"/>'+br+ey+mo+ex+hand+'</svg>'}

  /* ---------- أنماط ---------- */
  var CSS = ".ma-stu{display:block;margin:0 auto;overflow:visible;animation:maB 2.6s ease-in-out infinite;transform-origin:50% 100%}.ma-stu .thb{animation:maT 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}" +
    "@keyframes maB{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes maT{0%,100%{transform:rotate(0)}50%{transform:rotate(-9deg) translateY(-2px)}}" +
    "@keyframes maP{50%{box-shadow:0 0 0 8px rgba(0,161,82,.08)}}@keyframes maFall{to{transform:translateY(105vh) rotate(540deg);opacity:.2}}" +
    "@media (prefers-reduced-motion:reduce){.ma-stu,.ma-stu .thb,.qo.ma-pre{animation:none!important}}" +
    ".ma-card{background:#fff6dc;border:2px solid #ffc107;border-radius:20px;padding:14px 12px;margin:12px 0;text-align:center;color:#0a5230}" +
    ".ma-card h3{margin:6px 0 4px;color:#0a5230;font-size:1.12rem;line-height:1.7}.ma-card p{margin:0 0 4px;color:#5b4a1a}.ma-card .btn{margin-top:10px}" +
    ".ma-row{display:flex;align-items:center;gap:10px;margin-bottom:10px}.ma-bub{flex:1;background:#fff;border:2px solid #ffc107;border-radius:18px;padding:10px 14px;font-weight:700;color:#0a5230;line-height:1.7}" +
    ".ma-ans{background:#e5f6ec;border:2px solid #00a152;border-radius:16px;padding:10px 14px;margin:10px 0;color:#0a5230}.ma-ans small{display:block;color:#3b6b4e}.ma-ans b{display:block;font-size:1.15rem;margin-top:2px;line-height:1.8}" +
    ".ma-w{background:#fff0f0;border:2px solid #e57373;border-radius:14px;padding:8px 12px;color:#8a1230;margin:8px 0;font-weight:700;line-height:1.8}" +
    ".ma-hint{background:#fff6dc;border:1.5px dashed #ffc107;border-radius:14px;padding:10px 12px;margin:10px 0;color:#5b4a1a;line-height:1.9}.ma-hint em{font-style:normal;font-weight:700;color:#0a5230}" +
    ".qo.ma-pre{border-color:var(--ok,#2fbf71);background:rgba(47,191,113,.22);box-shadow:0 0 0 4px rgba(0,161,82,.18);animation:maP 1.2s ease-in-out infinite}" +
    ".ma-blank{display:inline-block;min-width:3.4em;border-bottom:3px solid #ffc107;text-align:center;color:var(--g);font-weight:700;padding:0 4px}" +
    ".ma-kk{display:inline-block;background:#fff6dc;color:#0a5230;border:1.5px solid #ffc107;border-radius:999px;padding:2px 12px;font-size:.85rem;font-weight:700;margin-bottom:8px}" +
    ".ma-ok{background:#e5f6ec;border:2px solid #00a152;border-radius:14px;padding:10px 12px;margin:10px 0;color:#0a5230;font-weight:700;text-align:center}" +
    ".ma-lock{display:flex;gap:10px;align-items:center;border:1.5px dashed #ffc107;background:#fff6dc;color:#5b4a1a;border-radius:16px;padding:10px 12px;margin:0 0 12px}.ma-lock b{color:#0a5230}.ma-lock .btn{margin:0;width:auto;padding:8px 14px;font-size:.9rem;flex:none}" +
    ".ma-fx{display:flex;align-items:center;gap:12px;width:100%;text-align:right;border:2px solid #ffc107;background:#fff6dc;color:#0a5230;border-radius:18px;padding:11px 14px;margin:0 0 10px;font-weight:700}.ma-fx span:first-child{font-size:1.6rem}.ma-fx small{display:block;font-weight:400;color:#5b4a1a}" +
    ".ma-fx.rv{border-color:#00a152;background:#e5f6ec}.ma-fall{position:fixed;top:-30px;z-index:90;pointer-events:none;font-size:22px;animation:maFall 2.2s ease-in forwards}" +
    ".ma-stat{display:flex;gap:10px;justify-content:center;margin:10px 0}.ma-stat div{background:#fff;border:1.5px solid #ffc107;border-radius:14px;padding:8px 14px;color:#5b4a1a;font-size:.85rem}.ma-stat b{display:block;font-size:1.3rem;color:#0a5230}" +
    ".btn.ma-alt{color:#0a5230!important;border:2px solid #00a152;background:rgba(255,255,255,.7)!important}.ma-mute{float:left;border:1px solid var(--cardb);background:var(--card);border-radius:12px;padding:2px 10px;font-size:.85rem}";

  /* ---------- صوت وقصاصات ---------- */
  var AC = null;
  function tone(freqs, dur) {
    if (muted) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var t = AC.currentTime;
      freqs.forEach(function (f, i) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * dur);
        g.gain.exponentialRampToValueAtTime(0.18, t + i * dur + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + (i + 1) * dur);
        o.connect(g); g.connect(AC.destination); o.start(t + i * dur); o.stop(t + (i + 1) * dur + 0.02);
      });
    } catch (e) {}
  }
  function sfxOk() { tone([523, 659, 784], 0.11); }
  function sfxNo() { tone([330, 262], 0.14); }
  function sfxWin() { tone([523, 659, 784, 1047], 0.12); }
  function reduced() { try { return matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) { return false; } }
  function burst(n) {
    if (reduced()) return;
    var em = ["⭐", "🎉", "✨", "💚", "🌟"];
    for (var i = 0; i < (n || 22); i++) (function (i) {
      var s = document.createElement("span"); s.className = "ma-fall"; s.textContent = em[i % em.length];
      s.style.left = Math.random() * 96 + "vw"; s.style.animationDelay = (Math.random() * 0.5).toFixed(2) + "s"; s.style.fontSize = (16 + Math.random() * 16) + "px";
      document.body.appendChild(s); setTimeout(function () { s.remove(); }, 3000);
    })(i);
  }

  /* ---------- بيانات الأسئلة ---------- */
  function keyOf(q) { return q.k || "_g"; }
  function unitOfKey(k) { return k === "_g" ? "" : k.split("|")[0]; }
  function titleOf(k) {
    if (k === "_g") return "أسئلة متفرّقة";
    var a = k.split("|"), u = C.findUnit(a[0]);
    return (u ? u.n + " — " : "") + (a[1] || k);
  }
  function lessonTitle(k) { return k === "_g" ? "" : (k.split("|")[1] || ""); }
  function entryOf(q) {
    var o = q.o.slice(), ans = o[q.a];
    return { id: hash(norm(q.q) + "|" + norm(ans)), q: q.q, t: q.t || "mc", o: o, a: q.a, c: q.c || "", k: q.k || "" };
  }
  function count(k) { return (mist()[k] || []).length; }
  function countAll() { var n = 0, m = mist(); for (var k in m) n += m[k].length; return n; }
  function countUnit(uid) { var n = 0, m = mist(), p = uid + "|"; for (var k in m) if (k.indexOf(p) === 0) n += m[k].length; return n; }
  function granted(uid) { return !!(S().mg && S().mg[uid]); }
  function locked(uid) { return countUnit(uid) > 0 && !granted(uid); }   /* من نال الشهادة سابقاً لا تُسحب منه */
  function award(uid) {   /* هل تُمنح شهادة/وسام الوحدة الآن؟ (يُستدعى بعد التحقّق من بلوغ النتيجة) ويحفظ المنح نهائياً */
    if (granted(uid)) return true;
    if (countUnit(uid) > 0) return false;
    var s = S(); (s.mg = s.mg || {})[uid] = 1; save(); return true;
  }
  function dueList() { var d = day(); return rev().filter(function (x) { return x.due <= d; }); }

  function record(wrong) {
    var m = mist(), added = [];
    wrong.forEach(function (q) {
      if (!q || !q.o) return;
      var e = entryOf(q), k = keyOf(q), L = m[k] || (m[k] = []);
      if (!L.some(function (y) { return y.id === e.id; })) L.push(e);
      var s = S(); s.rev = rev().filter(function (r) { return r.id !== e.id; });
      added.push(e);
    });
    save();
    return added;
  }
  function fixed(e) {   /* صُحّح: يخرج من الدفتر ويدخل جدول المراجعة */
    var m = mist(), L = m[e.k || "_g"] || [];
    m[e.k || "_g"] = L.filter(function (y) { return y.id !== e.id; });
    if (!m[e.k || "_g"].length) delete m[e.k || "_g"];
    var s = S(); s.rev = rev().filter(function (r) { return r.id !== e.id; });
    rev().push({ id: e.id, k: e.k || "", q: e.q, t: e.t, o: e.o, a: e.a, c: e.c, due: day() + 2, step: 0 });
    s.fx = (s.fx || 0) + 1; save();
  }

  /* ---------- تلميحات من نصّ الدرس والقاموس ---------- */
  function lessonText(k) {
    if (cache[k] !== undefined) return cache[k];
    var out = "", a = k.split("|"), u = C.findUnit(a[0]);
    if (u) u.items.forEach(function (i) {
      if (i.t !== a[1]) return;
      out += (i.x || "") + "\n" + (typeof i.rule === "string" ? i.rule : "") + "\n";
      (i.sec || []).forEach(function (s) { out += (s.x || "") + "\n"; });
    });
    return (cache[k] = out);
  }
  function sentences(t) { return t.split(/[.؟!؛\n]+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 8; }); }
  function clip(s) { s = s.replace(/^[•\-*·\s]+/, ""); return s.length > 190 ? s.slice(0, 187) + "…" : s; }
  function dictFind(x) {
    var D = C.DICT, nx = norm(x), r = null;
    if (!D) return null;
    [1, 2].forEach(function (g) { (D[g] || []).forEach(function (w) { if (!r && (norm(w[0]) === nx || norm(w[1]) === nx)) r = { w: w[0], m: w[1], asWord: norm(w[0]) === nx }; }); });
    return r;
  }
  function hintFor(e) {
    var ans = e.o[e.a], m;
    if ((m = /^ما معنى «(.+?)» في الكتاب/.exec(e.q))) return { t: "«" + m[1] + "» تعني: «" + ans + "»", src: "" };
    if ((m = /^الكلمة التي معناها «(.+?)» هي/.exec(e.q))) return { t: "«" + ans + "» معناها: «" + m[1] + "»", src: "" };
    var txt = e.k ? lessonText(e.k) : "", ss = sentences(txt), best = null, na = norm(ans);
    if (e.t === "tf") {
      var st = (/«([\s\S]+)»/.exec(e.q) || [])[1] || "", words = norm(st).split(" ").filter(function (w) { return w.length > 2; }), bs = 0;
      ss.forEach(function (s) { var ns = " " + norm(s) + " ", c = words.filter(function (w) { return ns.indexOf(w) >= 0; }).length; if (c > bs) { bs = c; best = s; } });
      if (bs < 3) best = null;
      var verdict = "الحكم الصحيح على هذه العبارة: «" + ans + "».";
      return { t: verdict, src: best ? clip(best) : "" };
    }
    if (na.length >= 3) ss.forEach(function (s) { if (norm(s).indexOf(na) >= 0 && (!best || s.length < best.length)) best = s; });
    return { t: "", src: best ? clip(best) : "" };
  }
  function whyNot(e, w) {
    var ans = e.o[e.a], d = dictFind(w);
    if (e.t === "tf") return "هذه العبارة حكمها «" + ans + "»؛ اقرأ نصّ الدرس مرة أخرى بتمهّل ثم قارن.";
    if (d && d.asWord) return "«" + w + "» كلمة معناها «" + d.m + "»، وليست ما يطلبه السؤال هنا.";
    if (d) return "«" + w + "» هو معنى كلمة «" + d.w + "»، وليس المطلوب في هذا السؤال.";
    return "«" + w + "» لا يناسب هذا السؤال، والصحيح «" + ans + "».";
  }

  /* ---------- مكوّنات الواجهة ---------- */
  function stuEl(mood, size) { var d = document.createElement("div"); d.innerHTML = stu(mood, size); return d.firstChild; }
  function screen(title, kids) {
    C.app.replaceChildren.apply(C.app, [C.top(title, true)].concat(kids.filter(Boolean)));
    C.nav("sub"); try { scrollTo(0, 0); } catch (e) {}
  }
  function muteBtn() {
    var b = h("button", { cls: "ma-mute", t: muted ? "🔇 صامت" : "🔊 صوت", on: { click: function () { muted = !muted; try { localStorage.setItem("sahaba-mist-mute", muted ? "1" : "0"); } catch (e) {} b.textContent = muted ? "🔇 صامت" : "🔊 صوت"; } } });
    return b;
  }
  function stemEl(e, chosen) {
    var q = e.q, i = q.indexOf("____"), box = h("div", { cls: "qq" });
    if (i >= 0) {
      box.appendChild(document.createTextNode(q.slice(0, i)));
      box.appendChild(h("span", { cls: "ma-blank", t: chosen || " " }));
      box.appendChild(document.createTextNode(q.slice(i + 4)));
    } else box.textContent = q;
    return box;
  }
  function pointsBar(f) {
    return h("div", { cls: "qbar" }, [h("i", { style: "width:" + Math.round(f.done * 100 / f.total) + "%" })]);
  }

  /* ---------- حلقة التصحيح ---------- */
  function startFix(list, back, title) {
    list = list.slice();
    if (!list.length) { location.hash = "mist"; return; }
    fx = { total: list.length, done: 0, gain: 0, st: "learn", why: false, back: back || "mist", title: title || "نصحّح أخطاءنا", unitsBefore: unitsLocked(), q: list.map(function (m) { return { m: m, t: 0, w: null, seen: 0 }; }) };
    if (location.hash === "#fix/run") fixRender(); else location.hash = "fix/run";
  }
  function unitsLocked() { var o = {}, m = mist(); for (var k in m) if (m[k].length) o[unitOfKey(k)] = 1; return o; }
  function fixRender() {
    if (!fx) return page();
    var it = fx.q[0]; if (!it) return fixEnd();
    if (fx.st === "learn") learn(it); else ask(it);
  }
  function learn(it) {
    var f = fx, m = it.m, ans = m.o[m.a], hn = hintFor(m), kids = [];
    kids.push(muteBtn(), pointsBar(f));
    kids.push(h("div", { cls: "ma-row" }, [stuEl(f.why ? "think" : "wink", 92), h("div", { cls: "ma-bub", t: f.why ? "لنفهم معاً لماذا لا يصلح اختيارك 🤔" : "تعلّم أولاً ثم جرّب 🎓" })]));
    kids.push(h("div", { cls: "card" }, [h("div", { cls: "kind", t: "من درس «" + (lessonTitle(m.k) || "متفرّقات") + "»" }), stemEl(m)]));
    if (f.why && it.w) kids.push(h("div", { cls: "ma-w", t: "اخترتَ: «" + it.w + "»  —  " + whyNot(m, it.w) }));
    kids.push(h("div", { cls: "ma-ans" }, [h("small", { t: "✅ الجواب الصحيح" }), h("b", { t: ans })]));
    var hint = h("div", { cls: "ma-hint" });
    if (hn.t) hint.appendChild(h("div", { t: "💡 " + hn.t }));
    if (hn.src) { hint.appendChild(h("div", { style: "margin-top:4px" }, [h("em", { t: "📖 من نصّ الدرس: " }), document.createTextNode("«" + hn.src + "»")])); }
    if (!hn.t && !hn.src) hint.appendChild(h("div", { t: "💡 راجع شرح درس «" + (lessonTitle(m.k) || "هذا الموضوع") + "» وانتبه إلى الجواب المظلَّل." }));
    kids.push(hint);
    kids.push(h("button", { cls: "btn", t: "فهمتُ، جرّبني! 💪", on: { click: function () {
      it.seen = 1;
      if (f.why) { f.q.shift(); f.q.splice(Math.min(1, f.q.length), 0, it); f.why = false; }
      var n = f.q[0]; f.st = n && !n.seen ? "learn" : "ask"; fixRender();
    } } }));
    screen(f.title, kids);
  }
  function ask(it) {
    var f = fx, m = it.m, ans = m.o[m.a], t = it.t, tf = m.t === "tf", locked1 = false;
    var other = it.w && it.w !== ans ? it.w : shuf(m.o.filter(function (x) { return x !== ans; }))[0];
    var list = tf ? (t === 2 ? [ans] : m.o.slice()) : (t === 0 ? shuf(m.o) : t === 1 ? shuf([ans, other]) : [ans]);
    var stem = h("div", { cls: "card" }, [stemEl(m)]), fb = h("div"), btns = [];
    var tag = t === 0 ? (tf ? "صواب أم خطأ" : m.o.length + " خيارات") : t === 1 ? "خياران فقط" : "الجواب أمامك";
    var opts = h("div", null, list.map(function (o) {
      var b = h("button", { cls: "qo" + (t === 2 ? " ma-pre" : ""), t: o, on: { click: function () {
        if (locked1) return; locked1 = true;
        var ok = o === ans;
        btns.forEach(function (x) { if (x.textContent === ans) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
        var blank = stem.querySelector(".ma-blank"); if (blank) blank.textContent = o;
        if (ok) {
          sfxOk(); fixed(m); f.gain++;
          fb.replaceChildren(h("div", { cls: "ma-ok", t: ["✅ أحسنتَ! إجابة صحيحة 👍", "✅ ممتاز! أصبتَ 🌟", "✅ رائع! تعلّمتَ الدرس 💚"][f.done % 3] }),
            h("button", { cls: "btn", t: f.q.length > 1 ? "التالي ←" : "إنهاء ✓", on: { click: function () { f.q.shift(); f.done++; var n = f.q[0]; f.st = n && !n.seen ? "learn" : "ask"; f.why = false; fixRender(); } } }));
        } else {
          sfxNo(); it.w = o; it.t = Math.min(2, t + 1);
          fb.replaceChildren(h("div", { cls: "ma-hint", t: "لا بأس، الخطأ أوّل طريق الإتقان 💪" }),
            h("button", { cls: "btn", t: "نتعلّم من الخطأ ←", on: { click: function () { f.st = "learn"; f.why = true; fixRender(); } } }));
        }
        publish();
      } } });
      btns.push(b); return b;
    }));
    screen(f.title, [muteBtn(), pointsBar(f), h("span", { cls: "ma-kk", t: "🎯 المحاولة " + ar(t + 1) + " من ٣ — " + tag }), stem, t === 2 ? h("div", { cls: "ma-hint", t: "👇 الجواب الصحيح ظاهر أمامك، اضغط عليه" }) : null, opts, fb]);
  }
  function fixEnd() {
    var f = fx, now = unitsLocked(), opened = [];
    Object.keys(f.unitsBefore).forEach(function (u) { if (u && !now[u]) opened.push(u); });
    var kids = [h("div", { cls: "ma-card" }, [stuEl("wink", 140), h("h3", { t: "أحسنت! صحّحتَ كلّ أخطائك 🎉" }),
      h("p", { t: "أتقنتَ " + ar(f.total) + (f.total === 1 ? " سؤالاً" : " أسئلةً") + " كنتَ تخطئ فيها، وستعود إليك في «مراجعة اليوم» لتثبت 🔁" }),
      h("div", { cls: "ma-stat" }, [h("div", null, [h("b", { t: ar(f.total) }), document.createTextNode("صُحّح")]), h("div", null, [h("b", { t: ar(S().fx || 0) }), document.createTextNode("مجموع ما صحّحتَه")])])])];
    opened.forEach(function (uid) {
      var u = C.findUnit(uid), b = (S().q || {})["uq" + uid]; if (!u) return;
      kids.push(h("div", { cls: "ma-ok", t: b != null && b >= 10 ? "🏅 فُتحت شهادة «" + u.n + "» ووسامها بعد تصحيح الأخطاء!" : "✅ أنهيتَ تصحيح أخطاء «" + u.n + "». انجح في اختبار الوحدة (١٠ فأكثر) لتنال شهادتها." }));
    });
    publish();
    var more = countAll();
    kids.push(h("button", { cls: "btn", t: "العودة", on: { click: function () { fx = null; history.length > 1 ? history.back() : (location.hash = "home"); } } }));
    if (more) kids.push(h("button", { cls: "btn alt ma-alt", t: "📒 دفتر أخطائي (" + ar(more) + ")", on: { click: function () { fx = null; location.hash = "mist"; } } }));
    publish(); sfxWin(); burst(opened.length ? 40 : 24); fx = null;
    screen("أحسنت!", kids);
  }

  /* ---------- دفتر الأخطاء ---------- */
  function page() {
    var ks = Object.keys(mist()).filter(function (k) { return mist()[k].length; }), d = dueList().length, n = countAll(), kids = [];
    if (d) kids.push(h("button", { cls: "ma-fx rv", on: { click: function () { location.hash = "review"; } } }, [h("span", { t: "🔁" }), h("span", null, [document.createTextNode("مراجعة اليوم (" + ar(d) + ")"), h("small", { t: "أسئلة صحّحتَها من قبل، ثبّتها الآن" })])]));
    if (n) {
      kids.push(h("div", { cls: "ma-card" }, [stuEl("cheer", 110), h("h3", { t: "هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪" }), h("p", { t: "عندك " + ar(n) + (n === 1 ? " سؤال" : " أسئلة") + " تنتظر التصحيح." }),
        h("button", { cls: "btn", t: "صحّح الكلّ", on: { click: function () { startFix(allEntries(), "mist", "نصحّح أخطاءنا"); } } })]));
      ks.forEach(function (k) {
        kids.push(h("button", { cls: "card ma-fx", on: { click: function () { startFix(mist()[k], "mist", lessonTitle(k) || "نصحّح أخطاءنا"); } } }, [h("span", { t: "🛠️" }), h("span", null, [document.createTextNode(titleOf(k)), h("small", { t: ar(count(k)) + (count(k) === 1 ? " خطأ ينتظر التصحيح" : " أخطاء تنتظر التصحيح") })])]));
      });
    } else kids.push(h("div", { cls: "ma-card" }, [stuEl("wink", 120), h("h3", { t: "دفترك نظيف! لا أخطاء معلّقة 👍" }), h("p", { t: "كلّما أخطأتَ في اختبار ستجد السؤال هنا لتتقنه." })]));
    kids.push(h("div", { cls: "card", style: "text-align:center" }, [h("small", { t: "أخطاء صحّحتَها حتى الآن" }), h("br"), h("b", { t: ar(S().fx || 0), style: "font-size:1.5rem;color:var(--g)" })]));
    screen("دفتر أخطائي", kids);
  }
  function allEntries() { var o = [], m = mist(); Object.keys(m).forEach(function (k) { o = o.concat(m[k]); }); return o; }

  /* ---------- مراجعة اليوم ---------- */
  function reviewStart() {
    if (!rv) {
      var d = dueList().slice(0, 10);
      if (!d.length) { location.hash = "mist"; return; }
      rv = { q: d, i: 0, ok: 0, bad: 0 };
    }
    rvRender();
  }
  function rvRender() {
    var r = rv, e = r.q[r.i]; if (!e) return rvEnd();
    var ans = e.o[e.a], list = e.t === "tf" ? e.o.slice() : shuf(e.o), lock = false, fb = h("div"), btns = [], stem = h("div", { cls: "card" }, [stemEl(e)]);
    var opts = h("div", null, list.map(function (o) {
      var b = h("button", { cls: "qo", t: o, on: { click: function () {
        if (lock) return; lock = true;
        var ok = o === ans;
        btns.forEach(function (x) { if (x.textContent === ans) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
        var blank = stem.querySelector(".ma-blank"); if (blank) blank.textContent = o;
        var s = S(); s.rev = rev().filter(function (x) { return x.id !== e.id; });
        if (ok) { sfxOk(); r.ok++; if (e.step < 2) rev().push({ id: e.id, k: e.k, q: e.q, t: e.t, o: e.o, a: e.a, c: e.c, due: day() + [7, 21][e.step], step: e.step + 1 }); }
        else { sfxNo(); r.bad++; record([{ q: e.q, t: e.t, o: e.o, a: e.a, c: e.c, k: e.k }]); }
        save(); publish();
        var hn = ok ? null : hintFor(e);
        fb.replaceChildren(ok ? h("div", { cls: "ma-ok", t: "✅ ذاكرة قوية! أحسنتَ 👍" }) : h("div", { cls: "ma-hint" }, [h("div", { t: "💡 الجواب الصحيح: «" + ans + "»" + (hn && hn.t ? " — " + hn.t : "") }), hn && hn.src ? h("div", { style: "margin-top:4px" }, [h("em", { t: "📖 " }), document.createTextNode("«" + hn.src + "»")]) : null, h("small", { t: "أُعيد هذا السؤال إلى دفتر أخطائك لنصحّحه معاً." })]),
          h("button", { cls: "btn", t: r.i + 1 < r.q.length ? "التالي ←" : "النتيجة", on: { click: function () { r.i++; rvRender(); } } }));
      } } });
      btns.push(b); return b;
    }));
    screen("مراجعة اليوم", [muteBtn(), h("div", { cls: "qbar" }, [h("i", { style: "width:" + Math.round(r.i * 100 / r.q.length) + "%" })]), h("span", { cls: "ma-kk", t: "🔁 مراجعة متباعدة · " + ar(r.i + 1) + " / " + ar(r.q.length) }), stem, opts, fb]);
  }
  function rvEnd() {
    var r = rv, all = r.ok === r.q.length;
    var kids = [h("div", { cls: "ma-card" }, [stuEl(r.ok >= r.bad ? "wink" : "cheer", 130), h("h3", { t: all ? "ذاكرة قوية! كلّها صحيحة 🌟" : "أحسنت، أكملتَ المراجعة 👏" }),
      h("div", { cls: "ma-stat" }, [h("div", null, [h("b", { t: ar(r.ok) + " / " + ar(r.q.length) }), document.createTextNode("الصحيح")])]),
      r.bad ? h("p", { t: "أُعيد " + ar(r.bad) + (r.bad === 1 ? " سؤال" : " أسئلة") + " إلى دفتر أخطائك لنصحّحها معاً 🛠️" }) : null])];
    if (r.bad) kids.push(h("button", { cls: "btn", t: "📒 دفتر أخطائي", on: { click: function () { location.hash = "mist"; } } }));
    kids.push(h("button", { cls: "btn alt ma-alt", t: "الرئيسية", on: { click: function () { location.hash = "home"; } } }));
    if (r.ok >= r.bad) { sfxWin(); burst(all ? 36 : 18); }
    rv = null; screen("مراجعة اليوم", kids);
  }

  /* ---------- الربط بالتطبيق ---------- */
  function afterQuiz(wrong, score, total, id) {
    var added = wrong && wrong.length ? record(wrong) : [];
    var isUnit = id && String(id).indexOf("uq") === 0, uid = isUnit ? String(id).slice(2) : "";
    publish();
    if (!added.length) {
      if (isUnit && locked(uid)) return h("div", { cls: "ma-lock" }, [h("span", { t: "🔒" }), h("span", { style: "flex:1" }, [h("b", { t: "شهادة الوحدة مقفلة" }), document.createTextNode(" حتى تصحّح أخطاءك القديمة في هذه الوحدة.")]), h("button", { cls: "btn", t: "صحّح", on: { click: function () { startFix(unitEntries(uid), "unit/" + uid + "/qs", "نصحّح أخطاءنا"); } } })]);
      return null;
    }
    pending = added.map(function (e) { return e.id; });
    var card = h("div", { cls: "ma-card" }, [stuEl("wink", 120), h("h3", { t: "هيا نصحّح أخطاءنا ونتعلّم بشكل صحيح 💪" }),
      h("p", { t: "أخطأتَ في " + ar(added.length) + (added.length === 1 ? " سؤال" : " أسئلة") + ". لا تقلق، سنتعلّمها معاً خطوة خطوة." + (isUnit ? " ولن تُمنح شهادة الوحدة ووسامها إلا بعد التصحيح." : "") }),
      h("button", { cls: "btn", t: "ابدأ التصحيح 🛠️", on: { click: function () { startFix(added, location.hash.slice(1) || "mist", "نصحّح أخطاءنا"); } } })]);
    return card;
  }
  function unitEntries(uid) { var o = [], m = mist(), p = uid + "|"; Object.keys(m).forEach(function (k) { if (k.indexOf(p) === 0) o = o.concat(m[k]); }); return o; }

  function route(p) {
    if (!C) return false;
    if (p[0] === "fix") {
      if (!fx) { page(); return true; }
      fixRender(); return true;
    }
    if (p[0] === "mist") { page(); return true; }
    if (p[0] === "review") { reviewStart(); return true; }
    return false;
  }
  function afterRoute(p) {
    if (!C) return;
    try {
      if (p[0] === "" || p[0] === "home") {
        var n = countAll(), d = dueList().length, st = C.app.querySelector(".hstats"), box = h("section", { style: "margin:0 0 4px" });
        if (d) box.appendChild(h("button", { cls: "ma-fx rv", on: { click: function () { location.hash = "review"; } } }, [h("span", { t: "🔁" }), h("span", null, [document.createTextNode("مراجعة اليوم (" + ar(d) + ")"), h("small", { t: "ثبّت ما صحّحتَه من أخطاء" })])]));
        box.appendChild(h("button", { cls: "ma-fx", on: { click: function () { location.hash = "mist"; } } }, [h("span", { t: n ? "🛠️" : "📒" }), h("span", null, [document.createTextNode(n ? "لديك " + ar(n) + (n === 1 ? " خطأ" : " أخطاء") + " للتصحيح" : "دفتر أخطائي"), h("small", { t: n ? "هيا نصحّح أخطاءنا ←" : "نظيف الآن ✨ — أخطاؤك ستظهر هنا لنتقنها" })])]));
        if (st && st.parentNode) st.parentNode.insertBefore(box, st.nextSibling); else C.app.insertBefore(box, C.app.children[1] || null);
      } else if (p[0] === "unit" && p[1] && locked(p[1])) {
        var tabs = C.app.querySelector(".tabs"), uid = p[1], k = countUnit(uid);
        var lk = h("div", { cls: "ma-lock" }, [h("span", { t: "🔒" }), h("span", { style: "flex:1" }, [h("b", { t: "شهادة الوحدة ووسامها مقفلان" }), document.createTextNode(" — صحّح " + ar(k) + (k === 1 ? " خطأ" : " أخطاء") + " لتفتحهما.")]), h("button", { cls: "btn", t: "صحّح", on: { click: function () { startFix(unitEntries(uid), "unit/" + uid + "/qs", "نصحّح أخطاءنا"); } } })]);
        if (tabs && tabs.parentNode) tabs.parentNode.insertBefore(lk, tabs.nextSibling);
      }
    } catch (e) {}
    if (C.ach) publish();
  }

  /* ---------- نشر الإنجاز للبوابة (للتطبيقات التي ليس فيها pubAch خاصّ) ---------- */
  function publish() {
    if (!C) return;
    if (C.pubAch) { try { C.pubAch(); } catch (e) {} return; }
    if (!C.ach) return;
    try {
      var s = S(), all = [], items = [], exTotal = 0, done = 0, certs = [], badges = [], EX = C.EX ? C.EX() : {};
      C.ARA.semesters.forEach(function (sm) { exTotal += EX[sm.id] || 0; sm.units.forEach(function (u) { all.push(u); u.items.forEach(function (it, n) { if (it.k === "poem") items.push(u.id + ":" + n); }); }); });
      var seen = all.filter(function (u) { return s.seen && s.seen[u.id]; }).length, memd = items.filter(function (k) { return s.mem && s.mem[k]; }).length;
      var exd = Object.keys(s.q || {}).filter(function (k) { return /^ex\d/.test(k) && s.q[k] > 0; }).length;
      var tot = all.length + items.length + exTotal, pct = tot ? Math.round((seen + memd + Math.min(exd, exTotal)) * 100 / tot) : 0;
      all.forEach(function (u) {
        var b = (s.q || {})["uq" + u.id];
        if (b != null && b >= 10 && award(u.id)) { done++; certs.push({ t: "اللغة العربية (" + C.label + ") — إتمام وحدة: " + u.n, d: "" }); }
        if (b != null && b >= 14 && award(u.id)) badges.push({ i: "🏅", t: u.n });
      });
      localStorage.setItem("sahaba-ach:" + C.dir, JSON.stringify({ pct: pct, units: { done: done, total: all.length }, certs: certs, badges: badges, extra: ["📖 وحدات فتحتَها: " + seen + " من " + all.length, "⭐ محفوظات: " + memd + " من " + items.length, "🛠️ أخطاء صحّحتُها: " + (s.fx || 0)], updated: new Date().toISOString() }));
    } catch (e) {}
  }

  window.MistAr = {
    init: function (ctx) {
      C = ctx;
      if (!document.getElementById("ma-css")) { var st = document.createElement("style"); st.id = "ma-css"; st.textContent = CSS; document.head.appendChild(st); }
      if (!C.S.mist) C.S.mist = {};
      if (!C.S.mg) {   /* أول تشغيل للميزة: من لهم شهادات سابقة تُثبَّت لهم ولا تُقفل */
        C.S.mg = {};
        try { C.ARA.semesters.forEach(function (sm) { sm.units.forEach(function (u) { var b = (C.S.q || {})["uq" + u.id]; if (b != null && b >= 10) C.S.mg[u.id] = 1; }); }); } catch (e) {}
        C.save();
      }
    },
    afterQuiz: afterQuiz, route: route, afterRoute: afterRoute, locked: locked, award: award, countUnit: countUnit, countAll: countAll, publish: publish,
    dueCount: function () { return dueList().length; }
  };
})();
