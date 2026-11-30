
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
