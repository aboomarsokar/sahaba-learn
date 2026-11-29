/* ===== نماذج ثلاثية الأبعاد إضافية (علوم الخامس): كلّها رسمٌ بالكود على canvas ===== */
function S3(x,y,z,r,c,o){var m={k:"s",x:x,y:y,z:z,r:r,c:c};for(var k in (o||{}))m[k]=o[k];return m}
function C3(a,b,r,c,o){var m={k:"c",a:a,b:b,r:r,c:c};for(var k in (o||{}))m[k]=o[k];return m}
function T3(x,y,z,s,c){return {k:"t",x:x,y:y,z:z,s:s,c:c}}
function rn3(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function w3Cone(cx,cy,cz,r,h,c,a,st,id){var o=[],n=10;for(var i=0;i<n;i++){var a0=i/n*6.283,a1=(i+1)/n*6.283;o.push({k:"p",p:[[cx,cy-h,cz],[cx+r*Math.cos(a0),cy,cz+r*Math.sin(a0)],[cx+r*Math.cos(a1),cy,cz+r*Math.sin(a1)]],c:c,al:a,st:st,id:id})}return o}
function w3Learn(box,H,build,P,T,msg,okmsg,done,intro,oy){
 var seen={},sel=null,fin=0,cv,info,mi,hp=wEl("div");
 cv=W3(box,H,build,function(id){pick(id)},oy);info=w3Info(box,intro[0],intro[1]);mi=wMission(box,"");box.appendChild(hp);
 function pick(id){if(!T[id])return;sel=id;cv.sel(id);seen[id]=1;info(T[id][0],T[id][1]);render()}
 function render(){hp.innerHTML="";w3Parts(hp,P,pick)(sel,seen);var c=Object.keys(seen).length;mi.lastChild.textContent=msg+": "+ar(c)+" / "+ar(P.length);if(c==P.length&&!fin){fin=1;wBurst(box);mi.lastChild.textContent=okmsg;done()}}
 render();return {cv:cv,info:info,mi:mi}}
function w3Modes(box,list,cur,cb,col){var r=wEl("div","wgc");list.forEach(function(k){var b=wEl("button",k[0]==cur?"on":"",k[1]);b.style.setProperty("--c",k[2]||col||"#00a152");b.onclick=function(){cb(k[0])};r.appendChild(b)});return r}

/* ١) المادة النقية وغير النقية */
WG.pure3d=function(box,done){var K="al",seen={},fin=0;
 var KIND={al:["برادة الألومنيوم","مادة نقية: كلّ دقائقها من النوع نفسه (ألومنيوم فقط).","#607d8b"],sg:["حبيبات السكر","مادة نقية: كلّ دقائقها من النوع نفسه (سكر فقط).","#ef6c00"],mix:["خليط ألومنيوم وسكر","مادة غير نقية: فيها نوعان مختلفان من الدقائق.","#7b1fa2"]};
 var T={al:["دقيقة ألومنيوم","في المادة النقية تتشابه كلّ الدقائق، وهنا كلّها دقائق ألومنيوم."],sg:["دقيقة سكر","في المادة النقية تتشابه كلّ الدقائق، وهنا كلّها دقائق سكر."]};
 var cv=W3(box,250,function(){var o=[],t=Date.now()/700;o=o.concat(w3Box(-80,80,-60,60,-50,50,"#e3f2fd",.16,"#90a4ae"));
  for(var i=0;i<4;i++)for(var j=0;j<3;j++)for(var k=0;k<3;k++){var n=i*9+j*3+k,x=-52+i*34+Math.sin(t+n)*3,y=-36+j*36+Math.cos(t*1.3+n)*3,z=-30+k*30+Math.sin(t*.9+n)*3,ty=K=="al"?"al":K=="sg"?"sg":((i+j+k)%2?"al":"sg");
   o.push(S3(x,y,z,11,ty=="al"?"#90a4ae":"#ffb74d",{id:ty,st:ty=="al"?"#455a64":"#e65100"}))}
  o.push(T3(0,82,0,KIND[K][0]));return o},function(id){pick(id)});
 var info=w3Info(box,KIND[K][0],KIND[K][1]),mi=wMission(box,""),hk=wEl("div");box.appendChild(hk);
 function pick(id){info(T[id][0],T[id][1])}
 function render(){hk.innerHTML="";hk.appendChild(w3Modes(box,Object.keys(KIND).map(function(k){return [k,KIND[k][0],KIND[k][2]]}),K,function(k){K=k;info(KIND[k][0],KIND[k][1]);render()}));
  seen[K]=1;var c=Object.keys(seen).length;mi.lastChild.textContent="افحص الأنواع الثلاثة: "+ar(c)+" / "+ar(3);if(c==3&&!fin){fin=1;wBurst(box);mi.lastChild.textContent="✅ عرفت الفرق بين المادة النقية وغير النقية!";done()}}
 render()};

/* ٢) طرائق فصل المخاليط */
WG.sep3d=function(box,done){var M="mag",p=0,seen={},fin=0;
 var MT={mag:["الفصل بالمغناطيس","ينجذب الحديد إلى المغناطيس ولا ينجذب الألومنيوم؛ فنفصل الحديد عن الألومنيوم.","#c62828"],set:["الترويق","يهبط التراب إلى القاع لأنه أثقل من الماء، ثم نسكب الماء الرائق بهدوء.","#6d4c41"],fil:["الترشيح","تحتجز الورقة الدقائق الصلبة ويمرّ الماء من ثقوبها الدقيقة.","#1565c0"],eva:["التبخير","يتبخّر الماء ويبقى الملح في الوعاء؛ نعتمد على اختلاف الخواص.","#ef6c00"]};
 var T={fe:["برادة الحديد","ينجذب الحديد إلى المغناطيس."],al:["برادة الألومنيوم","لا ينجذب الألومنيوم إلى المغناطيس فيبقى مكانه."],mg:["المغناطيس","يجذب الحديد فقط."],soil:["دقائق التراب","أثقل من الماء فتهبط إلى القاع مع الزمن."],sand:["المواد الصلبة","تبقى فوق ورقة الترشيح لأن دقائقها أكبر من ثقوبها."],salt:["الملح","لا يتبخّر مع الماء فيبقى في الوعاء بعد تبخّر الماء."]};
 var cv=W3(box,250,function(){var o=[],q=p/100,t=Date.now()/600,i;
  if(M=="mag"){o=o.concat(w3Box(-95,95,-62,-54,-45,45,"#cfd8dc",1,"#78909c"));
   for(i=0;i<14;i++){var fe=i%2==0,x=-78+i*12,z=((i*7)%5-2)*14,y=-48;if(fe){y=-48+q*q*88;x=x*(1-q*.75)}o.push(S3(x,y,z,5,fe?"#37474f":"#cfd8dc",{id:fe?"fe":"al",st:"#263238"}))}
   o.push(C3([-35,42,0],[0,42,0],10,"#e53935",{id:"mg"}),C3([0,42,0],[35,42,0],10,"#1e88e5",{id:"mg"}),T3(0,72,0,"مغناطيس"))}
  if(M=="set"){o=o.concat(w3Box(-55,55,-60,60,-40,40,"#90caf9",.28,"#5c6bc0"));
   for(i=0;i<20;i++){var x0=-46+rn3(i)*92,z0=-32+rn3(i+30)*64,y0=45-rn3(i+60)*90,yb=-52+rn3(i+90)*12;o.push(S3(x0,y0+(yb-y0)*Math.min(1,q*1.5*(.6+rn3(i)*.7)),z0,5,"#8d6e63",{id:"soil",st:"#4e342e"}))}
   o.push(T3(0,82,0,q>.8?"ماء رائق فوق التراب":"ماء + تراب"))}
  if(M=="fil"){o=o.concat(w3Cone(0,45,0,48,40,"#b3e5fc",.28,"#0288d1"),w3Cone(0,42,0,40,30,"#ffffff",.75,"#bdbdbd"));
   o.push(C3([0,5,0],[0,-18,0],4,"#b3e5fc"));
   for(i=0;i<9;i++)o.push(S3(-14+rn3(i)*28,17+rn3(i+9)*6,-12+rn3(i+20)*24,4,"#8d6e63",{id:"sand",st:"#4e342e"}));
   o=o.concat(w3Box(-34,34,-68,-24,-30,30,"#e3f2fd",.18,"#78909c"),w3Box(-32,32,-66,-66+42*q,-28,28,"#64b5f6",.6));
   if(q>0&&q<1)for(i=0;i<6;i++){var ph=((t*.7+i*.17)%1);o.push(S3(-6+rn3(i)*12,70-ph*125,rn3(i+3)*10-5,3,"#42a5f5"))}
   o.push(T3(0,82,0,"قمع وورقة ترشيح"))}
  if(M=="eva"){var lv=-56+112*(1-q*.92);o=o.concat(w3Box(-50,50,-60,60,-40,40,"#e3f2fd",.12,"#78909c"),w3Box(-48,48,-58,lv,-38,38,"#64b5f6",.45));
   for(i=0;i<14;i++)o.push(S3(-40+rn3(i)*80,-54,-30+rn3(i+5)*60,4,"#fff8e1",{id:"salt",st:"#bcaaa4"}));
   if(q>.03)for(i=0;i<9;i++){var up=((t*.5+i*.31)%1);o.push(S3(-36+rn3(i+2)*72,lv+up*(60-lv+30),rn3(i+9)*50-25,5+up*3,"#eceff1",{al:.4}))}
   o.push(S3(0,-78,0,8+Math.sin(t*6)*2,"#ff9800",{al:.9}),T3(0,82,0,"تسخين محلول الملح"))}
  return o},function(id){pick(id)});
 var info=w3Info(box,MT[M][0],MT[M][1]),mi=wMission(box,""),hk=wEl("div"),sl=wEl("div");box.appendChild(hk);box.appendChild(sl);
 function pick(id){if(T[id])info(T[id][0],T[id][1])}
 function prog(){var c=Object.keys(seen).length;mi.lastChild.textContent="جرّب الطرائق الأربع حتى نهايتها: "+ar(c)+" / "+ar(4);if(c==4&&!fin){fin=1;wBurst(box);mi.lastChild.textContent="✅ عرفت كيف نفصل مكوّنات المخاليط!";done()}}
 function render(){hk.innerHTML="";hk.appendChild(w3Modes(box,Object.keys(MT).map(function(k){return [k,MT[k][0],MT[k][2]]}),M,function(k){M=k;p=0;info(MT[k][0],MT[k][1]);render()}));
  sl.innerHTML="";wSlider(sl,"تقدّم العملية",0,100,1,p,"٪",MT[M][2],function(v){p=v;if(v>=90){seen[M]=1;prog()}});prog()}
 render()};

/* ٣) حالات المادة والحرارة */
WG.states3d=function(box,done){var tmp=-20,seen={},fin=0;
 var ST={s:["صلب (جليد)","دقائقه متماسكة ومتراصّة؛ له شكل وحجم ثابتان.","#4fc3f7"],l:["سائل (ماء)","دقائقه متقاربة وتماسكها أقل؛ يتخذ شكل الإناء وحجمه ثابت.","#1e88e5"],g:["غاز (بخار الماء)","دقائقه متباعدة وتماسكها ضعيف جداً؛ يملأ الوعاء الذي يوجد فيه.","#90a4ae"]};
 function stt(){return tmp<=0?"s":tmp<100?"l":"g"}
 var cv=W3(box,250,function(){var o=[],t=Date.now()/500,s1=Math.max(0,Math.min(1,(tmp+2)/6)),s2=Math.max(0,Math.min(1,(tmp-96)/8)),col=stt()=="s"?"#b3e5fc":stt()=="l"?"#42a5f5":"#cfd8dc";
  o=o.concat(w3Box(-75,75,-62,62,-45,45,"#eceff1",.14,"#90a4ae"));
  for(var i=0;i<27;i++){var a=i%3,b=Math.floor(i/3)%3,c=Math.floor(i/9),
   sx=-30+a*30+Math.sin(t*3+i)*1.5,sy=-40+b*30+Math.cos(t*3+i)*1.5,sz=-30+c*30,
   lx=-50+rn3(i)*100+Math.sin(t*1.2+i)*9,ly=-50+rn3(i+7)*40+Math.cos(t*1.5+i)*7,lz=-34+rn3(i+13)*68+Math.sin(t+i*2)*8,
   gx=-58+rn3(i+3)*116+Math.sin(t*2.4+i)*16,gy=-52+rn3(i+11)*104+Math.cos(t*2.1+i)*16,gz=-36+rn3(i+19)*72+Math.sin(t*1.9+i)*12,
   x=sx+(lx-sx)*s1,y=sy+(ly-sy)*s1,z=sz+(lz-sz)*s1;x+=(gx-x)*s2;y+=(gy-y)*s2;z+=(gz-z)*s2;
   o.push(S3(x,y,z,7,col,{id:"p",st:"#37474f"}))}
  o.push(T3(0,82,0,ar(tmp)+"°س"));return o},function(){info(ST[stt()][0],ST[stt()][1])});
 var info=w3Info(box,ST.s[0],ST.s[1]),mi=wMission(box,"");
 function chk(){var k=stt();seen[k]=1;info(ST[k][0],ST[k][1]);var c=Object.keys(seen).length;mi.lastChild.textContent="اجعل الماء يمرّ بالحالات الثلاث: "+ar(c)+" / "+ar(3);if(c==3&&!fin){fin=1;wBurst(box);mi.lastChild.textContent="✅ رأيت كيف تتغيّر حالة المادة بالتسخين والتبريد!";done()}}
 wSlider(box,"درجة الحرارة",-20,120,1,-20,"°س","#e53935",function(v){tmp=v;chk()});chk()};

/* ٤) مصادر الطاقة وأشكالها */
WG.energy3d=function(box,done){
 var P=[["sun","الشمس"],["wind","الرياح"],["water","المياه الجارية"],["fuel","الوقود (بنزين)"],["food","الغذاء"]];
 var T={sun:["الشمس","طاقة ضوئية وحرارية؛ هي مصدر الطاقة الرئيس على سطح الأرض."],wind:["الرياح","طاقة حركية؛ تحرّك السفن الشراعية وتدير توربينات الرياح."],water:["المياه الجارية","طاقة حركية؛ تشغّل التوربينات لتوليد الكهرباء."],fuel:["الوقود (بنزين)","طاقة كيميائية؛ تحرّك السيارات."],food:["الغذاء","طاقة كيميائية؛ تزوّد الجسم بالطاقة للحركة والنشاط."]};
 w3Learn(box,250,function(){var o=[],t=Date.now()/900,i;
  o=o.concat(w3Box(-135,135,-70,-62,-40,40,"#a5d6a7",1,"#66bb6a"));
  o.push(S3(-105,50,0,17,"#ffd54f",{id:"sun",st:"#f9a825"}));for(i=0;i<8;i++){var a=i/8*6.283+t*.3;o.push(C3([-105+Math.cos(a)*23,50+Math.sin(a)*23,0],[-105+Math.cos(a)*32,50+Math.sin(a)*32,0],2,"#ffca28",{id:"sun"}))}
  o.push(C3([-55,-62,0],[-55,10,0],4,"#eceff1",{id:"wind"}),S3(-55,10,0,5,"#cfd8dc",{id:"wind"}));
  for(i=0;i<3;i++){var b=t*2+i*2.094;o.push(C3([-55,10,3],[-55+Math.cos(b)*30,10+Math.sin(b)*30,3],2.5,"#fafafa",{id:"wind",st:"#90a4ae"}))}
  o=o.concat(w3Box(-20,25,-62,-18,-20,20,"#90a4ae",1,"#546e7a","water"));
  o.push(C3([25,-30,0],[40,-58,0],9,"#42a5f5",{id:"water",al:.85}),S3(48,-58,0,9,"#64b5f6",{id:"water"}));
  o=o.concat(w3Box(58,102,-48,-34,-14,14,"#ef5350",1,"#b71c1c","fuel"),w3Box(68,94,-34,-22,-12,12,"#ef9a9a",1,"#b71c1c","fuel"));
  [64,96].forEach(function(x){o.push(S3(x,-52,-14,7,"#37474f",{id:"fuel"}),S3(x,-52,14,7,"#37474f",{id:"fuel"}))});
  o.push(S3(105,25,0,16,"#e53935",{id:"food",st:"#b71c1c"}),C3([105,41,0],[110,52,0],2,"#6d4c41",{id:"food"}),S3(116,50,0,6,"#43a047",{id:"food"}));
  return o},P,T,"تعرّف على مصادر الطاقة الخمسة","✅ عرفت مصادر الطاقة وأشكالها!",done,["مصادر الطاقة","المس كلّ مصدر لتعرف شكل الطاقة فيه واستعمالها."])};

/* ٥) المولّد الكهربائي وتحوّلات الطاقة */
WG.gen3d=function(box,done){var v=0,ang=0,L="bulb",seen={},fin=0;
 var T={coil:["الملف","يدور بين قطبي المغناطيس فتتولّد فيه طاقة كهربائية."],mag:["المغناطيس","قطباه يحيطان بالملف الدوّار."],load:["الحمل","يحوّل الطاقة الكهربائية إلى ضوء (مصباح) أو صوت (جرس)."]};
 var cv=W3(box,250,function(){var o=[],t=Date.now()/300;ang+=v*.0006*16;var R=22,ca=Math.cos(ang),sa=Math.sin(ang),y1=R*ca,z1=R*sa,g=v/100;
  o=o.concat(w3Box(-26,26,38,58,-22,22,"#e53935",1,"#b71c1c","mag"),w3Box(-26,26,-58,-38,-22,22,"#1e88e5",1,"#0d47a1","mag"));o.push(T3(0,68,0,"N","#b71c1c"),T3(0,-72,0,"S","#0d47a1"));
  o.push(C3([-62,0,0],[62,0,0],3,"#78909c"));
  o.push({k:"p",p:[[-18,y1,z1],[18,y1,z1],[18,-y1,-z1],[-18,-y1,-z1]],c:"#ffb74d",al:.85,st:"#e65100",id:"coil"});
  o.push(C3([62,0,0],[62,32*Math.cos(ang),32*Math.sin(ang)],3,"#8d6e63"),S3(62,32*Math.cos(ang),32*Math.sin(ang),7,"#6d4c41"));
  o.push(C3([-62,0,0],[-95,-5,0],2,"#424242"));
  if(L=="bulb"){o.push(S3(-110,12,0,17,g>.04?"#ffee58":"#eceff1",{id:"load",st:"#9e9e9e"}),S3(-110,12,0,17+g*22,"#fff59d",{al:g*.45}),C3([-110,-8,0],[-110,-20,0],6,"#78909c",{id:"load"}))}
  else{var sh=Math.sin(t*8)*g*4;o.push(S3(-110+sh,12,0,15,"#ffb300",{id:"load",st:"#e65100"}),C3([-110,-4,0],[-110,-16,0],3,"#78909c"));if(g>.05)for(var i=1;i<=3;i++)o.push(S3(-110,12,0,15+i*9+((t*2+i)%3)*2,"#fff176",{al:Math.max(0,g*.35-i*.06)}))}
  return o},function(id){pick(id)});
 var info=w3Info(box,"المولّد الكهربائي","حرّك شريط التدوير وراقب تحوّل الطاقة."),mi=wMission(box,""),hk=wEl("div"),sl=wEl("div");box.appendChild(hk);box.appendChild(sl);
 function pick(id){info(T[id][0],T[id][1])}
 function chain(){if(v<5)return info("لا طاقة كهربائية","دون تدوير لا تتحرّك الطاقة فلا يعمل الحمل.");info("حركية ← كهربائية ← "+(L=="bulb"?"ضوئية":"صوتية"),"تتحوّل طاقة حركة الملف إلى طاقة كهربائية، ثم يحوّلها "+(L=="bulb"?"المصباح إلى ضوء.":"الجرس إلى صوت."))}
 function prog(){var c=Object.keys(seen).length;mi.lastChild.textContent="شغّل المصباح ثم الجرس بالتدوير: "+ar(c)+" / "+ar(2);if(c==2&&!fin){fin=1;wBurst(box);mi.lastChild.textContent="✅ فهمت تحوّلات الطاقة في المولّد!";done()}}
 function render(){hk.innerHTML="";hk.appendChild(w3Modes(box,[["bulb","💡 مصباح","#f9a825"],["bell","🔔 جرس","#ef6c00"]],L,function(k){L=k;render();chain()}));sl.innerHTML="";wSlider(sl,"سرعة التدوير",0,100,1,v,"٪","#e53935",function(x){v=x;chain();if(x>=60){seen[L]=1;prog()}});prog()}
 render();chain()};

/* ٦) الطاقة والبيئة */
WG.env3d=function(box,done){var M="fuel",seen={},fin=0;
 var T={fuel:["مصنع يحرق الوقود","الوقود غير متجدّد وينفد، ودخانه يلوّث الهواء ويضرّ بالكائنات الحية."],smoke:["الدخان","غازات ناتجة عن احتراق الوقود تلوّث الهواء."],wind:["توربين الرياح","طاقة متجدّدة لا تنفد ولا تلوّث البيئة."],solar:["اللوح الشمسي","يحوّل ضوء الشمس إلى كهرباء؛ طاقة متجدّدة نظيفة."]};
 var cv=W3(box,250,function(){var o=[],t=Date.now()/800,i;
  if(M=="fuel"){o=o.concat(w3Box(-130,130,-70,-60,-40,40,"#9e9e9e",1,"#616161"),w3Box(-70,-10,-60,-10,-20,20,"#8d6e63",1,"#4e342e","fuel"));
   o.push(C3([-45,-10,0],[-45,40,0],7,"#6d4c41",{id:"fuel"}));
   for(i=0;i<9;i++){var u=((t*.6+i*.19)%1);o.push(S3(-45+u*50+Math.sin(i)*4,40+u*40,Math.sin(i*2)*8,6+u*10,"#424242",{id:"smoke",al:.5*(1-u*.5)}))}
   o.push(C3([60,-52,0],[60,-20,0],4,"#4e342e"),S3(60,-12,0,14,"#a1887f"),T3(0,-86,0,"وقود: دخان وتلوّث"))}
  else{o=o.concat(w3Box(-130,130,-70,-60,-40,40,"#66bb6a",1,"#2e7d32"));o.push(S3(95,50,0,16,"#ffd54f",{st:"#f9a825"}));
   o.push(C3([-30,-60,0],[-30,15,0],4,"#eceff1",{id:"wind"}));for(i=0;i<3;i++){var b=t*2.5+i*2.094;o.push(C3([-30,15,3],[-30+Math.cos(b)*32,15+Math.sin(b)*32,3],2.5,"#fafafa",{id:"wind",st:"#90a4ae"}))}
   o.push({k:"p",p:[[20,-35,-22],[75,-10,-22],[75,-10,22],[20,-35,22]],c:"#1565c0",st:"#0d47a1",id:"solar"},C3([47,-35,0],[47,-60,0],3,"#78909c"));
   o.push(C3([105,-60,0],[105,-35,0],4,"#6d4c41"),S3(105,-20,0,16,"#43a047"),T3(0,-86,0,"متجدّدة: هواء نظيف"))}
  return o},function(id){pick(id)});
 var info=w3Info(box,"الطاقة والبيئة","بدّل بين الوقود والطاقة المتجدّدة والمس الأجزاء."),mi=wMission(box,""),hk=wEl("div");box.appendChild(hk);
 function pick(id){if(!T[id])return;info(T[id][0],T[id][1]);seen[id]=1;prog()}
 function prog(){var c=Object.keys(seen).length;mi.lastChild.textContent="المس: المصنع والدخان والتوربين واللوح الشمسي: "+ar(c)+" / "+ar(4);if(c==4&&!fin){fin=1;wBurst(box);mi.lastChild.textContent="✅ عرفت الفرق بين الوقود والطاقة المتجدّدة!";done()}}
 function render(){hk.innerHTML="";hk.appendChild(w3Modes(box,[["fuel","⛽ وقود (غير متجدّدة)","#6d4c41"],["renew","🌞 متجدّدة (صديقة للبيئة)","#2e7d32"]],M,function(k){M=k;render()}));prog()}
 render()};

/* ٧) البرق: الكهرباء السكونية في الطبيعة */
WG.lightning3d=function(box,done){var q=0,fin=0;
 var T={cloud:["السحابة","تتراكم على أسفلها شحنات سالبة نتيجة احتكاك دقائق الماء والجليد."],ground:["الأرض","تتجمّع عليها شحنات موجبة تجذبها الشحنات السالبة في السحابة."],tree:["الشجرة العالية","أعلى جسم قريب فيجري إليه التفريغ الكهربائي؛ لذلك لا نحتمي تحت الأشجار في العاصفة."]};
 var cv=W3(box,250,function(){var o=[],t=Date.now()/90,i,n=Math.round(q/100*12),bolt=q>=96&&((t%12)<7);
  o=o.concat(w3Box(-130,130,-70,-60,-40,40,"#8d6e63",1,"#5d4037","ground"));
  var dark=q>60?"#78909c":"#b0bec5";[[-50,60,0,28],[-15,68,0,34],[25,62,0,30],[60,58,0,24],[-20,55,12,28],[20,56,-12,28]].forEach(function(c){o.push(S3(c[0],c[1],c[2],c[3],dark,{id:"cloud",st:"#78909c"}))});
  for(i=0;i<n;i++)o.push(S3(-55+i*10,38,((i*5)%5-2)*8,5,"#1e88e5",{id:"cloud",st:"#0d47a1"}),S3(-55+i*10,-56,((i*3)%5-2)*8,5,"#e53935",{id:"ground",st:"#b71c1c"}));
  o.push(C3([-40,-60,0],[-40,-30,0],4,"#6d4c41",{id:"tree"}),S3(-40,-15,0,18,"#43a047",{id:"tree"}));
  o.push(C3([40,-60,0],[40,-40,0],5,"#a1887f"));o=o.concat(w3Cone(40,-30,0,16,14,"#e57373",1,"#b71c1c"));
  if(bolt){var px=-40,py=35,pz=0,pts=[[px,py,pz]];for(i=1;i<=6;i++){pts.push([-40+Math.sin(t*3+i*2.1)*16,35-i*(60/6),0])}for(i=0;i<6;i++)o.push(C3(pts[i],pts[i+1],3,"#fff176",{al:.95}))}
  return o},function(id){pick(id)});
 var info=w3Info(box,"البرق","حرّك شريط الشحنات لتتراكم في السحابة وتتجمّع على الأرض."),mi=wMission(box,"ارفع الشحنات إلى الحدّ الأعلى لترى البرق");
 function pick(id){info(T[id][0],T[id][1])}
 wSlider(box,"تراكم الشحنات",0,100,1,0,"٪","#7c4dff",function(x){q=x;if(x<30)info("البداية","السحابة والأرض متعادلتان تقريباً.");else if(x<96)info("تراكم الشحنات","شحنات سالبة أسفل السحابة وموجبة على الأرض، والتجاذب بينهما يزداد.");else{info("⚡ برق ورعد!","تفرّغت الشحنات فجأة فظهر البرق وسمعنا الرعد.");if(!fin){fin=1;wBurst(box);mi.lastChild.textContent="✅ رأيت كيف يحدث البرق!";done()}}})};

/* ٨) المياه في فلسطين */
WG.water3d=function(box,done){var q=40;
 var P=[["rain","الأمطار"],["aq","المياه الجوفية"],["well","البئر"],["spring","الينبوع"],["sea","البحر"]];
 var T={rain:["الأمطار","تسقط غالباً في الشتاء، ويتسرّب جزء منها إلى باطن الأرض."],aq:["المياه الجوفية","مياه تتجمّع تحت سطح الأرض في طبقات الصخور، نستخرجها بالآبار."],well:["البئر","نحفرها لنستخرج المياه الجوفية."],spring:["الينبوع","مياه تخرج من باطن الأرض إلى سطحها."],sea:["البحر","مياهه مالحة لا تصلح للشرب مباشرة، ونحصل منها على ماء عذب بالتقطير."]};
 var h=w3Learn(box,250,function(){var o=[],t=Date.now()/600,i,lv=-48+30*(.25+.75*q/100);
  o=o.concat(w3Box(-110,70,-8,16,-40,40,"#8d6e63",1,"#5d4037"),w3Box(-110,70,-52,-8,-40,40,"#ffe0b2",.9,"#ffb74d"),w3Box(-110,70,-70,-52,-40,40,"#78909c",1,"#455a64"));
  o=o.concat(w3Box(-108,68,-52,lv,-38,38,"#42a5f5",.6,null,"aq"));
  o=o.concat(w3Box(72,140,-30,-6,-40,40,"#1e88e5",.75,"#0d47a1","sea"));o.push(T3(106,-18,0,"بحر مالح"));
  for(i=0;i<5;i++)o.push(S3(-6+i*10,66+(i%2)*8,0,16,"#cfd8dc",{id:"rain",st:"#90a4ae"}));
  var nr=Math.round(q/100*14);for(i=0;i<nr;i++){var ph=((t*.9+i*.37)%1);o.push(S3(-60+rn3(i)*100,56-ph*70,rn3(i+4)*40-20,3,"#42a5f5",{id:"rain"}))}
  o.push(C3([-10,40,0],[-10,-45,0],4,"#546e7a",{id:"well"}),C3([-18,40,0],[-2,40,0],3,"#455a64",{id:"well"}));
  o.push(S3(-108,10,0,7,"#4fc3f7",{id:"spring"}),C3([-108,10,0],[-122,-6,0],4,"#4fc3f7",{id:"spring",al:.8}),S3(-124,-8+Math.sin(t*3)*1.5,0,4,"#81d4fa",{id:"spring"}));
  return o},P,T,"تعرّف على مصادر المياه","✅ عرفت مصادر المياه في فلسطين!",done,["مصادر المياه","المس أيّ جزء، وحرّك شريط المطر لتراه يملأ المياه الجوفية."]);
 wSlider(box,"كمية الأمطار",0,100,1,40,"٪","#1e88e5",function(v){q=v;h.info(v>60?"مطر غزير":v>20?"مطر متوسط":"قلّة الأمطار",v>60?"يتسرّب جزء من الماء فيرتفع منسوب المياه الجوفية.":"كلّما قلّ المطر انخفض منسوب المياه الجوفية.")})};

/* ٩) النفط والغاز الطبيعي */
WG.oil3d=function(box,done){var d=0,drilled=0;
 var P=[["rig","برج الحفر"],["cap","الصخر الكتيم"],["gas","الغاز الطبيعي"],["oil","النفط الخام"]];
 var T={rig:["برج الحفر","نحفر عبره بئراً عميقة لنصل إلى النفط والغاز تحت الأرض."],cap:["الصخر الكتيم","لا ينفذ منه النفط والغاز، فيحبسهما تحته."],gas:["الغاز الطبيعي","أخفّ من النفط فيتجمّع في الأعلى؛ مصدر طاقة غير متجدّد."],oil:["النفط الخام","مخلوط من مواد كثيرة يُنقل إلى محطات التكرير لفصل مشتقاته."]};
 var h=w3Learn(box,260,function(){var o=[],t=Date.now()/500,i;
  o=o.concat(w3Box(-100,100,-4,18,-40,40,"#8d6e63",1,"#5d4037"),w3Box(-100,100,-16,-4,-40,40,"#546e7a",1,"#263238","cap"),w3Box(-100,100,-72,-16,-40,40,"#ffcc80",.85,"#ffb74d"));
  o=o.concat(w3Box(-98,98,-30,-16,-38,38,"#b2ebf2",.7,null,"gas"),w3Box(-98,98,-54,-30,-38,38,"#3e2723",.9,null,"oil"),w3Box(-98,98,-70,-54,-38,38,"#42a5f5",.6));
  o.push(C3([-12,18,0],[0,78,0],3,"#cfd8dc",{id:"rig"}),C3([12,18,0],[0,78,0],3,"#cfd8dc",{id:"rig"}),C3([-9,40,0],[9,40,0],2,"#cfd8dc",{id:"rig"}),S3(0,80,0,5,"#e53935",{id:"rig"}));
  var by=18-d/100*80;o.push(C3([0,18,0],[0,by,0],2.5,"#212121"),S3(0,by,0,5,"#ffb300"));
  if(d>=68)for(i=0;i<5;i++){var u=((t*.5+i*.2)%1);o.push(S3(Math.sin(i)*3,by+u*(18-by),0,3,"#212121",{al:.8}))}
  o.push(T3(0,-84,0,"طبقات تحت الأرض"));return o},P,T,"تعرّف على أجزاء حقل النفط","✅ عرفت كيف نستخرج النفط والغاز!",function(){fin=1;done()},["حقل النفط","احفر بالبئر حتى تصل إلى النفط، والمس الأجزاء."],-4);
 var fin=0;
 wSlider(box,"عمق الحفر",0,100,1,0,"٪","#6d4c41",function(v){d=v;if(v>=68&&!drilled){drilled=1;h.info("وصلنا إلى النفط!","خرج النفط والغاز المحبوسان تحت الصخر الكتيم عبر البئر.")}})};
