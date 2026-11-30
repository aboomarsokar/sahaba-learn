/* ===== درس الخلية التفاعلي v2 (محرّك مدفوع بالإعدادات) =====
   عجلة الاختيار ← صورة الخلية بأجزاء قابلة للضغط ← تأمّل ١٠ ث ← أربعة تبويبات تتدرّج ← اختبار ٥ أسئلة، وشاشة «الفرق بينهم».
   الإعدادات في window.CELLCFG (tools/content_cell/cell-<صف>.js)، ومخطّطها في tools/content_cell/SCHEMA.md. */
(function(){
var C=window.CELLCFG;if(!C)return;
var NS="http://www.w3.org/2000/svg";
var CSS='.clx{display:grid;gap:10px;transition:opacity .22s,transform .22s}.clx.cl-out{opacity:0;transform:translateY(-10px)}.clx.cl-enter{animation:clin .42s both}'
+'@keyframes clin{from{opacity:0;transform:translateY(16px)}}'
+'.clx h4{margin:0;color:#0a5230;font-size:1.05rem}.clx h5{margin:0;color:#0a5230;font-size:1rem}.clx .cl-hint{color:#6b6b6b;font-size:.9rem;margin:0;line-height:1.7}'
+'.cl-top{display:flex;align-items:center;gap:8px;justify-content:space-between}.cl-back{flex:0 0 auto;border:0;border-radius:12px;padding:7px 12px;background:#fff8e1;color:#4e2a00;font:800 .88rem inherit;box-shadow:inset 0 0 0 2px #ffe082;cursor:pointer}'
/* العجلة */
+'.cl-pick{text-align:center;color:#2e7d32;font-weight:800;font-size:1.05rem}.cl-wheel{width:100%;max-width:420px;margin:0 auto;display:block;overflow:visible;filter:drop-shadow(0 10px 18px rgba(10,82,48,.18))}'
+'.cl-sec{cursor:pointer;outline:none;transition:filter .2s,transform .2s;transform-box:fill-box;transform-origin:center;animation:clsec .55s both}.cl-sec:hover,.cl-sec:focus-visible{filter:brightness(1.08)}.cl-sec:active{transform:scale(.97)}'
+'@keyframes clsec{from{opacity:0;transform:scale(.85)}}.cl-wheel text{font-family:inherit;pointer-events:none}'
/* الصورة ونقاط اللمس */
+'.cl-fig{position:relative;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 0 0 2px #e9dfc8}.cl-fig img{display:block;width:100%;height:auto}'
+'.cl-hs{position:absolute;transform:translate(-50%,-50%);border:0;border-radius:50%;width:28px;height:28px;padding:0;background:rgba(255,255,255,.55);color:#fff;font:900 .95rem inherit;box-shadow:0 0 0 3px #ffc107,0 3px 10px rgba(0,0,0,.35);cursor:pointer;animation:clp 1.8s infinite}.cl-hs::before{content:"";position:absolute;inset:-8px}'
+'.cl-hs.dn{background:#00a152;box-shadow:0 0 0 3px #fff,0 3px 10px rgba(0,0,0,.35)}.cl-hs.on{background:#ffc107;box-shadow:0 0 0 4px #00a152,0 0 0 10px rgba(0,161,82,.28);animation:none;z-index:2}'
+'@keyframes clp{50%{box-shadow:0 0 0 2px #ffc107,0 0 0 9px rgba(255,193,7,.3)}}'
+'.cl-chips{display:flex;flex-wrap:wrap;gap:6px}.cl-chips button{border:0;border-radius:12px;padding:8px 12px;font:800 .92rem inherit;background:#fff;color:#0a5230;box-shadow:inset 0 0 0 2px #e9dfc8;cursor:pointer}.cl-chips button.dn{box-shadow:inset 0 0 0 2px #00a152;background:#e8f5e9}.cl-chips button.on{background:#fff8e1;box-shadow:inset 0 0 0 3px #ffc107}'
/* لوحة التأمّل */
+'.cl-pan{display:grid;gap:10px;justify-items:center;text-align:center;padding:12px;border-radius:18px;background:#fffdf5;box-shadow:inset 0 0 0 2px #ffe082;animation:clin .4s both}'
+'.cl-pan img,.cl-thumb img{width:100%;max-height:300px;object-fit:contain;border-radius:14px;background:#fff;box-shadow:0 0 0 2px #e9dfc8;cursor:zoom-in}'
+'.cl-ring{position:relative;width:74px;height:74px}.cl-ring svg{width:100%;height:100%;transform:rotate(-90deg)}.cl-ring b{position:absolute;inset:0;display:grid;place-items:center;font:900 1.55rem inherit;color:#0a5230}.cl-ring.ok b{color:#00a152}'
+'.cl-big{border:0;border-radius:22px;padding:16px 26px;max-width:100%;background:linear-gradient(135deg,#00a152 0%,#43b36a 55%,#ffc107 130%);color:#fff;font:900 1.2rem inherit;cursor:pointer;box-shadow:0 6px 0 #007a3d,0 10px 22px rgba(0,161,82,.35);text-shadow:0 1px 2px rgba(0,0,0,.25);animation:clpop .55s both,clglow 2.2s 1s infinite}.cl-big:active{transform:translateY(3px);box-shadow:0 3px 0 #007a3d}.cl-big[disabled]{background:#cfcfcf;box-shadow:none;animation:none;text-shadow:none;cursor:default}'
+'@keyframes clpop{0%{opacity:0;transform:scale(.7)}70%{transform:scale(1.07)}100%{opacity:1;transform:none}}@keyframes clglow{50%{box-shadow:0 6px 0 #007a3d,0 10px 30px rgba(255,193,7,.75)}}'
+'.cl-go{border:0;border-radius:14px;padding:11px 18px;background:#00a152;color:#fff;font:800 1rem inherit;cursor:pointer;box-shadow:0 4px 0 #007a3d}.cl-go[disabled]{background:#cfcfcf;box-shadow:none;cursor:default}'
/* التبويبات */
+'.cl-thumb{display:grid}.cl-thumb img{max-height:150px}'
+'.cl-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cl-tab{border:0;border-radius:14px;padding:11px 6px;background:#fff;box-shadow:inset 0 0 0 2px #e9dfc8;color:#0a5230;font:800 .93rem inherit;cursor:pointer;display:grid;gap:2px;justify-items:center;transition:background .2s,box-shadow .2s}.cl-tab small{font-weight:700;color:#8a8a8a;font-size:.75rem}.cl-tab.dn{box-shadow:inset 0 0 0 2px #00a152;background:#e8f5e9}.cl-tab[aria-selected=true]{box-shadow:inset 0 0 0 3px #ffc107;background:#fff8e1}.cl-tab[aria-selected=true].dn{box-shadow:inset 0 0 0 3px #00a152}'
+'.cl-tp{min-height:120px;display:grid;gap:8px;align-content:start}'
+'.cl-pts{display:grid;gap:8px;margin:0;padding:0;list-style:none}.cl-pts li{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:#fffdf5;box-shadow:inset 0 0 0 2px #ffe082;color:#3b2a00;line-height:1.8;animation:cli .55s both}.cl-pts li.old{animation:none}.cl-pts li b{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#ffc107;color:#4e2a00;display:grid;place-items:center;font-size:.85rem}'
+'@keyframes cli{from{opacity:0;transform:translateY(12px)}}.cl-prog{height:8px;border-radius:99px;background:#e9dfc8;overflow:hidden}.cl-prog i{display:block;height:100%;background:#00a152;transition:width .3s}'
/* الاختبار */
+'.cl-q{font-weight:800;color:#0a5230;line-height:1.8;margin:6px 0 0}.cl-op{display:block;width:100%;text-align:right;border:0;border-radius:12px;padding:10px 12px;margin:6px 0;background:#fff;box-shadow:inset 0 0 0 2px #e9dfc8;font:700 .95rem inherit;color:#222;cursor:pointer}.cl-op.ok{background:#e5f6ec;box-shadow:inset 0 0 0 2px #00a152}.cl-op.bad{background:#fdecea;box-shadow:inset 0 0 0 2px #e53935}'
+'.cl-fb{padding:9px 12px;border-radius:12px;background:#fff8e1;box-shadow:inset 0 0 0 2px #ffe082;color:#4e2a00;line-height:1.7;animation:cli .4s both}.cl-fb.good{background:#e5f6ec;box-shadow:inset 0 0 0 2px #00a152;color:#0a5230}'
+'.cl-stars{font-size:2rem;text-align:center;letter-spacing:6px}'
/* المقارنة */
+'.cl-tbl{width:100%;border-collapse:separate;border-spacing:0;border-radius:14px;overflow:hidden;box-shadow:0 0 0 2px #e9dfc8;background:#fff;font-size:.88rem}.cl-tbl th{background:#e8f5e9;color:#0a5230;padding:9px 4px;font-weight:800}.cl-tbl td{padding:9px 4px;text-align:center;border-top:1px solid #f0e8d2;animation:cli .5s both}.cl-tbl td:first-child{text-align:right;font-weight:800;color:#0a5230;padding-inline:8px}'
+'.cl-y{color:#00a152;font-weight:900;font-size:1.1rem}.cl-n{color:#e53935;font-weight:900;font-size:1.1rem}'
+'@media (prefers-reduced-motion:reduce){.clx,.clx *{animation:none!important;transition:none!important}.cl-sec:active{transform:none}}';
var TABS=[["funcs","🎯","الوظيفة"],["comp","🧩","التكوين"],["place","📍","المكان"],["sum","⭐","خلاصة هذا العنصر"]];
var still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
var KINDS=C.kinds,PARTS=C.parts;
function sv(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function imgEl(key,alt){var i=document.createElement("img"),f=window.SCI.imgs&&window.SCI.imgs[key];if(f){i.src="images/"+f+".webp"}i.alt=alt||"";i.loading="lazy";i.decoding="async";return i}
function zoom(img){img.onclick=function(){var z=wEl("div","w3z"),i2=document.createElement("img");i2.src=img.src;i2.alt=img.alt;z.appendChild(i2);z.onclick=function(){z.remove()};document.body.appendChild(z)}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* رسوم أيقونات العجلة (خطوط بيضاء داخل دائرة شفّافة) */
function icon(g,name,col){
 var A={fill:"none",stroke:col||"#fff","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round"};
 if(name=="animal"){sv("circle",A+"",g);sv("circle",Object.assign({r:9,cx:0,cy:0},A),g);sv("circle",{cx:2.5,cy:-2.5,r:2.8,fill:col||"#fff"},g);sv("circle",{cx:-3.5,cy:3.5,r:1.9,fill:col||"#fff"},g)}
 else if(name=="plant"){sv("path",Object.assign({d:"M-9 7C-9-6 0-10 9-9C10 0 5 9-9 7Z"},A),g);sv("path",Object.assign({d:"M-9 7L3-3"},A),g)}
 else if(name=="bact"){var r=sv("g",{transform:"rotate(-35)"},g);sv("rect",Object.assign({x:-10,y:-5,width:20,height:10,rx:5},A),r);sv("path",Object.assign({d:"M-10 0C-14 -3-15 3-19 0"},A),r);sv("circle",{cx:-2,cy:0,r:1.6,fill:col||"#fff"},r);sv("circle",{cx:4,cy:0,r:1.6,fill:col||"#fff"},r)}
 else if(name=="diff"){sv("path",Object.assign({d:"M-8 8L8-8M0-8H8V0"},A),g)}
 else{sv("circle",Object.assign({r:13,cx:0,cy:0},A),g);sv("circle",{cx:3,cy:-3,r:3.4,fill:col||"#fff"},g);sv("circle",{cx:-4,cy:4,r:2.3,fill:col||"#fff"},g)}}
function pol(cx,cy,r,deg){var a=deg*Math.PI/180;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]}
function secPath(cx,cy,R,r,a0,a1){var p0=pol(cx,cy,R,a0),p1=pol(cx,cy,R,a1),q1=pol(cx,cy,r,a1),q0=pol(cx,cy,r,a0),big=(a1-a0)>180?1:0;
 return"M"+p0+"A"+R+" "+R+" 0 "+big+" 1 "+p1+"L"+q1+"A"+r+" "+r+" 0 "+big+" 0 "+q0+"Z"}
WG.celllab=function(box,done){
 if(!document.getElementById("cl-css")){var st=document.createElement("style");st.id="cl-css";st.textContent=CSS;document.head.appendChild(st)}
 var R=wEl("div","clx");box.appendChild(R);
 var prog={};try{prog=JSON.parse(localStorage.getItem(C.store)||"{}")}catch(e){}
 var fin=0,K=null,P=null,busy=0,tm=null,seen={},need=C.need||3;
 function save(){try{localStorage.setItem(C.store,JSON.stringify(prog))}catch(e){}}
 function kd(id){for(var i=0;i<KINDS.length;i++)if(KINDS[i].id==id)return KINDS[i]}
 function cnt(k){return k.parts.filter(function(p){return prog[k.id+"|"+p]}).length}
 function total(){var n=0;KINDS.forEach(function(k){n+=cnt(k)});return n}
 function allParts(){var n=0;KINDS.forEach(function(k){n+=k.parts.length});return n}
 function stop(){if(tm){clearTimeout(tm);clearInterval(tm);tm=null}}
 function top(title,backTxt,backFn){var t=wEl("div","cl-top"),h=wEl("h4",null,title),b=wEl("button","cl-back",backTxt);b.onclick=backFn;t.appendChild(h);if(!(KINDS.length==1&&!C.diff&&backTxt=="◂ الخلايا"))t.appendChild(b);return t}
 function lead(){var r=R.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)window.scrollTo({top:window.scrollY+r.top-70,behavior:still?"auto":"smooth"})}
 /* انتقال ناعم بين الشاشات: تلاشٍ وانزلاق للخارج ثم ظهور الجديد */
 function go(fn){if(busy)return;stop();
  if(still){fn();lead();return}
  busy=1;R.classList.add("cl-out");
  setTimeout(function(){R.classList.remove("cl-out");fn();R.classList.add("cl-enter");lead();setTimeout(function(){R.classList.remove("cl-enter");busy=0},430)},220)}
 /* ---- العجلة ---- */
 function wheel(){if(KINDS.length==1&&!C.diff){kind(KINDS[0].id);return}   /* نوعٌ واحد بلا مقارنة (علوم ٦): بلا عجلة */
  K=null;P=null;stop();R.innerHTML="";
  R.appendChild(wEl("div","cl-pick","اختر من أين تبدأ ↓"));
  var secs=KINDS.map(function(k){return{id:k.id,ar:k.ar,sub:k.sub,color:k.color,icon:k.icon,n:cnt(k),t:k.parts.length,kind:1}});
  if(C.diff&&KINDS.length>1)secs.push({id:"diff",ar:C.diff.ar,sub:C.diff.sub,color:C.diff.color,icon:C.diff.icon,n:prog["diff|seen"]?1:0,t:1});
  var N=secs.length,S=400,c=S/2,Ro=188,Ri=70,gap=N>1?3.2:0;
  var s=sv("svg",{viewBox:"0 0 "+S+" "+S,"class":"cl-wheel",role:"group","aria-label":"اختر نوع الخلية"}),defs=sv("defs",{},s);
  var lg=sv("linearGradient",{id:"clg",x1:0,y1:0,x2:0,y2:1},defs);sv("stop",{offset:0,"stop-color":"#fff","stop-opacity":.28},lg);sv("stop",{offset:1,"stop-color":"#000","stop-opacity":.12},lg);
  var rg=sv("radialGradient",{id:"clc"},defs);sv("stop",{offset:0,"stop-color":"#fff"},rg);sv("stop",{offset:1,"stop-color":"#e9f6ee"},rg);
  sv("circle",{cx:c,cy:c,r:Ro+8,fill:"none",stroke:"#8bc34a","stroke-opacity":.55,"stroke-width":2,"stroke-dasharray":"2 7","stroke-linecap":"round"},s);
  secs.forEach(function(d,i){
   var mid=-90+i*360/N,half=180/N-gap/2,g=sv("g",{"class":"cl-sec",role:"button",tabindex:0,"aria-label":d.ar+" — "+d.sub},s);g.style.animationDelay=(i*.08)+"s";
   sv("path",{d:secPath(c,c,Ro,Ri,mid-half,mid+half),fill:d.color,stroke:d.color,"stroke-width":9,"stroke-linejoin":"round"},g);
   sv("path",{d:secPath(c,c,Ro,Ri,mid-half,mid+half),fill:"url(#clg)",stroke:"url(#clg)","stroke-width":9,"stroke-linejoin":"round"},g);
   var p=pol(c,c,(Ro+Ri)/2+2,mid),ic=sv("g",{transform:"translate("+p[0]+" "+(p[1]-31)+")"},g);
   sv("circle",{r:19,fill:"rgba(255,255,255,.24)"},ic);icon(ic,d.icon);
   var t1=sv("text",{x:p[0],y:p[1]+6,"text-anchor":"middle",fill:"#fff","font-size":16.5,"font-weight":800},g);t1.textContent=d.ar;
   var sub=d.kind?(d.n?ar(d.n)+" / "+ar(d.t)+" أجزاء":d.sub):(d.n?"✓ تمّت المقارنة":d.sub);
   var t2=sv("text",{x:p[0],y:p[1]+25,"text-anchor":"middle",fill:"rgba(255,255,255,.92)","font-size":11.5,"font-weight":600},g);t2.textContent=sub;
   if(d.kind&&d.n==d.t){var bp=pol(c,c,Ro-16,mid-half+7),bd=sv("g",{transform:"translate("+bp[0]+" "+bp[1]+")"},g);sv("circle",{r:11,fill:"#fff"},bd);var tk=sv("text",{y:5,"text-anchor":"middle",fill:"#00a152","font-size":14,"font-weight":900},bd);tk.textContent="✓"}
   var act=function(){d.kind?kind(d.id):diff()};g.onclick=act;g.onkeydown=function(e){if(e.key=="Enter"||e.key==" "){e.preventDefault();act()}}});
  sv("circle",{cx:c,cy:c,r:Ri-6,fill:"url(#clc)",stroke:"#fff","stroke-width":4},s);
  var ci=sv("g",{transform:"translate("+c+" "+(c-24)+")"},s);icon(ci,"cell","#00a152");
  var ct=sv("text",{x:c,y:c+14,"text-anchor":"middle",fill:"#0a5230","font-size":25,"font-weight":900},s);ct.textContent="الخلية";
  var cs=sv("text",{x:c,y:c+35,"text-anchor":"middle",fill:"#4c8a68","font-size":12,"font-weight":700},s);cs.textContent="اختر قطاعاً";
  R.appendChild(s);
  R.appendChild(wEl("p","cl-hint","🎯 أنجزتَ "+ar(total())+" من "+ar(allParts())+" جزءاً. اختر الخلية، ثم اضغط أيّ جزء فيها لتتأمّله وتدرسه."))}
 /* ---- شاشة الخلية ---- */
 function kind(id,keepPart){K=id;P=null;var d=kd(id);stop();R.innerHTML="";R.appendChild(top(d.ar,"◂ الخلايا",function(){go(wheel)}));
  var fig=wEl("div","cl-fig"),im=imgEl(d.img,d.ar);fig.appendChild(im);zoom(im);var hsb={},chip={};
  d.parts.forEach(function(p){var h=d.hs&&d.hs[p];if(!h)return;var b=wEl("button","cl-hs"+(prog[id+"|"+p]?" dn":""),prog[id+"|"+p]?"✓":"");b.setAttribute("aria-label",PARTS[p].ar);b.style.left=h[0]+"%";b.style.top=h[1]+"%";b.onclick=function(e){e.stopPropagation();pick(p)};fig.appendChild(b);hsb[p]=b});
  R.appendChild(fig);
  R.appendChild(wEl("p","cl-hint","اضغط على أيّ جزء في الصورة (الدوائر المتوهّجة) أو على اسمه بالأسفل لتتأمّله وتدرسه."));
  var cc=wEl("div","cl-chips");d.parts.forEach(function(p){var b=wEl("button",prog[id+"|"+p]?"dn":"",(prog[id+"|"+p]?"✓ ":"")+PARTS[p].ar);b.onclick=function(){pick(p)};cc.appendChild(b);chip[p]=b});R.appendChild(cc);
  var slot=wEl("div");R.appendChild(slot);
  function pick(p){if(P==p)return;stop();P=p;
   Object.keys(hsb).forEach(function(q){hsb[q].classList[q==p?"add":"remove"]("on")});Object.keys(chip).forEach(function(q){chip[q].classList[q==p?"add":"remove"]("on")});
   panel(slot,p);setTimeout(function(){var r=slot.getBoundingClientRect();if(r.top>innerHeight*.45||r.bottom<80)window.scrollTo({top:window.scrollY+r.top-90,behavior:still?"auto":"smooth"})},60)}
  if(keepPart)pick(keepPart)}
 /* ---- لوحة التأمّل تحت صورة الخلية ---- */
 function panel(slot,p){var D=PARTS[p],key=K+"|"+p,pan=wEl("div","cl-pan");slot.innerHTML="";slot.appendChild(pan);
  pan.appendChild(wEl("h5",null,"تأمّل: "+D.ar));var im=imgEl(D.img,D.ar);zoom(im);pan.appendChild(im);
  var known=seen[key]||prog[key],CIRC=2*Math.PI*32;
  var ring=wEl("div","cl-ring"+(known?" ok":""),'<svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="32" fill="none" stroke="#e9dfc8" stroke-width="7"/><circle class="rr" cx="37" cy="37" r="32" fill="none" stroke="#00a152" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+CIRC+'" stroke-dashoffset="'+(known?0:CIRC)+'"/></svg><b>'+(known?"✓":ar(10))+"</b>");
  var hint=wEl("p","cl-hint",known?"تأمّلتَ هذا الجزء من قبل، يمكنك البدء مباشرةً.":"تأمّل شكل الجزء بتركيز... تأمّل ١٠ ثوانٍ ثم يظهر الزر.");
  pan.appendChild(ring);pan.appendChild(hint);
  var holder=wEl("div");pan.appendChild(holder);
  function ready(){seen[key]=1;ring.classList.add("ok");ring.lastChild.textContent="✓";hint.textContent="أحسنت! أنت جاهز.";
   var b=wEl("button","cl-big","هيا يا بطل لنتعلم 🚀");b.onclick=function(){go(function(){learn(p)})};holder.appendChild(b)}
  if(known){ready();return}
  var t0=Date.now(),rr=ring.querySelector(".rr"),num=ring.lastChild,last=10;
  tm=setInterval(function(){if(!pan.isConnected){stop();return}var e=Math.min(10,(Date.now()-t0)/1000),left=Math.ceil(10-e);
   rr.setAttribute("stroke-dashoffset",CIRC*(1-e/10));if(left!=last){last=left;if(left>0)num.textContent=ar(left)}
   if(e>=10){stop();ready()}},150)}
 /* ---- صفحة التعلّم: أربعة تبويبات ---- */
 function learn(p){P=p;var D=PARTS[p],d=kd(K),st={},cur=null,tok=0;R.innerHTML="";
  R.appendChild(top(D.ar,"◂ "+d.ar,function(){go(function(){kind(K,p)})}));
  var th=wEl("div","cl-thumb"),im=imgEl(D.img,D.ar);zoom(im);th.appendChild(im);R.appendChild(th);
  var bar=wEl("div","cl-tabs");bar.setAttribute("role","tablist");R.appendChild(bar);
  var tp=wEl("div","cl-tp");tp.setAttribute("role","tabpanel");R.appendChild(tp);
  var qh=wEl("div");R.appendChild(qh);
  var btn={};
  function nd(){return TABS.filter(function(t){return st[t[0]]>=D[t[0]].length}).length}
  function paintTab(t){var b=btn[t[0]],ok=st[t[0]]>=D[t[0]].length;b.className="cl-tab"+(ok?" dn":"");b.setAttribute("aria-selected",cur==t[0]?"true":"false");b.lastChild.textContent=ok?"✔ تمّ":(st[t[0]]?"أكمل ◂":"اضغط للبدء")}
  function quizBtn(){qh.innerHTML="";var all=nd()==TABS.length;
   if(all){var b=wEl("button","cl-big","اختبر نفسك 📝");b.onclick=function(){go(function(){quiz(p)})};qh.appendChild(b);qh.style.textAlign="center"}
   else{qh.appendChild(wEl("p","cl-hint","أنهِ التبويبات الأربعة ("+ar(nd())+" / "+ar(4)+") لتُفتح لك الأسئلة 🔒"))}}
  TABS.forEach(function(t){st[t[0]]=0;var b=wEl("button","cl-tab","<span>"+t[1]+" "+t[2]+"</span><small></small>");b.setAttribute("role","tab");b.onclick=function(){open(t)};bar.appendChild(b);btn[t[0]]=b;paintTab(t)});
  function open(t){stop();cur=t[0];tok++;var my=tok,arr=D[t[0]];TABS.forEach(paintTab);tp.innerHTML="";
   var ul=wEl("ul","cl-pts"),nx=wEl("button","cl-go","التالي ◂"),pb=wEl("div","cl-prog","<i></i>");tp.appendChild(ul);tp.appendChild(pb);tp.appendChild(nx);
   var shown=0;
   function add(old){if(my!=tok||!tp.isConnected)return;var li=wEl("li",old?"old":null,"<b>"+ar(shown+1)+"</b><span>"+arr[shown]+"</span>");ul.appendChild(li);shown++;st[t[0]]=Math.max(st[t[0]],shown);pb.firstChild.style.width=Math.round(shown/arr.length*100)+"%";paintTab(t);
    if(shown>=arr.length){nx.textContent="✔ فهمت";nx.onclick=function(){stop();var nxt=TABS.filter(function(x){return st[x[0]]<D[x[0]].length})[0];nxt?open(nxt):quizBtn()};quizBtn();if(nd()==TABS.length&&!still)lead()}else{nx.onclick=function(){stop();add();sched()}}}
   function sched(){stop();if(shown<arr.length)tm=setTimeout(function(){add();sched()},1200)}
   for(var i=0;i<st[t[0]];i++)add(1);   // ما ظهر سابقاً يعود فوراً
   if(shown<arr.length){add();sched()}}
  quizBtn()}
 /* ---- الاختبار (٥ أسئلة) ---- */
 function quiz(p){var D=PARTS[p],i=0,ok=0,qs=D.qs;stop();R.innerHTML="";R.appendChild(top(D.ar+" — اختبر نفسك","◂ رجوع",function(){go(function(){learn(p)})}));
  var body=wEl("div");body.style.display="grid";body.style.gap="6px";R.appendChild(body);
  function q(){var Q=qs[i],ord=Q.k=="tf"?Q.o.map(function(_,j){return j}):shuf(Q.o.map(function(_,j){return j}));
   body.innerHTML="";body.appendChild(wEl("div","cl-prog","<i style='width:"+Math.round(i/qs.length*100)+"%'></i>"));body.appendChild(wEl("p","cl-q",ar(i+1)+" / "+ar(qs.length)+"  —  "+Q.q));
   var fb=wEl("div"),locked=0;
   ord.forEach(function(j){var b=wEl("button","cl-op",Q.o[j]);b.onclick=function(){if(locked)return;locked=1;var good=j==Q.a;if(good)ok++;
    [].forEach.call(body.querySelectorAll(".cl-op"),function(x,k){var jj=ord[k];if(jj==Q.a)x.classList.add("ok");else if(jj==j)x.classList.add("bad")});
    fb.innerHTML="";fb.appendChild(wEl("div","cl-fb"+(good?" good":""),(good?"✅ أحسنت! ":"💡 الجواب الصحيح: «"+Q.o[Q.a]+"». ")+Q.x));
    var nb=wEl("button","cl-go",i+1<qs.length?"التالي ◂":"إنهاء");nb.style.marginTop="8px";nb.onclick=function(){i++;i<qs.length?q():end()};fb.appendChild(nb)};body.appendChild(b)});body.appendChild(fb)}
  function end(){prog[K+"|"+P]=1;save();body.innerHTML="";var st="";for(var s=0;s<qs.length;s++)st+=s<ok?"⭐":"☆";
   body.appendChild(wEl("div","cl-stars",st));body.appendChild(wEl("div","cl-fb good","🎉 أنهيتَ دراسة «"+D.ar+"»! إجاباتك الصحيحة: "+ar(ok)+" من "+ar(qs.length)));
   var b=wEl("button","cl-big","◂ العودة إلى "+kd(K).ar);b.style.justifySelf="center";b.onclick=function(){go(function(){kind(K)});check()};body.appendChild(b);wBurst(box)}
  q()}
 /* ---- الفرق بينهم ---- */
 function diff(){K="diff";P=null;stop();var D=C.diff;R.innerHTML="";R.appendChild(top(D.ar,"◂ الخلايا",function(){go(wheel)}));
  R.appendChild(wEl("h5",null,D.title||"المقارنة"));
  var h="<thead><tr><th>الجزء</th>"+KINDS.map(function(k){return"<th>"+k.ar.replace("الخلية ","")+"</th>"}).join("")+"</tr></thead><tbody>";
  D.rows.forEach(function(r,i){h+="<tr><td style='animation-delay:"+(i*.12)+"s'>"+r[0]+"</td>"+r[1].map(function(v){return"<td style='animation-delay:"+(i*.12)+"s'>"+(v===1?"<span class='cl-y'>✓</span>":v===0?"<span class='cl-n'>✗</span>":v)+"</td>"}).join("")+"</tr>"});
  var t=wEl("table","cl-tbl",h+"</tbody>");R.appendChild(t);
  R.appendChild(wEl("h5",null,"أهمّ الفروق"));
  var ul=wEl("ul","cl-pts"),pb=wEl("div","cl-prog","<i></i>"),nx=wEl("button","cl-go","التالي ◂"),sh=0;R.appendChild(ul);R.appendChild(pb);R.appendChild(nx);
  function add(){var li=wEl("li",null,"<b>"+ar(sh+1)+"</b><span>"+D.facts[sh]+"</span>");ul.appendChild(li);sh++;pb.firstChild.style.width=Math.round(sh/D.facts.length*100)+"%";
   if(sh>=D.facts.length){stop();nx.textContent="✔ فهمت";nx.onclick=function(){prog["diff|seen"]=1;save();go(wheel)}}else nx.onclick=function(){stop();add();sched()}}
  function sched(){stop();if(sh<D.facts.length)tm=setTimeout(function(){add();sched()},1200)}
  nx.onclick=function(){stop();add();sched()};
  tm=setTimeout(function(){add();sched()},1500)}
 function check(){if(!fin&&total()>=need){fin=1;wBurst(box);done()}}
 wheel()};
})();
