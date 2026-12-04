/* رسوم توضيحية بالكود (SVG) لأسلوب «المرحلة الابتدائية» — تُحقن مع primary.js في الصفوف المفعَّل لها CFG.primary فقط.
   كلّ مفتاح دالّة تُرجع سلسلة SVG؛ تُستدعى من سطر المحتوى «@img:<المفتاح>|<الشرح>». ألوانها من هوية المنصّة (أخضر/أصفر/كريمي). */
window.PA=(function(){
var G="#00a152",GD="#0a5230",Y="#ffc107",YD="#b38600",GL="#cdeedb",YL="#fff1bf",BD="#e9dfc8",RD="#d63c3c",BL="#1565c0",BLL="#cfe4fb";
function A(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function svg(w,h,body,lab){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+(lab||"")+'" xmlns="http://www.w3.org/2000/svg" font-family="inherit">'+body+'</svg>'}
function T(x,y,s,o){o=o||{};var an={start:"end",end:"start"}[o.a]||"middle";/* الصفحة RTL فمعنى start/end في SVG معكوس: نريدهما فيزيائيين */return '<text x="'+x+'" y="'+y+'" text-anchor="'+an+'" font-size="'+(o.s||14)+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||GD)+'">'+s+'</text>'}
function dots(x,y,cols,rows,gap,r,fill,stroke){var o="";for(var j=0;j<rows;j++)for(var i=0;i<cols;i++)o+='<circle cx="'+(x+i*gap)+'" cy="'+(y+j*gap)+'" r="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'"':'')+'/>';return o}
var P={};
/* ---------------- رياضيات: العوامل والمضاعفات ---------------- */
P.arr47=function(){var o="";for(var r=0;r<4;r++){var y=12+r*46;o+='<rect x="10" y="'+y+'" width="236" height="38" rx="19" fill="'+BLL+'" stroke="'+BL+'" stroke-width="2"/>'+dots(34,y+19,7,1,29,8,Y,YD)+T(288,y+25,"قارب "+A(r+1),{s:15})}
 o+='<rect x="30" y="200" width="240" height="34" rx="17" fill="'+GL+'" stroke="'+G+'" stroke-width="2"/>'+T(150,223,A(4)+" × "+A(7)+" = "+A(28)+" طالباً",{s:17});return svg(300,244,o,"٤ قوارب في كل قارب ٧ طلاب")};
P.pairs18=function(){var rows=[[1,18],[2,9],[3,6]],o="",y=14;rows.forEach(function(p,k){var h=p[0]*18;o+='<rect x="8" y="'+(y-6)+'" width="'+(p[1]*15+10)+'" height="'+(h+6)+'" rx="10" fill="'+[GL,YL,BLL][k]+'"/>'+dots(20,y+6,p[1],p[0],15,5.5,[G,Y,BL][k])+T(342,y+h/2+6,A(p[0])+" × "+A(p[1]),{a:"end",s:17});y+=h+22});
 return svg(350,y,o,"طرق كتابة ١٨ على صورة ضرب")};
P.grid30=function(){var o="",pr=[2,3,5,7,11,13,17,19,23,29];for(var n=1;n<=30;n++){var c=(n-1)%6,r=Math.floor((n-1)/6),x=(5-c)*50+4,y=r*42+4,p=pr.indexOf(n)>=0,one=n==1;
 o+='<rect x="'+x+'" y="'+y+'" width="44" height="36" rx="9" fill="'+(p?G:one?"#e4e4e4":YL)+'" stroke="'+(p?GD:one?"#bbb":"#e6cf7a")+'" stroke-width="1.5"/>'+T(x+22,y+25,A(n),{s:17,c:p?"#fff":one?"#888":"#6b5400"})}
 o+='<rect x="30" y="226" width="16" height="16" rx="4" fill="'+G+'"/>'+T(54,239,"أولي",{a:"start",s:13})+'<rect x="120" y="226" width="16" height="16" rx="4" fill="'+YL+'" stroke="#e6cf7a"/>'+T(144,239,"غير أولي",{a:"start",s:13})+'<rect x="226" y="226" width="16" height="16" rx="4" fill="#e4e4e4"/>'+T(250,239,"١ ليس أولياً",{a:"start",s:13});
 return svg(304,250,o,"جدول الأعداد من ١ إلى ٣٠ وفيه الأعداد الأولية")};
P.p13c12=function(){var o=T(150,18,A(13)+" : طريقة واحدة فقط",{s:15})+'<rect x="10" y="26" width="280" height="34" rx="17" fill="'+GL+'" stroke="'+G+'" stroke-width="2"/>'+dots(26,43,13,1,20.5,7,G)+T(150,78,A(1)+" × "+A(13)+" ← عدد أولي",{s:15,c:G});
 o+=T(150,112,A(12)+" : عدّة طرق",{s:15});var y=122;[[1,12],[2,6],[3,4]].forEach(function(p,k){o+='<rect x="10" y="'+y+'" width="'+(p[1]*19+14)+'" height="'+(p[0]*19+8)+'" rx="10" fill="'+YL+'" stroke="#e6cf7a"/>'+dots(26,y+14,p[1],p[0],19,6.5,Y,YD)+T(290,y+(p[0]*19)/2+12,A(p[0])+" × "+A(p[1]),{a:"end",s:15});y+=p[0]*19+16});
 o+=T(150,y+14,"له أكثر من عاملين ← ليس أولياً",{s:15,c:YD});return svg(300,y+26,o,"مقارنة ١٣ و ١٢")};
function node(x,y,n,pr){return '<circle cx="'+x+'" cy="'+y+'" r="21" fill="'+(pr?G:"#fff")+'" stroke="'+(pr?GD:"#9aa89f")+'" stroke-width="2.5"/>'+T(x,y+6,A(n),{s:17,c:pr?"#fff":GD})}
function edge(a,b,c,d){return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="#9aa89f" stroke-width="2.5"/>'}
P.tree72=function(){var E=[[150,40,90,92],[150,40,210,92],[90,92,55,150],[90,92,125,150],[210,92,185,150],[210,92,235,150],[55,150,30,208],[55,150,80,208]],o=E.map(function(e){return edge(e[0],e[1],e[2],e[3])}).join("");
 [[150,30,72,0],[90,92,8,0],[210,92,9,0],[55,150,4,0],[125,150,2,1],[185,150,3,1],[235,150,3,1],[30,208,2,1],[80,208,2,1]].forEach(function(n){o+=node(n[0],n[1]-(n[1]==30?0:0),n[2],n[3])});
 o=o.replace('y1="40"','y1="51"');o+='<rect x="20" y="244" width="230" height="36" rx="18" fill="'+GL+'" stroke="'+G+'" stroke-width="2"/>'+T(135,269,A(72)+" = "+A(2)+" × "+A(2)+" × "+A(2)+" × "+A(3)+" × "+A(3),{s:15});
 return svg(270,290,o,"شجرة عوامل العدد ٧٢")};
P.ladder315=function(){var R=[[315,3],[105,3],[35,5],[7,7],[1,0]],o='<line x1="150" y1="6" x2="150" y2="'+(R.length*44-4)+'" stroke="#9aa89f" stroke-width="3"/>';R.forEach(function(r,i){var y=i*44+30;o+=T(138,y,A(r[0]),{a:"end",s:22})+(r[1]?'<circle cx="190" cy="'+(y-7)+'" r="17" fill="'+G+'"/>'+T(190,y-1,A(r[1]),{s:18,c:"#fff"}):"")+(i<R.length-1?'<line x1="106" y1="'+(y+9)+'" x2="172" y2="'+(y+9)+'" stroke="#c9c2ac" stroke-width="2"/>':"")});
 o+=T(150,R.length*44+22,A(315)+" = "+A(3)+" × "+A(3)+" × "+A(5)+" × "+A(7),{s:16,c:G});return svg(300,R.length*44+36,o,"القسمة المتكررة للعدد ٣١٥")};
/* ---------------- علوم: الجهاز الهيكلي ---------------- */
var AX=GL,AXS=G,AP=YL,APS=YD;
function ribs(cx,y0,k,paired){var o="";for(var i=0;i<12;i++){var y=y0+i*5.6*k,w=(i<7?18+i*4.4:44-(i-6)*3.4)*k,fr=i>=10,x0=fr?10*k:4*k,col=fr?"#f5a623":AXS;
  [-1,1].forEach(function(s){o+='<path d="M'+(cx+s*x0)+','+y+' Q'+(cx+s*w)+','+(y+3*k)+' '+(cx+s*(w-3*k))+','+(y+18*k)+'" fill="none" stroke="'+col+'" stroke-width="'+(2.2*k)+'" stroke-linecap="round"/>'})}
 o+='<rect x="'+(cx-3*k)+'" y="'+(y0-3*k)+'" width="'+(6*k)+'" height="'+(44*k)+'" rx="'+(2.5*k)+'" fill="#5fbf8a" stroke="'+GD+'" stroke-width="'+(1.2*k)+'"/>';return o}
function arm(s,cx){var x=function(v){return cx+s*v},o='';
 o+='<line x1="'+x(36)+'" y1="96" x2="'+x(50)+'" y2="166" stroke="'+APS+'" stroke-width="11" stroke-linecap="round"/><line x1="'+x(36)+'" y1="96" x2="'+x(50)+'" y2="166" stroke="'+AP+'" stroke-width="7" stroke-linecap="round"/>';
 [[0,0],[5,2]].forEach(function(d){o+='<line x1="'+x(50+d[0])+'" y1="172" x2="'+x(56+d[1])+'" y2="238" stroke="'+APS+'" stroke-width="6" stroke-linecap="round"/>'});
 o+='<rect x="'+(s>0?x(52):x(64))+'" y="242" width="12" height="26" rx="6" fill="'+AP+'" stroke="'+APS+'" stroke-width="2"/>';
 o+='<circle cx="'+x(36)+'" cy="96" r="6" fill="#fff" stroke="'+APS+'" stroke-width="2.5"/><circle cx="'+x(50)+'" cy="169" r="6" fill="#fff" stroke="'+APS+'" stroke-width="2.5"/>';return o}
function leg(s,cx){var x=function(v){return cx+s*v},o='';
 o+='<line x1="'+x(16)+'" y1="246" x2="'+x(20)+'" y2="322" stroke="'+APS+'" stroke-width="13" stroke-linecap="round"/><line x1="'+x(16)+'" y1="246" x2="'+x(20)+'" y2="322" stroke="'+AP+'" stroke-width="9" stroke-linecap="round"/>';
 [[0,0],[5,1]].forEach(function(d){o+='<line x1="'+x(19+d[0])+'" y1="330" x2="'+x(19+d[1]*2)+'" y2="398" stroke="'+APS+'" stroke-width="6" stroke-linecap="round"/>'});
 o+='<ellipse cx="'+x(30)+'" cy="406" rx="17" ry="7" fill="'+AP+'" stroke="'+APS+'" stroke-width="2"/>';
 o+='<circle cx="'+x(20)+'" cy="326" r="7" fill="#fff" stroke="'+APS+'" stroke-width="2.5"/><circle cx="'+x(16)+'" cy="246" r="6" fill="#fff" stroke="'+APS+'" stroke-width="2.5"/>';return o}
function lab(x,y,s,tx,ty,a){return T(x,y+5,s,{a:a,s:15})+'<line x1="'+(a=="start"?x+ (s.length*7.6+6):x-(s.length*7.6+6))+'" y1="'+y+'" x2="'+tx+'" y2="'+ty+'" stroke="#9aa89f" stroke-width="1.2" stroke-dasharray="3 3"/>'}
P.skel=function(){var cx=190,o='';
 o+=arm(1,cx)+arm(-1,cx)+leg(1,cx)+leg(-1,cx);
 o+='<path d="M'+(cx-58)+',212 Q'+cx+',196 '+(cx+58)+',212 L'+(cx+52)+',244 Q'+(cx+34)+',262 '+cx+',248 Q'+(cx-34)+',262 '+(cx-52)+',244 Z" fill="'+AP+'" stroke="'+APS+'" stroke-width="2.5"/>';
 o+='<path d="M'+(cx-36)+',96 Q'+cx+',82 '+(cx+36)+',96" fill="none" stroke="'+APS+'" stroke-width="6" stroke-linecap="round"/>';
 for(var i=0;i<14;i++)o+='<rect x="'+(cx-8)+'" y="'+(70+i*10.4)+'" width="16" height="8" rx="3" fill="'+AX+'" stroke="'+AXS+'" stroke-width="1.6"/>';
 o+=ribs(cx,88,1,1);
 o+='<ellipse cx="'+cx+'" cy="38" rx="26" ry="30" fill="'+AX+'" stroke="'+AXS+'" stroke-width="2.5"/><circle cx="'+(cx-9)+'" cy="36" r="5" fill="#fff" stroke="'+AXS+'"/><circle cx="'+(cx+9)+'" cy="36" r="5" fill="#fff" stroke="'+AXS+'"/><rect x="'+(cx-13)+'" y="60" width="26" height="12" rx="6" fill="'+AX+'" stroke="'+AXS+'" stroke-width="2"/>';
 o+=lab(8,38,"الجمجمة",cx-26,38,"start")+lab(8,104,"القفص الصدري",cx-34,104,"start")+lab(8,140,"عظمة القص",cx-4,130,"start")+lab(8,180,"العمود الفقاري",cx-8,180,"start")+lab(8,228,"عظام الحوض",cx-44,228,"start")+lab(8,288,"عظمة الفخذ",cx-18,288,"start")+lab(8,366,"عظمتا الساق",cx-20,366,"start")+lab(8,412,"عظام القدم",cx-34,408,"start");
 o+=lab(372,66,"الفك السفلي",cx+12,66,"end")+lab(372,90,"عظام الكتف",cx+30,92,"end")+lab(372,132,"عظمة العضد",cx+43,130,"end")+lab(372,206,"عظمتا الساعد",cx+53,206,"end")+lab(372,262,"عظام الكف",cx+58,256,"end");
 return svg(380,424,o,"رسم مبسّط للهيكل العظمي")};
P.ribs=function(){var cx=150,o=ribs(cx,28,2.1,1);o+=T(150,16,A(12)+" زوجاً من الأضلاع = "+A(24)+" ضلعاً",{s:14})+'<rect x="8" y="196" width="14" height="14" rx="4" fill="'+AXS+'"/>'+T(28,208,A(10)+" أزواج متصلة بعظمة القص",{a:"start",s:13})+'<rect x="8" y="218" width="14" height="14" rx="4" fill="#f5a623"/>'+T(28,230,"زوجان حرّان (غير متصلين)",{a:"start",s:13});
 return svg(300,242,o,"القفص الصدري: ١٢ زوجاً من الأضلاع")};
P.spine=function(){var o='';for(var i=0;i<4;i++){var y=10+i*62;o+='<rect x="30" y="'+y+'" width="120" height="40" rx="14" fill="'+AX+'" stroke="'+AXS+'" stroke-width="2.5"/>'+(i<3?'<rect x="36" y="'+(y+42)+'" width="108" height="18" rx="9" fill="'+BLL+'" stroke="'+BL+'" stroke-width="2"/>':"")}
 o+=T(168,35,"فقرة",{a:"start",s:15})+T(168,125,"قرص غضروفي",{a:"start",s:15,c:BL})+'<line x1="150" y1="30" x2="164" y2="30" stroke="#9aa89f" stroke-width="1.5"/><line x1="144" y1="113" x2="164" y2="120" stroke="#9aa89f" stroke-width="1.5"/>';
 o+=T(150,262,"القرص يعطي العمود المرونة ويخفّف الضغط",{s:13,c:BL});return svg(300,272,o,"فقرات تفصل بينها أقراص غضروفية")};
P.bonetypes=function(){var o='<path d="M18,70 Q60,24 102,70 Q60,52 18,70z" fill="'+AX+'" stroke="'+AXS+'" stroke-width="3" stroke-linejoin="round"/>'+T(60,104,"مسطّحة",{s:15})+T(60,124,"الجمجمة",{s:12,w:400});
 o+='<g transform="translate(150,0)"><rect x="-6" y="22" width="12" height="62" rx="5" fill="'+AP+'" stroke="'+APS+'" stroke-width="3"/><circle cx="-8" cy="24" r="9" fill="'+AP+'" stroke="'+APS+'" stroke-width="3"/><circle cx="8" cy="24" r="9" fill="'+AP+'" stroke="'+APS+'" stroke-width="3"/><circle cx="-8" cy="82" r="9" fill="'+AP+'" stroke="'+APS+'" stroke-width="3"/><circle cx="8" cy="82" r="9" fill="'+AP+'" stroke="'+APS+'" stroke-width="3"/><rect x="-6" y="26" width="12" height="54" fill="'+AP+'"/></g>'+T(150,104,"طويلة",{s:15})+T(150,124,"عظمة الفخذ",{s:12,w:400});
 o+='<rect x="224" y="46" width="42" height="30" rx="9" fill="'+BLL+'" stroke="'+BL+'" stroke-width="3"/>'+T(245,104,"قصيرة",{s:15})+T(245,124,"أصابع اليد والقدم",{s:12,w:400});return svg(300,134,o,"أشكال العظام: مسطحة وطويلة وقصيرة")};
function arrow(d,c){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" marker-end="url(#ah'+c.slice(1)+')"/>'}
function mk(c){return '<marker id="ah'+c.slice(1)+'" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10z" fill="'+c+'"/></marker>'}
P.joints=function(){var o='<defs>'+mk(RD)+mk(BL)+'</defs>';
 o+='<rect x="8" y="14" width="30" height="62" rx="8" fill="'+AX+'" stroke="'+AXS+'" stroke-width="2.5"/><rect x="68" y="14" width="30" height="62" rx="8" fill="'+AX+'" stroke="'+AXS+'" stroke-width="2.5"/><path d="M38,16 l6,10 l-6,10 l6,10 l-6,10 l6,10 l18,0 M68,16 l-6,10 l6,10 l-6,10 l6,10 l-6,10" fill="none" stroke="'+GD+'" stroke-width="2.5" stroke-linejoin="round" opacity="0"/><path d="M38,14 l8,10 l-8,10 l8,10 l-8,10 l8,10 l-8,8" fill="none" stroke="'+GD+'" stroke-width="3" stroke-linejoin="round"/><path d="M68,14 l-8,10 l8,10 l-8,10 l8,10 l-8,10 l8,8" fill="none" stroke="'+GD+'" stroke-width="3" stroke-linejoin="round"/>';
 o+=T(53,102,"ثابت",{s:15})+T(53,122,"لا يتحرك",{s:12,w:400})+T(53,138,"الجمجمة",{s:12,w:400});
 o+='<g transform="translate(150,0)"><line x1="0" y1="20" x2="0" y2="50" stroke="'+APS+'" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="50" x2="42" y2="66" stroke="'+APS+'" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="20" x2="0" y2="50" stroke="'+AP+'" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="50" x2="42" y2="66" stroke="'+AP+'" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="50" r="9" fill="#fff" stroke="'+APS+'" stroke-width="3"/>'+arrow("M30,34 Q44,46 44,58",RD)+'</g>';
 o+=T(150,102,"محدود الحركة",{s:15})+T(150,122,"اتجاه واحد",{s:12,w:400})+T(150,138,"المرفق والركبة",{s:12,w:400});
 o+='<g transform="translate(252,0)"><line x1="0" y1="46" x2="0" y2="84" stroke="'+APS+'" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="46" x2="0" y2="84" stroke="'+AP+'" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="44" r="12" fill="#fff" stroke="'+BL+'" stroke-width="3"/>'+arrow("M-22,70 Q-34,40 -14,22",BL)+arrow("M22,70 Q34,40 14,22",BL)+arrow("M-12,10 Q0,2 12,10",BL)+'</g>';
 o+=T(252,102,"واسع الحركة",{s:15})+T(252,122,"كلّ الاتجاهات",{s:12,w:400})+T(252,138,"الكتف والحوض",{s:12,w:400});return svg(310,146,o,"أنواع المفاصل الثلاثة")};
/* ---------------- علوم: الجهاز العضلي ---------------- */
P.musclepair=function(){
 function side(tx,bent){var fx=bent?50:0,fy=bent?60:172,g='<g transform="translate('+tx+',0)">';
  g+='<line x1="0" y1="30" x2="0" y2="100" stroke="'+APS+'" stroke-width="13" stroke-linecap="round"/><line x1="0" y1="30" x2="0" y2="100" stroke="'+AP+'" stroke-width="8" stroke-linecap="round"/>';
  g+='<line x1="0" y1="100" x2="'+fx+'" y2="'+fy+'" stroke="'+APS+'" stroke-width="11" stroke-linecap="round"/><line x1="0" y1="100" x2="'+fx+'" y2="'+fy+'" stroke="'+AP+'" stroke-width="6" stroke-linecap="round"/>';
  g+='<ellipse cx="17" cy="'+(bent?66:68)+'" rx="'+(bent?15:7)+'" ry="'+(bent?27:34)+'" fill="'+(bent?"#e57373":"#f6c4c4")+'" stroke="'+RD+'" stroke-width="2.5"/>';
  g+='<ellipse cx="-17" cy="'+(bent?68:66)+'" rx="'+(bent?7:15)+'" ry="'+(bent?34:27)+'" fill="'+(bent?"#f6c4c4":"#e57373")+'" stroke="'+RD+'" stroke-width="2.5"/>';
  g+='<circle cx="0" cy="100" r="8" fill="#fff" stroke="'+APS+'" stroke-width="3"/><circle cx="0" cy="30" r="9" fill="#fff" stroke="'+APS+'" stroke-width="3"/>';return g+'</g>'}
 var o=side(75,0)+side(225,1)+T(75,200,"مدّ الذراع",{s:15})+T(225,200,"ثني الذراع",{s:15});
 o+='<rect x="8" y="212" width="14" height="14" rx="4" fill="#e57373" stroke="'+RD+'"/>'+T(28,224,"عضلة منقبضة",{a:"start",s:13})+'<rect x="150" y="212" width="14" height="14" rx="4" fill="#f6c4c4" stroke="'+RD+'"/>'+T(170,224,"عضلة منبسطة",{a:"start",s:13});
 o+=T(75,244,"الأمامية منبسطة",{s:12,w:400})+T(225,244,"الأمامية منقبضة",{s:12,w:400});
 return svg(300,254,o,"عضلتان متقابلتان تحرّكان الذراع")};
return P})();
