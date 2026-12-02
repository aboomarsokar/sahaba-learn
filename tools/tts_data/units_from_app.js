/* يستخرج النصوص العربية التي ستُرسَل إلى محرّك الصوت من التطبيق المبنيّ نفسه (لتطبيقات القالب المشترك للصفوف ٧–٩ التي تختلف بنية ملفات محتواها):
   يفتح كل درسٍ وكل بطاقاته (قبل كشف الفراغات/خلايا الجداول وبعده) ويجمع ما يعيده TTS.collect (الجملة الكاملة إن وُجدت whole وإلا كل نصٍّ منفصل)،
   ثم أسئلة اختبار كل درس (المستويات الثلاثة) وأسئلة اختبار كل وحدة (السؤال + الخيارات كما يقرؤها TTS.optSegs).
   الناتج: tools/tts_data/units-<app>.json بصيغة {"app":…, "units":[…]} (نصوص فريدة بعد norm()، تحوي حرفاً عربياً، بلا HTML).
   الاستعمال: node tools/tts_data/units_from_app.js [math7 math8 math9 sci7 sci8 sci9] (يتطلّب playwright). */
const path=require('path'),fs=require('fs');
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..','..');
const APPS={math7:'math/7',math8:'math/8',math9:'math/9',sci7:'science/7',sci8:'science/8',sci9:'science/9'};
const args=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const MOCK=`(()=>{class U{constructor(t){this.text=t}};window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'a',lang:'ar-SA',localService:true}],addEventListener(){},speak(u){setTimeout(()=>u.onend&&u.onend(),1)},cancel(){}}})})()`;
const ARABIC=/[؀-ۿ]/;
function norm(s){return String(s).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim()}
(async()=>{const b=await chromium.launch();
 for(const app of (args.length?args:Object.keys(APPS))){
  const ctx=await b.newContext({viewport:{width:390,height:800}});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
  await p.addInitScript(MOCK);
  await p.addInitScript(()=>{try{for(const k of ['math','science','math5','math6','math7','math8','math9','science5','science6','science7','science8','science9'])sessionStorage.setItem('sw-gate:'+k,'1'),sessionStorage.setItem('sahaba-cover:'+k,'1'),localStorage.setItem('kx-tour:'+k,'1');localStorage.setItem('sahaba-portal-profile',JSON.stringify({first:'تجربة',father:'أ',family:'ب'}))}catch(e){}});
  await p.goto('file://'+ROOT+'/'+APPS[app]+'/index.html');await p.waitForTimeout(700);
  const dims=await p.evaluate(()=>SCI.units.map(u=>u.lessons.length));
  const set=new Map();const add=a=>a.forEach(t=>{t=norm(String(t).replace(/\u0001/g,' '));if(t&&ARABIC.test(t)&&!set.has(t))set.set(t,1)});
  let cards=0,qs=0;
  /* ملاحظة: كل الدوال التالية تُنفَّذ داخل الصفحة وتُرجع نصوصاً */
  const GRAB=`(()=>{const card=document.querySelector('#deck .dc');if(!card||!card.querySelector('.ttsrow'))return [];const out=[];
    const g=()=>TTS.collect(card).forEach(s=>{if(s.whole)out.push(s.whole);else s.parts.forEach(x=>{if(typeof x=='string')out.push(x)})});
    g();card.querySelectorAll('.cl').forEach(c=>c.click());card.querySelectorAll('.tbs').forEach(c=>c.click());card.querySelectorAll('td.mk').forEach(c=>c.classList.add('rv'));
    /* بعد الكشف: الفقرات تُقرأ كاملةً */
    const card2=document.querySelector('#deck .dc');TTS.collect(card2).forEach(s=>{if(s.whole)out.push(s.whole);else s.parts.forEach(x=>{if(typeof x=='string')out.push(x)})});
    return out})()`;
  const QZ=`(()=>{const out=[];for(let i=0;i<120;i++){const q=document.querySelector('.q');if(!q)break;const ops=[].slice.call(document.querySelectorAll('#ops .op'));
    TTS.optSegs(q,ops).forEach(s=>s.parts.forEach(x=>{if(typeof x=='string')out.push(x)}));if(!ops.length)break;ops[0].click();const nx=document.querySelector('#nx');if(!nx)break;nx.click()}return out})()`;
  const LAST=`(()=>{for(let i=0;i<60;i++){const nx=document.querySelector('#nx2');if(!nx||getComputedStyle(nx).display=='none')break;nx.click()}return [].slice.call(document.querySelectorAll('#deck .lv')).length})()`;
  const NEXT=`(()=>{const nx=document.querySelector('#nx2');if(!nx||getComputedStyle(nx).display=='none')return false;nx.click();return true})()`;
  for(let u=0;u<dims.length;u++){
   for(let l=0;l<dims[u];l++){
    await p.evaluate(([u,l])=>{location.hash='#lesson/'+u+'/'+l},[u,l]);await p.waitForTimeout(110);
    for(let i=0;i<60;i++){cards++;add(await p.evaluate(GRAB));if(!(await p.evaluate(NEXT)))break}
    const nlv=await p.evaluate(()=>document.querySelectorAll('#deck .lv').length);
    for(let lv=0;lv<nlv;lv++){
     await p.evaluate(([u,l])=>{location.hash='#lesson/'+u+'/'+l},[u,l]);await p.waitForTimeout(110);await p.evaluate(LAST);
     const ok=await p.evaluate(k=>{const b=document.querySelector('#deck .lv[data-l="'+k+'"]');if(!b)return false;b.click();return true},lv);if(!ok)continue;
     await p.waitForTimeout(40);const r=await p.evaluate(QZ);qs+=r.length;add(r)}
   }
   await p.evaluate(u=>{location.hash='#unit/'+u},u);await p.waitForTimeout(110);
   const has=await p.evaluate(()=>{const b=document.querySelector('#uqb');if(!b)return false;b.click();return true});
   if(has){await p.waitForTimeout(40);const r=await p.evaluate(QZ);qs+=r.length;add(r)}
  }
  const units=[...set.keys()];
  const bad=units.filter(t=>/<\/?[a-zA-Z!]|&[a-z#0-9]+;|\u0001/.test(t));   /* وسوم HTML أو كيانات (لا علامات < > الرياضية) */
  fs.writeFileSync(path.join(__dirname,`units-${app}.json`),'{\n"app": '+JSON.stringify(app)+',\n"units": [\n'+units.map(u=>JSON.stringify(u)).join(',\n')+'\n]\n}',{encoding:'utf8'});
  console.log(`${app}: ${dims.reduce((a,x)=>a+x,0)} درساً، ${cards} بطاقة، ${units.length} نصاً فريداً، ${Math.round(units.reduce((a,x)=>a+x.length,0)/1000)} ألف حرف`+(bad.length?`، ⚠ ${bad.length} نصاً يحوي HTML`:'')+(errs.length?`، ⚠ أخطاء console: ${errs.slice(0,3).join(' | ')}`:''));
  await ctx.close()}
 await b.close()})()
