/* أسلوب الدروس «للمرحلة الابتدائية» — يُحقن في القالب (tools/pack8_app.html عبر العلامة PRIMARY) حين CFG.primary فقط.
   يضيف إلى محتوى الدرس (كلّه اختياري، والدروس القديمة لا تتغيّر):
     سطر «@img:<مفتاح>|<شرح>»  صورةٌ أولاً في البطاقة (المفتاح في tools/primary_art.js : window.PA)
     سطر «@pick: السؤال | خيار* | خيار | خيار* | => شرح»  اختر كل الصحيح (* = صحيح)
     سطر «@order: العنوان | خطوة١ | خطوة٢ | …»  رتّب الخطوات بالضغط (الترتيب المكتوب هو الصحيح)
     حقل الدرس «words»: {"كلمة|صيغة أخرى": "معنى مبسّط"}  تُظلَّل الكلمة في البطاقات فتُضغط فيظهر معناها + بطاقة «كلماتي الجديدة»
   وتقسيمٌ تلقائي للأقسام الطويلة، وخطّ أكبر، وكينيكس المشجّع بعد كلّ إجابة. */
window.PRIM=(function(){
var OK=["أحسنت يا بطل!","ممتاز! إجابة صحيحة","رائع! عقلك يعمل بسرعة","برافو! استمرّ هكذا","إجابة دقيقة، أنا فخور بك","عمل جميل، أنت تتقدّم","يا لك من متفوّق!","صحيح! أنت نجم اليوم","ما شاء الله، فهمتَ الفكرة","ممتاز، هيا إلى التالي"];
var BAD=["لا بأس، المحاولة طريق التعلّم","قريب! لننظر معاً إلى الجواب","الخطأ يعلّمنا، فلنتعلّم منه","لا تحزن، سنفهمها معاً","خطوة صغيرة وتصل، تابع","كدتَ تصيب، انظر إلى التلميح","كلّ بطل يخطئ أحياناً","جرّب مرة أخرى بعد التلميح","ما زلتَ تتعلّم وهذا رائع","لا بأس يا بطل، راجع الفكرة معي"];
var lastI={};
function rnd(a,k){var i;do{i=Math.floor(Math.random()*a.length)}while(a.length>1&&i==lastI[k]);lastI[k]=i;return a[i]}
function kx(ok){if(window.PFX)PFX.react(ok);return '<span class="kxm '+(ok?"g":"r")+'"><img src="../../shared/kinex.jpg" alt="" width="44" height="44"><b>'+rnd(ok?OK:BAD,ok?"o":"b")+'</b></span>'}
function AR(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
/* ---- أنماط ---- */
var css='.prim .dc{font-size:1.22rem}.prim .dc h3{font-size:1.35rem}.prim .dc p,.prim .pt,.prim .nt,.prim .ex2,.prim .fc,.prim .exm,.prim .tbl{font-size:1.22rem;line-height:1.85}.prim .pt{padding:12px 14px}.prim .ck-o{font-size:1.17rem;padding:12px 14px}.prim .ck-q{font-size:1.22rem}.prim .ck-h{font-size:1.05rem}.prim .op{font-size:1.15rem;padding:14px}.prim .q{font-size:1.32rem}.prim .rq{font-size:1.1rem}.prim .lv b{font-size:1.1rem}.prim .dnav button{font-size:1.1rem;padding:13px}'
+'.pfig{margin:0 0 10px;background:#fffdf6;border:2px solid var(--bd);border-radius:20px;padding:10px 8px 8px;text-align:center}.pfig svg{width:100%;height:auto;max-height:340px;display:block;margin:0 auto}.pfig figcaption{font-size:1.05rem;color:var(--mut);margin-top:4px;font-weight:700}'
+'.kxm{display:flex;align-items:center;gap:10px;background:#fff8dc;border:2px solid var(--y);border-radius:999px;padding:4px 14px 4px 6px;margin:4px 0;font-size:1.12rem}.kxm.r{background:#eef6ff;border-color:#9cc3f0}.kxm img{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.25);flex:none}'
+'.wd{background:linear-gradient(transparent 58%,#ffe58a 58%);border-bottom:2px dotted #c99a00;cursor:pointer;font-weight:700;color:#073d22}'
+'.wdp{position:fixed;inset-inline:12px;bottom:calc(92px + env(safe-area-inset-bottom));max-width:480px;margin:0 auto;z-index:60;background:#fffdf0;border:3px solid var(--y);border-radius:20px;padding:12px 14px;box-shadow:0 8px 22px rgba(0,0,0,.25);font-size:1.16rem;line-height:1.7;animation:slin .25s ease both}.wdp b{display:block;color:var(--g);font-size:1.15rem}'
+'.pk,.od{background:#f4f8ee;border:2px dashed #7cc19a;border-radius:18px;padding:12px;margin:10px 0}.pk .qh,.od .qh{font-weight:700;font-size:1.22rem;margin-bottom:8px}.pk .qh small,.od .qh small{display:block;color:var(--mut);font-weight:400;font-size:.88rem}'
+'.pkb,.odb{display:inline-block;margin:4px;background:#fff;border:2px solid var(--bd);border-radius:14px;padding:10px 16px;font-size:1.27rem;font-weight:700;min-width:56px;text-align:center}.pkb.ok,.odb.used{background:#dff5e8;border-color:var(--ok);color:#0a5230}.pkb.bad{background:#fde9e9;border-color:var(--bad);animation:shk .35s}.pkb[disabled]:not(.ok){opacity:.55}'
+'.odl{display:flex;flex-direction:column;gap:6px;margin:6px 0}.odl div{display:flex;align-items:center;gap:8px;min-height:44px;background:#fff;border:2px dashed var(--bd);border-radius:12px;padding:6px 10px;font-size:1.16rem}.odl div i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:var(--y);color:#3b2a08;display:grid;place-items:center;font-weight:700}.odl div.on{border-style:solid;border-color:var(--ok);background:#e9f8ef}.odb{display:block;width:100%;text-align:right;font-size:1.13rem;font-weight:400;margin:6px 0}.odb.used{display:none}.od.shk,.pk.shk{animation:shk .35s}'
+'.pkf{min-height:30px;margin-top:6px;font-size:1rem}'
+'.so{background:#f4f8ee;border:2px dashed #7cc19a;border-radius:18px;padding:12px;margin:10px 0}.so .qh{font-weight:700;font-size:1.22rem;margin-bottom:8px}.so .qh small{display:block;color:var(--mut);font-weight:400;font-size:.88rem}.soc{background:#fffdf0;border:3px solid var(--y);border-radius:18px;padding:16px 10px;text-align:center;font-size:1.4rem;font-weight:700;color:#073d22;min-height:30px;margin:8px 0}.sob{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.sok{background:#fff;border:2.5px solid var(--g);color:#0a5230;border-radius:16px;padding:12px 8px;font-size:1.15rem;font-weight:700;font-family:inherit}.sok .sod2{display:block;font-size:.85rem;font-weight:400;color:var(--mut);margin-top:3px}.so.shk{animation:shk .35s}'
+'@keyframes shk{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}@media(prefers-reduced-motion:reduce){.pkb.bad,.od.shk,.pk.shk,.wdp{animation:none}}';
(function(){try{var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);document.documentElement.classList.add("prim")}catch(e){}})();
/* ---- سطر خاص في المحتوى ---- */
function line(l){var m;
 if(m=/^@img:([^|]+)(?:\|(.*))?$/.exec(l))return {t:"img",k:m[1].trim(),c:(m[2]||"").trim()};
 if(m=/^@pick:\s*(.+)$/.exec(l)){var p=m[1].split("|").map(function(x){return x.trim()}),ex="";if(p.length&&p[p.length-1].indexOf("=>")==0)ex=p.pop().slice(2).trim();var q=p.shift();return {t:"pick",q:q,o:p.map(function(x){var ok=/\*$/.test(x);return {s:x.replace(/\*$/,"").trim(),ok:ok}}),ex:ex}}
 if(m=/^@order:\s*(.+)$/.exec(l)){var r=m[1].split("|").map(function(x){return x.trim()});return {t:"ord",h:r.shift(),v:r}}
 if(m=/^@sort:\s*(.+)$/.exec(l)){var q=m[1].split("|").map(function(x){return x.trim()}),h=q.shift();return {t:"sort",h:h,c:q.map(function(x){var i=x.indexOf(":");return {n:x.slice(0,i).trim(),v:x.slice(i+1).split(/[،,]/).map(function(y){return y.trim()}).filter(Boolean)}})}}
 return null}
/* ---- تقسيم الأقسام الطويلة ---- */
function wt(b){if(b.t=="ul")return b.v.reduce(function(s,x){return s+x.length+30},0);if(b.t=="tb")return 50*b.v.length+40;if(b.t=="ex")return b.v.length+70;if(b.t=="img")return 40;if(b.t=="pick"||b.t=="ord"||b.t=="mt"||b.t=="sort")return 130+(b.t=="mt"?40*b.v.length:0);return String(b.v||"").length+(b.t=="note"?40:0)}
var MAXW=330;
var CUR=null;
function prep(secs,ls){CUR=ls;var out=[];
 secs.forEach(function(sc){var units=[];sc.b.forEach(function(b){if(b.t=="ul")b.v.forEach(function(x){units.push({t:"li",v:x})});else units.push(b)});
  if(window.PFX){var pr=[],fi=-1;units.forEach(function(u,i){var m=u.t=="li"&&PFX.termOf(u.v);if(m){pr.push([m[1].trim(),m[2].trim()]);if(fi<0)fi=i}});if(pr.length>=3){units=units.filter(function(u){return !(u.t=="li"&&PFX.termOf(u.v))});units.splice(Math.min(fi,units.length),0,{t:"mt",v:pr})}}
  var chunks=[],cur=[],w=0,inter=0;units.forEach(function(u){var uw=u.t=="li"?u.v.length+30:wt(u),it=(u.t=="li"||u.t=="note"||u.t=="ex"||u.t=="tb"||u.t=="pick"||u.t=="ord"||u.t=="mt"||u.t=="sort")?1:0;
   if(cur.length&&(w+uw>MAXW||inter>=4)){chunks.push(cur);cur=[];w=0;inter=0}cur.push(u);w+=uw;inter+=it});if(cur.length)chunks.push(cur);
  chunks.forEach(function(ch,ci){var im=ch.filter(function(u){return u.t=="img"}),rest=ch.filter(function(u){return u.t!="img"}),bl=[];
   im.concat(rest).forEach(function(u){if(u.t=="li"){var last=bl[bl.length-1];if(last&&last.t=="ul")last.v.push(u.v);else bl.push({t:"ul",v:[u.v]})}else bl.push(u)});
   out.push({h:ci?sc.h+" ("+AR(ci+1)+")":sc.h,b:bl})})});
 if(ls&&ls.words){var ws=Object.keys(ls.words).map(function(k){return [k.split("|")[0],ls.words[k]]});if(ws.length)out.push({h:"📚 كلماتي الجديدة",b:[{t:"wl",v:ws}]})}
 return out}
/* ---- رسم البلوكات الخاصة ---- */
function esc2(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function blk(b){
 if(b.t=="img"){var f=window.PA&&PA[b.k];return f?'<figure class="pfig">'+(window.PAH&&PAH.has(b.k)?PAH.wrap(b.k):f())+(b.c?'<figcaption>'+esc2(b.c)+'</figcaption>':'')+'</figure>':""}
 if(b.t=="pick")return '<div class="pk" data-ia data-ex="'+esc2(b.ex||"")+'"><div class="qh">'+esc2(b.q)+'<small>اضغط على كلّ الإجابات الصحيحة</small></div><div>'+b.o.map(function(o,i){return '<button type="button" class="pkb" data-i="'+i+'" data-ok="'+(o.ok?1:0)+'">'+esc2(o.s)+'</button>'}).join("")+'</div><div class="pkf"></div></div>';
 if(b.t=="ord"){var n=b.v.length,sh=n==2?1:n==3?1:Math.floor(n/2),idx=b.v.map(function(_,i){return (i+sh)%n});
  return '<div class="od" data-ia><div class="qh">'+esc2(b.h)+'<small>اضغط الخطوات بالترتيب الصحيح</small></div><div class="odl">'+b.v.map(function(_,i){return '<div><i>'+AR(i+1)+'</i><span></span></div>'}).join("")+'</div>'+idx.map(function(i){return '<button type="button" class="odb" data-i="'+i+'">'+esc2(b.v[i])+'</button>'}).join("")+'<div class="pkf"></div></div>'}
 if(b.t=="sort"){var all=[];b.c.forEach(function(c,ci){c.v.forEach(function(x){all.push([x,ci])})});var n=all.length,sh=all.map(function(_,i){return all[(i*3+1)%n]});if(n>1&&new Set(all.map(function(_,i){return (i*3+1)%n})).size<n)sh=all.slice().reverse();
  return '<div class="so" data-ia><div class="qh">'+esc2(b.h)+'<small>اقرأ البطاقة ثم اضغط المجموعة الصحيحة</small></div><div class="soc"></div><div class="sob">'+b.c.map(function(c,i){return '<button type="button" class="sok" data-c="'+i+'">'+esc2(c.n)+'</button>'}).join("")+'</div><div class="pkf"></div><script type="application/json" class="sod">'+JSON.stringify(sh).replace(/</g,"\\u003c")+'</scr'+'ipt></div>'}
 if(b.t=="p")return window.PFX?PFX.para(b.v,CUR):'<p class="ip">'+esc2(b.v)+'</p>';
 if(b.t=="mt")return PFX.mtBlock(b.v);
 if(b.t=="wl")return '<div class="fcs">'+b.v.map(function(w){return '<button class="fc'+(w[1].length>60?" wide":"")+'" type="button" data-ia><span class="ff"><b>'+esc2(w[0])+'</b><small>اضغط لترى المعنى</small></span><span class="fb">'+esc2(w[1])+'</span></button>'}).join("")+'</div>';
 return null}
/* ---- بعد الرسم: ربط التفاعل وتظليل الكلمات ---- */
function wire(ls,deck){
 if(window.PAH)PAH.wire(deck);
 if(window.PFX)PFX.wire(deck,ls,iaDone);if(window.TTS)try{TTS.decorate(deck,ls)}catch(e){}
 [].forEach.call(deck.querySelectorAll(".pk"),function(c){var bs=c.querySelectorAll(".pkb"),tot=0,got=0,f=c.querySelector(".pkf");[].forEach.call(bs,function(b){if(b.dataset.ok=="1")tot++});
  [].forEach.call(bs,function(b){b.onclick=function(){if(b.disabled)return;if(b.dataset.ok=="1"){b.classList.add("ok");b.disabled=true;got++;f.innerHTML=kx(1);if(got==tot){[].forEach.call(bs,function(x){x.disabled=true});f.innerHTML=kx(1)+(c.dataset.ex?'<div style="margin-top:4px">💡 '+esc2(c.dataset.ex)+'</div>':"");iaDone(c)}}else{b.classList.add("bad");b.disabled=true;f.innerHTML=kx(0)+'<div>ليس هذا؛ حاول مرة أخرى.</div>'}}})});
 [].forEach.call(deck.querySelectorAll(".od"),function(c){var f=c.querySelector(".pkf"),slots=c.querySelectorAll(".odl div"),bs=c.querySelectorAll(".odb"),k=0,n=slots.length;
  [].forEach.call(bs,function(b){b.onclick=function(){var i=+b.dataset.i;if(i==k){slots[k].querySelector("span").textContent=b.textContent;slots[k].classList.add("on");b.classList.add("used");k++;f.innerHTML=kx(1);if(k==n){f.innerHTML=kx(1)+'<div style="margin-top:4px">🎉 رتّبتَ الخطوات كلّها!</div>';iaDone(c)}}else{c.classList.remove("shk");void c.offsetWidth;c.classList.add("shk");f.innerHTML=kx(0)+'<div>هذه ليست الخطوة التالية، فكّر قليلاً.</div>'}}})});
 [].forEach.call(deck.querySelectorAll(".so"),function(c){var d=JSON.parse(c.querySelector(".sod").textContent),k=0,f=c.querySelector(".pkf"),card=c.querySelector(".soc"),bs=c.querySelectorAll(".sok"),n=d.length;
  function show(){card.textContent=d[k][0];card.classList.remove("pop");void card.offsetWidth;card.classList.add("pop")}show();
  [].forEach.call(bs,function(b){b.onclick=function(){if(k>=n)return;if(+b.dataset.c==d[k][1]){var done=document.createElement("span");done.className="sod2";done.textContent=d[k][0];b.appendChild(done);k++;f.innerHTML=kx(1);if(k==n){card.textContent="🎉";f.innerHTML=kx(1)+'<div style="margin-top:4px">صنّفتَ كلّ البطاقات!</div>';[].forEach.call(bs,function(x){x.disabled=true});iaDone(c)}else show()}else{c.classList.remove("shk");void c.offsetWidth;c.classList.add("shk");f.innerHTML=kx(0)+'<div>ليست في هذه المجموعة، جرّب أخرى.</div>'}}})});
 /* كلمات جديدة */
 if(!ls.words)return;var list=[];Object.keys(ls.words).forEach(function(k){k.split("|").forEach(function(v){list.push([v.trim(),k.split("|")[0],ls.words[k]])})});list.sort(function(a,b){return b[0].length-a[0].length});
 var seen={};
 [].forEach.call(deck.querySelectorAll(".ip,.pt"),function(el){var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ns=[],n;while(n=tw.nextNode())if(!n.parentNode.closest(".cl,.wd"))ns.push(n);
  ns.forEach(function(tn){var txt=tn.nodeValue,hit=null;list.forEach(function(w){if(seen[w[1]]||hit)return;var re=new RegExp("(^|[^؀-ۿ])((?:وال|بال|لل|ال|و|ب|ل|ف|ك)?)("+w[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![؀-ۿ])"),m=re.exec(txt);if(m)hit={w:w,m:m}});
   if(!hit)return;var m=hit.m,s=m.index+m[1].length+m[2].length,e=s+m[3].length;seen[hit.w[1]]=1;
   var sp=document.createElement("span");sp.className="wd";sp.textContent=txt.slice(s,e);sp.dataset.m=hit.w[2];sp.dataset.t=hit.w[1];
   var par=tn.parentNode;par.insertBefore(document.createTextNode(txt.slice(0,s)),tn);par.insertBefore(sp,tn);tn.nodeValue=txt.slice(e)})});
 [].forEach.call(deck.querySelectorAll(".wd"),function(s){s.onclick=function(ev){ev.stopPropagation();pop(s.dataset.t,s.dataset.m)}})}
function pop(t,m){var o=document.querySelector(".wdp");if(o)o.remove();var d=document.createElement("div");d.className="wdp";d.innerHTML='<b></b><span></span>';d.firstChild.textContent="📖 "+t;d.lastChild.textContent=m;document.body.appendChild(d);var off=function(){d.remove();document.removeEventListener("pointerdown",hd,true)},hd=function(e){if(!d.contains(e.target)||true)off()};setTimeout(function(){document.addEventListener("pointerdown",hd,true)},50);setTimeout(off,9000)}
return {line:line,prep:prep,blk:blk,after:wire,kx:kx,snd:function(){return (window.PFX?PFX.sndBtn():"")+(window.TTS?TTS.autoBtn():"")},tgl:function(b){PFX.tgl(b)},extra:function(ls){return window.PFX?PFX.extra(ls):[]},card:function(k,ls,u,l,i,n,rev){return PFX.card(k,ls,u,l,i,n,rev)},done:function(c){if(window.PFX)PFX.cardDone(c)}}})();
