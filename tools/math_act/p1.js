/* أنشطة الرياضيات التفاعلية («جرّب بنفسك») — محاكيات عامة تأخذ بارامترات لكل صف. تُحقن في tools/pack8_app.html عند التوليد (انظر map.js).
   لا مكتبات خارجية: SVG وHTML فقط، Pointer Events، تحترم تقليل الحركة. تستعمل من القالب: ar وwEl وwBurst. */
(function(){
var MA=window.MA={},NS="http://www.w3.org/2000/svg",UID=0;
function el(t,c,h){return wEl(t,c,h)}
function S(t,a,p){var e=document.createElementNS(NS,t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function N(x,d){d=d==null?2:d;var s=(+x).toFixed(d);if(s.indexOf(".")>=0)s=s.replace(/\.?0+$/,"");if(s=="-0")s="0";return ar(s).replace(".","٫").replace("-","−")}
function fr(n,d){return '<span class="maf"><i>'+ar(n)+'</i><i>'+ar(d)+'</i></span>'}
function R(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a}
function sup(n){return String(n).replace(/\d/g,function(d){return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]})}
function red(n,d){var g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return [n,d]}
function rf(n,d){var r=red(n,d);return r[1]==1?N(r[0]):(r[0]<0?"−":"")+fr(Math.abs(r[0]),r[1])}
function pn(v){return v<0?"("+N(v)+")":N(v)}
function sgn(v,first){return v<0?(first?"−":" − ")+N(-v):(first?"":" + ")+N(v)}
function svgBox(box,w,h){var s=S("svg",{viewBox:"0 0 "+w+" "+h,"class":"mac"});box.appendChild(s);return s}
function info(box,h){var d=el("div","mab",h||"");box.appendChild(d);return d}
function noswipe(e){e.addEventListener("touchstart",function(ev){ev.stopPropagation()},{passive:true})}
function reduced(){try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}}
function arrowDefs(sv,col){var id="maar"+(++UID),d=S("defs",null,sv),m=S("marker",{id:id,viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto"},d);S("path",{d:"M0 0L10 5L0 10z",fill:col||"#ff6d00"},m);return "url(#"+id+")"}
function toXY(svg,ev){var p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;var q=p.matrixTransform(svg.getScreenCTM().inverse());return [q.x,q.y]}
function drag(svg,e,fn,end){e.style.touchAction="none";e.style.cursor="grab";noswipe(e);
 e.addEventListener("pointerdown",function(ev){ev.preventDefault();ev.stopPropagation();try{e.setPointerCapture(ev.pointerId)}catch(x){}
  function mv(v){var q=toXY(svg,v);fn(q[0],q[1])}
  function up(){e.removeEventListener("pointermove",mv);e.removeEventListener("pointerup",up);e.removeEventListener("pointercancel",up);if(end)end()}
  e.addEventListener("pointermove",mv);e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up);mv(ev)})}
function sl(box,label,min,max,step,val,unit,cb,fmt){var r=el("div","mas"),l=el("label",null,"<span>"+label+"</span><b></b>"),i=el("input"),o;i.type="range";i.min=min;i.max=max;i.step=step;i.value=val;noswipe(i);o=l.lastChild;
 function lab(){o.textContent=fmt?fmt(+i.value):N(i.value)+(unit?" "+unit:"")}
 function up(){lab();cb(+i.value)}i.oninput=up;r.appendChild(l);r.appendChild(i);box.appendChild(r);lab();
 return {el:i,get:function(){return +i.value},q:function(v){i.value=v;lab()},set:function(v){i.value=v;up()},rng:function(a,b){i.min=a;i.max=b;lab()},hide:function(h){r.style.display=h?"none":""}}}
function chips(box,label,items,cur,cb){var r=el("div","mach",label?"<span>"+label+"</span>":""),bs=[];items.forEach(function(it){var b=el("button",it[0]==cur?"on":"",it[1]);b.type="button";b.onclick=function(){bs.forEach(function(x){x.classList.remove("on")});b.classList.add("on");cb(it[0])};bs.push(b);r.appendChild(b)});box.appendChild(r);return {set:function(v){bs.forEach(function(b,i){b.classList.toggle("on",items[i][0]==v)})}}}
function btn(box,txt,cls,fn){var b=el("button","man"+(cls?" "+cls:""),txt);b.type="button";b.onclick=fn;box.appendChild(b);return b}
/* مهمّة: gen() تعيد نصّ (HTML) التحدّي، وchk() تعيد true عند تحقّقه. يكفي استدعاء t.check() بعد كلّ تغيير. */
function task(box,done,gen,chk){var m=el("div","mam",'<span>🎯</span><b></b>'),b=m.children[1],t={on:false,fin:false},nb=el("button",null,"🔄");nb.type="button";nb.title="تحدٍّ جديد";nb.setAttribute("aria-label","تحدٍّ جديد");m.appendChild(nb);box.appendChild(m);
 t.next=function(){var k=0;do{b.innerHTML=gen();k++}while(k<12&&chk());m.className="mam";t.on=true};
 t.check=function(){if(t.on&&chk()){t.on=false;m.className="mam ok";b.innerHTML="✅ أحسنت! "+b.innerHTML.replace(/^✅ أحسنت! /,"");wBurst(box);done()}};
 nb.onclick=function(){t.next();if(t.redraw)t.redraw()};t.next();return t}
function style(){if(document.getElementById("mastyle"))return;var s=document.createElement("style");s.id="mastyle";s.textContent=
".maw{display:block}.mai{background:#fff8dc;border:2px solid #ffc107;border-radius:14px;padding:8px 12px;margin:0 0 8px;font-weight:600;line-height:1.7;color:#0a5230}"+
".mac{width:100%;height:auto;display:block;direction:ltr;background:#fff;border-radius:16px;box-shadow:inset 0 0 0 2px #e9dfc8;user-select:none;-webkit-user-select:none}"+
".mab{text-align:center;font-weight:800;font-size:1.08rem;margin:8px 0;padding:8px 10px;border-radius:14px;background:#fff8dc;border:2px solid #ffc107;color:#0a5230;line-height:1.9}.mab b{color:#00793a}.mab small{display:block;font-size:.85rem;color:#4b7a5f;font-weight:600}.mab .bd{color:#d63c3c}"+
".mam{display:flex;align-items:center;gap:8px;background:#0a5230;color:#fff;border-radius:16px;padding:10px 12px;margin:8px 0;font-weight:700;line-height:1.7}.mam>b{flex:1}.mam button{border:0;border-radius:10px;background:#ffc107;color:#3e2b00;padding:6px 9px;font-size:1rem;cursor:pointer}.mam.ok{background:#00a152}"+
".mas{margin:8px 0}.mas label{display:flex;justify-content:space-between;font-weight:700;margin-bottom:2px}.mas label b{color:#00793a}.mas input{width:100%;height:30px;accent-color:#00a152}"+
".mach{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0}.mach>span{font-weight:700;min-width:100%}.mach button{flex:1;min-width:52px;border:0;border-radius:12px;padding:9px 6px;font:800 .98rem inherit;background:#fff;color:#0a5230;box-shadow:inset 0 0 0 2px #e9dfc8;cursor:pointer}.mach button.on{background:#00a152;color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.18)}"+
".man{display:block;width:100%;border:0;border-radius:14px;padding:10px;margin-top:8px;font:800 1rem inherit;color:#3e2b00;background:#ffc107;box-shadow:0 3px 0 #c79100;cursor:pointer}.man.g{background:#00a152;color:#fff;box-shadow:0 3px 0 #007a3d}.man[disabled]{opacity:.5}"+
".maf{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.25;margin:0 3px}.maf i{font-style:normal;padding:0 4px}.maf i:first-child{border-bottom:2px solid currentColor}"+
".masg{display:grid;gap:5px;margin:8px 0;direction:rtl}.masg button{border:0;border-radius:10px;padding:9px 0;font:800 1rem inherit;background:#fff;color:#0a5230;box-shadow:inset 0 0 0 2px #e9dfc8;cursor:pointer}.masg button.pr{background:#00a152;color:#fff}.masg button.bad{background:#fde9e9;box-shadow:inset 0 0 0 2px #d63c3c}.masg button.cx{opacity:.35;text-decoration:line-through}"+
".mach .chp,.chp{display:inline-block;min-width:34px;text-align:center;padding:3px 8px;margin:2px;border-radius:99px;background:#fff;box-shadow:inset 0 0 0 2px #e9dfc8;font-weight:700}.chp.c1{background:#ffc107;color:#3e2b00;box-shadow:none}.chp.c2{background:#00a152;color:#fff;box-shadow:none}"+
".mat{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:8px 0;direction:ltr}.mat button.nd{border:0;border-radius:99px;min-width:46px;padding:9px 12px;font:800 1.15rem inherit;background:#fff;color:#0a5230;box-shadow:inset 0 0 0 2px #e9dfc8}.mat button.nd.sel{background:#ffc107;color:#3e2b00;box-shadow:none}.mat button.nd.pr{background:#00a152;color:#fff;box-shadow:none}.mtn{display:flex;flex-direction:column;align-items:center;gap:6px}.mtc{display:flex;gap:10px}"+
".mcg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.mcg button{border:0;border-radius:12px;padding:11px 6px;font:800 1rem inherit;background:#fff;color:#0a5230;box-shadow:inset 0 0 0 2px #e9dfc8;cursor:pointer}.mcg button.ok{background:#00a152;color:#fff}.mcg button.no{background:#fde9e9;box-shadow:inset 0 0 0 2px #d63c3c;animation:wgshake .4s}"+
"@media (prefers-reduced-motion:reduce){.mcg button.no{animation:none}}";document.head.appendChild(s)}
MA.style=style;MA.N=N;

/* ---------- خطّ الأعداد: int (جمع/طرح صحيحة)، abs، frac (أعداد نسبية)، real (جذور وπ) ---------- */
MA.numline=function(box,done,P){var kd=P.kind,lo=P.lo,hi=P.hi,W=340,H=100,x0=22,x1=W-22,sv=svgBox(box,W,H),v=0,snap=P.snap||1,tg={},dens=P.dens||[2,3,4,5,6,8],den=2;
 function X(a){return x0+(a-lo)/(hi-lo)*(x1-x0)}
 var mk=arrowDefs(sv),base=S("g",null,sv),dyn=S("g",null,sv),pt,lab,dsp=info(box);
 function ticks(step,every,fmt){base.innerHTML="";S("line",{x1:x0-8,x2:x1+8,y1:62,y2:62,stroke:"#0a5230","stroke-width":3,"stroke-linecap":"round"},base);var i0=Math.ceil(lo/step-1e-9),i1=Math.floor(hi/step+1e-9);
  for(var i=i0;i<=i1;i++){var a=i*step,big=Math.abs(i%every)<1e-9;S("line",{x1:X(a),x2:X(a),y1:big?54:57,y2:big?70:67,stroke:a==0?"#d63c3c":"#0a5230","stroke-width":big?2.2:1.2},base);
   if(big){var t=S("text",{x:X(a),y:88,"text-anchor":"middle","font-size":11,"font-weight":700,fill:a==0?"#d63c3c":"#0a5230"},base);t.textContent=(fmt?fmt(a):N(a)).replace("−","-")}}}
 function setV(a){a=Math.round(a/snap)*snap;a=Math.max(lo,Math.min(hi,a));if(Math.abs(a)<1e-9)a=0;v=a;upd()}
 pt=S("g",null,dyn);S("circle",{r:20,fill:"transparent"},pt);var dot=S("circle",{r:9,fill:"#ffc107",stroke:"#0a5230","stroke-width":3},pt);lab=S("text",{y:30,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#0a5230"},dyn);
 var extra=S("g",null,sv);
 drag(sv,sv,function(x){setV(lo+(x-x0)/(x1-x0)*(hi-lo));fine&&fine.q(v)});sv.style.touchAction="none";
 var fine=null;if(kd=="real"||kd=="frac"){fine=sl(box,"اضبط بدقّة",lo,hi,kd=="frac"?1/den:0.01,0,"",function(a){setV(a)})}
 function upd(){pt.setAttribute("transform","translate("+X(v)+",62)");lab.setAttribute("x",X(v));lab.setAttribute("transform","translate(0,-38)");extra.innerHTML="";
  if(kd=="int"){var jump=tg.op=="+"?tg.b:-tg.b;S("circle",{cx:X(tg.a),cy:62,r:6,fill:"#2979ff"},extra);var mx=(X(tg.a)+X(tg.a+jump))/2;if(tg.show)S("path",{d:"M"+X(tg.a)+" 50Q"+mx+" 8 "+X(tg.a+jump)+" 50",fill:"none",stroke:"#ff6d00","stroke-width":3,"marker-end":mk},extra);
   lab.textContent=N(v);dsp.innerHTML=N(tg.a)+(tg.op=="+"?" + ":" − ")+pn(tg.b)+" = <b>"+(tg.show?N(tg.a+jump):"؟")+"</b><small>النقطة الآن عند "+N(v)+"</small>"}
  else if(kd=="abs"){var d=Math.abs(v);S("circle",{cx:X(-v),cy:62,r:6,fill:"#e0e0e0",stroke:"#9e9e9e"},extra);S("path",{d:"M"+X(0)+" 78V84H"+X(v)+"V78",fill:"none",stroke:"#00a152","stroke-width":2.5},extra);lab.textContent=N(v);
   dsp.innerHTML="|"+N(v)+"| = <b>"+N(d)+"</b><small>البعد عن الصفر "+N(d)+" وحدة — وللعدد المقابل "+N(-v)+" البعد نفسه</small>"}
  else if(kd=="frac"){lab.textContent="";var nn=Math.round(v*den);dsp.innerHTML=(nn<0?"−":"")+fr(Math.abs(nn),den)+" = <b>"+N(v,3)+"</b><small>كلّ وحدة مقسومة إلى "+ar(den)+" أجزاء متساوية</small>";lab.textContent=""}
  else{lab.textContent="";dsp.innerHTML="س = <b>"+N(v,2)+"</b>"+(tg.sq?"<small>س² = "+N(v*v,3)+"</small>":"")}
  T&&T.check()}
 var T=task(box,done,function(){
  if(kd=="int"){var a,b,op;do{a=R(-8,8);b=R(1,8)*(Math.random()<.5?-1:1);op=Math.random()<.5?"+":"−"}while(a+(op=="+"?b:-b)<lo||a+(op=="+"?b:-b)>hi);tg={a:a,b:b,op:op,t:a+(op=="+"?b:-b),show:false};v=a;return "ابدأ من "+N(a)+" ثم "+(op=="+"?"أضِف ":"اطرح ")+pn(b)+": اسحب النقطة إلى الناتج"}
  if(kd=="abs"){var k=R(1,Math.floor(hi)),neg=Math.random()<.5;tg={k:k,neg:neg};v=0;return "ضع النقطة على عددٍ قيمته المطلقة "+N(k)+" وهو "+(neg?"سالب":"موجب")}
  if(kd=="frac"){den=pick(dens);var nn;do{nn=R(-Math.floor(hi*den)+1,Math.floor(hi*den)-1)}while(!nn||nn%den==0);tg={t:nn/den,n:nn};snap=1/den;v=0;ticks(1/den,den,null);if(fine){fine.el.step=1/den}return "ضع النقطة على العدد النسبي "+(nn<0?"−":"")+fr(Math.abs(nn),den)}
  var it=pick(P.items);tg={t:it[1],sq:/√/.test(it[0]),l:it[0]};v=0;return "ضع النقطة على العدد "+it[0]+" تقريباً (إلى منزلتين عشريتين)"},
  function(){if(kd=="int"){if(Math.abs(v-tg.t)<1e-9){tg.show=true;upd2();return true}return false}
   if(kd=="abs")return Math.abs(Math.abs(v)-tg.k)<1e-9&&(v<0)==tg.neg;
   if(kd=="frac")return Math.abs(v-tg.t)<1e-6;
   return Math.abs(v-tg.t)<=.03});
 function upd2(){var jump=tg.op=="+"?tg.b:-tg.b;dsp.innerHTML=N(tg.a)+(tg.op=="+"?" + ":" − ")+pn(tg.b)+" = <b>"+N(tg.a+jump)+"</b><small>أحسنت — النقطة عند "+N(v)+"</small>";var mx=(X(tg.a)+X(tg.t))/2;S("path",{d:"M"+X(tg.a)+" 50Q"+mx+" 8 "+X(tg.t)+" 50",fill:"none",stroke:"#ff6d00","stroke-width":3,"marker-end":mk},extra)}
 if(kd=="int")ticks(1,hi-lo>16?2:1,null);else if(kd=="abs")ticks(1,hi-lo>16?2:1,null);else if(kd=="real")ticks(.5,2,null);
 T.redraw=function(){if(fine)fine.q(0);upd()};T.redraw()};

/* ---------- العدد غير النسبي: تكبير على √٢ ثم تصنيف ---------- */
MA.irr=function(box,done,P){var tgt=P.t||Math.SQRT2,nm=P.name||"√٢",W=340,sv=svgBox(box,W,90),lv=0,dsp=info(box),S0=["1","1.4","1.41","1.414","1.4142","1.41421"],dg=String(tgt).replace(".","");
 function dr(){sv.innerHTML="";var a=Math.floor(tgt*Math.pow(10,lv))/Math.pow(10,lv),b=a+Math.pow(10,-lv),X=function(z){return 20+(z-a)/(b-a)*300};S("line",{x1:12,x2:328,y1:50,y2:50,stroke:"#0a5230","stroke-width":3,"stroke-linecap":"round"},sv);
  for(var i=0;i<=10;i++){var z=a+(b-a)*i/10;S("line",{x1:X(z),x2:X(z),y1:42,y2:58,stroke:"#0a5230","stroke-width":i%5?1:2},sv)}
  var t1=S("text",{x:20,y:78,"text-anchor":"middle","font-size":11,"font-weight":700,fill:"#0a5230"},sv);t1.textContent=a.toFixed(lv).replace("-","");var t2=S("text",{x:320,y:78,"text-anchor":"middle","font-size":11,"font-weight":700,fill:"#0a5230"},sv);t2.textContent=b.toFixed(lv);
  S("circle",{cx:X(tgt),cy:50,r:7,fill:"#ffc107",stroke:"#d63c3c","stroke-width":3},sv);var q=S("text",{x:X(tgt),y:30,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#d63c3c"},sv);q.textContent=nm;
  dsp.innerHTML=nm+" ≈ <b>"+N(tgt,lv+1)+"…</b><small>كلّما كبّرنا ظهرت منزلةٌ جديدة، والأرقام لا تنتهي ولا تتكرّر بنمطٍ منتظم (مستوى التكبير "+ar(lv)+")</small>"}
 sl(box,"مستوى التكبير",0,5,1,0,"",function(a){lv=a;dr()});
 var bank=P.bank||[["√٢",1,"ناتج جذر عدد ليس مربعاً كاملاً: منزلته العشرية لا تنتهي ولا تتكرّر"],["٠٫٧٥",0,"عدد عشري منتهٍ = ٣/٤ (نسبي)"],["٣٫١٤",0,"عشري منتهٍ فهو نسبي (و π شيءٌ آخر)"],["π",1,"منزلاته لا تنتهي ولا تتكرّر"],["√٩",0,"= ٣ عدد صحيح فهو نسبي"],["٠٫٣٣٣…",0,"عشري دوري = ١/٣ (نسبي)"],["√٥",1,"٥ ليس مربعاً كاملاً"],["−√١٦",0,"= −٤ نسبي"],["√١٠",1,"١٠ ليس مربعاً كاملاً"],["٢٫٥",0,"= ٥/٢ نسبي"],["٠٫١٠١٠٠١٠٠٠١…",1,"نمطٌ متغيّر لا دوريّ، فهو غير نسبي"],["√٠٫٢٥",0,"= ٠٫٥ نسبي"]];
 var items=[],sel={},ok=false,fb;
 function newSet(){var irr=bank.filter(function(x){return x[1]}),rat=bank.filter(function(x){return !x[1]});irr.sort(function(){return Math.random()-.5});rat.sort(function(){return Math.random()-.5});items=irr.slice(0,3).concat(rat.slice(0,3)).sort(function(){return Math.random()-.5});sel={};ok=false}
 var cg=el("div","mcg");var mm=el("div","mam",'<span>🎯</span><b>اضغط على الأعداد <u>غير النسبية</u> فقط ثم «تحقّق»</b>');
 box.appendChild(mm);box.appendChild(cg);var ck=btn(box,"تحقّق ✔","g",function(){var good=true,m=[];items.forEach(function(it,i){var s1=!!sel[i];if(s1!=!!it[1]){good=false;m.push(it[0]+": "+it[2])}});if(good){mm.className="mam ok";mm.lastChild.textContent="✅ أحسنت! كلّ التصنيف صحيح";wBurst(box);done()}else{fb.innerHTML="راجع: "+m.join(" — ");fb.className="mab"}});fb=info(box);fb.style.display="";
 function paint(){cg.innerHTML="";items.forEach(function(it,i){var b=el("button",sel[i]?"ok":"",it[0]);b.type="button";b.onclick=function(){sel[i]=!sel[i];paint()};cg.appendChild(b)})}
 btn(box,"🔄 مجموعة جديدة","",function(){newSet();paint();fb.innerHTML=""});newSet();paint();fb.innerHTML=""};

/* ---------- ضرب الكسور (نموذج المساحة): frac / dec ---------- */
MA.mulgrid=function(box,done,P){var kd=P.kind,W=330,sv=svgBox(box,W,250),a=1,b=2,c=1,d=2,dsp=info(box),T,ready=0,sa,sb,sc,sd,sx,sy;
 function dr(){sv.innerHTML="";var cols=kd=="dec"?10:b,rows=kd=="dec"?10:d,cw=Math.min(220/cols,220/rows),gw=cw*cols,gh=cw*rows,gx=(W-gw)/2,gy=15;
  var n1=kd=="dec"?sx:a,n2=kd=="dec"?sy:c,d1=kd=="dec"?10:b,d2=kd=="dec"?10:d;
  for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){var A=i<n1*cols/d1,B=j<n2*rows/d2,f=A&&B?"#00a152":A?"#90caf9":B?"#ffe082":"#fff";S("rect",{x:gx+i*cw,y:gy+j*cw,width:cw,height:cw,fill:f,stroke:"#0a5230","stroke-width":.8},sv)}
  S("rect",{x:gx,y:gy,width:gw,height:gh,fill:"none",stroke:"#0a5230","stroke-width":2.5},sv);
  var l1=S("text",{x:gx+gw/2,y:gy+gh+18,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#1565c0"},sv);l1.textContent=kd=="dec"?N(sx/10):N(a)+"/"+N(b);
  var l2=S("text",{x:gx+gw+6,y:gy+gh/2,"font-size":13,"font-weight":800,fill:"#b28900"},sv);l2.textContent=kd=="dec"?N(sy/10):N(c)+"/"+N(d);
  if(kd=="dec"){dsp.innerHTML=N(sx/10)+" × "+N(sy/10)+" = <b>"+N(sx*sy/100,2)+"</b><small>المساحة الخضراء "+ar(sx*sy)+" مربّعاً صغيراً من ١٠٠ ← "+ar(sx*sy)+"/١٠٠</small>"}
  else{var r=red(a*c,b*d);dsp.innerHTML=fr(a,b)+" × "+fr(c,d)+" = "+fr(a*c,b*d)+(r[1]!=b*d?" = <b>"+fr(r[0],r[1])+"</b>":"")+"<small>المنطقة الخضراء "+ar(a*c)+" من "+ar(b*d)+" مربّعاً</small>"}
  if(ready)T.check()}
 function fixmax(){sa.rng(1,b);sc.rng(1,d);if(a>b){a=b;sa.q(a)}if(c>d){c=d;sc.q(c)}}
 if(kd=="dec"){sx=3;sy=4;sl(box,"العدد العشري الأول",1,9,1,3,"",function(x){sx=x;if(ready)dr()},function(v){return N(v/10)});sl(box,"العدد العشري الثاني",1,9,1,4,"",function(x){sy=x;if(ready)dr()},function(v){return N(v/10)})}
 else{sa=sl(box,"بسط الأول",1,2,1,1,"",function(x){a=x;if(ready)dr()});sb=sl(box,"مقام الأول",2,6,1,2,"",function(x){b=x;if(ready){fixmax();dr()}});sc=sl(box,"بسط الثاني",1,2,1,1,"",function(x){c=x;if(ready)dr()});sd=sl(box,"مقام الثاني",2,6,1,2,"",function(x){d=x;if(ready){fixmax();dr()}});fixmax()}
 T=task(box,done,function(){if(kd=="dec"){var x=R(2,9),y=R(2,9);P.tx=x*y;return "اضبط العددين العشريين ليكون حاصل ضربهما <b>"+N(x*y/100)+"</b>"}
  var bb=R(2,6),dd=R(2,6),aa=R(1,bb-1)||1,cc=R(1,dd-1)||1;var r=red(aa*cc,bb*dd);P.tn=r[0];P.td=r[1];return "اضبط الكسرين ليكون حاصل ضربهما "+fr(r[0],r[1])+" (بعد التبسيط)"},
  function(){if(kd=="dec")return sx*sy==P.tx;var r=red(a*c,b*d);return r[0]==P.tn&&r[1]==P.td});ready=1;dr()};
