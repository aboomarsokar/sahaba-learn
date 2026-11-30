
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
