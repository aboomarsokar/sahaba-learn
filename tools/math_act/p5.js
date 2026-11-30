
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
  if(i&&i%2==0&&labels!==false){var t=S("text",{x:o+i*u,y:o+12,"text-anchor":"middle","font-size":9,fill:"#4b7a5f"},g);t.textContent=ar(i).replace("-","−");var t2=S("text",{x:o-4,y:o-i*u+3,"text-anchor":"end","font-size":9,fill:"#4b7a5f"},g);t2.textContent=ar(i).replace("-","−")}}
 var sx=S("text",{x:o+lim*u-4,y:o-6,"font-size":12,"font-weight":800,fill:"#0a5230"},g);sx.textContent="س";var sy=S("text",{x:o+8,y:o-lim*u+10,"font-size":12,"font-weight":800,fill:"#0a5230"},g);sy.textContent="ص";return g}
function cpair(x,y){return "("+N(x)+" ، "+N(y)+")"}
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
