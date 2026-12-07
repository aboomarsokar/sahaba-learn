const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT='/home/user/sahaba-learn';const L=require(ROOT+'/tools/qa/lib.js');
const R={};
const st=c=>{const r=R[c];if(!r)return null;return {app:r.app,mode:r.mode,seed:r.seed,n:r.n,status:r.status,players:r.players.map(p=>({slot:p.slot,name:p.name,score:r.ans.filter(a=>a.slot==p.slot&&a.ok).length,done:r.ans.filter(a=>a.slot==p.slot).length,ms:0})),answers:r.ans.map(a=>({q:a.q,slot:a.slot,ok:a.ok}))}};
const fns={ch_create:a=>{const c='ABCDE';R[c]={app:a.p_app,mode:a.p_mode,seed:a.p_seed,n:a.p_n,status:'waiting',players:[{slot:1,token:a.p_token,name:a.p_name}],ans:[]};return c},
ch_join:a=>{const r=R[a.p_code.toUpperCase()];if(!r)return{err:'notfound'};let p=r.players.find(x=>x.token==a.p_token);if(!p){p={slot:r.players.length+1,token:a.p_token,name:a.p_name};r.players.push(p)}return{ok:true,slot:p.slot}},
ch_start:a=>{R[a.p_code].status='playing';return true},
ch_answer:a=>{const r=R[a.p_code];const p=r.players.find(x=>x.token==a.p_token);if(r.ans.find(x=>x.q==a.p_q&&x.slot==p.slot))return'dup';if(r.mode=='race'&&a.p_ok&&r.ans.find(x=>x.q==a.p_q&&x.ok)){r.ans.push({q:a.p_q,slot:p.slot,ok:false});return'late'}r.ans.push({q:a.p_q,slot:p.slot,ok:a.p_ok});return a.p_ok?'won':'wrong'},
ch_state:a=>st(a.p_code)};
const MIME={'.html':'text/html;charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,s)=>{s.setHeader('access-control-allow-origin','*');s.setHeader('access-control-allow-headers','*');
 if(q.method=='OPTIONS'){s.writeHead(204);return s.end()}
 if(q.url.startsWith('/rest/v1/rpc/')){let b='';q.on('data',d=>b+=d);q.on('end',()=>{s.setHeader('content-type','application/json');s.end(JSON.stringify(fns[q.url.split('/').pop()](JSON.parse(b))))});return}
 let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(ROOT,u);
 fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.setHeader('content-type',MIME[path.extname(f)]||'application/octet-stream');s.end(d)})});
(async()=>{await new Promise(r=>srv.listen(8801,r));
const app=process.argv[2],url='http://localhost:8801/'+process.argv[3];
const b=await chromium.launch();
const mk=async(name,live)=>{const c=await b.newContext({viewport:{width:390,height:800},serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>console.log('PAGEERR',name,e.message));
 await c.addInitScript(L.initScript(app));await c.addInitScript(n=>{localStorage.setItem('sahaba-portal-profile',JSON.stringify({first:n}))},name);
 if(live)await c.addInitScript(()=>{window.CH_CFG={url:'http://localhost:8801',key:'k'};Object.defineProperty(window,'CH_CFG',{value:{url:'http://localhost:8801',key:'k'},writable:false})});
 await p.goto(url);await p.waitForTimeout(2500);await L.passGate(p);await p.waitForTimeout(500);return p};
const A=await mk('أحمد',true),B=await mk('سارة',true);
console.log('fab',await A.isVisible('.ch-fab'));
await A.screenshot({path:'/tmp/claude-0/cht/'+app.replace('/','_')+'.png'});
console.log('adapter',await A.evaluate(()=>{const q=CH_ADAPTER.questions(7,5);const q2=CH_ADAPTER.questions(7,5);return JSON.stringify([CH_ADAPTER.app,JSON.stringify(q)==JSON.stringify(q2),q.map(x=>x.o.length+':'+x.a),q[0]])}));
await A.click('.ch-fab');await A.click('button:has-text("تحدَّ نفسك")');await A.click('button:has-text("الأذكى")');
for(let i=0;i<10;i++){await A.waitForSelector('.ch-o');await A.click('.ch-o >> nth=0');await A.waitForTimeout(900)}
await A.waitForSelector('text=النتيجة');console.log('self',(await A.innerText('.ch-card')).replace(/\n/g,' | '));
await A.click('text=القائمة');await A.click('button:has-text("تحدَّ صديقاً")');await A.click('button:has-text("الأذكى")');await A.waitForSelector('.ch-code');const code=await A.textContent('.ch-code');
await B.click('.ch-fab');await B.click('button:has-text("تحدَّ صديقاً")');await B.fill('.ch-in',code);await B.click('button.ch-btn:has-text("انضم")');
await A.waitForSelector('button:has-text("ابدأ التحدي"):not([disabled])',{timeout:8000});await A.click('text=ابدأ التحدي');
for(const P of [A,B])for(let i=0;i<10;i++){await P.waitForSelector('.ch-o',{timeout:8000});await P.click('.ch-o >> nth=1');await P.waitForTimeout(800)}
await A.waitForSelector('text=النتيجة',{timeout:10000});console.log('race result',(await A.innerText('.ch-w')).replace(/\n/g,' | ').slice(0,200));
await b.close();srv.close();process.exit(0)})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
