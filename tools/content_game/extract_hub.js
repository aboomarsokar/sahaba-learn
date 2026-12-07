// يستخرج وحدات ودروس تطبيقٍ (إسلامية) كنصّ: node extract_hub.js islamic/10  ← JSON [{title, lessons:[{t,e:[أسطر]}]}]
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.resolve(__dirname,'../..',process.argv[2]);const ctx={console};ctx.window=ctx;vm.createContext(ctx);
function run(f){try{vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f})}catch(e){}}
const fam=process.argv[2].split('/')[0];
function strs(o,out){if(typeof o=='string'){if(o.trim())out.push(o.trim())}else if(Array.isArray(o))o.forEach(x=>strs(x,out));else if(o&&typeof o=='object')Object.keys(o).forEach(k=>{if(!['k','id','why','pairs'].includes(k)||k=='why')strs(o[k],out)})}
if(fam=='islamic'){
 run(dir+'/data/curriculum.js');fs.readdirSync(dir+'/data').filter(f=>/^u\d+\.js$/.test(f)).sort((a,b)=>+a.slice(1,-3)-+b.slice(1,-3)).forEach(f=>run(dir+'/data/'+f));
 const W=ctx.window,L=W.ISL_LESSONS||{},res=[];
 W.ISL.terms.forEach(t=>t.units.forEach(u=>{const ls=u.lessons.filter(l=>L[l.id]).map(l=>{const e=[];strs((L[l.id].learn||[]),e);return {t:l.t,e}});if(ls.length)res.push({title:u.t,lessons:ls})}));
 console.log(JSON.stringify(res));
}
if(fam=='arabic'){
 for(const f of ['dict.js','quiz.js','act.js','wisdom.js','curriculum.js'])run(dir+'/data/'+f);
 const A=ctx.ARA||ctx.window.ARA,C=ctx.CONTENT||{},res=[];
 A.semesters.forEach(sem=>{const ls=sem.units.map(u=>{const e=[];u.items.forEach(i=>{strs([i.t,i.x,i.rule],e)});Object.keys(C).filter(k=>k.startsWith(u.id+'|')).forEach(k=>{e.push(k.split('|')[1]);strs([C[k].x,C[k].rule],e)});return {t:u.n,e}});res.push({title:sem.name,lessons:ls})});
 console.log(JSON.stringify(res));
}
if(fam=='english'){
 const html=fs.readFileSync(dir+'/index.html','utf8');for(const m of html.matchAll(/<script src="(data\/[^"]+)"/g))run(dir+'/'+m[1]);
 const U=ctx.window.LEXORA_DATA.units,res=[];
 Object.keys(U).sort((a,b)=>+a-+b).forEach(k=>{const u=U[k];const ls=(u.lessons||[]).map(l=>{const e=[];(l.vocab||[]).forEach(v=>e.push(v.en+' = '+v.ar+(v.ex?' ('+v.ex+')':'')));strs([l.reading&&l.reading.text||l.reading&&l.reading.p||'',(l.rules||[]).map(r=>[r.title,r.explain||r.rule||r.body,r.examples])],e);return {t:l.titleAr||l.title,en:l.title,e}}).filter(l=>l.e.length);if(ls.length)res.push({title:u.title,lessons:ls})});
 console.log(JSON.stringify(res));
}
