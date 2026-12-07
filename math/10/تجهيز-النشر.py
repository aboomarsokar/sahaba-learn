"""يجهّز مجلّد «نشر» للرفع على استضافةٍ ثابتة (Vercel وغيرها): صفحةٌ واحدة + عامل خدمة + manifest + أيقونات.

التشغيل بعد بناء الحزمة:
    python3 -I تضمين-الخط.py && python3 -I بناء-الملف-الواحد.py && python3 -I تجهيز-النشر.py

أوّل فتحٍ مع إنترنت يخزّن الصفحة في الجهاز، وما بعده يعمل بلا إنترنت، وكلّ تحديثٍ منشور يصل عند أوّل اتصالٍ تالٍ.
"""
import hashlib, json, shutil, subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / 'نشر'
src = (HERE / 'دروس-الرياضيات-العاشر.html').read_text(encoding='utf-8')
upd = (HERE.parent.parent / 'shared' / 'update-notify.js').read_text(encoding='utf-8')   # إشعار التحديث المشترك بين التطبيقات
_R = HERE.parent.parent
GAMES = ((_R / 'tools' / 'content_game' / 'math10.json').read_text(encoding='utf-8') + (_R / 'shared' / 'games.js').read_text(encoding='utf-8') + (_R / 'shared' / 'games_hub.js').read_text(encoding='utf-8') + ''.join(f.read_text(encoding='utf-8') for f in sorted((_R / 'tools' / 'content_game' / 'hubdone').glob('math10.js')))) if (_R / 'tools' / 'content_game' / 'math10.json').exists() else ''
ver = hashlib.sha256(('r8' + GAMES + src + upd + (HERE.parent.parent / 'shared' / 'durra.js').read_text(encoding='utf-8') + (HERE.parent.parent / 'shared' / 'intro.js').read_text(encoding='utf-8') + (HERE.parent.parent / 'shared' / 'wisdom.js').read_text(encoding='utf-8') + (HERE.parent.parent / 'shared' / 'sfx10.js').read_text(encoding='utf-8') + 'sfxmap1' + (HERE.parent.parent / 'shared' / 'mistakes_math10.js').read_text(encoding='utf-8') + (HERE.parent.parent / 'shared' / 'mistakes_math10_rec.js').read_text(encoding='utf-8') + 'mm10v1' + (HERE.parent.parent / 'shared' / 'challenges.js').read_text(encoding='utf-8') + (HERE.parent.parent / 'shared' / 'challenges_math10.js').read_text(encoding='utf-8') + (HERE.parent.parent / 'shared' / 'challenges_config.js').read_text(encoding='utf-8')).encode()).hexdigest()[:10]

head = ('<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#FAF6EB">'
        '<link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">'
        '<meta name="apple-mobile-web-app-capable" content="yes">')
reg = ("<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>")
reg += '<script data-app="الرياضيات" data-icon="icon-192.png">' + upd.replace('</script', '<\\/script') + '</script>'
# ملخّص الإنجازات للبوابة (إنجازاتي وشهاداتي): يُحسب من تقدّم الدروس المحفوظ في هذا الجهاز
PUB = r"""(function(){function pub(){try{
var us=[U1,U2,U3,U4],tot=0,sum=0,done=0,certs=[],bd=[],nm=["الأولى","الثانية","الثالثة","الرابعة"];
us.forEach(function(u,i){var rows=u.filter(function(r){return r[3]&&!L[r[3]].deck}),ok=true;
 rows.forEach(function(r){var c=L[r[3]],p=0;
  if(c.quiz){var s=null;try{s=JSON.parse(localStorage.getItem(c.key))}catch(e){}p=s&&s.best!=null?Math.min(1,s.best/c.quiz):0}
  else p=c.req.length?prog(r[3])/c.req.length:0;
  var fin=c.quiz?p>=.6:p>=1;if(fin&&window.MM10)fin=MM10.fin(r[3]);tot++;sum+=Math.min(1,p);if(!fin)ok=false;else bd.push({i:"✅",t:r[1]})});
 if(rows.length&&ok){done++;certs.push({t:"إتمام الوحدة "+nm[i]+" — رياضيات العاشر",d:""})}});
localStorage.setItem("sahaba-ach:math/10",JSON.stringify({pct:tot?Math.round(sum/tot*100):0,units:{done:done,total:4},certs:certs,badges:bd,extra:(window.MM10&&MM10.fx()?["📒 أخطاء صحّحتها: "+MM10.fx()]:[]),updated:new Date().toISOString()}))}catch(e){}}
pub();var _r=window.render;if(typeof _r==="function")window.render=function(){_r.apply(this,arguments);pub()};addEventListener("pageshow",pub)})();"""
# هيا نصحّح أخطاءنا: دفتر أخطائي (shared/mistakes_math10.js مضمَّن قبل ملخّص الإنجازات ليقفل الوسام ما دام دفتر الدرس غير فارغ)
MM_JS = (_R / 'shared' / 'mistakes_math10.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
MM_REC = (_R / 'shared' / 'mistakes_math10_rec.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
reg += '<script>' + MM_JS + '</script>'
reg += '<script>' + PUB + '</script>'
# دُرّة: المحفظة والمتجر المشتركان (مضمَّنان لتعمل الصفحة وحدها بلا إنترنت)
durra = (HERE.parent.parent / 'shared' / 'durra.js').read_text(encoding='utf-8')
reg += ('<script>' + durra.replace('</script', '<\\/script') + '</script><script>Durra.init({dir:"math/10",frames:".logo",vars:function(t){var v=t.v;return {"--bg":v.bg,"--tx":v.ink,"--bd":v.bd,"--card":v.card};}});'
        'document.addEventListener("DOMContentLoaded",function(){var h=document.querySelector(".hero");if(h){var c=Durra.chip();c.style.cssText+=";position:absolute;top:10px;left:10px";h.style.position="relative";h.appendChild(c)}})</script>')
# حكمة اليوم الخاصّة بالرياضيات (shared/wisdom.js مضمَّن) تظهر تحت الشعار
wis = (HERE.parent.parent / 'shared' / 'wisdom.js').read_text(encoding='utf-8')
reg += ('<script>document.addEventListener("DOMContentLoaded",function(){var h=document.querySelector(".hero"),w=SahabaWisdom.today("math");'
        'if(h&&w){var d=document.createElement("div");d.style.cssText="margin:12px 14px;padding:14px;border-radius:18px;background:#fff;border:1px solid #e9dfc8;text-align:center;line-height:1.9";'
        'd.innerHTML=\'<small style="color:#4b7a5f">💡 حكمة اليوم</small><p style="margin:6px 0;font-size:1.05rem">\'+w[0]+\'</p><small style="color:#4b7a5f">— \'+w[1]+\'</small>\';h.insertAdjacentElement("afterend",d)}})</script>')
# غلاف المادة + جولة كينيكس (مشتركان في shared/): الصورتان تُنسخان إلى «نشر» لتعملا بلا إنترنت
intro = (HERE.parent.parent / 'shared' / 'intro.js').read_text(encoding='utf-8')
STEPS = [
    {"t": "أهلاً بك، أنا كينيكس", "x": "أهلاً بك يا {name}! أنا مرشدك في بوابة الصحابة التعليمية، وهذا تطبيق رياضيات الصف العاشر. سأعرّفك عليه في دقيقة، وبعدها أبقى معك في كل درس حتى تتفوّق بإذن الله.", "s": None, "i": 1},
    {"t": "📘 رياضيات الصف العاشر", "x": "تطبيق دروس الرياضيات لمدرسة التابعين الشرعية (أ) بإشراف المعلّم الفاضل أ. محمد فارس هاشم، وهو جزءٌ من بوابة الصحابة التعليمية التي تجمع موادّك كلّها في مكانٍ واحد.", "s": ".hero"},
    {"t": "🧩 أربع وحدات", "x": "الدروس مرتّبةٌ في أربع وحدات: الاقترانات، ثم الأسس واللوغاريتمات والارتباط والعدّ، ثم المثلثات، ثم الإنشاءات الهندسية. ابدأ من الأولى وتدرّج.", "s": ".unit.u1"},
    {"t": "📖 الدروس", "x": "اضغط على أي درسٍ لتفتحه: شرحٌ تفاعلي، ثم أمثلة وتمارين تحلّها بنفسك. الشريط الأخضر يريك مقدار ما أنجزته من الدرس.", "s": "#u1 .ls"},
    {"t": "✎ ورقة العمل والاختبار الذاتي", "x": "في آخر الوحدة ورقة عملٍ واختبارٌ ذاتي تقيس بهما فهمك، ويُحفظ أفضل نتيجةٍ لك. الخطأ ليس فشلاً، بل درسٌ يقرّبك من النجاح.", "s": "#u1 .ls:last-child"},
    {"t": "📶 بلا إنترنت", "x": "بعد أول فتحٍ مع الإنترنت تعمل الدروس بلا إنترنت، ويُحفظ تقدّمك على هذا الجهاز. وللعودة من أي درسٍ إلى هذه الصفحة اضغط زرّ 🏠 أو زرّ الرجوع.", "s": ".note"},
    {"t": "جاهز للانطلاق؟ 🚀", "x": "المذاكرة اليومية القليلة أفضل من الكثيرة المتقطّعة. ابدأ بدرسٍ واحد اليوم، وأنا معك في كل خطوة. وإذا أردت أن أعيد لك الجولة فستجد زرّها أسفل هذه الصفحة. بالتوفيق دائماً! ✨", "s": None},
]
CFG = ('<script>(function(){var o={id:"math10",kinex:"kinex.jpg",steps:' + json.dumps(STEPS, ensure_ascii=False)
       + ',ready:function(){var h=document.getElementById("hub");return h&&!h.hidden}};'
       + '(function(){var a=document.createElement("a");a.href="../../../index.html";a.textContent="🏠 الرجوع للبوابة";a.setAttribute("aria-label","الرجوع إلى بوابة الصحابة التعليمية");a.style.cssText="position:absolute;top:10px;right:10px;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:#123C46;color:#fff;text-decoration:none;font-weight:700;font-size:13px;box-shadow:0 3px 10px rgba(0,0,0,.25);z-index:5";function m(){var h=document.querySelector(".hero");if(h&&!h.querySelector("a[href$=\'index.html\']")){h.style.position="relative";h.appendChild(a)}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",m);else m()})();'
       + '(window.SahabaWisdom?SahabaWisdom.gate("math",function(){SahabaIntro.run(o)}):SahabaIntro.run(o));document.addEventListener("DOMContentLoaded",function(){SahabaIntro.replay(o,document.querySelector(".note"))});'
       + 'if(document.readyState!=="loading")SahabaIntro.replay(o,document.querySelector(".note"))})()</script>')
UPD_SW = '''
/* إشعار التحديث وهو مغلق (أندرويد/كروم لتطبيقٍ مثبَّت على الشاشة الرئيسية): فحصٌ دوريّ لنسخة الصفحة */
const UPD='upd-math10';
self.addEventListener('periodicsync',e=>{if(e.tag==='check-update')e.waitUntil(checkUpdate())});
async function checkUpdate(){try{const r=await fetch('./index.html',{cache:'no-store'});const sig=[r.headers.get('etag'),r.headers.get('last-modified'),r.headers.get('content-length')].join('|');
const c=await caches.open(UPD),old=await c.match('sig'),was=old?await old.text():null;await c.put('sig',new Response(sig));
if(was&&was!==sig)await self.registration.showNotification('تحديث جديد · الرياضيات',{body:'صدرت نسخة جديدة من التطبيق. افتحه لتحصل على آخر التعديلات.',icon:'./icon-192.png',tag:'app-update',dir:'rtl',lang:'ar'})}catch(e){}}
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
'''
# ألعاب المحطات (مركز الألعاب العائم 🎮): البيانات hub_games.js تُنسخ إلى «نشر» والمحرّك والمركز من shared/
EXTRA = ",'./hub_games.js','../../../shared/games.js','../../../shared/games_hub.js'" if GAMES else ''
# التحديات 🏆 (shared/challenges*.js): زرّ عائم + تحدَّ نفسك + سباق الأصدقاء؛ البنك من tools/challenges/make_math10_bank.js
EXTRA += ",'../../../shared/challenges_config.js','../../../shared/challenges_math10.js','../../../shared/challenges.js'"
reg += '<script src="../../../shared/challenges_config.js"></script><script src="../../../shared/challenges_math10.js"></script><script src="../../../shared/challenges.js" defer></script>'
if GAMES:
    reg += '<script src="hub_games.js" defer></script><script src="../../../shared/games.js" defer></script><script src="../../../shared/games_hub.js" defer></script>'
# مؤثرات الصوت (shared/sfx10.js مضمَّنة): «تك» تلقائي عند اللمس؛ ودالة sfx القديمة في صفحات الدروس والاختبارات تُحوَّل إلى النغمات الموحَّدة
# (ok→صواب، bad→خطأ، star→تشجيع، fan→فانفار+قصاصات، click/nav→لا شيء لأن «تك» تلقائي) فيُسمع صوتٌ واحد لكلّ حدث ولا يُطلق شيء عند فتح الصفحة.
SFX_JS = (_R / 'shared' / 'sfx10.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
SFX_BASE = '<script>window.__SFX_ON=true;</script><script>' + SFX_JS + '</script>'
SFX_MAP = ('<script>(function(){if(!window.Sfx)return;var M={ok:"good",bad:"bad",star:"ok",fan:"win"};'
           'window.sfx=function(k){try{if(typeof ST!=="undefined"&&ST&&ST.mute)return;var f=M[k];if(f)Sfx[f]()}catch(e){}}})()</script>')
reg += SFX_BASE
assert '</head>' in src and '</body>' in src
# الدروس (1.5 م.ب) في ملفٍ مستقلّ يُحمَّل بعد ظهور الرئيسية، فتفتح الصفحة فوراً
k0 = src.index('<script>window.LESSONS=')
k1 = src.index('</script>', k0)
lessons_js = src[k0 + len('<script>'):k1]
_L0 = 'window.LESSONS='
_lj = lessons_js[len(_L0):].rstrip().rstrip(';')
_LD = json.loads(_lj)
# قسم كلّ ورقة عمل ← الدرس الذي يُسجَّل خطؤه في دفتره («_g» = تحدّيات مختلطة بلا أثر على الأوسمة)
WS_SEC = {'ws1': ['trans', 'sign', 'pw', 'abs', 'flr', '_g'], 'ws3': ['ang', 'trig', 'tgr', 'tid', '_g'], 'ws4': ['c41', 'tri', 'cong', 'shr', 'ins']}
for _k, _v in _LD.items():
    _i = _v.rindex('</body>')
    _rec = ''
    if 'function finish(' in _v or 'const TK=' in _v or 'function att(' in _v:   # اختبار وحدة / ورقة عمل / نشاط: يسجّل الأخطاء في دفتر أخطائي
        _rec = '<script>window.__MM_LID=' + json.dumps(_k) + ';' + ('window.__MM_SEC=' + json.dumps(WS_SEC[_k]) + ';' if _k in WS_SEC else '') + MM_REC + '</script>'
    _LD[_k] = _v[:_i] + SFX_BASE + (SFX_MAP if 'function sfx' in _v else '') + _rec + _v[_i:]
lessons_js = _L0 + json.dumps(_LD, ensure_ascii=False).replace('<', '\\u003c') + ';\n'
src = src[:k0] + '<script src="lessons.js" defer></script>' + src[k1 + len('</script>'):]
assert src.count('function openL(id){') == 1
src = src.replace('function openL(id){', 'function openL(id){if(!window.LESSONS){setTimeout(()=>openL(id),120);return}', 1)
html = src.replace('</head>', head + '</head>', 1)
i = html.rindex('</body>')
html = html[:i] + reg + html[i:]
j = html.index('<body>') + len('<body>')   # الغلاف أوّلاً كي لا تُرى الصفحة قبله
html = html[:j] + '<script>' + wis.replace('</script', '<\\/script') + '</script><script>' + intro.replace('</script', '<\\/script') + '</script>' + CFG + html[j:]

OUT.mkdir(exist_ok=True)
(OUT / 'index.html').write_text(html, encoding='utf-8')
(OUT / 'lessons.js').write_text(lessons_js, encoding='utf-8')
if GAMES:
    (OUT / 'hub_games.js').write_text('window.HUB_GAMES=' + (_R / 'tools' / 'content_game' / 'math10.json').read_text(encoding='utf-8').strip() + ';\n' + (((_R / 'tools' / 'content_game' / 'hubdone' / 'math10.js').read_text(encoding='utf-8') + '\n') if (_R / 'tools' / 'content_game' / 'hubdone' / 'math10.js').exists() else ''), encoding='utf-8')
(OUT / 'manifest.json').write_text(json.dumps({
    'name': 'رياضيات الصف العاشر — مدرسة التابعين الشرعية (أ)', 'short_name': 'رياضيات العاشر',
    'lang': 'ar', 'dir': 'rtl', 'start_url': './index.html', 'scope': './', 'display': 'standalone',
    'background_color': '#FAF6EB', 'theme_color': '#FAF6EB',
    'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any maskable'},
              {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]},
    ensure_ascii=False, indent=2), encoding='utf-8')
(OUT / 'sw.js').write_text(f"""const V='math10-{ver}',FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./cover.webp','./kinex.jpg','./lessons.js'{EXTRA}];
self.addEventListener('install',e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('math10-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))}});
// من الذاكرة أولاً (يعمل بلا إنترنت)، وتُحدَّث النسخة في الخلفية كلّما وُجد اتصال
const own=(q,o)=>caches.open(V).then(c=>c.match(q,o)); // ذاكرة هذا التطبيق وحدها: caches.match العامّة تبحث في ذواكر كل المواد فتعيد نسخاً قديمة من shared/
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET'||e.request.cache==='no-store')return;
e.respondWith(own(e.request,{{ignoreSearch:true}}).then(hit=>{{const net=fetch(e.request).then(r=>{{if(r&&r.ok)caches.open(V).then(c=>c.put(e.request,r.clone()));return r}}).catch(()=>hit);
return hit||net||own('./index.html')}}))}});
""" + UPD_SW, encoding='utf-8')
shutil.copyfile(HERE.parent.parent / 'shared' / 'covers' / 'math.webp', OUT / 'cover.webp')
shutil.copyfile(HERE.parent.parent / 'shared' / 'kinex.jpg', OUT / 'kinex.jpg')
logo = HERE / 'شعار-المدرسة.jpg'
for n in (192, 512):
    if not shutil.which('sips'):  # خادم النشر (لينكس) بلا sips: تبقى الأيقونات المحفوظة في «نشر»
        assert (OUT / f'icon-{n}.png').is_file(), f'icon-{n}.png مفقودة ولا sips لتوليدها'
        continue
    subprocess.run(['sips', '-s', 'format', 'png', '-z', str(n), str(n), str(logo), '--out', str(OUT / f'icon-{n}.png')], check=True, capture_output=True)
print('✔ نشر/:', ', '.join(sorted(p.name for p in OUT.iterdir())), f'— الإصدار {ver}')
