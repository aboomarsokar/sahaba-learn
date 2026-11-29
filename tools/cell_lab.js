/* ===== درس الخلية التفاعلي (علوم الخامس): اختر الخلية ← اضغط الجزء ← تأمّل ← تبويبات الدراسة ← أسئلة ===== */
(function(){
var CSS='.clx{display:grid;gap:10px}.clx h4{margin:0;color:#0a5230;font-size:1.05rem}.clx .cl-hint{color:#6b6b6b;font-size:.9rem;margin:0}'
+'.cl-kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cl-kind{border:0;border-radius:16px;padding:8px 6px 10px;background:#fff;box-shadow:inset 0 0 0 2px #e9dfc8;cursor:pointer;font:800 .92rem inherit;color:#0a5230;display:grid;gap:6px;justify-items:center}'
+'.cl-kind img{width:100%;height:74px;object-fit:cover;border-radius:10px}.cl-kind small{font-weight:700;color:#6b6b6b}.cl-kind.dn{box-shadow:inset 0 0 0 2px #00a152;background:#e8f5e9}'
+'.cl-top{display:flex;align-items:center;gap:8px;justify-content:space-between}.cl-back{border:0;border-radius:12px;padding:7px 12px;background:#fff8e1;color:#4e2a00;font:800 .88rem inherit;box-shadow:inset 0 0 0 2px #ffe082;cursor:pointer}'
+'.cl-fig{position:relative;border-radius:16px;overflow:hidden;background:#0d1b1e;box-shadow:0 0 0 2px #e9dfc8}.cl-fig img{display:block;width:100%;height:auto}.cl-hs{position:absolute;transform:translate(-50%,-50%);border:0;border-radius:50%;width:30px;height:30px;padding:0;background:rgba(255,255,255,.55);color:#fff;font:900 .95rem inherit;box-shadow:0 0 0 3px #ffc107,0 3px 10px rgba(0,0,0,.35);cursor:pointer;animation:clp 1.8s infinite}.cl-hs.dn{background:#00a152;box-shadow:0 0 0 3px #fff,0 3px 10px rgba(0,0,0,.35)}'
+'@keyframes clp{50%{box-shadow:0 0 0 2px #ffc107,0 0 0 8px rgba(255,193,7,.3)}}'
+'.cl-chips{display:flex;flex-wrap:wrap;gap:6px}.cl-chips button{border:0;border-radius:12px;padding:8px 12px;font:800 .92rem inherit;background:#fff;color:#0a5230;box-shadow:inset 0 0 0 2px #e9dfc8;cursor:pointer}.cl-chips button.dn{box-shadow:inset 0 0 0 2px #00a152;background:#e8f5e9}'
+'.cl-med{display:grid;gap:10px;justify-items:center;text-align:center}.cl-med img{width:100%;max-height:300px;object-fit:contain;border-radius:14px;background:#fff;box-shadow:0 0 0 2px #e9dfc8;cursor:zoom-in}'
+'.cl-ring{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font:900 1.5rem inherit;color:#0a5230;background:conic-gradient(#00a152 var(--p,0%),#e9dfc8 0);position:relative}.cl-ring span{width:50px;height:50px;border-radius:50%;background:#fff;display:grid;place-items:center}.cl-ring.ok{background:#00a152}.cl-ring.ok span{background:#e8f5e9}'
+'.cl-go{border:0;border-radius:14px;padding:11px 18px;background:#00a152;color:#fff;font:800 1rem inherit;cursor:pointer;box-shadow:0 4px 0 #007a3d}.cl-go[disabled]{background:#cfcfcf;box-shadow:none;cursor:default}'
+'.cl-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cl-tab{border:0;border-radius:14px;padding:12px 8px;background:#fff;box-shadow:inset 0 0 0 2px #e9dfc8;color:#0a5230;font:800 .95rem inherit;cursor:pointer;display:grid;gap:3px;justify-items:center}.cl-tab small{font-weight:700;color:#8a8a8a}.cl-tab.dn{box-shadow:inset 0 0 0 2px #00a152;background:#e8f5e9}.cl-tab.lk{opacity:.55}'
+'.cl-pts{display:grid;gap:8px;margin:0;padding:0;list-style:none}.cl-pts li{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:#fffdf5;box-shadow:inset 0 0 0 2px #ffe082;color:#3b2a00;line-height:1.8;animation:cli .45s both}.cl-pts li b{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#ffc107;color:#4e2a00;display:grid;place-items:center;font-size:.85rem}'
+'@keyframes cli{from{opacity:0;transform:translateY(10px)}}.cl-q{font-weight:800;color:#0a5230;line-height:1.8}.cl-op{display:block;width:100%;text-align:right;border:0;border-radius:12px;padding:10px 12px;margin:6px 0;background:#fff;box-shadow:inset 0 0 0 2px #e9dfc8;font:700 .95rem inherit;color:#222;cursor:pointer}.cl-op.ok{background:#e5f6ec;box-shadow:inset 0 0 0 2px #00a152}.cl-op.bad{background:#fdecea;box-shadow:inset 0 0 0 2px #e53935}'
+'.cl-prog{height:8px;border-radius:99px;background:#e9dfc8;overflow:hidden}.cl-prog i{display:block;height:100%;background:#00a152;transition:width .3s}.cl-fb{padding:9px 12px;border-radius:12px;background:#fff8e1;box-shadow:inset 0 0 0 2px #ffe082;color:#4e2a00;line-height:1.7}';
var DATA={
 mem:{ar:"الغشاء الخلوي",img:"o-mem",
  funcs:["يحمي مكوّنات الخلية من الخارج.","يسمح بتبادل المواد بين الخلية وما حولها.","يُدخل إلى الخلية ما تحتاجه ويُخرج منها ما لا تحتاجه."],
  comp:["غشاء رقيق جداً يحيط بالخلية.","يغلّف السيتوبلازم وكلّ ما في داخله.","يوجد في جميع أنواع الخلايا."],
  place:["هو الحدّ الخارجي للخلية الحيوانية.","يحيط بالسيتوبلازم مباشرة.","في الخلية النباتية يقع تحت الجدار الخلوي."],
  qs:[{q:"ما وظيفة الغشاء الخلوي؟",o:["حماية الخلية والسماح بتبادل المواد","صنع الغذاء","حمل المادة الوراثية"],a:0},{q:"الغشاء الخلوي موجود في الخلية الحيوانية والنباتية والبكتيرية.",o:["صواب","خطأ"],a:0},{q:"في الخلية الحيوانية، أين يقع الغشاء الخلوي؟",o:["في مركز الخلية","يحيط بالسيتوبلازم من الخارج","داخل النواة"],a:1}]},
 cyt:{ar:"السيتوبلازم",img:"o-cyt",
  funcs:["يملأ فراغ الخلية.","تعيش فيه النواة والعضيات الصغيرة وتبقى في أماكنها.","تتمّ فيه كثير من أنشطة الخلية."],
  comp:["سائل هلامي القوام.","توجد فيه أجسام صغيرة تسمّى العضيات.","تسبح النواة في داخله."],
  place:["بين الغشاء الخلوي والنواة.","يملأ داخل الخلية كلّه.","موجود في الخلية الحيوانية والنباتية والبكتيرية."],
  qs:[{q:"السيتوبلازم مادة ...",o:["صلبة سميكة","سائلة هلامية القوام","غازية"],a:1},{q:"ما الأجسام الصغيرة الموجودة داخل السيتوبلازم؟",o:["العضيات","الجدار الخلوي","الغلاف النووي"],a:0},{q:"يقع السيتوبلازم بين الغشاء الخلوي والنواة.",o:["صواب","خطأ"],a:0}]},
 nuc:{ar:"النواة",img:"o-nuc",
  funcs:["تتحكّم بأنشطة الخلية، لذلك نعدّها أهم جزء فيها.","تحتوي المادة الوراثية.","المادة الوراثية تحدّد صفات الكائن الحي وتنقلها من الآباء إلى الأبناء."],
  comp:["يحيط بها غلاف نووي.","داخلها المادة الوراثية.","وجود الغلاف النووي يجعل الخلية حقيقية النواة."],
  place:["توجد داخل السيتوبلازم.","تكون غالباً قرب مركز الخلية.","موجودة في الخلية الحيوانية والنباتية، وغائبة عن الخلية البكتيرية."],
  qs:[{q:"لماذا نعدّ النواة أهم جزء في الخلية؟",o:["لأنها تتحكّم بأنشطة الخلية","لأنها أكبر جزء دائماً","لأنها تحيط بالخلية"],a:0},{q:"ما الذي يجعل الخلية «حقيقية النواة»؟",o:["غياب السيتوبلازم","وجود غلاف نووي يحيط بالمادة الوراثية","وجود الجدار الخلوي"],a:1},{q:"النواة موجودة في الخلية البكتيرية.",o:["صواب","خطأ"],a:1}]},
 wall:{ar:"الجدار الخلوي",img:"o-wall",
  funcs:["يعطي الخلية الدعامة والقوة.","يعطيها الشكل الثابت.","يحمي الخلية ويحيط بالغشاء الخلوي."],
  comp:["طبقة صلبة وسميكة نسبياً.","تحيط بالغشاء الخلوي من الخارج.","يميّز الخلية النباتية عن الخلية الحيوانية."],
  place:["هو أبعد طبقة عن مركز الخلية النباتية.","يقع خارج الغشاء الخلوي.","غير موجود في الخلية الحيوانية."],
  qs:[{q:"ماذا يعطي الجدار الخلوي للخلية النباتية؟",o:["الدعامة والشكل الثابت","اللون الأخضر","المادة الوراثية"],a:0},{q:"أين يقع الجدار الخلوي؟",o:["داخل النواة","خارج الغشاء الخلوي","في السيتوبلازم"],a:1},{q:"الجدار الخلوي موجود في الخلية الحيوانية.",o:["صواب","خطأ"],a:1}]},
 chl:{ar:"البلاستيدات الخضراء",img:"o-chl",
  funcs:["تعطي الأجزاء الخضراء في النبات لونها الأخضر.","يُصنع الغذاء فيها.","تمدّ النبات بالغذاء الذي يحتاجه."],
  comp:["أجسام صغيرة (عضيات) بلونها الأخضر.","تحتوي على مادة خضراء.","عددها كبير في خلايا الأوراق."],
  place:["توجد داخل السيتوبلازم في الخلية النباتية.","تكثر في الأجزاء الخضراء من النبات كالأوراق.","غير موجودة في الخلية الحيوانية ولا البكتيرية."],
  qs:[{q:"ماذا يُصنع في البلاستيدات الخضراء؟",o:["الغذاء","الجدار الخلوي","الغلاف النووي"],a:0},{q:"سبب اللون الأخضر في أوراق النبات هو ...",o:["النواة","البلاستيدات الخضراء","الغشاء الخلوي"],a:1},{q:"البلاستيدات الخضراء موجودة في الخلية الحيوانية.",o:["صواب","خطأ"],a:1}]},
 bwall:{ar:"الجدار الخلوي",img:"o-bwall",
  funcs:["يحمي الخلية البكتيرية.","يعطيها شكلها وقوتها.","يحيط بالغشاء الخلوي."],
  comp:["طبقة صلبة خارجية.","تحيط بالغشاء الخلوي.","توجد في البكتيريا كما توجد في الخلية النباتية."],
  place:["هو أبعد طبقة في الخلية البكتيرية.","يقع خارج الغشاء الخلوي.","يحيط بالخلية كلّها."],
  qs:[{q:"أين يقع الجدار الخلوي في الخلية البكتيرية؟",o:["خارج الغشاء الخلوي","داخل المادة الوراثية","في مركز الخلية"],a:0},{q:"الخلية البكتيرية لها جدار خلوي.",o:["صواب","خطأ"],a:0},{q:"ما وظيفة الجدار الخلوي في البكتيريا؟",o:["صنع الغذاء","حماية الخلية وإعطاؤها الشكل","التحكّم بالنواة"],a:1}]},
 bmem:{ar:"الغشاء الخلوي",img:"o-bmem",
  funcs:["يحمي مكوّنات الخلية البكتيرية.","يسمح بتبادل المواد بين الخلية وما حولها.","ينظّم دخول المواد وخروجها."],
  comp:["غشاء رقيق يقع تحت الجدار الخلوي.","يغلّف السيتوبلازم.","يوجد في كلّ أنواع الخلايا."],
  place:["بين الجدار الخلوي والسيتوبلازم.","يحيط بالسيتوبلازم.","يقع داخل الجدار الخلوي مباشرة."],
  qs:[{q:"أين يقع الغشاء الخلوي في الخلية البكتيرية؟",o:["بين الجدار الخلوي والسيتوبلازم","خارج الجدار الخلوي","داخل المادة الوراثية"],a:0},{q:"يسمح الغشاء الخلوي بتبادل المواد.",o:["صواب","خطأ"],a:0},{q:"أيّ الآتي يوجد في كلّ أنواع الخلايا؟",o:["الغشاء الخلوي","البلاستيدات الخضراء","الغلاف النووي"],a:0}]},
 bcyt:{ar:"السيتوبلازم",img:"o-bcyt",
  funcs:["يملأ الخلية البكتيرية.","تتوزّع فيه المادة الوراثية.","تتمّ فيه أنشطة الخلية."],
  comp:["سائل هلامي القوام.","تسبح فيه المادة الوراثية دون غلاف يحيط بها.","يقع داخل الغشاء الخلوي."],
  place:["داخل الغشاء الخلوي.","يشغل معظم الخلية.","فيه المادة الوراثية."],
  qs:[{q:"ما قوام السيتوبلازم؟",o:["سائل هلامي","صلب قاسٍ","غازي"],a:0},{q:"أين توجد المادة الوراثية في البكتيريا؟",o:["في السيتوبلازم","داخل غلاف نووي","في الجدار الخلوي"],a:0},{q:"السيتوبلازم يقع داخل الغشاء الخلوي.",o:["صواب","خطأ"],a:0}]},
 bgen:{ar:"المادة الوراثية",img:"o-bgen",
  funcs:["تحدّد صفات الخلية البكتيرية.","تنقل صفاتها إلى الخلايا الجديدة.","تتحكّم بما تفعله الخلية."],
  comp:["خيوط ملتفّة كالكتلة.","غير محاطة بغلاف نووي.","لذلك تُسمّى الخلية البكتيرية بدائية النواة."],
  place:["داخل السيتوبلازم وسط الخلية.","منتشرة دون نواة تحويها.","لا يحيط بها غلاف."],
  qs:[{q:"لماذا تُسمّى الخلية البكتيرية بدائية النواة؟",o:["لأن مادتها الوراثية غير محاطة بغلاف نووي","لأن لها نواة كبيرة","لأنها لا سيتوبلازم فيها"],a:0},{q:"المادة الوراثية في البكتيريا محاطة بغلاف نووي.",o:["صواب","خطأ"],a:1},{q:"أين توجد المادة الوراثية في البكتيريا؟",o:["في السيتوبلازم","خارج الخلية","في الجدار الخلوي"],a:0}]}
};
var KINDS={
 animal:{ar:"الخلية الحيوانية",img:"cell-animal",parts:["mem","cyt","nuc"],hs:{nuc:[47,25],mem:[71,82],cyt:[30,75]}},
 plant:{ar:"الخلية النباتية",img:"cell-plant",parts:["wall","mem","cyt","nuc","chl"],hs:{nuc:[47,23],chl:[21,35],wall:[24,80],mem:[25,70],cyt:[40,73]}},
 bact:{ar:"الخلية البكتيرية",img:"cell-bact",parts:["bwall","bmem","bcyt","bgen"],hs:null}
};
var TABS=[["funcs","🎯","الوظائف"],["comp","🧩","التكوين والتركيب"],["place","📍","المكان"],["qs","❓","أسئلة عن الجزء"]];
function imgEl(key,alt){var i=document.createElement("img"),f=window.SCI.imgs&&window.SCI.imgs[key];if(f){i.src="images/"+f+".webp"}i.alt=alt||"";i.loading="lazy";i.decoding="async";return i}
function zoom(img){img.onclick=function(){var z=wEl("div","w3z"),i2=document.createElement("img");i2.src=img.src;z.appendChild(i2);z.onclick=function(){z.remove()};document.body.appendChild(z)}}
WG.celllab=function(box,done){
 if(!document.getElementById("cl-css")){var st=document.createElement("style");st.id="cl-css";st.textContent=CSS;document.head.appendChild(st)}
 var R=wEl("div","clx");box.appendChild(R);
 var prog={};try{prog=JSON.parse(localStorage.getItem("sci5:cell")||"{}")}catch(e){}
 var fin=0,K=null,P=null,tabsDone={};
 function save(){try{localStorage.setItem("sci5:cell",JSON.stringify(prog))}catch(e){}}
 function total(){var n=0;Object.keys(KINDS).forEach(function(k){KINDS[k].parts.forEach(function(p){if(prog[k+"|"+p])n++})});return n}
 function allParts(){var n=0;Object.keys(KINDS).forEach(function(k){n+=KINDS[k].parts.length});return n}
 function top(title,backTxt,backFn){var t=wEl("div","cl-top"),h=wEl("h4",null,title),b=wEl("button","cl-back",backTxt);b.onclick=backFn;t.appendChild(h);t.appendChild(b);return t}
 function kinds(){K=null;P=null;R.innerHTML="";R.appendChild(wEl("h4",null,"اختر الخلية التي تريد دراستها"));
  var g=wEl("div","cl-kinds");Object.keys(KINDS).forEach(function(k){var d=KINDS[k],n=d.parts.filter(function(p){return prog[k+"|"+p]}).length,b=wEl("button","cl-kind"+(n==d.parts.length?" dn":""));b.appendChild(imgEl(d.img,d.ar));b.appendChild(wEl("span",null,d.ar));b.appendChild(wEl("small",null,ar(n)+" / "+ar(d.parts.length)));b.onclick=function(){kind(k)};g.appendChild(b)});R.appendChild(g);
  R.appendChild(wEl("p","cl-hint","🎯 أنجزتَ "+ar(total())+" من "+ar(allParts())+" جزءاً. ادرس كلّ جزء بالتأمّل ثم الوظائف والتكوين والمكان ثم الأسئلة."))}
 function kind(k){K=k;P=null;var d=KINDS[k];R.innerHTML="";R.appendChild(top(d.ar,"◂ الخلايا",kinds));
  var fig=wEl("div","cl-fig"),im=imgEl(d.img,d.ar);fig.appendChild(im);zoom(im);
  if(d.hs)d.parts.forEach(function(p){var h=d.hs[p],b=wEl("button","cl-hs"+(prog[k+"|"+p]?" dn":""),prog[k+"|"+p]?"✓":"");b.setAttribute("aria-label",DATA[p].ar);b.style.left=h[0]+"%";b.style.top=h[1]+"%";b.onclick=function(e){e.stopPropagation();part(p)};fig.appendChild(b)});
  R.appendChild(fig);
  R.appendChild(wEl("p","cl-hint","اضغط على الدوائر المتوهّجة في الصورة (أو على اسم الجزء بالأسفل) لتتأمّله وتدرسه."));
  var c=wEl("div","cl-chips");d.parts.forEach(function(p){var b=wEl("button",prog[k+"|"+p]?"dn":"",(prog[k+"|"+p]?"✓ ":"")+DATA[p].ar);b.onclick=function(){part(p)};c.appendChild(b)});R.appendChild(c)}
 function part(p){P=p;tabsDone={};var D=DATA[p],d=KINDS[K];R.innerHTML="";R.appendChild(top("تأمّل: "+D.ar,"◂ "+d.ar,function(){kind(K)}));
  var m=wEl("div","cl-med"),im=imgEl(D.img,D.ar);zoom(im);m.appendChild(im);
  var ring=wEl("div","cl-ring","<span>5</span>");m.appendChild(ring);m.appendChild(wEl("p","cl-hint","تأمّل شكل الجزء ومكانه في الخلية، ثم تظهر لك الخيارات."));
  var go=wEl("button","cl-go","✅ انتهيت من التأمّل");go.disabled=true;m.appendChild(go);R.appendChild(m);
  var n=5,tm=setInterval(function(){if(!R.isConnected||P!=p){clearInterval(tm);return}n--;ring.firstChild.textContent=n;ring.style.setProperty("--p",(5-n)*20+"%");if(n<=0){clearInterval(tm);ring.classList.add("ok");ring.firstChild.textContent="✓";go.disabled=false}},1000);
  go.onclick=function(){clearInterval(tm);choose()}}
 function choose(){var D=DATA[P],d=KINDS[K];R.innerHTML="";R.appendChild(top("ماذا تريد أن تدرس عن «"+D.ar+"»؟","◂ "+d.ar,function(){kind(K)}));
  var three=tabsDone.funcs&&tabsDone.comp&&tabsDone.place;
  var g=wEl("div","cl-tabs");TABS.forEach(function(t){var lock=t[0]=="qs"&&!three,b=wEl("button","cl-tab"+(tabsDone[t[0]]?" dn":"")+(lock?" lk":""),"<span>"+t[1]+" "+t[2]+"</span><small>"+(lock?"🔒 أنهِ التبويبات الثلاثة أولاً":tabsDone[t[0]]?"✔ تمّ":"اضغط للبدء")+"</small>");
   b.onclick=function(){if(lock)return;t[0]=="qs"?quiz():points(t[0],t[2])};g.appendChild(b)});R.appendChild(g);
  var cnt=["funcs","comp","place"].filter(function(x){return tabsDone[x]}).length;
  R.appendChild(wEl("p","cl-hint",three?"أحسنت! فُتحت لك الأسئلة.":"أنهِ التبويبات الثلاثة ("+ar(cnt)+" / "+ar(3)+") لتُفتح الأسئلة."))}
 function points(key,title){var D=DATA[P],arr=D[key],shown=0;R.innerHTML="";R.appendChild(top(D.ar+" — "+title,"◂ رجوع",choose));
  var ul=wEl("ul","cl-pts");R.appendChild(ul);var bar=wEl("div","cl-prog","<i></i>");R.appendChild(bar);var nx=wEl("button","cl-go","التالي ◂");R.appendChild(nx);
  function add(){var li=wEl("li",null,"<b>"+ar(shown+1)+"</b><span>"+arr[shown]+"</span>");ul.appendChild(li);shown++;bar.firstChild.style.width=Math.round(shown/arr.length*100)+"%";if(shown>=arr.length){nx.textContent="✔ فهمت";nx.onclick=function(){tabsDone[key]=1;choose()}}}
  nx.onclick=add;add()}
 function quiz(){var D=DATA[P],i=0,ok=0;R.innerHTML="";R.appendChild(top(D.ar+" — أسئلة","◂ رجوع",choose));
  var body=wEl("div");R.appendChild(body);
  function q(){var Q=D.qs[i];body.innerHTML="";body.appendChild(wEl("div","cl-prog","<i style='width:"+Math.round(i/D.qs.length*100)+"%'></i>"));body.appendChild(wEl("p","cl-q",ar(i+1)+") "+Q.q));
   var fb=wEl("div"),locked=0;Q.o.forEach(function(o,j){var b=wEl("button","cl-op",o);b.onclick=function(){if(locked)return;locked=1;var good=j==Q.a;if(good)ok++;[].forEach.call(body.querySelectorAll(".cl-op"),function(x,k){if(k==Q.a)x.classList.add("ok");else if(k==j)x.classList.add("bad")});
     fb.innerHTML="";fb.appendChild(wEl("div","cl-fb",good?"✅ أحسنت!":"💡 الجواب الصحيح: «"+Q.o[Q.a]+"»"));var nb=wEl("button","cl-go",i+1<D.qs.length?"التالي ◂":"إنهاء");nb.style.marginTop="8px";nb.onclick=function(){i++;i<D.qs.length?q():end()};fb.appendChild(nb)};body.appendChild(b)});body.appendChild(fb)}
  function end(){prog[K+"|"+P]=1;save();body.innerHTML="";body.appendChild(wEl("div","cl-fb","🎉 أنهيتَ دراسة «"+D.ar+"»! إجاباتك الصحيحة: "+ar(ok)+" من "+ar(D.qs.length)));var b=wEl("button","cl-go","◂ العودة إلى "+KINDS[K].ar);b.style.marginTop="8px";b.onclick=function(){kind(K);check()};body.appendChild(b)}
  q()}
 function check(){if(!fin&&total()>=3){fin=1;wBurst(box);done()}}
 kinds()};
})();
