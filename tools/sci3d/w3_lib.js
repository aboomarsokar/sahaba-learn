/* ===== مجسّمات ثلاثية الأبعاد توضيحية لعلوم الصفوف ٦–٩: مكتبة مشتركة =====
   رسمٌ بالكود على canvas (منظومة W3 في القالب): سحبٌ للتدوير ولمسٌ لقراءة الجزء. لا مكتبات ولا صور.
   تُحقن مع ملف الصف (w3_s6.js … w3_s9.js) في موضع W3GRADE من القالب لتطبيقات science/6..9 فقط. */
function S3(x,y,z,r,c,o){var m={k:"s",x:x,y:y,z:z,r:r,c:c};for(var k in (o||{}))m[k]=o[k];return m}
function C3(a,b,r,c,o){var m={k:"c",a:a,b:b,r:r,c:c};for(var k in (o||{}))m[k]=o[k];return m}
function T3(x,y,z,s,c){return {k:"t",x:x,y:y,z:z,s:s,c:c}}
function rn3(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function w3Modes(box,list,cur,cb,col){var r=wEl("div","wgc");list.forEach(function(k){var b=wEl("button",k[0]==cur?"on":"",k[1]);b.style.setProperty("--c",k[2]||col||"#00a152");b.onclick=function(){cb(k[0])};r.appendChild(b)});return r}
/* تظليل لونٍ سداسي: f<1 أغمق، f>1 أفتح (يمزجه مع الأبيض) */
var w3ShC={};
function w3Sh(c,f){var k=c+"|"+Math.round(f*40);if(w3ShC[k])return w3ShC[k];var n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,q,m=c.charAt(0)=="r"&&c.match(/\d+/g);if(m){r=+m[0];g=+m[1];b=+m[2]}
 if(f>1){q=Math.min(1,f-1);r+=(255-r)*q;g+=(255-g)*q;b+=(255-b)*q}else{r*=f;g*=f;b*=f}
 return w3ShC[k]="rgb("+Math.round(r)+","+Math.round(g)+","+Math.round(b)+")"}
/* مجسّم إهليلجي (عضو/خلية/رأس) من أسطحٍ مظلَّلة؛ o: {id,al,hl,nu,nv,bias,bx,by,bz (انتفاخ موضعي)} */
function w3Ell(cx,cy,cz,rx,ry,rz,c,o){o=o||{};var nu=o.nu||14,nv=o.nv||7,out=[],i,j,hl=o.hl?.2:0;
 function pt(u,v){var cv=Math.cos(v),x=cv*Math.cos(u),y=Math.sin(v),z=cv*Math.sin(u),k=1+(o.bump||0)*Math.sin(u*(o.bf||6))*Math.sin(v*(o.bf||6)*.8+1);return [cx+rx*x*k,cy+ry*y*k,cz+rz*z*k]}
 for(i=0;i<nu;i++)for(j=0;j<nv;j++){var u0=i/nu*6.2832,u1=(i+1)/nu*6.2832,v0=-1.5708+j/nv*3.1416,v1=-1.5708+(j+1)/nv*3.1416,um=(u0+u1)/2,vm=(v0+v1)/2,
   nx=Math.cos(vm)*Math.cos(um)/rx,ny=Math.sin(vm)/ry,nz=Math.cos(vm)*Math.sin(um)/rz,nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1,d=(-.35*nx+.75*ny+.55*nz)/nl,
   col=w3Sh(c,Math.max(.45,Math.min(1.12,.74+.34*d))+hl);
   if(o.cut&&o.cut(um,vm))continue;
   out.push({k:"p",p:[pt(u0,v0),pt(u1,v0),pt(u1,v1),pt(u0,v1)],c:col,st:o.al==null?col:null,al:o.al,id:o.id,nh:1,bias:o.bias||0})}
 return out}
/* أنبوبٌ منحنٍ يمرّ بنقاطٍ (قطعٌ كبسولية متّصلة) */
function w3Tube(pts,r,c,o){var out=[],i;for(i=0;i<pts.length-1;i++){var m=C3(pts[i],pts[i+1],r,c,o);out.push(m)}return out}
/* نقطةٌ على مسارٍ (أجزاءٌ متساوية الطول تقريباً)، f في [0,1) */
function w3At(pts,f){var L=[],T=0,i;for(i=0;i<pts.length-1;i++){var d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1],pts[i+1][2]-pts[i][2]);L.push(d);T+=d}
 var s=((f%1)+1)%1*T;for(i=0;i<L.length;i++){if(s<=L[i]){var q=L[i]?s/L[i]:0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q,pts[i][2]+(pts[i+1][2]-pts[i][2])*q]}s-=L[i]}return pts[pts.length-1]}
/* كريّاتٌ تسري على مسار (دم/تيار/إشارة) */
function w3Flow(pts,t,n,r,c,o){var out=[],i,p;for(i=0;i<n;i++){p=w3At(pts,t+i/n);out.push(S3(p[0],p[1],p[2],r,c,o))}return out}
/* لوحٌ مستطيلٌ مسطّح أفقياً: مركز + نصفا الطول والعرض + ارتفاع */
function w3Slab(cx,cy,cz,hx,hz,c,o){return [{k:"p",p:[[cx-hx,cy,cz-hz],[cx+hx,cy,cz-hz],[cx+hx,cy,cz+hz],[cx-hx,cy,cz+hz]],c:c,al:(o||{}).al,st:(o||{}).st,id:(o||{}).id,bias:(o||{}).bias||0}]}
/* اسطوانة قائمة (محورها y) من أسطحٍ جانبية وقرصين */
function w3Cyl(cx,y0,y1,cz,r,c,o){o=o||{};var n=o.n||12,out=[],i,top=[],bot=[];
 for(i=0;i<n;i++){var a0=i/n*6.2832,a1=(i+1)/n*6.2832,col=w3Sh(c,.72+.34*Math.cos(a0+.6)*.9);
  out.push({k:"p",p:[[cx+r*Math.cos(a0),y0,cz+r*Math.sin(a0)],[cx+r*Math.cos(a1),y0,cz+r*Math.sin(a1)],[cx+r*Math.cos(a1),y1,cz+r*Math.sin(a1)],[cx+r*Math.cos(a0),y1,cz+r*Math.sin(a0)]],c:col,st:col,al:o.al,id:o.id,nh:1,bias:o.bias||0});
  top.push([cx+r*Math.cos(a0),y1,cz+r*Math.sin(a0)]);bot.push([cx+r*Math.cos(a0),y0,cz+r*Math.sin(a0)])}
 if(!o.open){out.push({k:"p",p:top,c:w3Sh(c,1.1),st:w3Sh(c,1.1),al:o.al,id:o.id,nh:1,bias:(o.bias||0)-.5},{k:"p",p:bot,c:w3Sh(c,.7),st:w3Sh(c,.7),al:o.al,id:o.id,nh:1,bias:(o.bias||0)+.5})}
 return out}
/* مختبر القطع: تُلمس الأجزاء فتُقرأ، وتُنجَز المهمّة حين تُزار كلّها. الإعداد c:
   H,oy ارتفاع اللوحة ومركزها؛ modes [[مفتاح,تسمية,لون]] اختيارية؛ P القطع (مصفوفة، أو كائنٌ بالأوضاع)؛ T معلومات كلّ قطعة id→[عنوان,نص]؛
   build(mode,sel,st,t) يعيد عناصر الرسم؛ ctl(box,mode,st,lab) يضيف منزلقاتٍ للوضع؛ intro [عنوان,نص]؛ msg/okmsg/need؛ prog(st,seenCount,total)→[نص,منجز] اختياري. */
function w3Lab(box,c,done){
 var seen={},sel=null,fin=0,mode=c.modes?c.modes[0][0]:"",st=c.st||{},cv,info,mi,hk=wEl("div"),sl=wEl("div"),hp=wEl("div"),total=0,k,lab={};
 if(c.modes)for(k in c.P)total+=c.P[k].length;else total=c.P.length;
 var need=Math.min(total,c.need||total);
 cv=W3(box,c.H||250,function(){var it=c.build(mode,sel,st,Date.now()/700);return c.sc||c.mv?w3Scale(it,c.sc||1,c.mv):it},function(id){pick(id)},c.oy);
 info=w3Info(box,c.intro[0],c.intro[1]);mi=wMission(box,"");box.appendChild(hk);box.appendChild(sl);box.appendChild(hp);
 function plist(){return c.modes?c.P[mode]:c.P}
 function pick(id){if(c.onpick)c.onpick(id,st,lab);if(!c.T[id])return;sel=id;cv.sel(id);seen[id]=1;info(c.T[id][0],c.T[id][1]);parts()}
 function prog(){var n=Object.keys(seen).length,r=c.prog?c.prog(st,n,total):[c.msg+": "+ar(Math.min(n,need))+" / "+ar(need),n>=need];
  mi.lastChild.textContent=r[1]?c.okmsg:r[0];if(r[1]&&!fin){fin=1;wBurst(box);done()}}
 function parts(){hp.innerHTML="";w3Parts(hp,plist(),pick)(sel,seen);prog()}
 function ctl(){sl.innerHTML="";if(c.ctl)c.ctl(sl,mode,st,lab)}
 function modes(){hk.innerHTML="";if(c.modes)hk.appendChild(w3Modes(box,c.modes,mode,function(m){mode=m;sel=null;cv.sel(null);if(c.view&&c.view[m])cv.view(c.view[m][0],c.view[m][1]);if(c.intro2&&c.intro2[m])info(c.intro2[m][0],c.intro2[m][1]);modes();ctl();parts();if(c.onmode)c.onmode(m,st,lab)}))}
 lab.cv=cv;lab.info=info;lab.prog=prog;lab.say=function(a,b){info(a,b)};lab.mode=function(){return mode};lab.seen=seen;
 modes();ctl();parts();if(c.view&&c.view[mode])cv.view(c.view[mode][0],c.view[mode][1]);return lab}

/* القلب (للسادس والتاسع): o.ox تلوين الدم بالأكسجين (التاسع)، وإلا الشرايين حمراء والأوردة زرقاء للتمييز (السادس) */
function w3Heart(sel,t,o){var out=[],ox=o.ox,p=1+.035*Math.max(0,Math.sin(t*5)),H=function(id){return sel==id},
 cR=ox?"#5c86d8":"#a02a5c",cL=ox?"#e0524f":"#e0527a",cA=ox?"#e53935":"#e53935",cV=ox?"#1e88e5":"#1e88e5",
 ao=o.six?"art":"ao",pa=o.six?"art":"pa",vc=o.six?"vein":"vc",pv=o.six?"vein":"pv",va=o.six?"valve":"valve";
 var AO=[[6,22,-6],[6,60,-8],[18,82,-10],[40,76,-10],[50,52,-12]],PA=[[-8,18,16],[-8,52,18],[-16,72,14]],PB=[[-8,58,18],[22,72,12]],SV=[[-44,34,0],[-44,82,0]],IV=[[-40,2,0],[-40,-62,0]],P1=[[44,30,-14],[76,44,-14]],P2=[[42,18,-18],[74,4,-18]];
 out=out.concat(w3Ell(-32,14,0,16,20,16,w3Sh(cR,1.12),{id:"ra",hl:H("ra"),nu:16,nv:9}),w3Ell(28,22,-14,16,16,14,w3Sh(cL,1.12),{id:"la",hl:H("la"),nu:16,nv:9}),w3Ell(-12,-18,12,24*p,34*p,20*p,cR,{id:"rv",hl:H("rv"),nu:18,nv:10}),w3Ell(14,-22,-6,28*p,40*p,24*p,cL,{id:"lv",hl:H("lv"),nu:18,nv:10}));
 out=out.concat(w3Cyl(-26,-1.5,1.5,8,9,"#ffd54f",{id:va,hl:H(va)}),w3Cyl(22,4.5,7.5,-10,9,"#ffd54f",{id:va,hl:H(va)}));
 out=out.concat(w3Tube(AO,7.5,cA,{id:ao}),w3Tube(PA,6.5,ox?"#1e88e5":cA,{id:pa}),w3Tube(PB,5.5,ox?"#1e88e5":cA,{id:pa}),w3Tube(SV,6,cV,{id:vc}),w3Tube(IV,6,cV,{id:vc}),w3Tube(P1,5,ox?"#e53935":cV,{id:pv}),w3Tube(P2,5,ox?"#e53935":cV,{id:pv}));
 var f=t*.45;
 out=out.concat(w3Flow(AO,f,4,3,"#ffcdd2"),w3Flow(PA,f,3,3,ox?"#bbdefb":"#ffcdd2"),w3Flow(SV.slice().reverse(),f,3,3,"#bbdefb"),w3Flow(IV.slice().reverse(),f,3,3,"#bbdefb"),w3Flow(P1.slice().reverse(),f,2,3,ox?"#ffcdd2":"#bbdefb"),w3Flow(P2.slice().reverse(),f,2,3,ox?"#ffcdd2":"#bbdefb"));
 var pe=w3Ell(0,-2,0,70,64,50,"#ffe0b2",{al:H("peri")?.34:.09,nu:12,nv:7,bias:-400});if(o.peri!==false)out=out.concat(pe);
 return out}

/* تكبير/تصغير مشهدٍ كاملٍ حول المركز (لضبط حجم المجسّم داخل اللوحة) */
function w3Scale(it,f,mv){mv=mv||[0,0,0];var q=function(a){return [a[0]*f+mv[0],a[1]*f+mv[1],a[2]*f+mv[2]]};return it.map(function(m){var n={},k;for(k in m)n[k]=m[k];
 if(m.k=="s"||m.k=="t"){n.x=m.x*f+mv[0];n.y=m.y*f+mv[1];n.z=m.z*f+mv[2];if(m.r)n.r=m.r*f}else if(m.k=="c"){n.a=q(m.a);n.b=q(m.b);n.r*=f}else if(m.k=="p")n.p=m.p.map(q);return n})}
/* قرصٌ محوره z (عجلة/ضابط): مركز، نصف القطر، نصف السماكة */
function w3DiskZ(cx,cy,cz,r,hz,c,o){o=o||{};var n=o.n||12,out=[],i,fr=[],bk=[];
 for(i=0;i<n;i++){var a0=i/n*6.2832,a1=(i+1)/n*6.2832,col=w3Sh(c,.72+.3*Math.cos(a0+.8));
  out.push({k:"p",p:[[cx+r*Math.cos(a0),cy+r*Math.sin(a0),cz-hz],[cx+r*Math.cos(a1),cy+r*Math.sin(a1),cz-hz],[cx+r*Math.cos(a1),cy+r*Math.sin(a1),cz+hz],[cx+r*Math.cos(a0),cy+r*Math.sin(a0),cz+hz]],c:col,st:col,id:o.id,nh:1,bias:o.bias||0});
  fr.push([cx+r*Math.cos(a0),cy+r*Math.sin(a0),cz+hz]);bk.push([cx+r*Math.cos(a0),cy+r*Math.sin(a0),cz-hz])}
 out.push({k:"p",p:fr,c:w3Sh(c,1.1),st:w3Sh(c,1.1),id:o.id,nh:1,bias:(o.bias||0)-.5},{k:"p",p:bk,c:w3Sh(c,.75),st:w3Sh(c,.75),id:o.id,nh:1,bias:(o.bias||0)+.5});
 if(o.hl)out.forEach(function(m){m.c=m.st=w3Sh(c,1.2)});return out}

/* قرصٌ محوره x (طبلة الأذن/قزحية العين) */
function w3DiskX(cx,cy,cz,r,hx,c,o){o=o||{};var n=o.n||14,out=[],i,fr=[],bk=[];
 for(i=0;i<n;i++){var a0=i/n*6.2832,a1=(i+1)/n*6.2832,col=w3Sh(c,.74+.3*Math.cos(a0+.8));
  out.push({k:"p",p:[[cx-hx,cy+r*Math.cos(a0),cz+r*Math.sin(a0)],[cx-hx,cy+r*Math.cos(a1),cz+r*Math.sin(a1)],[cx+hx,cy+r*Math.cos(a1),cz+r*Math.sin(a1)],[cx+hx,cy+r*Math.cos(a0),cz+r*Math.sin(a0)]],c:col,st:col,al:o.al,id:o.id,nh:1,bias:o.bias||0});
  fr.push([cx+hx,cy+r*Math.cos(a0),cz+r*Math.sin(a0)]);bk.push([cx-hx,cy+r*Math.cos(a0),cz+r*Math.sin(a0)])}
 var f1=w3Sh(c,o.hl?1.25:1.08),f2=w3Sh(c,.8);out.push({k:"p",p:fr,c:f1,st:f1,al:o.al,id:o.id,nh:1,bias:(o.bias||0)-.5},{k:"p",p:bk,c:f2,st:f2,al:o.al,id:o.id,nh:1,bias:(o.bias||0)+.5});return out}
/* حلزونٌ (قوقعة): نقاطٌ تلتفّ حول محور y من نصف قطر r0 إلى r1 وارتفاع h */
function w3Spiral(cx,cy,cz,r0,r1,h,turns,n){var p=[],i;for(i=0;i<=n;i++){var f=i/n,a=f*turns*6.2832,r=r0+(r1-r0)*f;p.push([cx+r*Math.cos(a),cy+h*f,cz+r*Math.sin(a)])}return p}
/* حلقةٌ (قنواتٌ هلالية): دائرة في مستوى محدَّد (pl: "xy" أو "yz" أو "xz") */
function w3Ring(cx,cy,cz,r,pl,n){var p=[],i;for(i=0;i<=n;i++){var a=i/n*6.2832,c=r*Math.cos(a),s=r*Math.sin(a);p.push(pl=="xy"?[cx+c,cy+s,cz]:pl=="yz"?[cx,cy+c,cz+s]:[cx+c,cy,cz+s])}return p}

/* جسمٌ بشريّ شفّاف مبسّط (رأس وعنق وجذع وأطراف) لإظهار مواقع الأعضاء */
function w3Body(al,col){col=col||"#ffe0b2";return [].concat(w3Ell(0,94,0,22,26,22,col,{al:al*1.35,nu:12,nv:8}),w3Tube([[0,72,0],[0,60,0]],8,col,{al:al}),w3Ell(0,22,0,38,52,20,col,{al:al,nu:14,nv:8}),w3Tube([[-40,50,0],[-60,-10,0]],7,col,{al:al}),w3Tube([[40,50,0],[60,-10,0]],7,col,{al:al}),w3Tube([[-14,-34,0],[-16,-110,0]],9,col,{al:al}),w3Tube([[14,-34,0],[16,-110,0]],9,col,{al:al}))}
