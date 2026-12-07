// اختبار آلي للمحاكيات: node tools/sims/test.js <physics|chemistry> [id]  — يحمّل shared/sims.js وملفّات المادة في صفحة فارغة ويفحص كلّ محاكاة:
// بلا أخطاء JS، الرسم يتغيّر بتحريك المنزلقات، القراءات تُحسب، ويحفظ لقطةً في المجلّد المؤقّت (SIMS_OUT أو /tmp).
const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs'),path=require('path');
const R=path.resolve(__dirname,'../..'),app=process.argv[2],only=process.argv[3],out=process.env.SIMS_OUT||'/tmp';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push('console: '+m.text())});
await p.setContent('<!doctype html><meta charset=utf-8><body dir=rtl style="margin:8px;background:#FAF6EB"><div id=h></div>');
await p.addScriptTag({path:R+'/shared/sims.js'});
for(const f of fs.readdirSync(R+'/tools/sims/'+app).filter(f=>f.endsWith('.js')).sort())await p.addScriptTag({content:fs.readFileSync(R+'/tools/sims/'+app+'/'+f,'utf8')}).catch(e=>errs.push(f+': '+e.message));
const ids=await p.evaluate(()=>Object.keys(SIMS.reg));let bad=0;
for(const id of ids){if(only&&id!=only)continue;const e0=errs.length;
 const r=await p.evaluate(async id=>{const S=SIMS.reg[id],h=document.getElementById('h');const m=SIMS.mount(h,id);const o={id,lesson:S.lesson,title:S.title,ctrl:(S.controls||[]).length,tasks:(S.tasks||[]).length,custom:!!S.custom};if(!m){o.err='mount فشل';return o}
  const cv=h.querySelector('canvas');const snap=()=>cv?cv.toDataURL().length+':'+cv.toDataURL().slice(-200):'';const a=snap();
  const ins=[...h.querySelectorAll('input[type=range]')];let changed=0;for(const i of ins){const v0=i.value;for(const v of [i.min,i.max]){i.value=v;i.dispatchEvent(new Event('input'));await new Promise(r=>setTimeout(r,30));if(snap()!==a)changed++}i.value=v0;i.dispatchEvent(new Event('input'))}
  [...h.querySelectorAll('input[type=checkbox]')].forEach(c=>{c.click()});[...h.querySelectorAll('.bt')].forEach(c=>c.click());
  await new Promise(r=>setTimeout(r,120));o.ro=[...h.querySelectorAll('.ro b')].map(x=>x.textContent);o.badRo=o.ro.filter(x=>/NaN|undefined|Infinity/.test(x)).length;o.drawChanges=changed;o.blank=cv?cv.toDataURL()===(()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;return c.toDataURL()})():false;o.tasksDone=h.querySelectorAll('.tk .ok').length;m.destroy();return o},id);
 const ok=!r.err&&!r.badRo&&!r.blank&&(r.custom||!r.ctrl||r.drawChanges>0)&&errs.length==e0;if(!ok)bad++;
 console.log((ok?'✔':'✘'),id,'|',r.lesson,'|',r.title,'| منزلقات',r.ctrl,'تغيّر الرسم',r.drawChanges,'مهام',r.tasks,r.err||'',r.badRo?'قراءات خاطئة '+r.ro.join(','):'',r.blank?'لوحة فارغة':'',errs.slice(e0).join(' ; '));
 await p.evaluate(id=>{SIMS.mount(document.getElementById('h'),id)},id);await p.screenshot({path:out+'/sim_'+app+'_'+id+'.png',fullPage:true});}
console.log(bad?('فشل '+bad):'كلّها سليمة','من',ids.length);await b.close();process.exit(bad?1:0)})()
