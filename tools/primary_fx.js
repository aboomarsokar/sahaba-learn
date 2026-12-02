/* تفاعلٌ أوسع للأسلوب «الابتدائي» (يُحقن قبل tools/primary.js حين CFG.primary):
   - أصوات WebAudio قصيرة + اهتزاز + قصاصات ملوّنة، وزرّ كتم محفوظ في localStorage['sahaba-fx-mute']
   - قراءة تدريجية: فقرات البطاقة تظهر واحدةً بعد أخرى (تتابع تلقائي + «تابع» + ضغطة للتخطّي)
   - مطابقة «مصطلح ↔ معنى» بالضغط، وفراغات بنك كلمات
   - بطاقتان في آخر كل درس: «صواب أم خطأ؟» و«لعبة سريعة» (من بنك أسئلة الدرس نفسه، بلا محتوى جديد)
   كلّه يحترم prefers-reduced-motion. */
window.PFX=(function(){
var RM=false;try{RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){}
var MK="sahaba-fx-mute";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function AR(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* ---------- الكتم والصوت والاهتزاز ---------- */
function muted(){try{return localStorage.getItem(MK)=="1"}catch(e){return false}}
var ac=null;
function ctx(){try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state=="suspended")ac.resume()}catch(e){}return ac}
function tone(a,f,t0,d,type,v){try{var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||.16,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function sfx(k){if(muted())return;var a=ctx();if(!a)return;
 if(k=="ok"){tone(a,660,0,.14);tone(a,880,.09,.2)}
 else if(k=="bad"){tone(a,240,0,.2,"triangle",.18);tone(a,190,.13,.24,"triangle",.18)}
 else if(k=="win"){[523,659,784,1047].forEach(function(f,i){tone(a,f,i*.11,.24)})}
 else if(k=="star"){tone(a,988,0,.16,"sine",.12);tone(a,1319,.07,.2,"sine",.1)}
 else if(k=="tap")tone(a,520,0,.05,"sine",.08)}
function vib(p){if(muted())return;try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function tgl(b){var m=!muted();try{localStorage.setItem(MK,m?"1":"0")}catch(e){}if(b){b.textContent=m?"🔇":"🔊";b.setAttribute("aria-label",m?"تشغيل الأصوات":"كتم الأصوات")}if(!m){sfx("ok")}}
function sndBtn(){var m=muted();return '<button type="button" class="ib sndb" aria-label="'+(m?"تشغيل الأصوات":"كتم الأصوات")+'" onclick="PRIM.tgl(this)">'+(m?"🔇":"🔊")+'</button>'}
/* ---------- قصاصات ملوّنة ---------- */
var LP={x:innerWidth/2,y:innerHeight*.6},cv=null,cx=null,ps=[],raf=0,COL=["#00a152","#ffc107","#ff6b6b","#4dabf7","#ff9f43","#b36bff","#2ed573"];
try{document.addEventListener("pointerdown",function(e){LP={x:e.clientX,y:e.clientY}},true)}catch(e){}
function loop(){if(!cx)return;var w=innerWidth,h=innerHeight;cx.clearRect(0,0,w,h);ps=ps.filter(function(p){return p.l>0&&p.y<h+30});
 ps.forEach(function(p){p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.vx*=.992;p.r+=p.vr;p.l--;cx.save();cx.globalAlpha=Math.min(1,p.l/25);cx.translate(p.x,p.y);cx.rotate(p.r);
  if(p.s){cx.font=p.z+"px sans-serif";cx.textAlign="center";cx.fillText("⭐",0,0)}else{cx.fillStyle=p.c;cx.fillRect(-p.z/2,-p.z/3,p.z,p.z*.62)}cx.restore()});
 if(ps.length)raf=requestAnimationFrame(loop);else{raf=0;if(cv)cv.style.display="none"}}
function burst(x,y,n,stars){if(RM||muted()&&false)return;if(x==null){x=LP.x;y=LP.y}
 if(!cv){cv=document.createElement("canvas");cv.className="fxcv";document.body.appendChild(cv);cx=cv.getContext("2d")}
 var d=window.devicePixelRatio||1;if(cv.width!=innerWidth*d||cv.height!=innerHeight*d){cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)}cv.style.display="block";
 for(var i=0;i<(n||16);i++){var a=Math.random()*Math.PI*2,sp=3+Math.random()*(n>30?8:5.5);ps.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-3.5,r:Math.random()*6,vr:(Math.random()-.5)*.4,z:7+Math.random()*7,c:COL[i%COL.length],l:55+Math.random()*30,s:stars&&i%4==0})}
 if(!raf)raf=requestAnimationFrame(loop)}
function bt(el,n,st){try{var r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,n,st)}catch(e){burst(null,null,n,st)}}
/* ---------- ردّ الفعل العامّ (يُستدعى من PRIM.kx) ---------- */
function react(ok){sfx(ok?"ok":"bad");vib(ok?25:[50,40,50]);if(ok)burst(null,null,14)}
function cardDone(c){if(!c||c.classList.contains("fxd"))return;c.classList.add("fxd");sfx("win");vib([30,30,60]);var r=c.getBoundingClientRect();burst(innerWidth/2,Math.min(Math.max(r.top+120,160),innerHeight*.5),34,true)}
/* ---------- فراغات وبنك كلمات ---------- */
var AL="[ء-يٱ]",WRE=/[ء-يٱ]+/g;
function core(w){var m=w.match(WRE);return m?m.join(""):""}
function pre(w){return /^(وال|فال|بال|كال|لل|ال)/.test(w)?"al":/^[وفبلك]/.test(w)?"p":"n"}
function pool(ls){if(ls.__pw)return ls.__pw;var s={},o=[];ls.e.forEach(function(l){if(l[0]=="@")return;(l.replace(/^[-!?|] ?/,"").match(/[^\s.,،؛؟!:()«»"|]+/g)||[]).forEach(function(w){if(/\d|[^ء-يٱً-ْ]/.test(w))return;var c=core(w);if(c.length>=5&&!s[c]){s[c]=1;o.push(c)}})});ls.__pw=o;return o}
function sents(t){return t.replace(/([.؟!؛])\s+/g,"$1\u0001").split("\u0001")}
function pieces(t){var ss=sents(t),out=[],cur="";ss.forEach(function(s){if(cur&&(cur+" "+s).length>170){out.push(cur);cur=s}else cur=cur?cur+" "+s:s;if(cur.length>=70&&/[.؟!؛]$/.test(cur)){out.push(cur);cur=""}});if(cur)out.push(cur);return out}
function clozeBank(txt,ls){var ws=txt.split(/(\s+)/),bi=-1,bl=0;
 ws.forEach(function(w,i){var c=core(w);if(/\d/.test(w)||c.length<5||c.length<=bl)return;if(pre(c)=="p")return;bl=c.length;bi=i});
 if(bi<0)return null;var raw=ws[bi],c=core(raw),k=raw.indexOf(c),pr=raw.slice(0,k),po=raw.slice(k+c.length),pk=pre(c),stem=c.replace(/^(ال)/,"").slice(0,4);
 var cand=pool(ls).filter(function(x){var xs=x.replace(/^ال/,"");return pre(x)==pk&&x!=c&&xs.slice(0,4)!=stem&&txt.indexOf(x)<0&&Math.abs(x.length-c.length)<=4});
 cand=shuf(cand);var ds=[],seen={};cand.forEach(function(x){var s=x.replace(/^ال/,"").slice(0,4);if(ds.length<2&&!seen[s]){seen[s]=1;ds.push(x)}});
 if(ds.length<2){return '<p class="ip">'+ws.map(function(w,i){return i==bi?'<button type="button" class="cl" data-ia data-w="'+esc(w)+'">'+(new Array(Math.min(7,Math.max(3,w.length-1))+1).join("•"))+'</button>':esc(w)}).join("")+'</p>'}
 var opts=shuf([c].concat(ds));
 return '<div class="cz" data-ia data-a="'+esc(c)+'"><p class="ip">'+ws.map(function(w,i){return i==bi?esc(pr)+'<b class="blk">•••••</b>'+esc(po):esc(w)}).join("")+'</p><div class="bnk">'+opts.map(function(o){return '<button type="button" class="bko" data-w="'+esc(o)+'">'+esc(o)+'</button>'}).join("")+'</div></div>'}
function para(t,ls){var ps=pieces(t),best=-1,bl=0;ps.forEach(function(p,i){if(p.length<45)return;(p.match(WRE)||[]).forEach(function(w){if(w.length>bl&&!/^[وفبلك]/.test(w)){bl=w.length;best=i}})});
 return ps.map(function(p,i){return i==best?(clozeBank(p,ls)||'<p class="ip">'+esc(p)+'</p>'):'<p class="ip">'+esc(p)+'</p>'}).join("")}
/* ---------- مطابقة مصطلح ↔ معنى ---------- */
function ulBlock(b){var fl=[],pl=[];b.v.forEach(function(x){var m=/^([^:：]{2,34})[:：]\s*([\s\S]{6,})$/.exec(x);if(m)fl.push(m);else pl.push(x)});
 var mm=fl.filter(function(m){return m[1].length<=28&&m[2].length<=100}),rest=fl.filter(function(m){return mm.indexOf(m)<0});
 if(mm.length<3)return null;var h="";
 while(mm.length){var g=mm.splice(0,mm.length>=8?5:Math.min(5,mm.length));if(mm.length&&mm.length<3){g=g.concat(mm.splice(0))}
  var ts=shuf(g.map(function(_,i){return i})),ms=shuf(g.map(function(_,i){return i}));
  h+='<div class="mt" data-ia><div class="qh">طابِق كلّ كلمةٍ بمعناها<small>اضغط كلمةً ثم معناها</small></div><div class="mtc"><div class="mtl">'+ts.map(function(i){return '<button type="button" class="mtb" data-i="'+i+'">'+esc(g[i][1])+'</button>'}).join("")+'</div><div class="mtr">'+ms.map(function(i){return '<button type="button" class="mtb" data-i="'+i+'">'+esc(g[i][2])+'</button>'}).join("")+'</div></div><div class="pkf"></div></div>'}
 if(rest.length)h+='<div class="fcs">'+rest.map(function(m){return '<button class="fc'+(m[2].length>110?" wide":"")+'" type="button" data-ia><span class="ff"><b>'+esc(m[1])+'</b><small>اضغط لترى المعنى</small></span><span class="fb">'+esc(m[2])+'</span></button>'}).join("")+'</div>';
 return h+pl.map(function(x){return '<button class="pt" type="button" data-ia>'+esc(x)+'</button>'}).join("")}
/* ---------- بنك أسئلة الدرس للّعبة وصواب/خطأ ---------- */
var FIG=/الشكل|المجاور|الصورة|المرسوم|الجدول|الرسم/,MULT=/سبق|كلتا|كلاهما|جميع|كل ما|كلّ ما/;
function pools(ls){if(ls.__pq)return ls.__pq;var by=[[],[],[]];ls.quiz.forEach(function(q){if(q.o&&q.o.length>=3&&!FIG.test(q.q))by[Math.min(2,q.l||0)].push(q)});by=by.map(shuf);
 var g=[].concat(by[0].splice(0,2),by[1].splice(0,2),by[2].splice(0,1));var rest=shuf([].concat(by[0],by[1],by[2]));while(g.length<5&&rest.length)g.push(rest.shift());
 var t=rest.filter(function(q){return !q.o.some(function(o){return MULT.test(o)})}).slice(0,5);
 return ls.__pq={game:shuf(g),tf:t}}
function extra(ls){if(!ls||!ls.quiz||ls.quiz.length<12)return [];var p=pools(ls),r=[];if(p.tf.length>=4)r.push("tf");if(p.game.length>=4)r.push("game");return r}
function card(kind,ls,u,l,i,n,rev){var t=kind=="tf"?"⚖️ صواب أم خطأ؟":"🎯 لعبة سريعة";
 return '<div class="dc'+(rev?" rev":"")+'" data-x="'+kind+'" data-u="'+u+'" data-l="'+l+'"><h3>'+t+'<em>'+AR(i+1)+'/'+AR(n)+'</em></h3><div class="gm"></div></div>'}
function starsRow(n,tot,cls){var h="";for(var i=0;i<tot;i++)h+='<i class="'+(i<n?"on":"")+'">★</i>';return '<div class="gst '+(cls||"")+'">'+h+'</div>'}
function endPanel(host,ok,tot,again,xpMsg){var n=ok;var h='<div class="gend"><div class="big">'+(n>=tot-1?"🏆":n>=3?"🎉":"💪")+'</div><div class="gst fill">'+Array.apply(null,Array(tot)).map(function(_,i){return '<i>★</i>'}).join("")+'</div><b>'+AR(n)+' من '+AR(tot)+'</b><div>'+(n>=tot-1?"أنت بطل حقيقي!":n>=3?"عمل جميل، استمرّ!":"لا بأس، العب مرة أخرى وستتحسّن")+'</div>'+(xpMsg||"")+'<button type="button" class="gbtn" id="gagn">🔁 العب مرة أخرى</button></div>';
 host.innerHTML=h;var st=host.querySelectorAll(".gst.fill i"),k=0;
 function nx(){if(k>=n)return;st[k].classList.add("on");sfx("star");k++;setTimeout(nx,RM?0:260)}setTimeout(nx,RM?0:350);
 if(n>=3)setTimeout(function(){sfx("win");vib([30,30,60]);burst(innerWidth/2,innerHeight*.4,n>=tot-1?60:36,true)},RM?0:350+260*n);
 host.querySelector("#gagn").onclick=again}
function kxm(ok){return window.PRIM?PRIM.kx(ok):""}
/* ---- لعبة سريعة ---- */
function game(host,ls,u,l){var P=pools(ls),qs=P.game.slice(0,5),i=0,sc=0,st=0,best=0;
 function show(){if(i>=qs.length)return fin();var q=qs[i],keep=q.o.some(function(o){return MULT.test(o)}),ord=q.o.map(function(_,j){return j});if(!keep)ord=shuf(ord);
  host.innerHTML='<div class="gtop"><span>سؤال '+AR(i+1)+' من '+AR(qs.length)+'</span><span class="gfire'+(st>=2?" on":"")+'">🔥 '+AR(st)+'</span></div>'+starsRow(sc,qs.length)+'<div class="gq">'+esc(q.q)+'</div>'+ord.map(function(j){return '<button type="button" class="gmo" data-j="'+j+'">'+esc(q.o[j])+'</button>'}).join("")+'<div class="gfb"></div>';
  var done=0;[].forEach.call(host.querySelectorAll(".gmo"),function(b){b.onclick=function(){if(done)return;done=1;var j=+b.dataset.j,ok=j==q.a,all=host.querySelectorAll(".gmo");
   [].forEach.call(all,function(o){var oj=+o.dataset.j;o.disabled=true;if(oj==q.a)o.classList.add(ok?"ok":"glow");else if(o==b)o.classList.add("bad")});
   var fb=host.querySelector(".gfb");
   if(ok){sc++;st++;best=Math.max(best,st);b.classList.add("pop");bt(b,st>=3?30:18,st>=3)}else{st=0}
   fb.innerHTML=kxm(ok)+(ok?"":'<div class="gh">💡 '+esc((ls.hints||{})[q.q]||("الجواب الصحيح: «"+q.o[q.a]+"»"))+'</div>')+'<button type="button" class="gbtn" id="gnx">'+(i+1<qs.length?"التالي ←":"النتيجة")+'</button>';
   host.querySelector(".gfire").textContent="🔥 "+AR(st);host.querySelector(".gfire").classList.toggle("on",st>=2);
   var sr=host.querySelector(".gst");if(sr)sr.outerHTML=starsRow(sc,qs.length);
   host.querySelector("#gnx").onclick=function(){i++;show()};try{host.querySelector("#gnx").scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"})}catch(e){}}})}
 function fin(){var key="g|"+u+"-"+l,msg="";try{if(sc>=4&&!S.chk[key]){S.chk[key]=1;S.xp+=5;save();msg='<div class="gxp">+٥ نقاط للمرّة الأولى 🎁</div>'}}catch(e){}
  if(best>=3)msg+='<div class="gxp">🔥 أطول سلسلة: '+AR(best)+'</div>';
  endPanel(host,sc,qs.length,function(){delete ls.__pq;var p=pools(ls);qs=p.game.slice(0,5);i=0;sc=0;st=0;best=0;show()},msg)}
 show()}
/* ---- صواب أم خطأ ---- */
function tf(host,ls){var P=pools(ls),qs=P.tf.slice(0,5),kinds=shuf(qs.map(function(_,i){return i%2==0})),i=0,sc=0;
 var items=qs.map(function(q,k){var truth=kinds[k],wr=q.o.map(function(_,j){return j}).filter(function(j){return j!=q.a}),shown=truth?q.a:wr[Math.floor(Math.random()*wr.length)];return {q:q,truth:truth,shown:shown}});
 function show(){if(i>=items.length)return fin();var it=items[i];
  host.innerHTML='<div class="gtop"><span>عبارة '+AR(i+1)+' من '+AR(items.length)+'</span><span class="gfire">⭐ '+AR(sc)+'</span></div><div class="tfc"><div class="tfq">'+esc(it.q.q)+'</div><div class="tfa"><small>الجواب المقترح</small>'+esc(it.q.o[it.shown])+'</div><div class="tfh">هل هذا الجواب صحيح؟ اضغط أو اسحب الورقة</div></div><div class="tfb"><button type="button" class="tfy" data-v="1">✅ صواب</button><button type="button" class="tfn" data-v="0">❌ خطأ</button></div><div class="gfb"></div>';
  var card=host.querySelector(".tfc"),done=0,sx=0,dx=0,drag=0;
  function ans(v){if(done)return;done=1;var ok=(v==1)==it.truth;[].forEach.call(host.querySelectorAll(".tfb button"),function(b){b.disabled=true;if((b.dataset.v==1)==it.truth)b.classList.add(ok?"ok":"glow");else if(+b.dataset.v==v)b.classList.add("bad")});
   card.style.transform="";card.classList.add(ok?"pop":"shk",ok?"tok":"tbad");if(ok){sc++;bt(card,20)}
   var fb=host.querySelector(".gfb");fb.innerHTML=kxm(ok)+(ok?"":'<div class="gh">💡 '+(it.truth?"هذا الجواب صحيح فعلاً.":"الجواب الصحيح: «"+esc(it.q.o[it.q.a])+"»")+'</div>')+'<button type="button" class="gbtn" id="gnx">'+(i+1<items.length?"التالي ←":"النتيجة")+'</button>';
   host.querySelector("#gnx").onclick=function(){i++;show()};try{host.querySelector("#gnx").scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"})}catch(e){}}
  [].forEach.call(host.querySelectorAll(".tfb button"),function(b){b.onclick=function(){ans(+b.dataset.v)}});
  card.onpointerdown=function(e){if(done)return;drag=1;sx=e.clientX;dx=0;try{card.setPointerCapture(e.pointerId)}catch(x){}};
  card.onpointermove=function(e){if(!drag||done)return;dx=e.clientX-sx;card.style.transform="translateX("+dx+"px) rotate("+(dx/18)+"deg)";card.classList.toggle("sy",dx>30);card.classList.toggle("sn",dx<-30)};
  card.onpointerup=card.onpointercancel=function(){if(!drag)return;drag=0;card.classList.remove("sy","sn");if(done)return;if(dx>70)ans(1);else if(dx<-70)ans(0);else card.style.transform=""}}
 function fin(){endPanel(host,sc,items.length,function(){delete ls.__pq;var p=pools(ls);items.length=0;P=p;tf(host,ls)},"")}
 show()}
/* ---------- الربط بعد الرسم ---------- */
function mount(deck,ls){var gm=deck.querySelector(".dc[data-x] .gm");if(!gm)return;var c=gm.closest(".dc");if(c.dataset.x=="game")game(gm,ls,+c.dataset.u,+c.dataset.l);else tf(gm,ls)}
function wire(deck,ls,iaDoneF){
 mount(deck,ls);
 [].forEach.call(deck.querySelectorAll(".cz"),function(c){var f=null;[].forEach.call(c.querySelectorAll(".bko"),function(b){b.onclick=function(){if(c.classList.contains("done"))return;if(b.dataset.w==c.dataset.a){b.classList.add("ok","pop");[].forEach.call(c.querySelectorAll(".bko"),function(x){x.disabled=true});var bl=c.querySelector(".blk");bl.textContent=b.dataset.w;bl.classList.add("rvd");PRIM.kx(1);bt(b,16);iaDoneF(c)}else{b.classList.add("bad");b.disabled=true;PRIM.kx(0)}}})});
 [].forEach.call(deck.querySelectorAll(".mt"),function(c){var f=c.querySelector(".pkf"),sel=null,left=c.querySelectorAll(".mtb").length/2;
  [].forEach.call(c.querySelectorAll(".mtb"),function(b){b.onclick=function(){if(b.classList.contains("ok"))return;sfx("tap");var side=b.parentNode.className;
   if(!sel||sel.parentNode.className==side){if(sel)sel.classList.remove("sel");sel=b;b.classList.add("sel");return}
   if(sel.dataset.i==b.dataset.i){sel.classList.remove("sel");sel.classList.add("ok");b.classList.add("ok");sel=null;left--;f.innerHTML=kxm(1);bt(b,14);if(!left){f.innerHTML=kxm(1)+'<div style="margin-top:4px">🎉 طابقتَ كلّ الكلمات!</div>';iaDoneF(c)}}
   else{var a=sel,z=b;a.classList.remove("sel");a.classList.add("bad");z.classList.add("bad");setTimeout(function(){a.classList.remove("bad");z.classList.remove("bad")},450);sel=null;f.innerHTML=kxm(0)+'<div>ليسا معاً؛ حاول مرة أخرى.</div>'}}})});
 reveal(deck)}
/* ---------- القراءة التدريجية ---------- */
var seenR={},rvT=0,rvP=0;
function reveal(deck){clearTimeout(rvT);clearInterval(rvP);var card=deck.querySelector(".dc[data-k]");if(!card)return;var k=card.dataset.k;
 var kids=[].slice.call(card.children),st=0;kids.forEach(function(e,i){if(e.classList.contains("ipt"))st=i+1});var units=kids.slice(st);
 if(RM||seenR[k]||units.length<2){seenR[k]=1;return}seenR[k]=1;
 units.forEach(function(u,i){if(i)u.classList.add("rvh")});units[0].classList.add("rvc");
 var btn=document.createElement("button");btn.type="button";btn.className="rvn";btn.textContent="تابع ▾";card.appendChild(btn);var i=0;
 function gated(u){return u.matches(".pk,.od,.mt,.cz,.chk")}
 function fin(){clearTimeout(rvT);clearInterval(rvP);btn.remove();units.forEach(function(u){u.classList.remove("rvc")})}
 function nextU(){if(i>=units.length-1)return fin();units[i].classList.remove("rvc");i++;var u=units[i];u.classList.remove("rvh");u.classList.add("rvi","rvc");sfx("tap");
  try{btn.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}
  if(i>=units.length-1){btn.remove();setTimeout(function(){u.classList.remove("rvc")},1600);return}plan()}
 function plan(){clearTimeout(rvT);clearInterval(rvP);var u=units[i];
  var t0=Date.now();if(gated(u)){rvP=setInterval(function(){if(u.classList.contains("done")){clearInterval(rvP);clearTimeout(rvT);rvT=setTimeout(nextU,900)}},400);rvT=setTimeout(function(){clearInterval(rvP);nextU()},6500);return}
  rvT=setTimeout(nextU,1300+Math.min(1200,(u.textContent||"").length*5))}
 btn.onclick=function(e){e.stopPropagation();nextU()};
 card.addEventListener("click",function(e){var u=units[i];if(!u||!u.classList.contains("rvc")||i>=units.length-1)return;if(e.target.closest("button,.fc,a,.wd"))return;if(u.contains(e.target)&&!gated(u))nextU()});
 plan()}
/* ---------- أنماط ---------- */
var css='.fxcv{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:95;display:none}'
+'.sndb{font-size:1.15rem}'
+'.rvh{display:none!important}.rvi{animation:rvin .5s cubic-bezier(.2,.9,.3,1) both}.rvc{background:#fff6cf;box-shadow:0 0 0 6px #fff6cf;border-radius:12px;transition:background .4s,box-shadow .4s}.pfig.rvc,.pk.rvc,.od.rvc,.mt.rvc,.cz.rvc,.chk.rvc{box-shadow:0 0 0 4px #ffe58a}'
+'@keyframes rvin{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'
+'.rvn{display:block;margin:14px auto 4px;border:0;border-radius:99px;background:var(--g);color:#fff;font-weight:700;font-size:1.05rem;padding:10px 26px;box-shadow:0 5px 14px rgba(0,100,50,.35);animation:nudge 1.6s ease-in-out infinite;}'
+'@keyframes nudge{0%,100%{box-shadow:0 5px 14px rgba(0,100,50,.35)}50%{box-shadow:0 5px 14px rgba(0,100,50,.35),0 0 0 7px rgba(0,161,82,.22)}}'
+'.prim button:not([disabled]):active{transform:scale(.95)}'
+'.mt{background:#f4f8ee;border:2px dashed #7cc19a;border-radius:18px;padding:12px;margin:10px 0}.mt .qh{font-weight:700;font-size:1.15rem;margin-bottom:8px}.mt .qh small{display:block;color:var(--mut);font-weight:400;font-size:.9rem}'
+'.mtc{display:grid;grid-template-columns:.8fr 1.2fr;gap:8px}.mtl,.mtr{display:flex;flex-direction:column;gap:7px}.mtb{width:100%;text-align:center;background:#fff;border:2px solid var(--bd);border-radius:13px;padding:9px 6px;font-size:1.02rem;line-height:1.5;transition:transform .15s,background .2s}.mtl .mtb{font-weight:700;font-size:1.12rem;background:#fffdf0;border-color:#ffd54f}.mtb.sel{outline:3px solid var(--y);transform:scale(1.04);background:#fff3c4}.mtb.ok{background:#dff5e8;border-color:var(--ok);color:#0a5230;opacity:.85}.mtb.bad{background:#fde9e9;border-color:var(--bad);animation:shk .35s}'
+'.cz{margin:8px 0}.cz .blk{display:inline-block;min-width:70px;text-align:center;background:var(--y);color:#3b2a08;border-radius:9px;padding:0 10px;letter-spacing:3px;animation:pulse 1.6s infinite}.cz .blk.rvd{background:#d8f0e0;color:var(--g);letter-spacing:0;animation:none}'
+'.bnk{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}.bko{background:#fff;border:2px solid var(--bd);border-radius:14px;padding:9px 16px;font-size:1.2rem;font-weight:700;min-width:84px}.bko.ok{background:#dff5e8;border-color:var(--ok);color:#0a5230}.bko.bad{background:#fde9e9;border-color:var(--bad);opacity:.6;animation:shk .35s}'
+'.pop{animation:popk .45s ease both}@keyframes popk{0%{transform:scale(1)}40%{transform:scale(1.14)}100%{transform:scale(1)}}'
+'.gm{min-height:200px}.gtop{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:var(--mut);font-size:1.02rem}.gfire{background:#fff3e0;border-radius:99px;padding:2px 12px;color:#b45309}.gfire.on{background:#ffe0b2;animation:popk .5s ease both}'
+'.gst{display:flex;gap:6px;justify-content:center;margin:8px 0;font-size:1.6rem}.gst i{font-style:normal;color:#ddd5bd;transition:transform .3s,color .3s}.gst i.on{color:#ffb300;transform:scale(1.18)}'
+'.gq{font-size:1.32rem;font-weight:700;line-height:1.7;margin:8px 0 12px}'
+'.gmo{display:block;width:100%;text-align:right;background:#fff;border:2.5px solid var(--bd);border-radius:18px;padding:14px 16px;margin-bottom:10px;font-size:1.18rem;line-height:1.55;box-shadow:0 3px 0 rgba(17,61,46,.08)}.gmo.ok{background:#dff5e8;border-color:var(--ok);color:#0a5230}.gmo.bad{background:#fde9e9;border-color:var(--bad);animation:shk .35s}.gmo.glow{background:#e9fbef;border-color:var(--ok);animation:glw 1s ease-in-out 2}.gmo[disabled]:not(.ok):not(.bad):not(.glow){opacity:.55}'
+'@keyframes glw{0%,100%{box-shadow:0 0 0 0 rgba(31,157,85,0)}50%{box-shadow:0 0 0 7px rgba(31,157,85,.35)}}'
+'.gfb{margin-top:6px}.gh{margin:6px 2px;font-size:1.05rem;line-height:1.7}.gbtn{display:block;width:100%;border:0;border-radius:16px;background:var(--g);color:#fff;font-weight:700;font-size:1.15rem;padding:13px;margin-top:10px;box-shadow:0 4px 0 #007a3d}'
+'.gend{text-align:center;padding:6px 0}.gend .big{font-size:3rem}.gend .gst{font-size:2.3rem}.gend b{font-size:1.4rem;display:block}.gxp{margin-top:6px;font-weight:700;color:#b45309}'
+'.tfc{background:#fffdf0;border:3px solid var(--y);border-radius:22px;padding:16px;margin:10px 0;touch-action:pan-y;user-select:none;transition:transform .25s,background .2s}.tfc.sy{background:#e3f8ea;border-color:var(--ok)}.tfc.sn{background:#fde9e9;border-color:var(--bad)}.tfc.tok{background:#e3f8ea;border-color:var(--ok)}.tfc.tbad{background:#fde9e9;border-color:var(--bad)}.tfc.shk{animation:shk .35s}'
+'.tfq{font-size:1.28rem;font-weight:700;line-height:1.7}.tfa{margin-top:10px;background:#fff;border:2px dashed #c99a00;border-radius:14px;padding:10px 12px;font-size:1.2rem;line-height:1.6;color:#073d22}.tfa small{display:block;color:var(--mut);font-size:.85rem}.tfh{margin-top:8px;color:var(--mut);font-size:.9rem;text-align:center}'
+'.tfb{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tfb button{border:3px solid;border-radius:18px;padding:16px 6px;font-size:1.35rem;font-weight:700;background:#fff;box-shadow:0 4px 0 rgba(17,61,46,.1)}.tfy{border-color:var(--ok);color:#0a5230}.tfn{border-color:var(--bad);color:#a12222}.tfb button.ok{background:#dff5e8}.tfb button.bad{background:#fde9e9}.tfb button.glow{animation:glw 1s ease-in-out 2;background:#e9fbef}.tfb button[disabled]:not(.ok):not(.bad):not(.glow){opacity:.55}'
+'@media(prefers-reduced-motion:reduce){.rvi,.rvn,.cz .blk,.pop,.gfire.on,.gmo.glow,.tfb button.glow,.mtb.bad,.bko.bad,.gmo.bad,.tfc.shk{animation:none!important}.rvc{transition:none}}';
(function(){try{var s=document.createElement("style");s.textContent=css;document.head.appendChild(s)}catch(e){}})();
return {sndBtn:sndBtn,tgl:tgl,react:react,cardDone:cardDone,ulBlock:ulBlock,para:para,extra:extra,card:card,wire:wire,burst:burst,sfx:sfx}})();
