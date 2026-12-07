const {chromium}=require('playwright');const http=require('http'),fs=require('fs');
// mock supabase
const R={};const ps=[];
function st(c){const r=R[c];if(!r)return null;return {app:r.app,mode:r.mode,seed:r.seed,n:r.n,status:r.status,players:r.players.map(p=>({slot:p.slot,name:p.name,score:r.ans.filter(a=>a.slot==p.slot&&a.ok).length,done:r.ans.filter(a=>a.slot==p.slot).length,ms:r.ans.filter(a=>a.slot==p.slot&&a.ok).reduce((s,a)=>s+a.ms,0)})),answers:r.ans.map(a=>({q:a.q,slot:a.slot,ok:a.ok}))};}
const fns={ch_create:a=>{const c='ABCDE';R[c]={app:a.p_app,mode:a.p_mode,seed:a.p_seed,n:a.p_n,status:'waiting',host:a.p_token,players:[{slot:1,token:a.p_token,name:a.p_name}],ans:[]};return c},
ch_join:a=>{const r=R[a.p_code.toUpperCase()];if(!r)return {err:'notfound'};let p=r.players.find(x=>x.token==a.p_token);if(!p){p={slot:r.players.length+1,token:a.p_token,name:a.p_name};r.players.push(p)}return {ok:true,slot:p.slot}},
ch_start:a=>{R[a.p_code].status='playing';return true},
ch_answer:a=>{const r=R[a.p_code];const p=r.players.find(x=>x.token==a.p_token);if(r.ans.find(x=>x.q==a.p_q&&x.slot==p.slot))return'dup';if(r.mode=='race'&&a.p_ok&&r.ans.find(x=>x.q==a.p_q&&x.ok)){r.ans.push({q:a.p_q,slot:p.slot,ok:false,ms:a.p_ms});return'late'}r.ans.push({q:a.p_q,slot:p.slot,ok:a.p_ok,ms:a.p_ms});return a.p_ok?'won':'wrong'},
ch_state:a=>st(a.p_code)};
(async()=>{
const srv=http.createServer((q,s)=>{if(q.url.startsWith('/rest/v1/rpc/')){let b='';q.on('data',d=>b+=d);q.on('end',()=>{const f=q.url.split('/').pop();s.setHeader('content-type','application/json');s.setHeader('access-control-allow-origin','*');s.end(JSON.stringify(fns[f](JSON.parse(b))))});return}
if(q.method=='OPTIONS'){s.writeHead(204,{'access-control-allow-origin':'*','access-control-allow-headers':'*'});return s.end()}
s.setHeader('content-type','text/html;charset=utf-8');s.end(`<!doctype html><meta charset=utf-8><body><h1>app</h1><script>window.CH_CFG={url:'http://localhost:8799',key:'k'};window.CH_ADAPTER={app:'t/1',questions(seed,n){const r=CH.rng(seed);return Array.from({length:n},(_,i)=>({q:'سؤال '+i,o:['أ','ب','ج','د'],a:i%4}))}}</script><script src="/shared/challenges.js"></script>`)});
srv.listen(8799);
// serve challenges.js
srv.removeAllListeners('request');
srv.on('request',(q,s)=>{
 s.setHeader('access-control-allow-origin','*');s.setHeader('access-control-allow-headers','*');
 if(q.method=='OPTIONS'){s.writeHead(204);return s.end()}
 if(q.url.startsWith('/rest/v1/rpc/')){let b='';q.on('data',d=>b+=d);q.on('end',()=>{s.setHeader('content-type','application/json');s.end(JSON.stringify(fns[q.url.split('/').pop()](JSON.parse(b))))});return}
 if(q.url.startsWith('/shared/')){s.setHeader('content-type','text/javascript');return s.end(fs.readFileSync('/home/user/sahaba-learn'+q.url))}
 s.setHeader('content-type','text/html;charset=utf-8');s.end(`<!doctype html><meta charset=utf-8><body><h1>app</h1><script>window.CH_CFG={url:'http://localhost:8799',key:'k'};window.CH_ADAPTER={app:'t/1',questions(seed,n){return Array.from({length:n},(_,i)=>({q:'سؤال '+i,o:['أ','ب','ج','د'],a:i%4}))}}</script><script src="/shared/challenges.js"></script>`)});
const b=await chromium.launch();const errs=[];
const mk=async(name)=>{const c=await b.newContext({viewport:{width:390,height:800}});const p=await c.newPage();p.on('pageerror',e=>console.log('PAGEERR',name,e.message));await c.addInitScript(n=>localStorage.setItem('sahaba-portal-profile',JSON.stringify({first:n})),name);await p.goto('http://localhost:8799/');await p.waitForTimeout(900);return p};
const A=await mk('أحمد');A.on('console',m=>console.log('console',m.text()));A.on('requestfailed',r=>console.log('reqfail',r.url(),r.failure().errorText));A.on('response',r=>console.log('resp',r.status(),r.url()));const _x=0;const _B0=null;const _u=0;void _x;const B=await mk('سارة');
await A.click('.ch-fab');await A.click('button:has-text("تحدَّ صديقاً")');await A.click('button:has-text("سباق")');console.log(await A.evaluate(()=>document.querySelectorAll('.ch-btn').length));await A.waitForTimeout(2500);console.log((await A.innerText('.ch-w')).slice(0,300));await A.waitForSelector('.ch-code');
const code=await A.textContent('.ch-code');console.log('code',code);
await B.click('.ch-fab');await B.click('button:has-text("تحدَّ صديقاً")');await B.fill('.ch-in',code);await B.click('button.ch-btn:has-text("انضم")');
await A.waitForSelector('button:has-text("ابدأ التحدي")',{timeout:5000}).catch(()=>{});
await A.waitForTimeout(2500);console.log('A:',(await A.innerText('.ch-w')).replace(/\n/g,'|'));console.log('B:',(await B.innerText('.ch-w')).replace(/\n/g,'|'));await A.click('text=ابدأ التحدي');await A.waitForTimeout(1500);
// race: A answers correct first for every q; B answers wrong sometimes
for(let q=0;q<10;q++){
  const first=q%2?B:A, second=q%2?A:B;
  const sel=`.ch-o >> nth=${q%4}`;
  await first.waitForSelector('.ch-q:has-text("سؤال '+q+'")',{timeout:8000});
  await first.click(sel);await first.waitForTimeout(300);
  await second.waitForSelector('.ch-q:has-text("سؤال '+(q+1)+'")',{timeout:6000}).catch(()=>{});
  if(q==9) break;
}
await A.waitForSelector('text=النتيجة',{timeout:8000});
console.log('A result:',(await A.innerText('.ch-card')).replace(/\n/g,' | '));
await A.screenshot({path:'/tmp/claude-0/cht/a.png'});
// self
await A.click('text=القائمة');await A.click('button:has-text("تحدَّ نفسك")');await A.click('button:has-text("الأذكى")');
for(let i=0;i<10;i++){await A.waitForSelector('.ch-o');await A.click('.ch-o >> nth='+(i%4));await A.waitForTimeout(1000)}
await A.waitForSelector('text=النتيجة');console.log('self',(await A.innerText('.ch-card')).replace(/\n/g,' | '));
console.log('errors',errs);await b.close();srv.close();process.exit(0)})();
