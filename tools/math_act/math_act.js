/* أنشطة الرياضيات التفاعلية («جرّب بنفسك») — محاكيات عامة تأخذ بارامترات لكل صف. تُحقن في tools/pack8_app.html عند التوليد (انظر map.js).
   لا مكتبات خارجية: SVG وHTML فقط، Pointer Events، تحترم تقليل الحركة. تستعمل من القالب: ar وwEl وwBurst. */
(function(){
var MA=window.MA={},NS="http://www.w3.org/2000/svg",UID=0;
function el(t,c,h){return wEl(t,c,h)}
function S(t,a,p){var e=document.createElementNS(NS,t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function N(x,d){d=d==null?2:d;var s=(+x).toFixed(d);if(s.indexOf(".")>=0)s=s.replace(/\.?0+$/,"");if(s=="-0")s="0";s=ar(s).replace(".","٫");return s.charAt(0)=="-"?"\u2066−"+s.slice(1)+"\u2069":s}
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
function task(box,done,gen,chk){var m=el("div","mam",'<span>🎯</span><b></b>'),b=m.children[1],t={on:false,fin:false},nb=el("button",null,"🔄");nb.type="button";nb.title="تحدٍّ جديد";nb.setAttribute("aria-label","تحدٍّ جديد");m.appendChild(nb);var ia=box.querySelector(".mai");box.insertBefore(m,ia?ia.nextSibling:box.firstChild);
 t.next=function(){var k=0;do{b.innerHTML=gen();k++}while(k<12&&chk());m.className="mam";t.on=true};
 t.check=function(){if(t.on&&chk()){t.on=false;m.className="mam ok";b.innerHTML="✅ أحسنت! "+b.innerHTML.replace(/^✅ أحسنت! /,"");wBurst(box);done()}};
 nb.onclick=function(){t.next();if(t.redraw)t.redraw()};t.next();return t}
function style(){if(document.getElementById("mastyle"))return;var s=document.createElement("style");s.id="mastyle";s.textContent=
".maw{display:block}.mai{background:#fff8dc;border:2px solid #ffc107;border-radius:14px;padding:8px 12px;margin:0 0 8px;font-weight:600;line-height:1.7;color:#0a5230}"+
".mac{width:100%;height:auto;display:block;direction:ltr;background:#fff;border-radius:16px;box-shadow:inset 0 0 0 2px #e9dfc8;user-select:none;-webkit-user-select:none}"+
".mab{text-align:center;font-weight:800;font-size:1.08rem;margin:8px 0;padding:8px 10px;border-radius:14px;background:#fff8dc;border:2px solid #ffc107;color:#0a5230;line-height:1.9}.mab b{color:#00793a}.mab small{display:block;font-size:.85rem;color:#4b7a5f;font-weight:600}.mab .bd{color:#d63c3c}"+
".mam{display:flex;align-items:center;gap:8px;background:#0a5230;color:#fff;border-radius:16px;padding:10px 12px;margin:8px 0;font-weight:700;line-height:1.7}.mam>b{flex:1}.mam button{border:0;border-radius:10px;background:#ffc107;color:#3e2b00;padding:6px 9px;font-size:1rem;cursor:pointer}.mam.ok{background:#00a152}"+
".mas{margin:8px 0}.mas label{display:flex;justify-content:space-between;font-weight:700;margin-bottom:2px}.mas label b{color:#00793a}.mas input{width:100%;height:30px;accent-color:#00a152;direction:ltr}"+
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
   if(big){var t=S("text",{x:X(a),y:88,"text-anchor":"middle","font-size":11,"font-weight":700,fill:a==0?"#d63c3c":"#0a5230"},base);t.textContent=fmt?fmt(a):N(a)}}}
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

/* ---------- النسبة المئوية: شبكة ١٠٠ ---------- */
MA.pct=function(box,done,P){var n=0,W=330,sv=svgBox(box,W,226),dsp=info(box),T,cells=[],s;
 for(var i=0;i<100;i++){var r=S("rect",{x:15+(i%10)*30,y:8+Math.floor(i/10)*21,width:28,height:19,rx:3,fill:"#fff",stroke:"#0a5230","stroke-width":1},sv);cells.push(r)}
 function paint(){cells.forEach(function(c,i){c.setAttribute("fill",i<n?"#00a152":"#fff")});var rd=red(n,100);dsp.innerHTML=fr(n,100)+(rd[1]!=100&&n?" = "+fr(rd[0],rd[1]):"")+" = <b>"+N(n/100)+"</b> = <b>"+ar(n)+"٪</b>";T&&T.check()}
 drag(sv,sv,function(x,y){var c=Math.floor((x-15)/30),r=Math.floor((y-8)/21);if(c<0||c>9||r<0||r>9)return;n=r*10+c+1;s.q(n);paint()});
 s=sl(box,"عدد المربّعات الملوّنة من ١٠٠",0,100,1,0,"",function(a){n=a;paint()});
 T=task(box,done,function(){var f=pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[7,10],[9,20],[3,20],[1,20],[17,20],[13,25],[7,25],[1,25]]),form=R(0,2);P.t=f[0]*100/f[1];
  return "لوّن الشبكة لتمثّل "+(form==0?"الكسر "+fr(f[0],f[1]):form==1?"العدد العشري <b>"+N(f[0]/f[1])+"</b>":"النسبة المئوية <b>"+ar(P.t)+"٪</b>")+" (اسحب على الشبكة أو استعمل المنزلق)"},function(){return n==P.t});paint()};

/* ---------- العدد الأولي: غربال ---------- */
function isPrime(n){if(n<2)return false;for(var i=2;i*i<=n;i++)if(n%i==0)return false;return true}
function lpf(n){for(var i=2;i*i<=n;i++)if(n%i==0)return i;return n}
MA.sieve=function(box,done,P){var wins=[1,31,61],wi=-1,marked={},w0=1,cx=0,g=el("div","masg"),T,ch;g.style.gridTemplateColumns="repeat(6,1fr)";
 function tot(){var c=0,m=0;for(var n=w0;n<w0+30;n++)if(isPrime(n)){c++;if(marked[n])m++}return [m,c]}
 var fb=info(box,"اضغط على الأعداد الأولية فقط");
 function build(){g.innerHTML="";for(var n=w0;n<w0+30;n++)(function(n){var b=el("button",marked[n]?"pr":(cx&&n>cx&&n%cx==0?"cx":""),ar(n));b.type="button";b.onclick=function(){
   if(isPrime(n)){marked[n]=!marked[n];b.classList.toggle("pr",marked[n]);var t=tot();fb.innerHTML=marked[n]?"<b>"+ar(n)+"</b> أوّليّ ✓ قاسماه ١ و"+ar(n)+" فقط — وجدتَ "+ar(t[0])+" من "+ar(t[1]):"أُلغي التحديد";T.check()}
   else{b.classList.add("bad");setTimeout(function(){b.classList.remove("bad")},700);fb.innerHTML=n==1?"<span class=bd>١ ليس أوّلياً</span>: له قاسم واحد فقط، والأوّلي له قاسمان بالضبط":"<span class=bd>"+ar(n)+" ليس أوّلياً</span>: "+ar(n)+" = "+ar(lpf(n))+" × "+ar(n/lpf(n))}};g.appendChild(b)})(n)}
 T=task(box,done,function(){wi=(wi+1)%3;w0=wins[wi];marked={};cx=0;return "اضغط كلّ الأعداد الأولية من "+ar(w0)+" إلى "+ar(w0+29)},function(){var t=tot();return t[0]==t[1]});
 T.redraw=function(){cx=0;if(ch)ch.set(0);build()};box.appendChild(g);ch=chips(box,"غربال إراتوستينس: أخفِ مضاعفات",[[0,"لا شيء"],[2,"٢"],[3,"٣"],[5,"٥"],[7,"٧"]],0,function(v){cx=v;build()});build()};

/* ---------- التحليل إلى العوامل الأولية: شجرة العوامل ---------- */
MA.factor=function(box,done,P){var tree,sel=null,T,tr=el("div","mat"),fb=info(box,"اضغط عدداً في الشجرة ثم اختر عاملاً أولياً يقسمه");
 function leaves(n,o){if(!n.c)o.push(n);else n.c.forEach(function(x){leaves(x,o)});return o}
 function render(n){var d=el("div","mtn"),b=el("button","nd"+(isPrime(n.v)?" pr":"")+(sel===n?" sel":""),ar(n.v));b.type="button";if(!n.c&&!isPrime(n.v))b.onclick=function(){sel=n;draw()};d.appendChild(b);if(n.c){var c=el("div","mtc");n.c.forEach(function(x){c.appendChild(render(x))});d.appendChild(c)}return d}
 function draw(){tr.innerHTML="";tr.appendChild(render(tree));T&&T.check()}
 T=task(box,done,function(){var n=pick(P.nums||[12,18,20,24,28,30,36,40,42,45,48,50,54,60,72,84,90,96,100,108]);tree={v:n};sel=null;return "حلّل <b>"+ar(n)+"</b> إلى عوامله الأولية: اضغط عدداً ثم اختر عاملاً أولياً يقسمه"},function(){var ls=leaves(tree,[]);if(!ls.every(function(x){return isPrime(x.v)}))return false;var cnt={};ls.forEach(function(x){cnt[x.v]=(cnt[x.v]||0)+1});var s=Object.keys(cnt).sort(function(a,b){return a-b}).map(function(k){return ar(k)+(cnt[k]>1?sup(cnt[k]):"")}).join(" × ");fb.innerHTML=ar(tree.v)+" = "+ls.map(function(x){return ar(x.v)}).join(" × ")+" = <b>"+s+"</b>";return true});
 T.redraw=function(){sel=null;draw()};box.appendChild(tr);
 var r=el("div","mach","<span>اختر العامل الأولي:</span>");[2,3,5,7,11].forEach(function(p){var b=el("button",null,ar(p));b.type="button";b.onclick=function(){if(!sel){fb.innerHTML="اختر عدداً من الشجرة أولاً";return}if(sel.v%p){fb.innerHTML="<span class=bd>"+ar(p)+" لا يقسم "+ar(sel.v)+"</span> دون باقٍ — جرّب عاملاً آخر";return}sel.c=[{v:p},{v:sel.v/p}];fb.innerHTML=ar(sel.v)+" = "+ar(p)+" × "+ar(sel.v/p);sel=null;draw()};r.appendChild(b)});box.appendChild(r);draw()};

/* ---------- ع.م.أ و م.م.أ ---------- */
MA.gcdlcm=function(box,done,P){var a=6,b=8,md=P.mode,ready=0,dsp=info(box),T;
 function divs(n){var o=[];for(var i=1;i<=n;i++)if(n%i==0)o.push(i);return o}
 function mult(n){var o=[];for(var i=1;i<=10;i++)o.push(n*i);return o}
 function ch(arr,other,cls){return arr.map(function(x){return '<span class="chp'+(other.indexOf(x)>=0?" "+cls:"")+'">'+ar(x)+'</span>'}).join("")}
 function dr(){var g=gcd(a,b),l=a*b/g,h;
  if(md=="gcd"){var da=divs(a),db=divs(b);h="قواسم "+ar(a)+": "+ch(da,db,"c1")+"<br>قواسم "+ar(b)+": "+ch(db,da,"c1")+"<br>ع.م.أ ("+ar(a)+"، "+ar(b)+") = <b>"+ar(g)+"</b>"}
  else{var ma=mult(a),mb=mult(b);h="مضاعفات "+ar(a)+": "+ch(ma,mb,"c2")+"<br>مضاعفات "+ar(b)+": "+ch(mb,ma,"c2")+"<br>م.م.أ ("+ar(a)+"، "+ar(b)+") = <b>"+ar(l)+"</b>"}
  dsp.innerHTML=h;if(ready)T.check()}
 sl(box,"العدد الأول",2,20,1,6,"",function(x){a=x;if(ready)dr()});sl(box,"العدد الثاني",2,20,1,8,"",function(x){b=x;if(ready)dr()});
 T=task(box,done,function(){if(md=="gcd"){P.t=pick([2,3,4,5,6,7,9]);return "اختر عددين مختلفين يكون <b>ع.م.أ</b> لهما = "+ar(P.t)}P.t=pick([12,15,20,24,30,36,40,60]);return "اختر عددين مختلفين يكون <b>م.م.أ</b> لهما = "+ar(P.t)},
  function(){if(a==b)return false;return md=="gcd"?gcd(a,b)==P.t:a*b/gcd(a,b)==P.t});ready=1;dr()};

/* ---------- أولويات العمليات: اضغط العملية التي تُجرى أولاً ---------- */
MA.order=function(box,done,P){var tk,T,steps=0,box2=el("div","mat"),fb=info(box,"اضغط العملية التي يجب إجراؤها أولاً");box2.style.fontSize="1.5rem";box2.style.fontWeight="800";box2.style.alignItems="center";
 var PR={"^":3,"×":2,"÷":2,"+":1,"−":1},NM={"^":"الأسّ (القوّة) قبل الضرب والقسمة","×":"الضرب والقسمة قبل الجمع والطرح (من اليمين إلى اليسار حسب ورودها)","÷":"الضرب والقسمة قبل الجمع والطرح","+":"الجمع والطرح آخراً","−":"الجمع والطرح آخراً"};
 function ap(a,o,b){return o=="+"?a+b:o=="−"?a-b:o=="×"?a*b:o=="÷"?a/b:Math.pow(a,b)}
 function nextIdx(t){var lo=0,hi=t.length;var op=-1,cl=-1;for(var i=0;i<t.length;i++){if(t[i]=="(")op=i;if(t[i]==")"&&cl<0&&op>=0){cl=i;break}}if(op>=0&&cl>=0){lo=op+1;hi=cl}
  var best=-1,bp=0;for(var j=lo;j<hi;j++){var p=PR[t[j]];if(p&&p>bp){bp=p;best=j}}return best}
 function gen(){var tpl=pick([function(){var a=R(2,9),b=R(2,6),c=R(2,6),d=R(1,9);return [a,"+",b,"×",c,"−",d]},function(){var a=R(2,9),b=R(2,9),c=R(2,5);return ["(",a,"+",b,")","×",c]},function(){var b=R(2,6),c=R(2,6),a=R(10,30);return [a,"−",b,"×",c]},function(){var c=R(2,5),b=R(2,9),a=c*R(2,6),d=R(1,9);return [a,"÷",c,"+",b,"×",d]},function(){var a=R(2,9),b=R(2,4),c=R(2,6);return [a,"+",b,"^",2,"×",c]},function(){var d=R(2,5),k=R(2,6),s1=R(1,d*k-1);return ["(",s1,"+",d*k-s1,")","÷",d,"+",R(1,9)]}]);var t,ok;for(var k=0;k<30;k++){t=tpl();var q=t.slice(),g=0;ok=true;while(q.length>1&&g++<20){var i=nextIdx(q);if(i<0)break;var r=ap(q[i-1],q[i],q[i+1]);if(!isFinite(r)||r<0||r!=Math.floor(r)){ok=false;break}q.splice(i-1,3,r);var o=q.indexOf("(");if(o>=0&&q[o+2]==")")q.splice(o,3,q[o+1])}if(ok&&q.length==1&&q[0]<500)break}return t}
 function draw(){box2.innerHTML="";tk.forEach(function(x,i){if(PR[x]){var b=el("button","nd",x);b.type="button";b.onclick=function(){tap(i)};b.style.background="#fff8dc";b.style.boxShadow="inset 0 0 0 2px #ffc107";box2.appendChild(b)}else box2.appendChild(el("span",null,typeof x=="number"?ar(x):x))})}
 function tap(i){var ni=nextIdx(tk);if(i==ni){var r=ap(tk[i-1],tk[i],tk[i+1]),was=ar(tk[i-1])+" "+tk[i]+" "+ar(tk[i+1]);tk.splice(i-1,3,r);var o=tk.indexOf("(");if(o>=0&&tk[o+2]==")")tk.splice(o,3,tk[o+1]);steps++;fb.innerHTML="✓ "+was+" = <b>"+ar(r)+"</b>";draw();T.check()}
  else{var why=tk.indexOf("(")>=0&&(i<tk.indexOf("(")||i>tk.indexOf(")"))?"ما بين القوسين يُحسب أولاً":NM[tk[ni]]||"";fb.innerHTML="<span class=bd>ليست هذه أولاً</span> — "+why+" (ابدأ بـ«"+tk[ni]+"» "+ar(tk[ni-1])+" "+tk[ni]+" "+ar(tk[ni+1])+")"}}
 T=task(box,done,function(){tk=gen();steps=0;return "احسب خطوةً خطوة: اضغط دائماً على العملية التي تُجرى أولاً حتى يبقى عددٌ واحد"},function(){return tk.length==1});T.redraw=function(){draw()};
 var chk0=T.check;T.check=function(){if(tk.length==1)fb.innerHTML+=" — الناتج النهائي <b>"+ar(tk[0])+"</b>";chk0()};box.appendChild(box2);draw()};

/* ---------- مكعّبات وحدة: متوازي مستطيلات / مكعّب ---------- */
function drawCubes(sv,L,W,H,u,ox,oy,cols){var g=S("g",null,sv),d=u*.42;cols=cols||["#7fd8a5","#b8f0cf","#4fb883"];
 for(var j=W-1;j>=0;j--)for(var k=0;k<H;k++)for(var i=0;i<L;i++){var X=ox+i*u+j*d,Y=oy-k*u-j*d;
  S("polygon",{points:[X,Y,X+u,Y,X+u,Y-u,X,Y-u].join(" "),fill:cols[0],stroke:"#0a5230","stroke-width":.7},g);
  S("polygon",{points:[X,Y-u,X+u,Y-u,X+u+d,Y-u-d,X+d,Y-u-d].join(" "),fill:cols[1],stroke:"#0a5230","stroke-width":.7},g);
  S("polygon",{points:[X+u,Y,X+u+d,Y-d,X+u+d,Y-u-d,X+u,Y-u].join(" "),fill:cols[2],stroke:"#0a5230","stroke-width":.7},g)}
 return g}
MA.cuboid=function(box,done,P){var L=3,W=2,H=2,sv=svgBox(box,340,215),dsp=info(box),T,ready=0;
 function dr(){sv.innerHTML="";var u=Math.min(300/(L+.42*W),175/(H+.42*W),34);drawCubes(sv,L,W,H,u,20,200-0,null);
  dsp.innerHTML="الطبقة الواحدة: "+ar(L)+" × "+ar(W)+" = <b>"+ar(L*W)+"</b> مكعّباً<br>عدد الطبقات "+ar(H)+" ← الحجم = "+ar(L*W)+" × "+ar(H)+" = <b>"+ar(L*W*H)+" سم³</b>";if(ready)T.check()}
 sl(box,"الطول",1,8,1,3,"سم",function(x){L=x;if(ready)dr()});sl(box,"العرض",1,6,1,2,"سم",function(x){W=x;if(ready)dr()});sl(box,"الارتفاع",1,6,1,2,"سم",function(x){H=x;if(ready)dr()});
 T=task(box,done,function(){var a=R(2,6),b=R(2,4),c=R(2,4);P.t=a*b*c;return "ابنِ صندوقاً من مكعّباتٍ طول ضلع كلّ منها ١ سم بحيث يكون حجمه <b>"+ar(P.t)+" سم³</b>"},function(){return L*W*H==P.t});ready=1;dr()};

/* ---------- الجذر التربيعي والتكعيبي ---------- */
MA.root=function(box,done,P){var cube=P.cube,s=3,sv=svgBox(box,340,cube?215:230),dsp=info(box),T,ready=0;
 function dr(){sv.innerHTML="";
  if(!cube){var u=Math.min(200/s,28),gx=(340-u*s)/2;for(var i=0;i<s;i++)for(var j=0;j<s;j++)S("rect",{x:gx+i*u,y:12+j*u,width:u,height:u,fill:(i+j)%2?"#7fd8a5":"#a7e8c3",stroke:"#0a5230","stroke-width":.7},sv);
   S("rect",{x:gx,y:12,width:u*s,height:u*s,fill:"none",stroke:"#0a5230","stroke-width":2.5},sv);var t=S("text",{x:gx+u*s/2,y:12+u*s+20,"text-anchor":"middle","font-size":14,"font-weight":800,fill:"#d63c3c"},sv);t.textContent="ضلع المربّع = "+s;
   dsp.innerHTML="المساحة = "+ar(s)+" × "+ar(s)+" = <b>"+ar(s*s)+"</b><small>إذن √"+ar(s*s)+" = <b>"+ar(s)+"</b> لأنّ "+ar(s)+"² = "+ar(s*s)+"</small>"}
  else{var u2=Math.min(300/(s+.42*s),175/(s+.42*s),30);drawCubes(sv,s,s,s,u2,20,200);dsp.innerHTML="الحجم = "+ar(s)+" × "+ar(s)+" × "+ar(s)+" = <b>"+ar(s*s*s)+"</b><small>إذن ∛"+ar(s*s*s)+" = <b>"+ar(s)+"</b> لأنّ "+ar(s)+"³ = "+ar(s*s*s)+"</small>"}
  if(ready)T.check()}
 sl(box,cube?"طول حرف المكعّب":"طول ضلع المربّع",1,cube?7:14,1,3,"",function(x){s=x;if(ready)dr()});
 T=task(box,done,function(){P.r=cube?R(2,7):R(2,14);return cube?"ابنِ مكعّباً حجمه <b>"+ar(P.r*P.r*P.r)+"</b> ثم اكتب ∛"+ar(P.r*P.r*P.r):"ابنِ مربّعاً مساحته <b>"+ar(P.r*P.r)+"</b> وحدة مربّعة فتجد √"+ar(P.r*P.r)},function(){return s==P.r});ready=1;dr()};

/* ---------- الهرم الرباعي: فتح الشبكة، المساحة والحجم ---------- */
MA.pyramid=function(box,done,P){var a=6,h=4,t=0,sv=svgBox(box,340,310),dsp=info(box),T,ready=0,md=P.mode;
 function dr(){sv.innerHTML="";var sl_=Math.sqrt(h*h+a*a/4),sc=Math.min(125/(a/2+sl_),30),cx=170,cy=155,A=a*sc;
  var th0=Math.acos((a/2)/sl_),th=th0*(1-t);
  S("rect",{x:cx-A/2,y:cy-A/2,width:A,height:A,fill:"#ffe082",stroke:"#0a5230","stroke-width":2},sv);
  var dist=sl_*Math.cos(th)*sc,col=["#7fd8a5","#4fb883","#7fd8a5","#4fb883"];
  [[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d,i){var nx=d[0],ny=d[1],ex=cx+nx*A/2,ey=cy+ny*A/2,px=-ny,py=nx,ax=cx+nx*(A/2+dist),ay=cy+ny*(A/2+dist);
   S("polygon",{points:[ex+px*A/2,ey+py*A/2,ex-px*A/2,ey-py*A/2,ax,ay].join(" "),fill:col[i],stroke:"#0a5230","stroke-width":2,"fill-opacity":.9},sv)});
  var tx=S("text",{x:cx,y:cy+5,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#0a5230"},sv);tx.textContent="القاعدة "+ar(a)+"×"+ar(a);
  var lat=2*a*sl_,V=a*a*h/3;
  dsp.innerHTML="الارتفاع الجانبي ل = √("+ar(h)+"²+"+ar(a/2)+"²) = <b>"+N(sl_,2)+"</b><br>المساحة الجانبية = ٤ × ½ × "+ar(a)+" × "+N(sl_,2)+" = <b>"+N(lat,1)+"</b><br>المساحة الكلية = "+ar(a*a)+" + "+N(lat,1)+" = <b>"+N(a*a+lat,1)+"</b><br>الحجم = ⅓ × "+ar(a)+"² × "+ar(h)+" = <b>"+N(V,2)+"</b>";if(ready)T.check()}
 sl(box,"ضلع القاعدة",2,12,1,6,"سم",function(x){a=x;if(ready)dr()});sl(box,"الارتفاع",2,12,1,4,"سم",function(x){h=x;if(ready)dr()});
 sl(box,"فتح الشبكة (٠ = مطويّ، ١٠٠ = مفتوح)",0,100,1,0,"٪",function(x){t=x/100;if(ready)dr()});
 T=task(box,done,function(){if(md=="lat"){var q=pick([[6,4],[8,3],[10,12],[12,8],[6,8],[12,5]]);P.a=q[0];P.h=q[1];P.t=2*q[0]*Math.sqrt(q[1]*q[1]+q[0]*q[0]/4);return "اضبط الهرم ليصبح <b>مساحته الجانبية "+N(P.t,1)+" سم²</b> (جرّب أبعاداً تُعطي ارتفاعاً جانبياً صحيحاً)"}
  var a0=R(2,8),h0=pick([3,6,9]);P.t=a0*a0*h0/3;return "اضبط الهرم ليصبح <b>حجمه "+N(P.t,1)+" سم³</b> (الحجم = ⅓ × مساحة القاعدة × الارتفاع)"},function(){return md=="lat"?Math.abs(2*a*Math.sqrt(h*h+a*a/4)-P.t)<.06:Math.abs(a*a*h/3-P.t)<.01});ready=1;dr()};

/* ---------- الأسطوانة والمخروط ---------- */
MA.solid=function(box,done,P){var cone=P.cone,r=3,h=5,sv=svgBox(box,340,230),dsp=info(box),T,ready=0,PI=3.14;
 function dr(){sv.innerHTML="";var sc=Math.min(150/Math.max(h,1.2*r+2),22),rx=r*sc*1.1,ry=rx*.35,cx=170,top=30,H=h*sc;
  if(!cone){S("path",{d:"M"+(cx-rx)+" "+(top+ry)+"V"+(top+ry+H)+"A"+rx+" "+ry+" 0 0 0 "+(cx+rx)+" "+(top+ry+H)+"V"+(top+ry)+"Z",fill:"#7fd8a5",stroke:"#0a5230","stroke-width":2.5},sv);S("ellipse",{cx:cx,cy:top+ry,rx:rx,ry:ry,fill:"#b8f0cf",stroke:"#0a5230","stroke-width":2.5},sv);
   S("line",{x1:cx,y1:top+ry,x2:cx+rx,y2:top+ry,stroke:"#d63c3c","stroke-width":3},sv);S("line",{x1:cx+rx+12,y1:top+ry,x2:cx+rx+12,y2:top+ry+H,stroke:"#2979ff","stroke-width":3},sv)}
  else{S("path",{d:"M"+(cx-rx)+" "+(top+H+ry)+"L"+cx+" "+top+"L"+(cx+rx)+" "+(top+H+ry)+"A"+rx+" "+ry+" 0 0 1 "+(cx-rx)+" "+(top+H+ry)+"Z",fill:"#7fd8a5",stroke:"#0a5230","stroke-width":2.5},sv);S("ellipse",{cx:cx,cy:top+H+ry,rx:rx,ry:ry,fill:"#b8f0cf",stroke:"#0a5230","stroke-width":2.5,"fill-opacity":.7},sv);
   S("line",{x1:cx,y1:top+H+ry,x2:cx+rx,y2:top+H+ry,stroke:"#d63c3c","stroke-width":3},sv);S("line",{x1:cx,y1:top,x2:cx,y2:top+H+ry,stroke:"#2979ff","stroke-width":3,"stroke-dasharray":"6 4"},sv)}
  var lr=S("text",{x:cx+rx/2,y:(cone?top+H+ry:top+ry)+16,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#d63c3c"},sv);lr.textContent="نق = "+r;
  var lh=S("text",{x:cone?cx-8:cx+rx+18,y:top+ry+H/2,"text-anchor":cone?"end":"start","font-size":13,"font-weight":800,fill:"#2979ff"},sv);lh.textContent="ع = "+h;
  if(!cone){dsp.innerHTML="الحجم = ط × نق² × ع = ٣٫١٤ × "+ar(r)+"² × "+ar(h)+" = <b>"+N(PI*r*r*h,2)+" سم³</b><br>المساحة الجانبية = ٢ ط نق ع = <b>"+N(2*PI*r*h,2)+"</b> ، الكلية = <b>"+N(2*PI*r*h+2*PI*r*r,2)+"</b>"}
  else{var l=Math.sqrt(r*r+h*h);dsp.innerHTML="الحجم = ⅓ × ط × نق² × ع = ⅓ × ٣٫١٤ × "+ar(r)+"² × "+ar(h)+" = <b>"+N(PI*r*r*h/3,2)+" سم³</b><br>راسم المخروط ل = √("+ar(r)+"²+"+ar(h)+"²) = "+N(l,2)+" ← المساحة الجانبية = ط نق ل = <b>"+N(PI*r*l,2)+"</b>"}
  if(ready)T.check()}
 sl(box,"نصف القطر (نق)",1,8,1,3,"سم",function(x){r=x;if(ready)dr()});sl(box,"الارتفاع (ع)",1,10,1,5,"سم",function(x){h=x;if(ready)dr()});
 T=task(box,done,function(){var r0=R(2,6),h0=R(2,9);P.t=PI*r0*r0*h0/(cone?3:1);return "اضبط نق وع ليكون <b>حجم "+(cone?"المخروط":"الأسطوانة")+" ≈ "+N(P.t,2)+" سم³</b> (ط = ٣٫١٤)"},function(){return Math.abs(PI*r*r*h/(cone?3:1)-P.t)<.01});ready=1;dr()};

/* ---------- مستكشف المثلث: الزوايا والأضلاع ---------- */
MA.tri=function(box,done,P){var W=340,H=230,sv=svgBox(box,W,H),V=[[60,190],[250,190],[130,50]],dsp=info(box),T,ready=0,TY={
  right:["قائم الزاوية",function(a,s){return a.some(function(x){return Math.abs(x-90)<=2})}],
  obtuse:["منفرج الزاوية",function(a,s){return a.some(function(x){return x>93})}],
  acute:["حادّ الزوايا (كلّ زواياه أقلّ من ٩٠°)",function(a,s){return a.every(function(x){return x<88})}],
  iso:["متساوي الساقين (ضلعان متساويان فقط)",function(a,s){var d=function(i,j){return Math.abs(s[i]-s[j])<=6};var c=(d(0,1)?1:0)+(d(1,2)?1:0)+(d(0,2)?1:0);return c==1}],
  equi:["متساوي الأضلاع",function(a,s){return Math.abs(s[0]-s[1])<=6&&Math.abs(s[1]-s[2])<=6&&Math.abs(s[0]-s[2])<=6}],
  scal:["مختلف الأضلاع (لا ضلعان متساويان)",function(a,s){return Math.abs(s[0]-s[1])>12&&Math.abs(s[1]-s[2])>12&&Math.abs(s[0]-s[2])>12}]};
 for(var gx=0;gx<=W;gx+=20)S("line",{x1:gx,x2:gx,y1:0,y2:H,stroke:"#eef3e8","stroke-width":1},sv);for(var gy=0;gy<=H;gy+=20)S("line",{x1:0,x2:W,y1:gy,y2:gy,stroke:"#eef3e8","stroke-width":1},sv);
 var poly=S("polygon",{fill:"rgba(0,161,82,.18)",stroke:"#0a5230","stroke-width":3,"stroke-linejoin":"round"},sv),arcs=S("g",null,sv),labs=S("g",null,sv),hs=[];
 var cols=["#d63c3c","#2979ff","#e0a100"];
 V.forEach(function(p,i){var g=S("g",null,sv);S("circle",{r:22,fill:"transparent"},g);S("circle",{r:9,fill:cols[i],stroke:"#fff","stroke-width":3},g);hs.push(g);drag(sv,g,function(x,y){x=Math.max(14,Math.min(W-14,Math.round(x/10)*10));y=Math.max(14,Math.min(H-14,Math.round(y/10)*10));V[i]=[x,y];upd()})});
 function geo(){var a=[],s=[];for(var i=0;i<3;i++){var p=V[i],q=V[(i+1)%3],r=V[(i+2)%3],u=[q[0]-p[0],q[1]-p[1]],w=[r[0]-p[0],r[1]-p[1]],cs=(u[0]*w[0]+u[1]*w[1])/(Math.hypot(u[0],u[1])*Math.hypot(w[0],w[1])||1);a.push(Math.acos(Math.max(-1,Math.min(1,cs)))*180/Math.PI);s.push(Math.hypot(q[0]-r[0],q[1]-r[1]))}return {a:a,s:s,area:Math.abs((V[1][0]-V[0][0])*(V[2][1]-V[0][1])-(V[2][0]-V[0][0])*(V[1][1]-V[0][1]))/2}}
 function upd(){poly.setAttribute("points",V.map(function(p){return p.join(",")}).join(" "));hs.forEach(function(g,i){g.setAttribute("transform","translate("+V[i][0]+","+V[i][1]+")")});arcs.innerHTML="";labs.innerHTML="";var g=geo(),ok=g.area>120&&Math.min.apply(null,g.a)>8;
  if(ok)for(var i=0;i<3;i++){var p=V[i],q=V[(i+1)%3],r=V[(i+2)%3],u=[q[0]-p[0],q[1]-p[1]],w=[r[0]-p[0],r[1]-p[1]],lu=Math.hypot(u[0],u[1]),lw=Math.hypot(w[0],w[1]);u=[u[0]/lu,u[1]/lu];w=[w[0]/lw,w[1]/lw];
   if(Math.abs(g.a[i]-90)<=1.5){var d=16;S("path",{d:"M"+(p[0]+u[0]*d)+" "+(p[1]+u[1]*d)+"L"+(p[0]+(u[0]+w[0])*d)+" "+(p[1]+(u[1]+w[1])*d)+"L"+(p[0]+w[0]*d)+" "+(p[1]+w[1]*d),fill:"none",stroke:cols[i],"stroke-width":2.5},arcs)}
   else{var cr=u[0]*w[1]-u[1]*w[0];S("path",{d:"M"+(p[0]+u[0]*24)+" "+(p[1]+u[1]*24)+"A24 24 0 0 "+(cr>0?1:0)+" "+(p[0]+w[0]*24)+" "+(p[1]+w[1]*24),fill:"none",stroke:cols[i],"stroke-width":3},arcs)}
   var bx=u[0]+w[0],by=u[1]+w[1],bl=Math.hypot(bx,by)||1,t=S("text",{x:p[0]+bx/bl*44,y:p[1]+by/bl*44+4,"text-anchor":"middle","font-size":12,"font-weight":800,fill:cols[i]},labs);t.textContent=N(g.a[i],0)+"°"}
  var cm=function(x){return N(x/20,1)};
  if(!ok){dsp.innerHTML="<span class=bd>الرؤوس على استقامة واحدة تقريباً — لا يتكوّن مثلث</span>"}
  else{var sum=g.a[0]+g.a[1]+g.a[2],kind=g.a.some(function(x){return Math.abs(x-90)<=2})?"قائم الزاوية":g.a.some(function(x){return x>93})?"منفرج الزاوية":"حادّ الزوايا";var d=function(i,j){return Math.abs(g.s[i]-g.s[j])<=6},nq=(d(0,1)?1:0)+(d(1,2)?1:0)+(d(0,2)?1:0),sd=nq==3?"متساوي الأضلاع":nq==1?"متساوي الساقين":"مختلف الأضلاع";
   dsp.innerHTML="مجموع الزوايا = "+N(g.a[0],0)+"° + "+N(g.a[1],0)+"° + "+N(g.a[2],0)+"° = <b>"+N(sum,0)+"°</b><small>"+kind+" ، "+sd+" — الأضلاع: "+cm(g.s[0])+" ، "+cm(g.s[1])+" ، "+cm(g.s[2])+" سم"+(P.ineq?" ← أيّ ضلعين مجموعهما أكبر من الثالث ("+cm(g.s[0]+g.s[1])+" > "+cm(g.s[2])+" ✓)":"")+"</small>"}
  if(ready&&ok)T.check()}
 var ks=P.types||["right","obtuse","acute","iso","equi","scal"],cur;
 T=task(box,done,function(){cur=pick(ks);return "اسحب الرؤوس لتكوّن مثلثاً <b>"+TY[cur][0]+"</b>"},function(){var g=geo();return g.area>120&&Math.min.apply(null,g.a)>8&&TY[cur][1](g.a,g.s)});ready=1;upd()};

/* ---------- المساحة والمحيط: rect / tri / para / trap ---------- */
MA.area=function(box,done,P){var kd=P.kind,a=6,b=4,c=0,sv=svgBox(box,340,230),dsp=info(box),T,ready=0,u=21,ox=22,oy=212,sk;
 function pt(x,y){return (ox+x*u)+","+(oy-y*u)}
 function dr(){sv.innerHTML="";var mw=kd=="trap"?Math.max(a,c):a+(kd=="para"?3:0),mh=kd=="rect"?b:(kd=="trap"?b:b);u=Math.min(21,300/(mw+.2),190/(mh+.2));
  for(var i=0;i<=14;i++)S("line",{x1:ox+i*u,x2:ox+i*u,y1:oy-9*u,y2:oy,stroke:"#e9f1e3"},sv);for(var j=0;j<=9;j++)S("line",{x1:ox,x2:ox+14*u,y1:oy-j*u,y2:oy-j*u,stroke:"#e9f1e3"},sv);
  var pts,A,peri;
  if(kd=="rect"){pts=[[0,0],[a,0],[a,b],[0,b]];A=a*b;peri=2*(a+b);for(var x=0;x<a;x++)for(var y=0;y<b;y++)S("rect",{x:ox+x*u,y:oy-(y+1)*u,width:u,height:u,fill:"#a7e8c3",stroke:"#0a5230","stroke-width":.7},sv)}
  else if(kd=="tri"){pts=[[0,0],[a,0],[Math.min(2,a),b]];A=a*b/2;S("polygon",{points:[[0,0],[a,0],[a,b],[0,b]].map(function(q){return pt(q[0],q[1])}).join(" "),fill:"none",stroke:"#9e9e9e","stroke-dasharray":"5 4"},sv)}
  else if(kd=="para"){pts=[[0,0],[a,0],[a+3,b],[3,b]];A=a*b}
  else{var off=(a-c)/2;pts=[[Math.max(0,-off),0],[Math.max(0,-off)+a,0],[Math.max(0,off)+c+Math.max(0,-off)-Math.max(0,off)+Math.max(0,off),b],[Math.max(0,off)+Math.max(0,-off)-Math.max(0,-off),b]];
   var base=Math.max(a,c);var lx=(base-a)/2,tx=(base-c)/2;pts=[[lx,0],[lx+a,0],[tx+c,b],[tx,b]];A=(a+c)*b/2}
  if(kd!="rect")S("polygon",{points:pts.map(function(q){return pt(q[0],q[1])}).join(" "),fill:"#a7e8c3",stroke:"#0a5230","stroke-width":2.5,"stroke-linejoin":"round"},sv);
  else S("rect",{x:ox,y:oy-b*u,width:a*u,height:b*u,fill:"none",stroke:"#0a5230","stroke-width":2.5},sv);
  if(kd=="para"||kd=="tri"||kd=="trap"){var hx=kd=="tri"?Math.min(2,a):kd=="para"?3:(Math.max(a,c)-c)/2;S("line",{x1:ox+hx*u,x2:ox+hx*u,y1:oy,y2:oy-b*u,stroke:"#d63c3c","stroke-width":2.5,"stroke-dasharray":"5 4"},sv)}
  var tb=S("text",{x:ox+(kd=="trap"?(Math.max(a,c))/2:a/2)*u,y:oy+13,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#1565c0"},sv);tb.textContent=(kd=="trap"?"القاعدة الكبرى ":"القاعدة ")+(kd=="trap"?a:a);
  var th=S("text",{x:ox-4,y:oy-b*u/2,"text-anchor":"end","font-size":12,"font-weight":800,fill:"#d63c3c"},sv);th.textContent=(kd=="rect"?"العرض ":"الارتفاع ")+b;
  var f;if(kd=="rect")f="المساحة = "+ar(a)+" × "+ar(b)+" = <b>"+ar(A)+" سم²</b><br>المحيط = ٢ × ("+ar(a)+" + "+ar(b)+") = <b>"+ar(peri)+" سم</b>";
  else if(kd=="tri")f="المساحة = ½ × "+ar(a)+" × "+ar(b)+" = <b>"+N(A,1)+" سم²</b><small>المثلث نصف المستطيل ("+ar(a*b)+" سم²) الذي له القاعدة والارتفاع نفسهما</small>";
  else if(kd=="para")f="المساحة = القاعدة × الارتفاع = "+ar(a)+" × "+ar(b)+" = <b>"+ar(A)+" سم²</b>";
  else f="المساحة = ½ × ("+ar(a)+" + "+ar(c)+") × "+ar(b)+" = <b>"+N(A,1)+" سم²</b>";
  dsp.innerHTML=f;P.A=A;P.peri=peri;if(ready)T.check()}
 sl(box,kd=="rect"?"الطول":(kd=="trap"?"القاعدة الكبرى":"القاعدة"),1,12,1,6,"سم",function(x){a=x;if(ready)dr()});
 if(kd=="trap")sl(box,"القاعدة الصغرى",1,12,1,4,"سم",function(x){c=x;if(ready)dr()});else c=0;
 sl(box,kd=="rect"?"العرض":"الارتفاع",1,8,1,4,"سم",function(x){b=x;if(ready)dr()});if(kd=="trap")c=4;
 T=task(box,done,function(){if(kd=="rect"){var l0=R(2,9),w0=R(1,l0);P.tA=l0*w0;P.tP=2*(l0+w0);return "ارسم مستطيلاً <b>مساحته "+ar(P.tA)+" سم²</b> و<b>محيطه "+ar(P.tP)+" سم</b>"}
  var x,y,z;do{x=R(2,12);y=R(2,8);z=kd=="trap"?R(1,12):0;P.tA=kd=="tri"?x*y/2:kd=="para"?x*y:(x+z)*y/2}while(P.tA!=Math.floor(P.tA));return "اضبط الأبعاد لتكون <b>مساحة "+(kd=="tri"?"المثلث":kd=="para"?"متوازي الأضلاع":"شبه المنحرف")+" = "+ar(P.tA)+" سم²</b>"},
  function(){return kd=="rect"?(a*b==P.tA&&2*(a+b)==P.tP):Math.abs(P.A-P.tA)<1e-9});ready=1;dr()};

/* ---------- الإحصاء: central (وسط/وسيط/منوال) وspread (مدى/انحراف) على مخطط نقاط ---------- */
MA.stats=function(box,done,P){var kd=P.kind,W=340,H=210,sv=svgBox(box,W,H),cnt=[],T,ready=0,dsp=info(box),x0=24,dx=29.2,base=170;
 for(var i=0;i<=10;i++)cnt[i]=0;[2,3,3,5,7].forEach(function(v){cnt[v]++});
 function vals(){var o=[];cnt.forEach(function(c,v){for(var k=0;k<c;k++)o.push(v)});return o}
 function st(){var d=vals(),n=d.length;if(!n)return {n:0};var sum=d.reduce(function(a,b){return a+b},0),mean=sum/n,med=n%2?d[(n-1)/2]:(d[n/2-1]+d[n/2])/2,mx=Math.max.apply(null,cnt),modes=[];cnt.forEach(function(c,v){if(c==mx&&c>0)modes.push(v)});
  var vr=d.reduce(function(a,b){return a+(b-mean)*(b-mean)},0)/n;return {n:n,sum:sum,mean:mean,med:med,modes:modes,mx:mx,range:d[n-1]-d[0],min:d[0],max:d[n-1],vr:vr,sd:Math.sqrt(vr)}}
 function dr(){sv.innerHTML="";var s=st();
  if(kd=="spread"&&s.n>1){var a=x0+(s.mean-s.sd)*dx,b=x0+(s.mean+s.sd)*dx;S("rect",{x:Math.max(x0-12,a),y:20,width:Math.min(x0+10*dx+12,b)-Math.max(x0-12,a),height:base-20,fill:"rgba(255,193,7,.25)"},sv);S("line",{x1:x0+s.min*dx,x2:x0+s.max*dx,y1:base+34,y2:base+34,stroke:"#d63c3c","stroke-width":3},sv)}
  S("line",{x1:10,x2:W-10,y1:base+8,y2:base+8,stroke:"#0a5230","stroke-width":3},sv);
  for(var v=0;v<=10;v++){var cx=x0+v*dx,t=S("text",{x:cx,y:base+24,"text-anchor":"middle","font-size":12,"font-weight":700,fill:"#0a5230"},sv);t.textContent=ar(v);
   var hit=S("rect",{x:cx-dx/2,y:10,width:dx,height:base-2,fill:"transparent"},sv);hit.style.cursor="pointer";(function(v){hit.addEventListener("pointerdown",function(e){e.stopPropagation();if(cnt[v]<8){cnt[v]++;dr();if(ready)T.check()}});noswipe(hit)})(v);
   for(var k=0;k<cnt[v];k++){var ismode=kd=="central"&&s.modes.indexOf(v)>=0&&s.mx>1;var c=S("circle",{cx:cx,cy:base-11-k*21,r:10,fill:ismode?"#ffc107":"#00a152",stroke:"#0a5230","stroke-width":1.5},sv);c.style.cursor="pointer";(function(v){c.addEventListener("pointerdown",function(e){e.stopPropagation();cnt[v]--;dr();if(ready)T.check()})})(v)}}
  if(s.n){var mx=x0+s.mean*dx;S("polygon",{points:(mx-8)+","+(base+54)+" "+(mx+8)+","+(base+54)+" "+mx+","+(base+40),fill:"#d63c3c"},sv);var t2=S("text",{x:mx,y:base+66,"text-anchor":"middle","font-size":11,"font-weight":800,fill:"#d63c3c"},sv);t2.textContent="الوسط";
   if(kd=="central"){var md=x0+s.med*dx;S("line",{x1:md,x2:md,y1:12,y2:base+8,stroke:"#2979ff","stroke-width":2.5,"stroke-dasharray":"6 4"},sv)}}
  if(!s.n){dsp.innerHTML="اضغط على الأرقام لإضافة قيم";return}
  if(kd=="central")dsp.innerHTML="عدد القيم = "+ar(s.n)+" ، المجموع = "+ar(s.sum)+"<br>الوسط الحسابي = "+ar(s.sum)+" ÷ "+ar(s.n)+" = <b>"+N(s.mean,2)+"</b><br>الوسيط (القيمة الوسطى بعد الترتيب) = <b>"+N(s.med,2)+"</b> (الخطّ الأزرق)<br>المنوال (الأكثر تكراراً) = <b>"+(s.mx>1?s.modes.map(ar).join(" و"):"لا يوجد")+"</b><small>اضغط عموداً لإضافة نقطة، واضغط نقطة لحذفها</small>";
  else dsp.innerHTML="الوسط = <b>"+N(s.mean,2)+"</b> ، المدى = "+ar(s.max)+" − "+ar(s.min)+" = <b>"+ar(s.range)+"</b><br>التباين = "+N(s.vr,2)+" ، الانحراف المعياري = √"+N(s.vr,2)+" = <b>"+N(s.sd,2)+"</b><small>الشريط الأصفر: من (الوسط − الانحراف) إلى (الوسط + الانحراف). اضغط عموداً لإضافة نقطة، ونقطةً لحذفها</small>"}
 var foc=P.focus||["mean","median","mode"],cur,tr={mean:function(){var m=R(3,7);P.t=m;return "كوّن مجموعة من <b>٤ قيم أو أكثر</b> وسطها الحسابي = <b>"+ar(m)+"</b>"},median:function(){P.t=R(3,7);return "كوّن مجموعة (٥ قيم أو أكثر) <b>وسيطها = "+ar(P.t)+"</b> ووسطها الحسابي مختلف عن وسيطها"},mode:function(){P.t=R(1,9);return "كوّن مجموعة (٥ قيم أو أكثر وفيها ٣ قيم مختلفة على الأقل) <b>منوالها = "+ar(P.t)+"</b> وحده"},
  range:function(){P.t=R(4,9);return "كوّن مجموعة (٤ قيم أو أكثر) <b>مداها = "+ar(P.t)+"</b>"},sd0:function(){return "كوّن مجموعة (٤ قيم أو أكثر) <b>لا تشتّت فيها</b>: الانحراف المعياري = ٠"},meanrange:function(){P.t=R(4,6);P.r=R(6,9);return "كوّن مجموعة وسطها الحسابي <b>"+ar(P.t)+"</b> ومداها <b>"+ar(P.r)+"</b> (٤ قيم أو أكثر)"}};
 function distinct(){return cnt.filter(function(c){return c>0}).length}
 var ck={mean:function(s){return s.n>=4&&s.sum==P.t*s.n},median:function(s){return s.n>=5&&s.med==P.t&&Math.abs(s.mean-s.med)>.05},mode:function(s){return s.n>=5&&distinct()>=3&&s.modes.length==1&&s.modes[0]==P.t&&s.mx>1},range:function(s){return s.n>=4&&s.range==P.t},sd0:function(s){return s.n>=4&&s.sd<1e-9},meanrange:function(s){return s.n>=4&&s.sum==P.t*s.n&&s.range==P.r}};
 T=task(box,done,function(){cur=pick(foc);return tr[cur]()},function(){return ck[cur](st())});ready=1;dr()};

/* ---------- التمثيل بالأعمدة والخطوط + الجداول التكرارية ---------- */
MA.bars=function(box,done,P){var cats=P.cats||[["التفاح","#e53935"],["الموز","#ffc107"],["البرتقال","#ff6d00"],["العنب","#7e57c2"]],c=cats.map(function(x,i){return [3,5,2,4][i]||2}),line=false,W=340,sv=svgBox(box,W,200),dsp=info(box),T,ready=0,cur,tg={};
 function dr(){sv.innerHTML="";var mx=12,bw=48,gx=(W-cats.length*(bw+18))/2+9;
  for(var j=0;j<=mx;j+=2){var y=170-j*12;S("line",{x1:20,x2:W-8,y1:y,y2:y,stroke:"#e9f1e3"},sv);var t=S("text",{x:14,y:y+4,"text-anchor":"end","font-size":10,fill:"#4b7a5f"},sv);t.textContent=ar(j)}
  var pts=[];cats.forEach(function(k,i){var x=gx+i*(bw+18),h=c[i]*12;if(!line)S("rect",{x:x,y:170-h,width:bw,height:h,rx:5,fill:k[1],stroke:"#0a5230","stroke-width":1.5},sv);pts.push((x+bw/2)+","+(170-h));
   var l=S("text",{x:x+bw/2,y:188,"text-anchor":"middle","font-size":12,"font-weight":700,fill:"#0a5230"},sv);l.textContent=k[0];var v=S("text",{x:x+bw/2,y:170-h-5,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#0a5230"},sv);v.textContent=ar(c[i])});
  if(line){S("polyline",{points:pts.join(" "),fill:"none",stroke:"#00a152","stroke-width":3},sv);pts.forEach(function(p,i){var q=p.split(",");S("circle",{cx:q[0],cy:q[1],r:6,fill:cats[i][1],stroke:"#0a5230","stroke-width":2},sv)})}
  S("line",{x1:20,x2:W-8,y1:170,y2:170,stroke:"#0a5230","stroke-width":2.5},sv);
  var tot=c.reduce(function(a,b){return a+b},0);dsp.innerHTML="المجموع = "+c.map(ar).join(" + ")+" = <b>"+ar(tot)+"</b>";if(ready)T.check()}
 var rw=el("div","mach");cats.forEach(function(k,i){var d=el("div",null,"<span style='display:block;text-align:center;font-weight:800;color:"+k[1]+"'>"+k[0]+"</span>");d.style.cssText="flex:1;min-width:70px;background:#fff;border-radius:12px;padding:4px;box-shadow:inset 0 0 0 2px #e9dfc8";var a=el("div",null);a.style.cssText="display:flex;gap:4px";var m=el("button",null,"−"),p=el("button",null,"+");m.type=p.type="button";m.style.cssText=p.style.cssText="flex:1;min-width:0;padding:6px 0;font-size:1.2rem";m.onclick=function(){if(c[i]>0){c[i]--;dr()}};p.onclick=function(){if(c[i]<12){c[i]++;dr()}};a.appendChild(m);a.appendChild(p);d.appendChild(a);rw.appendChild(d)});box.appendChild(rw);
 chips(box,"نوع التمثيل",[[0,"أعمدة"],[1,"خطّ"]],0,function(v){line=!!v;dr()});
 T=task(box,done,function(){var t=R(0,1);if(t==0){tg={k:"top",i:R(0,cats.length-1),sum:R(14,22)};return "اجعل <b>مجموع الإجابات = "+ar(tg.sum)+"</b> وأكثر الأنواع اختياراً <b>«"+cats[tg.i][0]+"»</b> وحده"}var i=R(0,cats.length-1),j;do{j=R(0,cats.length-1)}while(j==i);tg={k:"diff",i:i,j:j,d:R(2,5)};return "اجعل عمود <b>«"+cats[i][0]+"»</b> أطول من عمود <b>«"+cats[j][0]+"»</b> بمقدار <b>"+ar(tg.d)+"</b> بالضبط"},function(){if(tg.k=="top"){var mx=Math.max.apply(null,c),tot=c.reduce(function(a,b){return a+b},0);return tot==tg.sum&&c[tg.i]==mx&&c.filter(function(x){return x==mx}).length==1}return c[tg.i]-c[tg.j]==tg.d});ready=1;dr()};

/* ---------- النسبة والتناسب: ratio / direct / inverse / scale ---------- */
MA.ratio=function(box,done,P){var kd=P.kind,T,ready=0,W=340,sv=svgBox(box,W,150),dsp=info(box),a=2,b=3,k=2,x=3,c=12;
 function dr(){sv.innerHTML="";
  if(kd=="ratio"){var tot=a+b,w=300,x0=20;S("rect",{x:x0,y:20,width:w*a/tot,height:40,rx:8,fill:"#00a152"},sv);S("rect",{x:x0+w*a/tot,y:20,width:w*b/tot,height:40,rx:8,fill:"#ffc107"},sv);
   for(var i=0;i<a;i++)S("circle",{cx:x0+14+i*20,cy:100,r:8,fill:"#00a152"},sv);for(var j=0;j<b;j++)S("circle",{cx:x0+14+j*20,cy:128,r:8,fill:"#ffc107"},sv);
   var g=gcd(a,b);dsp.innerHTML="النسبة "+ar(a)+" : "+ar(b)+" = <b>"+ar(a/g)+" : "+ar(b/g)+"</b> (بعد القسمة على "+ar(g)+")<small>الضرب التبادلي: "+ar(a)+" × "+ar(P.q||1)+" = "+ar(a*(P.q||1))+" و "+ar(b)+" × "+ar(P.p||1)+" = "+ar(b*(P.p||1))+"</small>"}
  else if(kd=="direct"||kd=="inverse"){var X0=30,Y0=125,sx=60,sy=kd=="direct"?5:7;S("line",{x1:X0,x2:X0+280,y1:Y0,y2:Y0,stroke:"#0a5230","stroke-width":2},sv);S("line",{x1:X0,x2:X0,y1:10,y2:Y0,stroke:"#0a5230","stroke-width":2},sv);var pts=[];
   for(var q=1;q<=5;q++){var yy=kd=="direct"?k*q:c/q;S("circle",{cx:X0+q*sx*.9,cy:Math.max(8,Y0-yy*(kd=="direct"?4.2:6)),r:q==x?8:5,fill:q==x?"#ff6d00":"#00a152",stroke:"#0a5230","stroke-width":1.5},sv);pts.push((X0+q*sx*.9)+","+Math.max(8,Y0-yy*(kd=="direct"?4.2:6)));var t=S("text",{x:X0+q*sx*.9,y:Y0+14,"text-anchor":"middle","font-size":11,fill:"#0a5230"},sv);t.textContent=ar(q)}
   if(kd=="inverse"){var pp=[];for(var z=1;z<=5.01;z+=.25)pp.push((X0+z*sx*.9)+","+Math.max(8,Y0-c/z*6));S("polyline",{points:pp.join(" "),fill:"none",stroke:"#00a152","stroke-width":2.5},sv)}else S("polyline",{points:[X0+","+Y0].concat(pts).join(" "),fill:"none",stroke:"#00a152","stroke-width":2.5},sv);
   dsp.innerHTML=kd=="direct"?"ص = "+ar(k)+" × س ← عند س = "+ar(x)+" : ص = <b>"+ar(k*x)+"</b><small>ثابت التناسب = ص ÷ س = "+ar(k)+" في كلّ الأزواج، والنقاط على مستقيمٍ يمرّ بالأصل</small>":"س × ص = "+ar(c)+" ← عند س = "+ar(x)+" : ص = "+ar(c)+" ÷ "+ar(x)+" = <b>"+N(c/x,2)+"</b><small>حاصل الضرب ثابت: كلّما زادت س قلّت ص (تناسب عكسي)</small>"}
  else{var len=a;S("rect",{x:20,y:30,width:300,height:90,rx:8,fill:"#fff8dc",stroke:"#ffc107","stroke-width":2},sv);S("line",{x1:30,x2:30+len*25,y1:75,y2:75,stroke:"#d63c3c","stroke-width":5,"stroke-linecap":"round"},sv);for(var m=0;m<=len;m++)S("line",{x1:30+m*25,x2:30+m*25,y1:67,y2:83,stroke:"#d63c3c","stroke-width":2},sv);
   var t3=S("text",{x:30,y:55,"font-size":13,"font-weight":800,fill:"#d63c3c"},sv);t3.textContent="على الخريطة: "+ar(len)+" سم";var real=len*b/100;dsp.innerHTML="مقياس الرسم ١ : "+ar(b)+" ← "+ar(len)+" سم × "+ar(b)+" = "+ar(len*b)+" سم = <b>"+N(real,2)+" م</b> في الواقع"}
  if(ready)T.check()}
 if(kd=="ratio"){sl(box,"الحدّ الأول",1,10,1,2,"",function(v){a=v;if(ready)dr()});sl(box,"الحدّ الثاني",1,10,1,3,"",function(v){b=v;if(ready)dr()});
  T=task(box,done,function(){var q=R(1,4),p=R(1,5);while(gcd(p,q)!=1){q=R(1,4);p=R(1,5)}P.p=p;P.q=q;return "اضبط الحدّين لتكون النسبة <b>مكافئةً لـ "+ar(p)+" : "+ar(q)+"</b> وليست هي نفسها"},function(){return a*P.q==b*P.p&&!(a==P.p&&b==P.q)})}
 else if(kd=="direct"){sl(box,"ثابت التناسب",1,8,1,2,"",function(v){k=v;if(ready)dr()});sl(box,"س",1,5,1,3,"",function(v){x=v;if(ready)dr()});
  T=task(box,done,function(){P.x0=R(2,5);P.k0=R(2,7);return "إذا كانت <b>ص = "+ar(P.k0*P.x0)+"</b> عندما <b>س = "+ar(P.x0)+"</b> فاضبط ثابت التناسب وس لتعرف قيمة الثابت"},function(){return k==P.k0&&x==P.x0})}
 else if(kd=="inverse"){c=12;sl(box,"ثابت الضرب (س × ص)",4,36,1,12,"",function(v){c=v;if(ready)dr()});sl(box,"س",1,5,1,3,"",function(v){x=v;if(ready)dr()});
  T=task(box,done,function(){P.x0=R(2,5);P.c0=P.x0*R(2,8);return "ثابت الضرب س × ص = <b>"+ar(P.c0)+"</b>: اضبط الثابت ثم اجعل <b>س = "+ar(P.x0)+"</b> لتجد ص = "+ar(P.c0/P.x0)},function(){return c==P.c0&&x==P.x0})}
 else{b=100;a=3;chips(box,"مقياس الرسم ١ :",[[100,"١٠٠"],[200,"٢٠٠"],[500,"٥٠٠"],[1000,"١٠٠٠"]],100,function(v){b=v;if(ready)dr()});sl(box,"الطول على الخريطة",1,12,1,3,"سم",function(v){a=v;if(ready)dr()});
  T=task(box,done,function(){P.b0=pick([100,200,500,1000]);P.a0=R(2,10);return "اضبط مقياس الرسم والطول بحيث تمثّل المسافة <b>"+ar(P.a0*P.b0/100)+" م</b> في الواقع"},function(){return a*b==P.a0*P.b0})}
 ready=1;dr()};

/* ---------- الدائرة: basic / sector / inscribed / pie ---------- */
MA.circle=function(box,done,P){var kd=P.kind,PI=3.14,W=340,T,ready=0,dsp=info(box),r=3,th=90,seg=false,sv,A_=200,B_=320,C_=100,vals=[6,4,8,2],cats=P.cats||[["الرياضة","#00a152"],["القراءة","#ffc107"],["الرسم","#2979ff"],["الموسيقى","#e53935"]],tgt={};
 function pol(cx,cy,rr,deg){var a=deg*Math.PI/180;return [cx+rr*Math.cos(a),cy-rr*Math.sin(a)]}
 if(kd=="basic"){sv=svgBox(box,W,220);
  function dr(){sv.innerHTML="";var sc=Math.min(90/r,14)*1,R_=r*sc,cx=100,cy=100;S("circle",{cx:cx,cy:cy,r:R_,fill:"#a7e8c3",stroke:"#0a5230","stroke-width":3},sv);S("line",{x1:cx-R_,y1:cy,x2:cx+R_,y2:cy,stroke:"#2979ff","stroke-width":3},sv);S("line",{x1:cx,y1:cy,x2:cx,y2:cy-R_,stroke:"#d63c3c","stroke-width":3},sv);S("circle",{cx:cx,cy:cy,r:4,fill:"#0a5230"},sv);
   var t1=S("text",{x:cx+4,y:cy-R_/2,"font-size":12,"font-weight":800,fill:"#d63c3c"},sv);t1.textContent="نق";var t2=S("text",{x:cx,y:cy+16,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#2979ff"},sv);t2.textContent="القطر";
   var C=2*PI*r,d=2*r,k=Math.min(1,150/(C*sc)),ux=190,uy=60,seglen=d*sc;var cur=0,y0=140;
   var t3=S("text",{x:200,y:20,"font-size":12,"font-weight":800,fill:"#0a5230"},sv);t3.textContent="المحيط مفروداً:";S("rect",{x:200,y:28,width:Math.min(C*sc,135)*1,height:14,rx:4,fill:"#ffc107",stroke:"#0a5230"},sv);
   var tot=Math.min(C*sc,135),scl=tot/(C*sc),bx=200,by=52;for(var i=0;i<3;i++){S("rect",{x:bx+i*d*sc*scl,y:by,width:d*sc*scl-2,height:14,rx:3,fill:"#2979ff"},sv)}S("rect",{x:bx+3*d*sc*scl,y:by,width:(C-3*d)*sc*scl,height:14,rx:3,fill:"#ff6d00"},sv);
   var t4=S("text",{x:200,y:84,"font-size":11,fill:"#0a5230"},sv);t4.textContent="٣ أقطار + ٠٫١٤ من القطر ≈ المحيط";
   dsp.innerHTML="المحيط = ٢ ط نق = ٢ × ٣٫١٤ × "+ar(r)+" = <b>"+N(C,2)+" سم</b><br>المساحة = ط نق² = ٣٫١٤ × "+ar(r)+"² = <b>"+N(PI*r*r,2)+" سم²</b><small>المحيط ÷ القطر = "+N(C/d,2)+" = ط في كلّ دائرة</small>";if(ready)T.check()}
  sl(box,"نصف القطر",1,12,1,3,"سم",function(x){r=x;if(ready)dr()});
  T=task(box,done,function(){var r0=R(2,10),w=R(0,1);tgt={w:w,v:w?PI*r0*r0:2*PI*r0};return "اضبط نصف القطر ليكون "+(w?"<b>مساحة الدائرة ≈ "+N(tgt.v,2)+" سم²</b>":"<b>محيط الدائرة ≈ "+N(tgt.v,2)+" سم</b>")+" (ط = ٣٫١٤)"},function(){return Math.abs((tgt.w?PI*r*r:2*PI*r)-tgt.v)<.01});ready=1;dr()}
 else if(kd=="sector"){sv=svgBox(box,W,230);
  function dr2(){sv.innerHTML="";var sc=Math.min(95/r,13),R_=r*sc,cx=170,cy=118;S("circle",{cx:cx,cy:cy,r:R_,fill:"#fff",stroke:"#0a5230","stroke-width":2.5},sv);
   var p0=pol(cx,cy,R_,90),p1=pol(cx,cy,R_,90-th),big=th>180?1:0;
   if(th>=360)S("circle",{cx:cx,cy:cy,r:R_,fill:"#7fd8a5"},sv);else if(th>0){S("path",{d:"M"+cx+" "+cy+"L"+p0[0]+" "+p0[1]+"A"+R_+" "+R_+" 0 "+big+" 1 "+p1[0]+" "+p1[1]+"Z",fill:"#7fd8a5",stroke:"#0a5230","stroke-width":2.5},sv);
    if(seg)S("path",{d:"M"+p0[0]+" "+p0[1]+"A"+R_+" "+R_+" 0 "+big+" 1 "+p1[0]+" "+p1[1]+"Z",fill:"#ffc107",stroke:"#d63c3c","stroke-width":2.5},sv)}
   var t=S("text",{x:cx,y:cy+(th<180?-8:6),"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#0a5230"},sv);t.textContent=N(th,0)+"°";
   var f=th/360,arc=f*2*PI*r,ar_=f*PI*r*r,tri=.5*r*r*Math.sin(th*Math.PI/180);
   dsp.innerHTML="القطاع = "+fr(th,360)+" من الدائرة<br>طول القوس = "+N(f,3)+" × ٢ ط نق = <b>"+N(arc,2)+" سم</b><br>مساحة القطاع = "+N(f,3)+" × ط نق² = <b>"+N(ar_,2)+" سم²</b>"+(seg?"<br>مساحة القطعة الدائرية = القطاع − المثلث = "+N(ar_,2)+" − "+N(tri,2)+" = <b>"+N(ar_-tri,2)+" سم²</b>":"");if(ready)T.check()}
  sl(box,"نصف القطر",2,10,1,5,"سم",function(x){r=x;if(ready)dr2()});sl(box,"زاوية القطاع",10,360,10,90,"°",function(x){th=x;if(ready)dr2()});
  chips(box,"إظهار",[[0,"القطاع فقط"],[1,"القطعة الدائرية"]],0,function(v){seg=!!v;dr2()});
  T=task(box,done,function(){var r0=R(3,10),t0=pick([60,90,120,180,270]);tgt={w:R(0,1),r:r0,t:t0};tgt.v=tgt.w?t0/360*PI*r0*r0:t0/360*2*PI*r0;return "اضبط نق والزاوية ليكون "+(tgt.w?"<b>مساحة القطاع ≈ "+N(tgt.v,2)+" سم²</b>":"<b>طول القوس ≈ "+N(tgt.v,2)+" سم</b>")},function(){return Math.abs((tgt.w?th/360*PI*r*r:th/360*2*PI*r)-tgt.v)<.02});ready=1;dr2()}
 else if(kd=="inscribed"){sv=svgBox(box,W,250);var cx=170,cy=125,R_=100,ang={A:200,B:320,C:100};
  var base=S("g",null,sv),g=S("g",null,sv),hs={};
  ["A","B","C"].forEach(function(k){var h=S("g",null,sv);S("circle",{r:22,fill:"transparent"},h);S("circle",{r:9,fill:k=="C"?"#ffc107":"#00a152",stroke:"#0a5230","stroke-width":3},h);var t=S("text",{y:-14,"text-anchor":"middle","font-size":14,"font-weight":800,fill:"#0a5230"},h);t.textContent=k;hs[k]=h;drag(sv,h,function(x,y){ang[k]=Math.round(Math.atan2(-(y-cy),x-cx)*180/Math.PI/5)*5;upd()})});
  function ptA(k){return pol(cx,cy,R_,ang[k])}
  function upd(){base.innerHTML="";g.innerHTML="";S("circle",{cx:cx,cy:cy,r:R_,fill:"#f1fbf5",stroke:"#0a5230","stroke-width":2.5},base);["A","B","C"].forEach(function(k){var p=ptA(k);hs[k].setAttribute("transform","translate("+p[0]+","+p[1]+")")});
   var A=ptA("A"),B=ptA("B"),C=ptA("C");S("polyline",{points:A.join(",")+" "+cx+","+cy+" "+B.join(","),fill:"none",stroke:"#d63c3c","stroke-width":3},g);S("polyline",{points:A.join(",")+" "+C.join(",")+" "+B.join(","),fill:"none",stroke:"#2979ff","stroke-width":3},g);S("circle",{cx:cx,cy:cy,r:4,fill:"#0a5230"},g);
   var u=[A[0]-C[0],A[1]-C[1]],w=[B[0]-C[0],B[1]-C[1]],ins=Math.acos((u[0]*w[0]+u[1]*w[1])/(Math.hypot(u[0],u[1])*Math.hypot(w[0],w[1])||1))*180/Math.PI,cen=2*ins;
   var t1=S("text",{x:cx,y:cy+28,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#d63c3c"},g);t1.textContent=N(cen,0)+"°";var t2=S("text",{x:C[0]+(cx-C[0])*.18,y:C[1]+(cy-C[1])*.18+16,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#2979ff"},g);t2.textContent=N(ins,0)+"°";
   dsp.innerHTML="الزاوية المحيطية (الزرقاء) = <b>"+N(ins,0)+"°</b> ، المركزية المرسومة على القوس نفسه (الحمراء) = <b>"+N(cen,0)+"°</b><small>المحيطية = ½ المركزية دائماً ما دامت تُقابل القوس AB نفسه</small>";P.cen=cen;P.ins=ins;T&&T.check()}
  T=task(box,done,function(){tgt={m:R(0,1),v:pick([60,80,100,120,140,180])};return tgt.m?"اسحب A وB وC لتجعل <b>الزاوية المحيطية = "+ar(tgt.v/2)+"°</b>":"اسحب A وB وC لتجعل <b>الزاوية المركزية = "+ar(tgt.v)+"°</b>"},function(){return tgt.m?Math.abs(P.ins-tgt.v/2)<1.5:Math.abs(P.cen-tgt.v)<2.5});upd()}
 else{sv=svgBox(box,W,230);
  function dr3(){sv.innerHTML="";var cx=170,cy=112,R_=95,tot=vals.reduce(function(a,b){return a+b},0)||1,a0=90;
   if(!tot){}vals.forEach(function(v,i){var d=v/tot*360;if(d<=0)return;var p0=pol(cx,cy,R_,a0),p1=pol(cx,cy,R_,a0-d),big=d>180?1:0;if(d>=359.99)S("circle",{cx:cx,cy:cy,r:R_,fill:cats[i][1]},sv);else S("path",{d:"M"+cx+" "+cy+"L"+p0[0]+" "+p0[1]+"A"+R_+" "+R_+" 0 "+big+" 1 "+p1[0]+" "+p1[1]+"Z",fill:cats[i][1],stroke:"#fff","stroke-width":2},sv);
    if(d>20){var m=pol(cx,cy,R_*.62,a0-d/2),t=S("text",{x:m[0],y:m[1]+4,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#fff"},sv);t.textContent=N(d,0)+"°"}a0-=d});
   dsp.innerHTML="مجموع التكرارات = <b>"+ar(tot)+"</b> ← زاوية القطاع = (التكرار ÷ "+ar(tot)+") × ٣٦٠°<br>"+vals.map(function(v,i){return cats[i][0]+": "+ar(v)+" ← "+N(v/tot*360,0)+"° ("+N(v/tot*100,0)+"٪)"}).join(" • ");if(ready)T.check()}
  cats.forEach(function(c,i){sl(box,c[0],0,20,1,vals[i],"",function(x){vals[i]=x;if(ready)dr3()})});
  T=task(box,done,function(){var i=R(0,cats.length-1);tgt={i:i,d:pick([60,72,90,120,144,180])};return "عدّل التكرارات ليصبح <b>قطاع «"+cats[i][0]+"» زاويته "+ar(tgt.d)+"°</b>"},function(){var tot=vals.reduce(function(a,b){return a+b},0);return tot>0&&Math.abs(vals[tgt.i]/tot*360-tgt.d)<.6});ready=1;dr3()}
 };

/* ---------- المستوى الإحداثي: plot / transform / line / system ---------- */
function plane(sv,lim,u,o,labels){var g=S("g",null,sv);for(var i=-lim;i<=lim;i++){S("line",{x1:o+i*u,x2:o+i*u,y1:o-lim*u,y2:o+lim*u,stroke:i?"#e3ece0":"#0a5230","stroke-width":i?1:2.5},g);S("line",{x1:o-lim*u,x2:o+lim*u,y1:o-i*u,y2:o-i*u,stroke:i?"#e3ece0":"#0a5230","stroke-width":i?1:2.5},g);
  if(i&&i%2==0&&labels!==false){var t=S("text",{x:o+i*u,y:o+12,"text-anchor":"middle","font-size":9,fill:"#4b7a5f"},g);t.textContent=N(i);var t2=S("text",{x:o-4,y:o-i*u+3,"text-anchor":"end","font-size":9,fill:"#4b7a5f"},g);t2.textContent=N(i)}}
 var sx=S("text",{x:o+lim*u-4,y:o-6,"font-size":12,"font-weight":800,fill:"#0a5230"},g);sx.textContent="س";var sy=S("text",{x:o+8,y:o-lim*u+10,"font-size":12,"font-weight":800,fill:"#0a5230"},g);sy.textContent="ص";return g}
function cpair(x,y){return "\u2066("+N(x)+" ، "+N(y)+")\u2069"}
MA.coord=function(box,done,P){var kd=P.kind,lim=6,u=25,o=165,sv=svgBox(box,330,330),dsp=info(box),T,tg={},ready=0;plane(sv,lim,u,o);
 function X(x){return o+x*u}function Y(y){return o-y*u}function sn(v){return Math.max(-lim,Math.min(lim,Math.round(v)))}
 var dyn=S("g",null,sv);
 if(kd=="plot"){var px=0,py=0,QN=["","الربع الأول","الربع الثاني","الربع الثالث","الربع الرابع"];
  function quad(x,y){return !x||!y?"على أحد المحورين":x>0&&y>0?QN[1]:x<0&&y>0?QN[2]:x<0&&y<0?QN[3]:QN[4]}
  function upd(){dyn.innerHTML="";S("line",{x1:X(px),x2:X(px),y1:Y(0),y2:Y(py),stroke:"#ff6d00","stroke-dasharray":"4 3","stroke-width":2},dyn);S("line",{x1:X(0),x2:X(px),y1:Y(py),y2:Y(py),stroke:"#ff6d00","stroke-dasharray":"4 3","stroke-width":2},dyn);S("circle",{cx:X(px),cy:Y(py),r:9,fill:"#ffc107",stroke:"#0a5230","stroke-width":3},dyn);dsp.innerHTML="النقطة <b>"+cpair(px,py)+"</b> — "+quad(px,py)+"<small>الإحداثي السيني أوّلاً (أفقي) ثم الصادي (رأسي)</small>";T&&T.check()}
  drag(sv,sv,function(x,y){px=sn((x-o)/u);py=sn((o-y)/u);upd()});
  T=task(box,done,function(){if(Math.random()<.65){tg={x:R(-5,5),y:R(-5,5)};if(!tg.x&&!tg.y)tg.x=3;return "ضع النقطة على <b>"+cpair(tg.x,tg.y)+"</b> (اضغط على المستوى أو اسحب)"}var q=R(1,4);tg={q:q};return "ضع نقطةً في <b>"+QN[q]+"</b>"},function(){if(tg.q)return tg.q==1?px>0&&py>0:tg.q==2?px<0&&py>0:tg.q==3?px<0&&py<0:px>0&&py<0;return px==tg.x&&py==tg.y});upd()}
 else if(kd=="transform"){var type="t",dx=0,dy=0,ready2=0,ghost=S("g",null,sv);var TRI;
  function ap(p,ty,ddx,ddy){return ty=="t"?[p[0]+ddx,p[1]+ddy]:ty=="x"?[p[0],-p[1]]:ty=="y"?[-p[0],p[1]]:[-p[0],-p[1]]}
  function poly(g,pts,fill,stroke,dash){S("polygon",{points:pts.map(function(p){return X(p[0])+","+Y(p[1])}).join(" "),fill:fill,stroke:stroke,"stroke-width":2.5,"stroke-dasharray":dash||"","stroke-linejoin":"round"},g)}
  function upd(){dyn.innerHTML="";ghost.innerHTML="";poly(ghost,tg.G,"rgba(255,193,7,.25)","#e0a100","6 4");poly(dyn,TRI,"rgba(0,161,82,.3)","#0a5230");var im=TRI.map(function(p){return ap(p,type,dx,dy)});poly(dyn,im,"rgba(41,121,255,.25)","#2979ff");
   var lb=["A","B","C"];TRI.forEach(function(p,i){var t=S("text",{x:X(p[0])+5,y:Y(p[1])-5,"font-size":11,"font-weight":800,fill:"#0a5230"},dyn);t.textContent=lb[i]});im.forEach(function(p,i){var t=S("text",{x:X(p[0])+5,y:Y(p[1])-5,"font-size":11,"font-weight":800,fill:"#2979ff"},dyn);t.textContent=lb[i]+"′"});
   dsp.innerHTML="A"+cpair(TRI[0][0],TRI[0][1])+" ← A′<b>"+cpair(im[0][0],im[0][1])+"</b><small>"+(type=="t"?"انسحاب بمقدار ("+N(dx)+" ، "+N(dy)+"): نضيف إلى كلّ إحداثي":type=="x"?"انعكاس حول محور السينات: تتغيّر إشارة الإحداثي الصادي":type=="y"?"انعكاس حول محور الصادات: تتغيّر إشارة الإحداثي السيني":"انعكاس حول نقطة الأصل: تتغيّر الإشارتان")+"</small>";T&&T.check()}
  var ch=chips(box,"نوع التحويل",[["t","انسحاب"],["x","انعكاس س"],["y","انعكاس ص"]],"t",function(v){type=v;sdx.hide(v!="t");sdy.hide(v!="t");upd()});
  var sdx=sl(box,"الإزاحة الأفقية",-6,6,1,0,"",function(v){dx=v;if(ready)upd()}),sdy=sl(box,"الإزاحة الرأسية",-6,6,1,0,"",function(v){dy=v;if(ready)upd()});
  T=task(box,done,function(){var a=R(-3,1),b=R(-3,1);TRI=[[a,b],[a+R(2,3),b],[a+R(0,2),b+R(2,3)]];var ty=pick(["t","x","y"]),tx=R(-3,3),ty2=R(-3,3);if(ty=="t"&&!tx&&!ty2)tx=2;tg={ty:ty,dx:tx,dy:ty2,G:TRI.map(function(p){return ap(p,ty,tx,ty2)})};type="t";dx=0;dy=0;ch.set("t");sdx.q(0);sdy.q(0);sdx.hide(false);sdy.hide(false);return "حرّك المثلث ABC ليطابق <b>الشكل المنقّط (الظلّ)</b>: اختر نوع التحويل المناسب وضبط الإزاحة"},function(){var im=TRI.map(function(p){return ap(p,type,dx,dy)});return im.every(function(p,i){return p[0]==tg.G[i][0]&&p[1]==tg.G[i][1]})});T.redraw=function(){upd()};ready=1;upd()}
 else if(kd=="line"){var A=[-2,-1],B=[2,1];var line=S("g",null,sv),hs={};
  function eq(a,b){var dxx=B[0]-A[0],dyy=B[1]-A[1];if(!dxx)return "س = "+N(A[0]);var m=red(dyy,dxx),bn=red(A[1]*dxx-dyy*A[0],dxx),s="ص = ";if(!m[0])s+=rf(bn[0],bn[1]);else{var cf=m[1]==1?(m[0]==1?"":m[0]==-1?"−":N(m[0])):(m[0]<0?"−":"")+fr(Math.abs(m[0]),m[1]);s+=cf+"س";if(bn[0])s+=(bn[0]<0?" − ":" + ")+rf(Math.abs(bn[0]),bn[1])}return s}
  function upd(){line.innerHTML="";var dxx=B[0]-A[0],dyy=B[1]-A[1];if(dxx||dyy){var kx=dxx?(6.5-A[0])/dxx:0,k0=dxx?(-6.5-A[0])/dxx:0;if(!dxx){S("line",{x1:X(A[0]),x2:X(A[0]),y1:Y(-6.5),y2:Y(6.5),stroke:"#2979ff","stroke-width":2},line)}else S("line",{x1:X(-6.5),y1:Y(A[1]+dyy*k0),x2:X(6.5),y2:Y(A[1]+dyy*kx),stroke:"#2979ff","stroke-width":2},line)}
   S("line",{x1:X(A[0]),y1:Y(A[1]),x2:X(B[0]),y2:Y(B[1]),stroke:"#d63c3c","stroke-width":4,"stroke-linecap":"round"},line);var M=[(A[0]+B[0])/2,(A[1]+B[1])/2];S("circle",{cx:X(M[0]),cy:Y(M[1]),r:5,fill:"#fff",stroke:"#e0a100","stroke-width":3},line);
   ["A","B"].forEach(function(k){var p=k=="A"?A:B;hs[k].setAttribute("transform","translate("+X(p[0])+","+Y(p[1])+")")});
   var d2=dxx*dxx+dyy*dyy,sq=Math.sqrt(d2),sl_=dxx?rf(dyy,dxx):"غير معرّف (مستقيم رأسي)";
   dsp.innerHTML="A"+cpair(A[0],A[1])+" ، B"+cpair(B[0],B[1])+"<br>المسافة = √("+N(dxx)+"² + "+N(dyy)+"²) = √"+ar(d2)+" = <b>"+N(sq,2)+"</b><br>المنتصف = <b>"+cpair(M[0],M[1])+"</b><br>الميل = "+(dxx?N(dyy)+" ÷ "+pn(dxx)+" = ":"")+"<b>"+sl_+"</b><br>المعادلة: <b>"+eq()+"</b>";T&&T.check()}
  ["A","B"].forEach(function(k){var h=S("g",null,sv);S("circle",{r:22,fill:"transparent"},h);S("circle",{r:9,fill:k=="A"?"#d63c3c":"#ffc107",stroke:"#0a5230","stroke-width":3},h);var t=S("text",{y:-14,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#0a5230"},h);t.textContent=k;hs[k]=h;drag(sv,h,function(x,y){var p=[sn((x-o)/u),sn((o-y)/u)],q=k=="A"?B:A;if(p[0]==q[0]&&p[1]==q[1])return;if(k=="A")A=p;else B=p;upd()})});
  var fc=P.focus||["dist","mid","slope","eq"],cur;
  var tr={dist:function(){var q=pick([[5,"٥"],[10,"١٠"],[13,"١٣"]]);tg={d2:q[0]*q[0]};return "اجعل المسافة بين A وB تساوي <b>"+q[1]+"</b> وحدات"},mid:function(){tg={x:R(-3,3),y:R(-3,3)};return "اجعل منتصف AB هو النقطة <b>"+cpair(tg.x,tg.y)+"</b>"},slope:function(){var m=pick([[2,1],[-1,1],[1,2],[-3,2],[3,1],[-2,1],[2,3]]);tg={n:m[0],d:m[1]};return "اجعل <b>ميل</b> المستقيم AB يساوي <b>"+rf(m[0],m[1])+"</b>"},eq:function(){tg={m:pick([-2,-1,1,2]),b:R(-3,3)};return "اجعل المستقيم AB هو <b>ص = "+(tg.m==1?"":tg.m==-1?"−":N(tg.m))+"س"+(tg.b?(tg.b<0?" − ":" + ")+N(Math.abs(tg.b)):"")+"</b>"}};
  var ck={dist:function(){var dx_=B[0]-A[0],dy_=B[1]-A[1];return dx_*dx_+dy_*dy_==tg.d2},mid:function(){return A[0]+B[0]==2*tg.x&&A[1]+B[1]==2*tg.y},slope:function(){var dx_=B[0]-A[0],dy_=B[1]-A[1];return dx_!=0&&dy_*tg.d==dx_*tg.n},eq:function(){var dx_=B[0]-A[0],dy_=B[1]-A[1];return dx_!=0&&dy_==tg.m*dx_&&A[1]==tg.m*A[0]+tg.b}};
  T=task(box,done,function(){cur=pick(fc);return tr[cur]()},function(){return ck[cur]()});upd()}
 else{var Pt=[0,0],clip,lines=S("g",null,sv);
  var id="macl"+(++UID);var cp=S("clipPath",{id:id},sv);S("rect",{x:o-lim*u,y:o-lim*u,width:2*lim*u,height:2*lim*u},cp);lines.setAttribute("clip-path","url(#"+id+")");
  function es(a,b,c){var s="";if(a)s+=(a==1?"":a==-1?"−":N(a))+"س";if(b)s+=(s?(b<0?" − ":" + "):(b<0?"−":""))+(Math.abs(b)==1?"":N(Math.abs(b)))+"ص";return s+" = "+N(c)}
  var ph=S("g",null,sv);S("circle",{r:22,fill:"transparent"},ph);S("circle",{r:9,fill:"#ffc107",stroke:"#0a5230","stroke-width":3},ph);
  function upd(){lines.innerHTML="";tg.E.forEach(function(e,i){var a=e[0],b=e[1],c=e[2],col=i?"#e53935":"#2979ff";if(b)S("line",{x1:X(-8),y1:Y((c+8*a)/b),x2:X(8),y2:Y((c-8*a)/b),stroke:col,"stroke-width":3},lines);else S("line",{x1:X(c/a),x2:X(c/a),y1:Y(-8),y2:Y(8),stroke:col,"stroke-width":3},lines)});
   ph.setAttribute("transform","translate("+X(Pt[0])+","+Y(Pt[1])+")");var ok=true,h="النقطة <b>"+cpair(Pt[0],Pt[1])+"</b><br>";tg.E.forEach(function(e,i){var v=e[0]*Pt[0]+e[1]*Pt[1],g=v==e[2];if(!g)ok=false;h+='<span style="color:'+(i?"#e53935":"#2979ff")+'">'+es(e[0],e[1],e[2])+"</span> : "+N(e[0])+"×"+pn(Pt[0])+" + "+N(e[1])+"×"+pn(Pt[1])+" = "+N(v)+(g?" ✓":" ✗")+"<br>"});dsp.innerHTML=h;T&&T.check()}
  drag(sv,ph,function(x,y){Pt=[sn((x-o)/u),sn((o-y)/u)];upd()});drag(sv,sv,function(x,y){Pt=[sn((x-o)/u),sn((o-y)/u)];upd()});
  T=task(box,done,function(){var x0,y0,E;do{x0=R(-4,4);y0=R(-4,4);var a1=pick([-3,-2,-1,0,1,2,3]),b1=pick([-3,-2,-1,1,2,3]),a2=pick([-3,-2,-1,1,2,3]),b2=pick([-3,-2,-1,0,1,2,3]);E=[[a1,b1,a1*x0+b1*y0],[a2,b2,a2*x0+b2*y0]]}while(a1*b2-a2*b1==0||(!a1&&!b1)||(!a2&&!b2));tg={E:E};Pt=[0,0];return "اسحب النقطة إلى <b>نقطة تقاطع المستقيمين</b> — هي حلّ المعادلتين معاً"},function(){return tg.E.every(function(e){return e[0]*Pt[0]+e[1]*Pt[1]==e[2]})});T.redraw=function(){upd()};upd()}
 ready=1;T.check&&0};

/* ---------- الزوايا: lines (متقابلة بالرأس/متجاورة) / comp (متتامّة) / parallel (مستقيمان متوازيان وقاطع) / polygon ---------- */
MA.angles=function(box,done,P){var kd=P.kind,W=340,T,tg={},dsp=info(box),ready=0,th=60,sv;
 function pol(cx,cy,r,d){var a=d*Math.PI/180;return [cx+r*Math.cos(a),cy-r*Math.sin(a)]}
 function sector(g,cx,cy,r,a0,a1,fill,txt,tc){var p0=pol(cx,cy,r,a0),p1=pol(cx,cy,r,a1),big=(a1-a0)>180?1:0;S("path",{d:"M"+cx+" "+cy+"L"+p0[0]+" "+p0[1]+"A"+r+" "+r+" 0 "+big+" 0 "+p1[0]+" "+p1[1]+"Z",fill:fill,"fill-opacity":.85,stroke:"#fff","stroke-width":1.5},g);if(txt){var m=pol(cx,cy,r*.62,(a0+a1)/2),t=S("text",{x:m[0],y:m[1]+4,"text-anchor":"middle","font-size":12,"font-weight":800,fill:tc||"#0a5230"},g);t.textContent=txt}}
 if(kd=="lines"){sv=svgBox(box,W,240);var cx=170,cy=120,cols=["#00a152","#ffc107","#00a152","#ffc107"],g=S("g",null,sv),h=S("g",null,sv);S("circle",{r:22,fill:"transparent"},h);S("circle",{r:9,fill:"#d63c3c",stroke:"#fff","stroke-width":3},h);
  function upd(){g.innerHTML="";var R_=95,as=[[0,th],[th,180],[180,180+th],[180+th,360]],lb=["١","٢","٣","٤"],vv=[th,180-th,th,180-th];as.forEach(function(a,i){sector(g,cx,cy,70,a[0],a[1],cols[i],lb[i]=="٠"?"":"∠"+lb[i]+" = "+N(vv[i],0)+"°","#0a5230")});
   var p=pol(cx,cy,R_,th),q=pol(cx,cy,R_,th+180);S("line",{x1:cx-R_,x2:cx+R_,y1:cy,y2:cy,stroke:"#0a5230","stroke-width":3},g);S("line",{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:"#0a5230","stroke-width":3},g);h.setAttribute("transform","translate("+p[0]+","+p[1]+")");
   dsp.innerHTML="∠١ = ∠٣ = <b>"+N(th,0)+"°</b> (متقابلتان بالرأس) ، ∠٢ = ∠٤ = <b>"+N(180-th,0)+"°</b><small>∠١ + ∠٢ = "+N(th,0)+"° + "+N(180-th,0)+"° = ١٨٠° (متجاورتان على مستقيم)</small>";P.th=th;T&&T.check()}
  drag(sv,h,function(x,y){var a=Math.atan2(-(y-cy),x-cx)*180/Math.PI;if(a<0)a+=180;a=Math.round(a/5)*5;th=Math.max(15,Math.min(165,a));upd()});
  T=task(box,done,function(){var k=R(1,4),v=pick([30,40,50,60,70,110,120,130,140,150]);tg={th:(k==1||k==3)?v:180-v};return "حرّك المقبض (النقطة الحمراء) حتى تصبح <b>∠"+ar(k)+" = "+ar(v)+"°</b>"},function(){return th==tg.th});upd()}
 else if(kd=="comp"){sv=svgBox(box,W,230);var cx=60,cy=200,g=S("g",null,sv),h=S("g",null,sv);S("circle",{r:22,fill:"transparent"},h);S("circle",{r:9,fill:"#d63c3c",stroke:"#fff","stroke-width":3},h);
  function upd(){g.innerHTML="";var R_=170;sector(g,cx,cy,90,0,th,"#00a152","∠١ = "+N(th,0)+"°","#fff");sector(g,cx,cy,90,th,90,"#ffc107","∠٢ = "+N(90-th,0)+"°","#3e2b00");
   S("line",{x1:cx,y1:cy,x2:cx+R_,y2:cy,stroke:"#0a5230","stroke-width":3},g);S("line",{x1:cx,y1:cy,x2:cx,y2:cy-R_,stroke:"#0a5230","stroke-width":3},g);S("path",{d:"M"+(cx+14)+" "+cy+"V"+(cy-14)+"H"+cx,fill:"none",stroke:"#0a5230","stroke-width":2},g);
   var p=pol(cx,cy,R_,th);S("line",{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:"#d63c3c","stroke-width":3},g);h.setAttribute("transform","translate("+p[0]+","+p[1]+")");
   dsp.innerHTML="∠١ + ∠٢ = "+N(th,0)+"° + "+N(90-th,0)+"° = <b>٩٠°</b><small>زاويتان مجموعهما ٩٠° تُسمّيان متتامّتين؛ مُتمّمة "+N(th,0)+"° هي "+N(90-th,0)+"°</small>";P.th=th;T&&T.check()}
  drag(sv,h,function(x,y){var a=Math.atan2(-(y-cy),x-cx)*180/Math.PI;th=Math.max(5,Math.min(85,Math.round(a/5)*5));upd()});
  T=task(box,done,function(){var v=R(1,17)*5;if(v==th)v+=5;tg={a:v};return "اجعل الزاوية <b>∠١ = "+ar(v)+"°</b> فتصبح متمّمتها <b>"+ar(90-v)+"°</b>"},function(){return th==tg.a});upd()}
 else if(kd=="parallel"){sv=svgBox(box,W,260);var cx=170,y1=80,y2=180,cols=["#00a152","#ffc107"],g=S("g",null,sv),h=S("g",null,sv),sel=null;S("circle",{r:22,fill:"transparent"},h);S("circle",{r:9,fill:"#d63c3c",stroke:"#fff","stroke-width":3},h);
  var ANG={1:[0,1],2:[1,0],3:[1,1],4:[0,0]};
  function ang(k){var s=(k-1)%4,up=(s<2);var base=[th,180-th,th,180-th][s];return base}
  function upd(){g.innerHTML="";var x1=cx,x2=cx+(y2-y1)/Math.tan(th*Math.PI/180)*-1;
   /* القاطع يمرّ بالنقطتين (x1،y1) و(x2،y2) بزاوية th مع الأفقي */
   var dx=(y2-y1)/Math.tan(th*Math.PI/180);x2=x1-dx;
   S("line",{x1:15,x2:W-15,y1:y1,y2:y1,stroke:"#0a5230","stroke-width":3},g);S("line",{x1:15,x2:W-15,y1:y2,y2:y2,stroke:"#0a5230","stroke-width":3},g);
   var ex=(x2-x1)/(y2-y1),ta=y1-45,tb=y2+45;S("line",{x1:x1+ex*(ta-y1),y1:ta,x2:x1+ex*(tb-y1),y2:tb,stroke:"#2979ff","stroke-width":3},g);
   /* الزوايا الثمانية: عند كلّ تقاطع أربع: ١(أعلى يمين) ٢(أعلى يسار) ٣(أسفل يسار) ٤(أسفل يمين) */
   [[x1,y1,0],[x2,y2,4]].forEach(function(pt){var qs=[[0,th],[th,180],[180,180+th],[180+th,360]];qs.forEach(function(q,i){var k=pt[2]+i+1,m=(q[0]+q[1])/2,isSel=sel==k;var pp=pol(pt[0],pt[1],26,m);var p0=pol(pt[0],pt[1],24,q[0]),p1=pol(pt[0],pt[1],24,q[1]);
     var path=S("path",{d:"M"+pt[0]+" "+pt[1]+"L"+p0[0]+" "+p0[1]+"A24 24 0 0 0 "+p1[0]+" "+p1[1]+"Z",fill:isSel?"#ffc107":(tg.hi==k?"#00a152":"#e8f5e9"),"fill-opacity":isSel||tg.hi==k?.9:.6,stroke:"#0a5230","stroke-width":1},g);path.style.cursor="pointer";noswipe(path);path.addEventListener("pointerdown",function(e){e.stopPropagation();pick_(k)});
     var lb=S("text",{x:pt[0]+Math.cos(m*Math.PI/180)*40,y:pt[1]-Math.sin(m*Math.PI/180)*40+4,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#0a5230"},g);lb.textContent=ar(k)})});
   var hx=x1+ex*(ta-y1);h.setAttribute("transform","translate("+hx+","+ta+")");
   dsp.innerHTML="الزاوية "+(tg.hi?ar(tg.hi)+" = ":"")+(tg.hi?"<b>"+N(ang(tg.hi),0)+"°</b>":"")+"<small>المستقيمان المتوازيان يُنتجان زوايا متساوية أو متكاملة (مجموعها ١٨٠°) — حرّك القاطع لترى</small>"}
  function pick_(k){if(!tg.rel||tg.done)return;var ok=k==tg.ans;if(ok){tg.done=1;sel=k;upd();dsp.innerHTML="✅ <b>"+tg.name+"</b>: ∠"+ar(tg.hi)+" = "+N(ang(tg.hi),0)+"° و ∠"+ar(k)+" = "+N(ang(k),0)+"°"+(tg.eq?" (متساويتان)":" (مجموعهما ١٨٠°)");T.check()}else{sel=k;upd();dsp.innerHTML="<span class=bd>ليست هذه</span> — ∠"+ar(k)+" = "+N(ang(k),0)+"° ، والمطلوب "+tg.name+" للزاوية المظلّلة ∠"+ar(tg.hi)}}
  drag(sv,h,function(x,y){var dx=x-cx,dy=y-(y1-45),a=Math.atan2(-(y-y1),x-cx)*180/Math.PI;a=Math.round(Math.abs(a)/5)*5;if(a>90)a=a;th=Math.max(30,Math.min(150,a));upd()});
  var REL={"مناظرة":function(k){return k<=4?k+4:k-4},"متبادلة داخلياً":function(k){return {3:5,5:3,4:6,6:4}[k]},"متحالفة (داخلية على جهة واحدة)":function(k){return {4:5,5:4,3:6,6:3}[k]},"متبادلة خارجياً":function(k){return {1:7,7:1,2:8,8:2}[k]}};
  T=task(box,done,function(){var nm=pick(Object.keys(REL)),k,a;do{k=R(1,8);a=REL[nm](k)}while(!a);tg={hi:k,name:nm,ans:a,rel:1,done:0,eq:nm!="متحالفة (داخلية على جهة واحدة)"};sel=null;return "اضغط على الزاوية <b>"+nm+"</b> للزاوية المظلّلة بالأخضر (∠"+ar(k)+")"},function(){return !!tg.done});T.redraw=function(){upd()};upd()}
 else{sv=svgBox(box,W,250);var n=5,cx=170,cy=130,R_=100,ready2=0;
  function upd(){sv.innerHTML="";var pts=[];for(var i=0;i<n;i++)pts.push(pol(cx,cy,R_,90+i*360/n));
   for(var i=1;i<n-1;i++)S("polygon",{points:[pts[0],pts[i],pts[i+1]].map(function(p){return p.join(",")}).join(" "),fill:["#a7e8c3","#ffe082","#b3d9ff","#f8bbd0","#d1c4e9","#c5e1a5","#ffccbc"][(i-1)%7],stroke:"#0a5230","stroke-width":1.5},sv);
   S("polygon",{points:pts.map(function(p){return p.join(",")}).join(" "),fill:"none",stroke:"#0a5230","stroke-width":3,"stroke-linejoin":"round"},sv);
   dsp.innerHTML="عدد الأضلاع = "+ar(n)+" ← عدد المثلثات = "+ar(n)+" − ٢ = <b>"+ar(n-2)+"</b><br>مجموع الزوايا الداخلية = "+ar(n-2)+" × ١٨٠° = <b>"+ar((n-2)*180)+"°</b><small>"+(n>=3?"إن كان منتظماً فكلّ زاوية = "+N((n-2)*180/n,1)+"°":"")+"</small>";P.n=n;P.sum=(n-2)*180;ready2&&T.check()}
  sl(box,"عدد الأضلاع",3,12,1,5,"",function(v){n=v;upd()});
  T=task(box,done,function(){var m=R(3,12);tg={s:(m-2)*180};return "اختر عدد الأضلاع لتكون <b>مجموع الزوايا الداخلية = "+ar(tg.s)+"°</b>"},function(){return (n-2)*180==tg.s});ready2=1;upd()}
 };

/* ---------- المجموعات: مخطّط فن بالسحب ---------- */
MA.venn=function(box,done,P){var W=340,H=300,sv=svgBox(box,W,H),T,tg,pos={},dsp=info(box),chips_=[],els=[];
 var PAIRS=[["الأعداد الزوجية",function(n){return n%2==0},"مضاعفات ٣",function(n){return n%3==0}],["الأعداد الأولية",isPrime,"الأعداد الفردية",function(n){return n%2==1}],["أقل من ٧",function(n){return n<7},"الأعداد الزوجية",function(n){return n%2==0}],["مضاعفات ٢",function(n){return n%2==0},"مضاعفات ٤",function(n){return n%4==0}],["مضاعفات ٣",function(n){return n%3==0},"أكبر من ٥",function(n){return n>5}]];
 var cA=[125,105],cB=[215,105],RR=72;
 function inC(c,x,y){return Math.hypot(x-c[0],y-c[1])<RR}
 function zone(x,y){if(y>205)return null;return [inC(cA,x,y),inC(cB,x,y)]}
 function dr(){sv.innerHTML="";S("rect",{x:6,y:6,width:W-12,height:200,rx:12,fill:"#fffdf3",stroke:"#0a5230","stroke-width":2},sv);var uu=S("text",{x:16,y:24,"font-size":13,"font-weight":800,fill:"#0a5230"},sv);uu.textContent="ش (المجموعة الكلية)";
  S("circle",{cx:cA[0],cy:cA[1],r:RR,fill:"rgba(0,161,82,.18)",stroke:"#00a152","stroke-width":3},sv);S("circle",{cx:cB[0],cy:cB[1],r:RR,fill:"rgba(255,193,7,.25)",stroke:"#e0a100","stroke-width":3},sv);
  var ta=S("text",{x:cA[0]-34,y:cA[1]-RR-6,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#007a3d"},sv);ta.textContent="أ: "+tg.na;var tb=S("text",{x:cB[0]+34,y:cB[1]-RR-6,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#b28900"},sv);tb.textContent="ب: "+tg.nb;
  S("rect",{x:6,y:212,width:W-12,height:82,rx:12,fill:"#f5f1e3",stroke:"#e9dfc8","stroke-width":2},sv);
  els=[];for(var n=1;n<=12;n++)(function(n){var g=S("g",null,sv),c=S("circle",{r:15,fill:"#fff",stroke:"#0a5230","stroke-width":2.5},g),t=S("text",{y:5,"text-anchor":"middle","font-size":14,"font-weight":800,fill:"#0a5230"},g);t.textContent=ar(n);if(!pos[n])pos[n]=[24+((n-1)%6)*58,240+Math.floor((n-1)/6)*34];els[n]=g;g.setAttribute("transform","translate("+pos[n][0]+","+pos[n][1]+")");
   drag(sv,g,function(x,y){x=Math.max(18,Math.min(W-18,x));y=Math.max(18,Math.min(H-18,y));pos[n]=[x,y];g.setAttribute("transform","translate("+x+","+y+")");mark(n);summary();T.check()})})(n);
  for(var n=1;n<=12;n++)mark(n);summary()}
 function mark(n){var p=pos[n],z=zone(p[0],p[1]),c=els[n].firstChild;if(!z){c.setAttribute("fill","#fff");c.setAttribute("stroke","#0a5230");return}var okA=tg.fa(n),okB=tg.fb(n),good=z[0]==okA&&z[1]==okB;c.setAttribute("fill",good?"#c8f0d8":"#fde9e9");c.setAttribute("stroke",good?"#00a152":"#d63c3c")}
 function placed(){var c=0;for(var n=1;n<=12;n++){var p=pos[n];if(p&&p[1]<=205)c++}return c}
 function allOk(){for(var n=1;n<=12;n++){var p=pos[n],z=zone(p[0],p[1]);if(!z||z[0]!=tg.fa(n)||z[1]!=tg.fb(n))return false}return true}
 function summary(){var A=[],B=[];for(var n=1;n<=12;n++){if(tg.fa(n))A.push(n);if(tg.fb(n))B.push(n)}var I=A.filter(function(x){return B.indexOf(x)>=0}),Un=[];for(var n=1;n<=12;n++)if(tg.fa(n)||tg.fb(n))Un.push(n);var f=function(a){return "{"+(a.length?a.map(ar).join("، "):"∅")+"}"};
  if(allOk())dsp.innerHTML="أ = "+f(A)+" ، ب = "+f(B)+"<br>أ ∩ ب (التقاطع) = <b>"+f(I)+"</b> ، أ ∪ ب (الاتحاد) = <b>"+f(Un)+"</b><br>أ − ب = <b>"+f(A.filter(function(x){return B.indexOf(x)<0}))+"</b> ، ب − أ = <b>"+f(B.filter(function(x){return A.indexOf(x)<0}))+"</b> ، المتمّمة أ′ = <b>"+f(Array.apply(null,Array(12)).map(function(_,i){return i+1}).filter(function(x){return A.indexOf(x)<0}))+"</b>";
  else dsp.innerHTML="اسحب كلّ عددٍ إلى مكانه: داخل دائرة أ فقط، أو ب فقط، أو في التقاطع، أو خارجهما. (وضعتَ "+ar(placed())+" من ١٢)<small>الدائرة الخضراء تعني أنّ مكانه صحيح، والحمراء أنّه خاطئ</small>"}
 T=task(box,done,function(){var q=pick(PAIRS);tg={na:q[0],fa:q[1],nb:q[2],fb:q[3]};pos={};return "ضع الأعداد من ١ إلى ١٢ في مخطّط فن: <b>أ = "+tg.na+"</b> و<b>ب = "+tg.nb+"</b>"},function(){return placed()==12&&allOk()});T.redraw=function(){dr()};dr()};

/* ---------- ميزان المعادلات: ax + b = cx + d ---------- */
MA.balance=function(box,done,P){var L,Rr,T,steps=0,sv=svgBox(box,340,200),dsp=info(box),op="−",kd="c",k=1,sol,tilt=0;
 function term(a,b){var s="";if(a)s+=(a==1?"":a==-1?"−":N(a))+"س";if(b)s+=(s?(b<0?" − ":" + "):"")+(s?N(Math.abs(b)):N(b));return s||"٠"}
 function pan(g,cx,a,b){var y=118;for(var i=0;i<Math.min(Math.abs(a),5);i++){S("rect",{x:cx-48+i*19,y:y-22,width:17,height:20,rx:3,fill:"#00a152",stroke:"#0a5230"},g);var t=S("text",{x:cx-39.5+i*19,y:y-8,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#fff"},g);t.textContent="س"}
  if(Math.abs(a)>5){var tt=S("text",{x:cx,y:y-30,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#0a5230"},g);tt.textContent=ar(Math.abs(a))+" س"}
  for(var j=0;j<Math.min(Math.abs(b),8);j++){S("circle",{cx:cx-42+j*12,cy:y-34,r:5,fill:"#ffc107",stroke:"#b28900"},g)}if(Math.abs(b)>8){var t2=S("text",{x:cx,y:y-44,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#b28900"},g);t2.textContent=ar(Math.abs(b))}}
 function dr(){sv.innerHTML="";var g=S("g",null,sv);S("polygon",{points:"170,170 150,196 190,196",fill:"#0a5230"},g);S("line",{x1:170,y1:170,x2:170,y2:100,stroke:"#0a5230","stroke-width":4},g);
  var beam=S("g",null,g);beam.setAttribute("transform","rotate("+tilt+" 170 100)");S("line",{x1:50,y1:100,x2:290,y2:100,stroke:"#0a5230","stroke-width":5,"stroke-linecap":"round"},beam);
  [[75,L],[265,Rr]].forEach(function(p){var pg=S("g",null,beam);pg.setAttribute("transform","rotate("+(-tilt)+" "+p[0]+" 100)");S("line",{x1:p[0]-40,y1:100,x2:p[0]-52,y2:134,stroke:"#0a5230","stroke-width":2},pg);S("line",{x1:p[0]+40,y1:100,x2:p[0]+52,y2:134,stroke:"#0a5230","stroke-width":2},pg);S("rect",{x:p[0]-56,y:132,width:112,height:7,rx:3,fill:"#0a5230"},pg);var ig=S("g",null,pg);ig.setAttribute("transform","translate("+(p[0]-75)+",12)");pan(ig,75,p[1][0],p[1][1]);
   var lab=S("text",{x:p[0],y:158,"text-anchor":"middle","font-size":14,"font-weight":800,fill:"#0a5230"},pg);lab.textContent=term(p[1][0],p[1][1]).replace(/^٠$/,"٠")});
  var okx=L[0]==1&&L[1]==0&&Rr[0]==0,oky=Rr[0]==1&&Rr[1]==0&&L[0]==0;
  dsp.innerHTML=term(L[0],L[1])+" = "+term(Rr[0],Rr[1])+(okx||oky?"<br>س = <b>"+N(okx?Rr[1]:L[1])+"</b>":"")+"<small>"+(steps?"الخطوات: "+ar(steps)+" — ":"")+"طبّق العملية نفسها على الطرفين فيبقى الميزان متّزناً</small>";T&&T.check()}
 function isSolved(){return (L[0]==1&&L[1]==0&&Rr[0]==0&&Rr[1]==sol)||(Rr[0]==1&&Rr[1]==0&&L[0]==0&&L[1]==sol)}
 function apply(){var l=L.slice(),r=Rr.slice(),m;
  if(op=="+"||op=="−"){var s=op=="+"?1:-1;if(kd=="c"){l[1]+=s*k;r[1]+=s*k}else{l[0]+=s*k;r[0]+=s*k}}
  else if(op=="×"){l=[l[0]*k,l[1]*k];r=[r[0]*k,r[1]*k]}
  else{if([l[0],l[1],r[0],r[1]].some(function(v){return v%k})){dsp.innerHTML="<span class=bd>"+ar(k)+" لا يقسم كلّ الحدود</span> — اختر قاسماً يقسم جميع المعاملات والثوابت، أو اجمع/اطرح أولاً";return}l=l.map(function(v){return v/k});r=r.map(function(v){return v/k})}
  L=l;Rr=r;steps++;tilt=-3;dr();setTimeout(function(){tilt=0;dr()},reduced()?0:180)}
 T=task(box,done,function(){var x=R(1,9),a=R(2,5),b=R(1,9),c=P.both?R(1,a-1):0,d=c?R(0,9):a*x+b-0;if(c){d=(a-c)*x+b}L=[a,b];Rr=[c,c?d:a*x+b];sol=x;steps=0;tilt=0;if(c){Rr=[c,d]}else Rr=[0,a*x+b];return "حلّ المعادلة: اجعل <b>س وحدها</b> في أحد الطرفين"+(P.both?" (ثمّة س في الطرفين)":"")},function(){return isSolved()});T.redraw=function(){dr()};
 chips(box,"العملية على الطرفين",[["+","جمع +"],["−","طرح −"],["×","ضرب ×"],["÷","قسمة ÷"]],"−",function(v){op=v;kc.hide(v!="+"&&v!="−")});
 var kc=chips(box,"",[["c","عدداً"],["x","حدّاً بـ س"]],"c",function(v){kd=v});kc.hide=function(h){kc2.style.display=h?"none":""};var kc2=box.lastChild;
 sl(box,"قيمة العدد (ك)",1,12,1,1,"",function(v){k=v});
 btn(box,"طبّق على الطرفين ⚖️","g",function(){apply()});dr()};

/* ---------- الاحتمال: تجربة تكرارية ---------- */
MA.prob=function(box,done,P){var kd=P.kind,cfg={dice:{n:6,lab:["١","٢","٣","٤","٥","٦"],w:[1,1,1,1,1,1],ev:[["عدد زوجي",function(i){return (i+1)%2==0},[1,2]],["أكبر من ٤",function(i){return i+1>4},[1,3]],["أولي",function(i){return isPrime(i+1)},[1,2]],["من مضاعفات ٣",function(i){return (i+1)%3==0},[1,3]],["أقل من ٣",function(i){return i+1<3},[1,3]],["ليس ٦",function(i){return i+1!=6},[5,6]]]},
  coin2:{n:4,lab:["صص","صك","كص","كك"],w:[1,1,1,1],ev:[["صورة واحدة على الأقل",function(i){return i<3},[3,4]],["صورتان",function(i){return i==0},[1,4]],["كتابتان",function(i){return i==3},[1,4]],["نتيجتان مختلفتان",function(i){return i==1||i==2},[1,2]],["لا شيء سوى الكتابة",function(i){return i==3},[1,4]]]},
  spin:{n:4,lab:["أحمر","أزرق","أخضر","أصفر"],w:[1,2,3,2],ev:[["أحمر",function(i){return i==0},[1,8]],["أزرق",function(i){return i==1},[1,4]],["أخضر",function(i){return i==2},[3,8]],["ليس أحمر",function(i){return i>0},[7,8]],["أزرق أو أصفر",function(i){return i==1||i==3},[1,2]]]}}[kd],W=340,sv=svgBox(box,W,190),dsp=info(box),cnt=[],tot=0,T,ev,ready=0,cols=["#e53935","#2979ff","#00a152","#ffc107","#7e57c2","#ff6d00"],mcq,fb;
 var wsum=cfg.w.reduce(function(a,b){return a+b},0);for(var i=0;i<cfg.n;i++)cnt[i]=0;
 function dr(){sv.innerHTML="";var bw=Math.min(44,280/cfg.n-8),gx=(W-cfg.n*(bw+8))/2+4,Hh=120,base=150;S("line",{x1:10,x2:W-10,y1:base,y2:base,stroke:"#0a5230","stroke-width":2},sv);
  for(var i=0;i<cfg.n;i++){var x=gx+i*(bw+8),f=tot?cnt[i]/tot:0,h=f*Hh*(cfg.n>4?2.2:1.6),th=cfg.w[i]/wsum*Hh*(cfg.n>4?2.2:1.6),inEv=ev&&ev[1](i);
   S("rect",{x:x,y:base-h,width:bw,height:h,rx:4,fill:inEv?"#00a152":"#b0bec5",stroke:"#0a5230"},sv);S("line",{x1:x-3,x2:x+bw+3,y1:base-th,y2:base-th,stroke:"#d63c3c","stroke-width":2.5,"stroke-dasharray":"5 3"},sv);
   var l=S("text",{x:x+bw/2,y:base+16,"text-anchor":"middle","font-size":11,"font-weight":800,fill:"#0a5230"},sv);l.textContent=cfg.lab[i];var c=S("text",{x:x+bw/2,y:base-h-4,"text-anchor":"middle","font-size":10,fill:"#0a5230"},sv);c.textContent=tot?ar(cnt[i]):""}
  var inE=0;if(ev)for(var j=0;j<cfg.n;j++)if(ev[1](j))inE+=cnt[j];
  dsp.innerHTML="عدد المحاولات = <b>"+ar(tot)+"</b>"+(ev?"<br>الحدث «"+ev[0]+"»: تحقّق "+ar(inE)+" مرّة ← التكرار النسبي = <b>"+(tot?N(inE/tot,2):"—")+"</b>":"")+"<small>الخطّ الأحمر المنقّط = الاحتمال النظري (كلّما زادت المحاولات اقترب منه العمود)</small>";if(ready)T.check()}
 function roll(n){for(var k=0;k<n;k++){var r=Math.random()*wsum,a=0,i=0;for(;i<cfg.n;i++){a+=cfg.w[i];if(r<a)break}cnt[Math.min(i,cfg.n-1)]++;tot++}dr()}
 var row=el("div","wgrow");[1,10,100].forEach(function(n){var b=el("button","man g",n==1?"🎲 مرّة":"×"+ar(n));b.type="button";b.onclick=function(){roll(n)};row.appendChild(b)});box.appendChild(row);btn(box,"↺ أعد التجربة","",function(){for(var i=0;i<cfg.n;i++)cnt[i]=0;tot=0;dr()});
 mcq=el("div","mcg");fb=info(box);fb.style.display="none";
 var gotQ=false;
 T=task(box,done,function(){ev=pick(cfg.ev);gotQ=false;mcq.innerHTML="";fb.style.display="none";var cor=ev[2],opts=[cor];var pool=[[1,2],[1,3],[1,4],[2,3],[3,4],[5,6],[1,6],[3,8],[1,8],[7,8]];while(opts.length<3){var q=pick(pool);if(!opts.some(function(o){return o[0]*q[1]==o[1]*q[0]}))opts.push(q)}opts.sort(function(){return Math.random()-.5});
  opts.forEach(function(o){var b=el("button",null,ar(o[0])+"/"+ar(o[1]));b.type="button";b.onclick=function(){if(o[0]*cor[1]==o[1]*cor[0]){b.className="ok";gotQ=true;fb.style.display="";fb.innerHTML="✅ صحيح: احتمال «"+ev[0]+"» = <b>"+ar(cor[0])+"/"+ar(cor[1])+"</b> = (عدد النتائج المناسبة ÷ عدد كلّ النتائج الممكنة)";T.check()}else{b.className="no";fb.style.display="";fb.innerHTML="<span class=bd>ليس هذا</span> — عُدّ النتائج المناسبة للحدث ثمّ اقسمها على مجموع النتائج"+(kd=="spin"?" (القرص مقسوم إلى ٨ أجزاء متساوية: أحمر ١، أزرق ٢، أخضر ٣، أصفر ٢)":"")}};mcq.appendChild(b)});dr();return "احسب احتمال الحدث «<b>"+ev[0]+"</b>» ثم اختبره بالتجربة (٣٠ محاولة على الأقل)"},function(){return gotQ&&tot>=30});
 T.redraw=function(){};var h=el("div","mach","<span>اختر الاحتمال الصحيح:</span>");box.appendChild(h);box.appendChild(mcq);ready=1;dr()};

/* ---------- فيثاغورس: draw (مربّعات على الأضلاع) / conv (عكس النظرية) ---------- */
MA.pyth=function(box,done,P){var kd=P.kind,W=340,H=300,sv=svgBox(box,W,H),dsp=info(box),T,ready=0,a=3,b=4;
 if(kd=="draw"){
  function dr(){sv.innerHTML="";var c=Math.sqrt(a*a+b*b),pts=[[0,0],[a,0],[0,b],[0,-a],[a,-a],[-b,b],[-b,0],[a+b,b+a],[b,a]],xs=[],ys=[];
   var P1=[a,0],Q=[0,b],n=[b,a];var sq3=[P1,Q,[Q[0]+n[0],Q[1]+n[1]],[P1[0]+n[0],P1[1]+n[1]]],sq1=[[0,0],[a,0],[a,-a],[0,-a]],sq2=[[0,0],[0,b],[-b,b],[-b,0]];
   var all=sq1.concat(sq2,sq3,[[0,0]]);var minx=Math.min.apply(null,all.map(function(p){return p[0]})),maxx=Math.max.apply(null,all.map(function(p){return p[0]})),miny=Math.min.apply(null,all.map(function(p){return p[1]})),maxy=Math.max.apply(null,all.map(function(p){return p[1]}));
   var sc=Math.min(310/(maxx-minx),270/(maxy-miny)),ox=(W-sc*(maxx-minx))/2-minx*sc,oy=(H-sc*(maxy-miny))/2+maxy*sc;function pp(p){return (ox+p[0]*sc)+","+(oy-p[1]*sc)}
   function cen(s){return [(s[0][0]+s[2][0])/2,(s[0][1]+s[2][1])/2]}
   [[sq1,"#a7e8c3","#0a5230",a*a,"أ²"],[sq2,"#ffe082","#0a5230",b*b,"ب²"],[sq3,"#b3d9ff","#0a5230",c*c,"ج²"]].forEach(function(q){S("polygon",{points:q[0].map(pp).join(" "),fill:q[1],stroke:q[2],"stroke-width":2},sv);var m=cen(q[0]),t=S("text",{x:ox+m[0]*sc,y:oy-m[1]*sc+4,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#0a5230"},sv);t.textContent=ar(Math.round(q[3]*100)/100)});
   S("polygon",{points:[[0,0],P1,Q].map(pp).join(" "),fill:"#fff",stroke:"#d63c3c","stroke-width":3},sv);var ra=14/sc*1;S("path",{d:"M"+pp([ra,0])+"L"+pp([ra,ra])+"L"+pp([0,ra]),fill:"none",stroke:"#d63c3c","stroke-width":2},sv);
   dsp.innerHTML="أ² + ب² = "+ar(a*a)+" + "+ar(b*b)+" = <b>"+ar(a*a+b*b)+"</b> ← ج = √"+ar(a*a+b*b)+" = <b>"+N(c,2)+"</b>"+(Number.isInteger(c)?"<small>✓ ثلاثية فيثاغورسية: ("+ar(a)+"، "+ar(b)+"، "+ar(c)+")</small>":"<small>الوتر ليس عدداً صحيحاً</small>");P.c=c;if(ready)T.check()}
  sl(box,"الضلع القائم أ",1,12,1,3,"",function(v){a=v;if(ready)dr()});sl(box,"الضلع القائم ب",1,12,1,4,"",function(v){b=v;if(ready)dr()});
  T=task(box,done,function(){if(Math.random()<.5){P.tc=pick([5,10,13,15]);return "اضبط الضلعين القائمين ليكون <b>الوتر = "+ar(P.tc)+"</b> بالضبط (عدداً صحيحاً)"}P.tc=0;return "اعثر على <b>ثلاثية فيثاغورسية</b>: ضلعان قائمان وطول الوتر عدد صحيح"},function(){var c=Math.sqrt(a*a+b*b);return Number.isInteger(c)&&(!P.tc||c==P.tc)});ready=1;dr()}
 else{var Q=[[3,4,5],[5,12,13],[6,8,10],[7,24,25],[4,5,6],[5,6,8],[6,9,11],[8,10,12],[9,12,15],[7,8,10]],i0=-1,asked=0,good=0,cur;
  function show(){sv.innerHTML="";var s=cur.slice(),c=s[2],aa=s[0],bb=s[1],x=(aa*aa+c*c-bb*bb)/(2*c),h=Math.sqrt(Math.max(0,aa*aa-x*x)),sc=Math.min(280/c,230/Math.max(h,1)),P0=[30,H-70],P1=[30+c*sc,H-70],P2=[30+x*sc,H-70-h*sc];
   S("polygon",{points:[P0,P1,P2].map(function(p){return p.join(",")}).join(" "),fill:"#a7e8c3",stroke:"#0a5230","stroke-width":3,"stroke-linejoin":"round"},sv);
   [[P0,P2,aa],[P2,P1,bb],[P0,P1,c]].forEach(function(e,i){var m=[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2],t=S("text",{x:m[0]+(i==0?-14:i==1?14:0),y:m[1]+(i==2?20:-4),"text-anchor":"middle","font-size":14,"font-weight":800,fill:"#d63c3c"},sv);t.textContent=ar(e[2])});
   dsp.innerHTML="أضلاع المثلث: "+ar(aa)+" ، "+ar(bb)+" ، "+ar(c)+"<small>هل هذا المثلث قائم الزاوية؟ قارن مربّع الأكبر بمجموع مربّعي الآخرين</small>"}
  function nextQ(){var k;do{k=R(0,Q.length-1)}while(k==i0);i0=k;cur=Q[k];show()}
  var tb=el("div","mcg");var yb=el("button",null,"✔ قائم الزاوية"),nb=el("button",null,"✘ ليس قائماً");yb.type=nb.type="button";tb.appendChild(yb);tb.appendChild(nb);
  function ans(v){var s=cur,r=s[0]*s[0]+s[1]*s[1]==s[2]*s[2];asked++;if(v==r){good++;dsp.innerHTML="✅ "+ar(s[0])+"² + "+ar(s[1])+"² = "+ar(s[0]*s[0]+s[1]*s[1])+" "+(r?"=":"≠")+" "+ar(s[2])+"² = "+ar(s[2]*s[2])}else dsp.innerHTML="<span class=bd>ليس صحيحاً</span>: "+ar(s[0])+"² + "+ar(s[1])+"² = "+ar(s[0]*s[0]+s[1]*s[1])+" "+(r?"=":"≠")+" "+ar(s[2]*s[2])+" ← المثلث "+(r?"قائم":"ليس قائماً");T.check();if(!T.fin&&good<3)setTimeout(nextQ,1300)}
  yb.onclick=function(){ans(true)};nb.onclick=function(){ans(false)};
  T=task(box,done,function(){good=0;asked=0;nextQ();return "اختبر عكس نظرية فيثاغورس: أجب <b>٣ أسئلة صحيحة</b> (قائم أم لا؟)"},function(){return good>=3});T.redraw=function(){};box.appendChild(tb);}
 };

/* ---------- التشابه والتطابق: معامل التكبير ---------- */
MA.similar=function(box,done,P){var W=340,sv=svgBox(box,W,210),dsp=info(box),k=2,T,ready=0,sd=P.sides||[3,4,5],tg={};
 function dr(){sv.innerHTML="";var u=Math.min(26,(W-40)/(sd[1]*(1+k)+1)),y0=185,x1=14,x2=x1+sd[1]*u+20,xA=(sd[0]*sd[0]+sd[1]*sd[1]-sd[2]*sd[2])/(2*sd[1]),hA=Math.sqrt(Math.max(0,sd[0]*sd[0]-xA*xA));
  function tri(x0,m,col){var pts=[[x0,y0],[x0+sd[1]*u*m,y0],[x0+xA*u*m,y0-hA*u*m]];S("polygon",{points:pts.map(function(p){return p.join(",")}).join(" "),fill:col,stroke:"#0a5230","stroke-width":2.5,"stroke-linejoin":"round"},sv);
   [[pts[0],pts[2],sd[0]*m,-12],[pts[2],pts[1],sd[2]*m,12],[pts[0],pts[1],sd[1]*m,18]].forEach(function(e,i){var mm=[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2],t=S("text",{x:mm[0]+(i==0?-8:i==1?8:0),y:mm[1]+(i==2?16:-3),"text-anchor":i==0?"end":i==1?"start":"middle","font-size":12,"font-weight":800,fill:"#d63c3c"},sv);t.textContent=N(e[2],1)})}
  tri(x1,1,"#a7e8c3");tri(x2,k,"#ffe082");
  var per=sd[0]+sd[1]+sd[2];dsp.innerHTML="معامل التكبير = <b>"+N(k,1)+"</b> ← كلّ ضلع في الثاني = "+N(k,1)+" × المقابل له<br>النسب: "+N(sd[0]*k,1)+"÷"+ar(sd[0])+" = "+N(sd[1]*k,1)+"÷"+ar(sd[1])+" = "+N(sd[2]*k,1)+"÷"+ar(sd[2])+" = <b>"+N(k,1)+"</b> ، الزوايا المتناظرة متساوية<br>المحيطان: "+ar(per)+" و "+N(per*k,1)+" ، نسبة المساحتين = "+N(k,1)+"² = <b>"+N(k*k,2)+"</b>"+(k==1?"<small>معامل ١ يعني <b>تطابق</b>: الأضلاع والزوايا المتناظرة متساوية</small>":"");P.k=k;if(ready)T.check()}
 sl(box,"معامل التكبير للمثلث الثاني",.5,3,.5,2,"×",function(v){k=v;if(ready)dr()});
 T=task(box,done,function(){var m=pick([.5,1,1.5,2.5,3]);tg={m:m,i:R(0,2)};if(P.cong){tg={m:1,i:0};return "اضبط المعامل ليصبح المثلثان <b>متطابقين</b> (كلّ الأضلاع المتناظرة متساوية)"}return "اضبط المعامل ليكون <b>الضلع المقابل للضلع "+ar(sd[tg.i])+" في المثلث الثاني = "+N(sd[tg.i]*m,1)+"</b>"},function(){return Math.abs(k*sd[tg.i]-tg.m*sd[tg.i])<1e-9});ready=1;dr()};

/* ---------- الفرق بين مربّعين: إعادة ترتيب القطع ---------- */
MA.diffsq=function(box,done,P){var a=7,b=3,t=0,W=340,sv=svgBox(box,W,230),dsp=info(box),T,ready=0;
 function dr(){sv.innerHTML="";var u=Math.min(150/a,18),ox=(W-(a+b)*u)/2,oy=30;
  var left=a*u,gx=ox;S("rect",{x:gx+(a-b)*u,y:oy,width:b*u,height:b*u,fill:"#fff",stroke:"#9e9e9e","stroke-dasharray":"5 4"},sv);
  S("rect",{x:gx,y:oy+b*u,width:a*u,height:(a-b)*u,fill:"#7fd8a5",stroke:"#0a5230","stroke-width":2},sv);
  var cxs=(a-b)*u/2,cys=b*u/2,c0=[gx+cxs,oy+cys],cf=[gx+a*u+b*u/2,oy+b*u+(a-b)*u/2];var pos=[c0[0]+(cf[0]-c0[0])*t,c0[1]+(cf[1]-c0[1])*t];
  var g=S("g",{transform:"translate("+pos[0]+","+pos[1]+") rotate("+(-90*t)+") translate("+(-cxs)+","+(-cys)+")"},sv);S("rect",{x:0,y:0,width:(a-b)*u,height:b*u,fill:"#ffc107",stroke:"#0a5230","stroke-width":2},g);
  var l1=S("text",{x:gx+a*u/2,y:oy+b*u+(a-b)*u/2+5,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#0a5230"},sv);l1.textContent=t<.5?"":"";
  dsp.innerHTML=t<.99?"أ² − ب² = "+ar(a)+"² − "+ar(b)+"² = "+ar(a*a)+" − "+ar(b*b)+" = <b>"+ar(a*a-b*b)+"</b><small>حرّك «تحويل الشكل» لتعيد ترتيب القطعة الصفراء</small>":"المستطيل: الطول (أ + ب) = "+ar(a+b)+" والعرض (أ − ب) = "+ar(a-b)+"<br>(أ + ب)(أ − ب) = "+ar(a+b)+" × "+ar(a-b)+" = <b>"+ar((a+b)*(a-b))+"</b> = أ² − ب²";if(ready)T.check()}
 var sa=sl(box,"أ",3,10,1,7,"",function(v){a=v;if(b>=a){b=a-1;sb.q(b)}sb.rng(1,a-1);if(ready)dr()}),sb=sl(box,"ب",1,6,1,3,"",function(v){b=Math.min(v,a-1);if(ready)dr()});
 sl(box,"تحويل الشكل",0,100,1,0,"٪",function(v){t=v/100;if(ready)dr()});
 T=task(box,done,function(){var a0=R(3,10),b0=R(1,a0-1);P.t=a0*a0-b0*b0;return "اضبط أ وب ليكون <b>أ² − ب² = "+ar(P.t)+"</b> ثمّ حوّل الشكل كاملاً إلى مستطيل"},function(){return a*a-b*b==P.t&&t>=.99});sb.rng(1,a-1);ready=1;dr()};

/* ---------- القطع المكافئ: quad ---------- */
MA.quad=function(box,done,P){var md=P.mode,a=1,b=0,c=-4,W=340,H=260,sv=svgBox(box,W,H),dsp=info(box),T,ready=0,tg={},sa,sb,sc;
 var X=function(x){return W/2+x*20},Y=function(y){return H/2-y*11.5};
 function dr(){sv.innerHTML="";for(var i=-8;i<=8;i++){S("line",{x1:X(i),x2:X(i),y1:0,y2:H,stroke:i?"#e3ece0":"#0a5230","stroke-width":i?1:2},sv)}for(var j=-11;j<=11;j++)S("line",{x1:0,x2:W,y1:Y(j),y2:Y(j),stroke:j?"#e3ece0":"#0a5230","stroke-width":j?1:2},sv);
  var pts=[];for(var x=-8;x<=8.001;x+=.1){var y=a*x*x+b*x+c;if(Math.abs(y)<=14)pts.push(X(x)+","+Y(y));else if(pts.length){S("polyline",{points:pts.join(" "),fill:"none",stroke:"#00a152","stroke-width":3.5},sv);pts=[]}}if(pts.length)S("polyline",{points:pts.join(" "),fill:"none",stroke:"#00a152","stroke-width":3.5},sv);
  var disc=b*b-4*a*c,hv=-b/(2*a),kv=a*hv*hv+b*hv+c,rts=[];if(disc>=0){var s=Math.sqrt(disc);rts=disc==0?[-b/(2*a)]:[(-b-s)/(2*a),(-b+s)/(2*a)]}
  rts.forEach(function(r){S("circle",{cx:X(r),cy:Y(0),r:6,fill:"#ffc107",stroke:"#d63c3c","stroke-width":2.5},sv)});S("circle",{cx:X(hv),cy:Y(kv),r:5,fill:"#2979ff",stroke:"#fff","stroke-width":2},sv);
  function tm(a_,b_,c_){var s=(a_==1?"":a_==-1?"−":N(a_))+"س²";if(b_)s+=(b_<0?" − ":" + ")+(Math.abs(b_)==1?"":N(Math.abs(b_)))+"س";if(c_)s+=(c_<0?" − ":" + ")+N(Math.abs(c_));return s}
  var h=(md=="func"?"الاقتران: ق(س) = <b>":"المعادلة: <b>")+tm(a,b,c)+(md=="func"?"":" = ٠")+"</b><br>المميّز Δ = ب² − ٤ أ جـ = "+ar(b*b)+" − "+(a*c<0?"("+ar(4*a*c)+")":ar(4*a*c))+" = <b>"+N(disc,0)+"</b> ← "+(disc>0?"جذران حقيقيان مختلفان":disc==0?"جذر واحد (مكرّر)":"لا جذور حقيقية");
  if(disc>=0)h+="<br>الجذران: "+rts.map(function(r){return "<b>"+N(r,2)+"</b>"}).join(" ، ")+(Number.isInteger(rts[0])&&Number.isInteger(rts[rts.length-1])&&P.fact?" ← "+(rts.length==1?"(س − "+pn(rts[0])+")² = ٠":"(س − "+pn(rts[0])+")(س − "+pn(rts[1])+") = ٠"):"");
  h+="<br>الرأس ("+N(hv,2)+" ، "+N(kv,2)+") — "+(a>0?"مفتوح للأعلى":"مفتوح للأسفل");dsp.innerHTML=h;P.rts=rts;P.hv=hv;P.kv=kv;P.disc=disc;if(ready)T.check()}
 if(P.a1)a=1;else sa=sl(box,"أ",-3,3,1,1,"",function(v){a=v||1;if(!v)sa.q(1);if(ready)dr()});
 sb=sl(box,"ب",-8,8,1,0,"",function(v){b=v;if(ready)dr()});sc=sl(box,"جـ",-10,10,1,-4,"",function(v){c=v;if(ready)dr()});
 T=task(box,done,function(){if(md=="fact"){var p=R(-5,5),q=R(-5,5);tg={k:"roots",p:p,q:q};return "حلّ بالتحليل: اضبط ب وجـ ليكون جذرا المعادلة <b>"+N(Math.min(p,q))+"</b> و<b>"+N(Math.max(p,q))+"</b> (فيكون جـ = حاصل ضربهما، و−ب = مجموعهما)"}
  if(md=="disc"){var k=pick(["zero","two","none"]);tg={k:k};return k=="zero"?"اضبط ب وجـ ليكون <b>المميّز = ٠</b> (جذر واحد)":k=="two"?"اضبط المعاملات ليكون للمعادلة <b>جذران حقيقيان مختلفان</b>":"اضبط المعاملات بحيث <b>لا يكون</b> للمعادلة جذور حقيقية"}
  var a0=P.a1?1:pick([-2,-1,1,2]),hh=R(-3,3),kk=R(-4,4);tg={k:"vertex",a:a0,h:hh,kv:kk};if(P.a1&&(hh*2)%1)hh=0;return "اضبط المعاملات ليكون <b>رأس القطع ("+N(hh)+" ، "+N(kk)+")</b>"+(P.a1?"":" و"+(a0>0?"مفتوحاً للأعلى":"مفتوحاً للأسفل"))},
  function(){if(tg.k=="roots"){var r=P.rts.slice().sort(function(x,y){return x-y}),w=[Math.min(tg.p,tg.q),Math.max(tg.p,tg.q)];return a==1&&(tg.p==tg.q?(r.length==1&&r[0]==w[0]):(r.length==2&&Math.abs(r[0]-w[0])<1e-9&&Math.abs(r[1]-w[1])<1e-9))}
   if(tg.k=="zero")return P.disc==0;if(tg.k=="two")return P.disc>0;if(tg.k=="none")return P.disc<0;return Math.abs(P.hv-tg.h)<1e-9&&Math.abs(P.kv-tg.kv)<1e-9&&(P.a1||(a>0)==(tg.a>0))});ready=1;dr()};

/* ---------- آلة الاقتران: guess / comp ---------- */
MA.machine=function(box,done,P){var kd=P.kind,W=340,sv=svgBox(box,W,170),dsp=info(box),x=2,T,ready=0,f,g,seen=[],tg={};
 function fs(m,b){return (m==1?"":m==-1?"−":N(m))+"س"+(b?(b<0?" − ":" + ")+N(Math.abs(b)):"")}
 function dr(){sv.innerHTML="";function box_(cx,lab,col){S("rect",{x:cx-38,y:55,width:76,height:56,rx:12,fill:col,stroke:"#0a5230","stroke-width":3},sv);var t=S("text",{x:cx,y:89,"text-anchor":"middle","font-size":16,"font-weight":800,fill:"#fff"},sv);t.textContent=lab}
  function arr(x1,x2){S("line",{x1:x1,y1:83,x2:x2,y2:83,stroke:"#ff6d00","stroke-width":3},sv);S("polygon",{points:x2+",83 "+(x2-9)+",77 "+(x2-9)+",89",fill:"#ff6d00"},sv)}
  if(kd=="guess"){var y=f[0]*x+f[1];arr(60,100);box_(140,"؟","#0a5230");arr(180,230);var t1=S("text",{x:35,y:90,"text-anchor":"middle","font-size":20,"font-weight":800,fill:"#0a5230"},sv);t1.textContent=N(x);var t2=S("text",{x:270,y:90,"text-anchor":"middle","font-size":20,"font-weight":800,fill:"#d63c3c"},sv);t2.textContent=N(y);
   var s=S("text",{x:W/2,y:150,"text-anchor":"middle","font-size":12,fill:"#4b7a5f"},sv);s.textContent="مجرّبات: "+seen.map(function(p){return N(p[0])+"→"+N(p[1])}).join("  ")}
  else{var y1=f[0]*x+f[1],y2=g[0]*y1+g[1];box_(110,"ق","#00a152");box_(230,"ل","#2979ff");arr(46,70);arr(150,190);arr(270,300);var u=S("text",{x:25,y:90,"text-anchor":"middle","font-size":17,"font-weight":800,fill:"#0a5230"},sv);u.textContent=N(x);var v=S("text",{x:170,y:50,"text-anchor":"middle","font-size":16,"font-weight":800,fill:"#00793a"},sv);v.textContent=N(y1);var w=S("text",{x:322,y:90,"text-anchor":"middle","font-size":17,"font-weight":800,fill:"#d63c3c"},sv);w.textContent=N(y2);
   dsp.innerHTML="ق(س) = "+fs(f[0],f[1])+" ، ل(س) = "+fs(g[0],g[1])+"<br>ق("+N(x)+") = "+N(y1)+" ← ل("+N(y1)+") = <b>"+N(y2)+"</b> أي (ل ∘ ق)("+N(x)+") = <b>"+N(y2)+"</b>";P.out=y2}
  if(ready)T&&T.check()}
 var sx=sl(box,"المُدخل س",-5,5,1,2,"",function(v){x=v;if(kd=="guess"&&ready){var y=f[0]*v+f[1];if(!seen.some(function(p){return p[0]==v}))seen.push([v,y]);dsp.innerHTML="ق("+N(v)+") = <b>"+N(y)+"</b> — جرّب قيماً أخرى لتكتشف القاعدة"}if(ready)dr()});
 if(kd=="guess"){var mcq=el("div","mcg"),fb=info(box);fb.style.display="none";
  T=task(box,done,function(){f=[pick([-3,-2,2,3,1,-1]),R(-4,4)];seen=[];tg.ok=0;var opts=[f.slice()];while(opts.length<4){var o=[pick([-3,-2,-1,1,2,3]),R(-4,4)];if(!opts.some(function(q){return q[0]==o[0]&&q[1]==o[1]}))opts.push(o)}opts.sort(function(){return Math.random()-.5});mcq.innerHTML="";opts.forEach(function(o){var b=el("button",null,"ق(س) = "+fs(o[0],o[1]));b.type="button";b.onclick=function(){if(seen.length<3){fb.style.display="";fb.innerHTML="جرّب ٣ مُدخلات مختلفة على الأقل قبل أن تخمّن!";return}if(o[0]==f[0]&&o[1]==f[1]){b.className="ok";tg.ok=1;fb.style.display="";fb.innerHTML="✅ القاعدة هي <b>ق(س) = "+fs(f[0],f[1])+"</b> — لكلّ مُدخلٍ مخرجٌ واحدٌ فقط (هذا هو الاقتران)";T.check()}else{b.className="no";fb.style.display="";fb.innerHTML="<span class=bd>ليست هذه</span>: تحقّق من المجرّبات "+seen.map(function(p){return N(p[0])+"→"+N(p[1])}).join("، ")+" هل تتوافق مع القاعدة؟"}};mcq.appendChild(b)});if(typeof sx!="undefined")dr();return "آلة الاقتران <b>مخفيّة</b>: غيّر المُدخل س وراقب المخرج، ثم اختر القاعدة الصحيحة"},function(){return !!tg.ok});
  box.appendChild(mcq);ready=1;dr()}
 else{T=task(box,done,function(){f=[pick([2,3,-1,1,2]),R(-3,3)];g=[pick([1,2,-1,3]),R(-4,4)];var x0=R(-3,3);P.t=g[0]*(f[0]*x0+f[1])+g[1];tg.x0=x0;return "اضبط المُدخل س ليكون <b>(ل ∘ ق)(س) = "+N(P.t)+"</b>"},function(){return g[0]*(f[0]*x+f[1])+g[1]==P.t});T.redraw=function(){dr()};ready=1;dr()}
 };

/* ---------- النسب المثلثية ---------- */
MA.trig=function(box,done,P){var th=30,W=340,sv=svgBox(box,W,210),dsp=info(box),T,ready=0,tg={};
 function dr(){sv.innerHTML="";var r=th*Math.PI/180,L=Math.min(250,Math.max(60,200)),hyp=10,sc=24,ax=40,ay=185,bx=ax+hyp*Math.cos(r)*sc*1.0,by=ay-hyp*Math.sin(r)*sc*1.0;var bw=hyp*Math.cos(r),bh=hyp*Math.sin(r);
  S("polygon",{points:[ax,ay,ax+bw*sc,ay,ax+bw*sc,ay-bh*sc].join(" "),fill:"#a7e8c3",stroke:"#0a5230","stroke-width":3,"stroke-linejoin":"round"},sv);S("path",{d:"M"+(ax+bw*sc-12)+" "+ay+"V"+(ay-12)+"H"+(ax+bw*sc),fill:"none",stroke:"#0a5230","stroke-width":2},sv);
  S("path",{d:"M"+(ax+34)+" "+ay+"A34 34 0 0 0 "+(ax+34*Math.cos(r))+" "+(ay-34*Math.sin(r)),fill:"none",stroke:"#d63c3c","stroke-width":3},sv);var tt=S("text",{x:ax+44,y:ay-6,"font-size":13,"font-weight":800,fill:"#d63c3c"},sv);tt.textContent=N(th,0)+"°";
  var t1=S("text",{x:ax+bw*sc/2,y:ay+16,"text-anchor":"middle","font-size":12,"font-weight":800,fill:"#2979ff"},sv);t1.textContent="المجاور = "+N(bw,2);var t2=S("text",{x:ax+bw*sc+6,y:ay-bh*sc/2,"font-size":12,"font-weight":800,fill:"#e0a100"},sv);t2.textContent="المقابل = "+N(bh,2);var t3=S("text",{x:ax+bw*sc/2-10,y:ay-bh*sc/2-8,"text-anchor":"end","font-size":12,"font-weight":800,fill:"#0a5230"},sv);t3.textContent="الوتر = ١٠";
  var s=Math.sin(r),c=Math.cos(r),t=Math.tan(r);dsp.innerHTML="جا "+N(th,0)+"° = المقابل ÷ الوتر = "+N(bh,2)+" ÷ ١٠ = <b>"+N(s,2)+"</b><br>جتا "+N(th,0)+"° = المجاور ÷ الوتر = <b>"+N(c,2)+"</b><br>ظا "+N(th,0)+"° = المقابل ÷ المجاور = <b>"+N(t,2)+"</b>"+(P.sec?"<br>قا = ١÷جتا = <b>"+N(1/c,2)+"</b> ، قتا = ١÷جا = <b>"+N(1/s,2)+"</b> ، ظتا = ١÷ظا = <b>"+N(1/t,2)+"</b>":"");P.s=s;P.c=c;P.t=t;if(ready)T.check()}
 sl(box,"الزاوية θ",5,85,1,30,"°",function(v){th=v;if(ready)dr()});
 T=task(box,done,function(){var o=pick([["جا",30,.5],["جتا",60,.5],["ظا",45,1],["جا",45,.71],["جتا",30,.87],["ظا",60,1.73],["جا",60,.87],["ظا",30,.58],["جتا",45,.71]]);tg={f:o[0],v:o[2]};return "اضبط الزاوية ليكون <b>"+o[0]+" θ ≈ "+N(o[2],2)+"</b>"},function(){var v=tg.f=="جا"?P.s:tg.f=="جتا"?P.c:P.t;return Math.abs(v-tg.v)<.012});ready=1;dr()};

/* ---------- الفترات والمتباينات على خطّ الأعداد ---------- */
MA.interval=function(box,done,P){var md=P.mode,W=340,sv=svgBox(box,W,110),dsp=info(box),lo=-2,hi=3,oL=true,oH=false,iL=false,iH=false,T,ready=0,tg={},x0=20,sx=(W-40)/12;
 function X(v){return x0+(v+6)*sx}
 function dr(){sv.innerHTML="";S("line",{x1:10,x2:W-10,y1:60,y2:60,stroke:"#0a5230","stroke-width":3},sv);for(var i=-6;i<=6;i++){S("line",{x1:X(i),x2:X(i),y1:54,y2:66,stroke:"#0a5230","stroke-width":1.5},sv);var t=S("text",{x:X(i),y:84,"text-anchor":"middle","font-size":11,"font-weight":700,fill:"#0a5230"},sv);t.textContent=ar(i).replace("-","−")}
  var a=iL?10:X(lo),b=iH?W-10:X(hi);S("line",{x1:a,x2:b,y1:60,y2:60,stroke:"#00a152","stroke-width":9,"stroke-linecap":"butt"},sv);
  function end(v,open,inf,k){if(inf){S("polygon",{points:(k?(W-10)+",60 "+(W-24)+",51 "+(W-24)+",69":"10,60 24,51 24,69"),fill:"#00a152"},sv);return}var c=S("circle",{cx:X(v),cy:60,r:9,fill:open?"#fff":"#00a152",stroke:"#00793a","stroke-width":4},sv);c.style.cursor="grab"}
  end(lo,oL,iL,0);end(hi,oH,iH,1);
  var ineq=(iL?"":N(lo)+(oL?" < ":" ≤ "))+"س"+(iH?"":(oH?" < ":" ≤ ")+N(hi));if(iL&&iH)ineq="س ∈ ح";else if(iL)ineq="س"+(oH?" < ":" ≤ ")+N(hi);else if(iH)ineq="س"+(oL?" > ":" ≥ ")+N(lo);
  var nt=(iL?"(−∞":(oL?"(":"[")+N(lo))+" ، "+(iH?"∞)":N(hi)+(oH?")":"]"));dsp.innerHTML="المتباينة: <b>"+ineq+"</b><br>الفترة: <b>"+nt+"</b><small>الدائرة المفرغة = العدد غير مشمول (قوس مفتوح)، والممتلئة = مشمول (قوس مغلق)</small>";P.cur={lo:lo,hi:hi,oL:oL,oH:oH,iL:iL,iH:iH};if(ready)T.check()}
 drag(sv,sv,function(x){var v=Math.max(-6,Math.min(6,Math.round((x-x0)/sx-6)));var dl=Math.abs(v-lo),dh=Math.abs(v-hi);if(iL&&!iH)hi=v;else if(iH&&!iL)lo=v;else if(dl<=dh&&v<hi)lo=v;else if(v>lo)hi=v;dr()});
 var row=el("div","mach");[["بداية: مشمولة/غير مشمولة",function(){oL=!oL;dr()}],["نهاية: مشمولة/غير مشمولة",function(){oH=!oH;dr()}],["بلا حدّ أدنى (−∞)",function(){iL=!iL;dr()}],["بلا حدّ أعلى (∞)",function(){iH=!iH;dr()}]].forEach(function(p){var b=el("button",null,p[0]);b.type="button";b.onclick=p[1];row.appendChild(b)});box.appendChild(row);
 T=task(box,done,function(){if(md=="linear"){var a=pick([2,3,-2,-1,4]),xx=R(-4,4),c0=R(-3,4),op=pick(["<",">","≤","≥"]),bb=-a*xx+c0*0+R(-3,3);var rhs=a*xx+bb;var flip=a<0,eqop=op,fo=flip?{"<":">",">":"<","≤":"≥","≥":"≤"}[op]:op;tg={k:"lin",x:xx,op:fo};var lhs=(a==1?"":a==-1?"−":N(a))+"س"+(bb?(bb<0?" − ":" + ")+N(Math.abs(bb)):"");return "حلّ المتباينة <b>"+lhs+" "+op+" "+N(rhs)+"</b> ومثّل الحلّ على خطّ الأعداد"+(flip?" (انتبه: القسمة على عدد سالب تعكس اتجاه المتباينة)":"")}
  var l=R(-5,1),h=R(l+2,5),oo=[R(0,1),R(0,1)];tg={k:"int",l:l,h:h,oL:!!oo[0],oH:!!oo[1]};return "مثّل المتباينة <b>"+N(l)+(oo[0]?" < ":" ≤ ")+"س"+(oo[1]?" < ":" ≤ ")+N(h)+"</b> على خطّ الأعداد"},function(){var c=P.cur;if(!c)return false;if(tg.k=="int")return !c.iL&&!c.iH&&c.lo==tg.l&&c.hi==tg.h&&c.oL==tg.oL&&c.oH==tg.oH;
  var gt=tg.op==">"||tg.op=="≥",op_=tg.op=="<"||tg.op==">";return gt?(c.iH&&!c.iL&&c.lo==tg.x&&c.oL==op_):(c.iL&&!c.iH&&c.hi==tg.x&&c.oH==op_)});ready=1;dr()};

})();
