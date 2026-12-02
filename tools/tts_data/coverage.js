/* تغطية التشكيل: يفتح كل دروس تطبيقات الابتدائي ويجمع ما سيُنطق (TTS.collect + ألعاب «تحقّق/صواب-خطأ») ويقارنه بـ tashkeel-<app>.json.
   الاستعمال: node tools/tts_data/coverage.js [math5 sci5 math6 sci6] [--list]  (يتطلّب playwright عبر NODE_PATH أو العام) */
const path=require('path'),fs=require('fs');
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..','..');
const APPS={math5:'math/5',sci5:'science/5',math6:'math/6',sci6:'science/6'};
const args=process.argv.slice(2),list=args.includes('--list'),sel=args.filter(a=>!a.startsWith('--'));
const MOCK=`(()=>{class U{constructor(t){this.text=t}};window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'a',lang:'ar-SA',localService:true}],addEventListener(){},speak(u){setTimeout(()=>u.onend&&u.onend(),1)},cancel(){}}})})()`;
(async()=>{const b=await chromium.launch();let all=0;
 for(const app of (sel.length?sel:Object.keys(APPS))){
  const f=path.join(__dirname,`tashkeel-${app}.json`);const map=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{};
  const ctx=await b.newContext({viewport:{width:390,height:800}});const p=await ctx.newPage();
  await p.addInitScript(MOCK);await p.addInitScript('window.TTSMAP='+JSON.stringify(map));
  await p.addInitScript(()=>{try{for(const k of ['math','science','math5','math6','science5','science6'])sessionStorage.setItem('sw-gate:'+k,'1'),sessionStorage.setItem('sahaba-cover:'+k,'1'),localStorage.setItem('kx-tour:'+k,'1')}catch(e){}});
  await p.goto('file://'+ROOT+'/'+APPS[app]+'/index.html');await p.waitForTimeout(700);
  const dims=await p.evaluate(()=>SCI.units.map(u=>u.lessons.length));
  const texts=new Map();let cards=0;
  for(let u=0;u<dims.length;u++)for(let l=0;l<dims[u];l++){
   await p.evaluate(([u,l])=>{location.hash='#lesson/'+u+'/'+l},[u,l]);await p.waitForTimeout(120);
   for(let i=0;i<40;i++){cards++;
    const got=await p.evaluate(()=>{const card=document.querySelector('#deck .dc');if(!card)return [];
     let segs=card.dataset.x?[]:TTS.collect(card);
     card.querySelectorAll('.chk').forEach(c=>{});/* chk داخل collect */
     const gm=card.querySelector('.gm');
     if(gm){const q=gm.querySelector('.gq,.tfq');if(q)segs=segs.concat([{parts:[q.textContent.replace('🔊','').trim()]}]);gm.querySelectorAll('.gmo,.tfa').forEach(o=>segs.push({parts:[o.cloneNode(true)&&(()=>{const c=o.cloneNode(true);c.querySelectorAll('small').forEach(s=>s.remove());return c.textContent.trim()})()]}))}
     return segs.map(s=>({parts:s.parts.filter(x=>typeof x=="string"),whole:s.whole||null,r:(s.parts.filter(x=>typeof x=="string")).map(t=>TTS.lookup(t).how),w:s.whole?TTS.lookup(s.whole).how:null}))});
    for(const s of got){if(s.whole&&s.w){s.parts.forEach(t=>texts.set(t,s.w));continue}s.parts.forEach((t,j)=>{if(t.length)texts.set(t,s.r[j]||null)})}
    const last=await p.evaluate(()=>getComputedStyle(document.querySelector('#nx2')).display=='none');if(last)break;
    await p.click('#nx2');await p.waitForTimeout(40)}}
  let ex=0,sl=0,no=[];texts.forEach((v,t)=>{if(v=='exact')ex++;else if(v=='slice')sl++;else no.push(t)});
  const tot=texts.size;console.log(`${app}: ${cards} بطاقة، ${tot} نصاً فريداً: مطابق ${ex}، مقطع ${sl}، ناقص ${no.length} (${tot?((ex+sl)*100/tot).toFixed(1):0}% تغطية) — ملف التشكيل: ${Object.keys(map).length} مدخلاً`);
  if(list||no.length<=15)no.slice(0,list?1e9:15).forEach(t=>console.log('   ✗',t));all+=no.length;await ctx.close()}
 await b.close()})()
