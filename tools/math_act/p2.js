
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
