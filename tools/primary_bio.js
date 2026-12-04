/* رسوم علمية أقرب للواقع (SVG بالكود) لدرسي «الجهاز الهيكلي» و«الجهاز العضلي» في علوم الخامس + نقاط لمس صفراء على الأجزاء المسمّاة.
   يُحقن بعد primary_art.js وقبل primary.js لعلوم ٥ فقط (make_pack8.py). يستبدل مفاتيح PA: skel, ribs, spine, bonetypes, joints, musclepair ويضيف skelzones.
   PAB.HS[مفتاح] = [[x, y, اسم الجزء, معلومة قصيرة من نص الكتاب]] بإحداثيات viewBox؛ PAH يرسم النقاط ويعرض البطاقة عند الضغط. */
window.PAB=(function(){
var uid=0;
function N(v){return Math.round(v*10)/10}
function svg(w,h,body,lab){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+lab+'" xmlns="http://www.w3.org/2000/svg" font-family="inherit">'+body+'</svg>'}
function lg(id,s,v){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(v?0:1)+'" y2="'+(v?1:0)+'">'+s.map(function(c,i){return '<stop offset="'+N(i/(s.length-1))+'" stop-color="'+c+'"/>'}).join('')+'</linearGradient>'}
function rg(id,s,cx,cy,r){return '<radialGradient id="'+id+'" cx="'+(cx||.4)+'" cy="'+(cy||.3)+'" r="'+(r||.85)+'">'+s.map(function(c,i){return '<stop offset="'+N(i/(s.length-1))+'" stop-color="'+c+'"/>'}).join('')+'</radialGradient>'}
/* ألوان العظم: normal عاجي دافئ، a محوري أخضر، p طرفي أصفر (للرسم الملوَّن بالمناطق) */
var COL={n:{g:["#cdb784","#f8efd6","#efe0b8","#c7ae78"],m:"#ecdcaf",s:"#9c8656"},a:{g:["#7fc79f","#e2f6ea","#bfe6cf","#6fb68f"],m:"#bfe6cf",s:"#1f8a52"},p:{g:["#e8c24a","#fff4c6","#ffe596","#dcb232"],m:"#ffe596",s:"#a67c00"}};
function defs(P,zone){var d='<defs><filter id="'+P+'sh" x="-10%" y="-5%" width="120%" height="115%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#3b2f15" flood-opacity=".28"/></filter>';
 ["n","a","p"].forEach(function(k){if(k!="n"&&!zone)return;d+=lg(P+"b"+k,COL[k].g)+rg(P+"k"+k,[COL[k].g[1],COL[k].m,COL[k].g[0]],.4,.3,.9)});
 d+=lg(P+"dc",["#8fb8dc","#d4e7f6","#8fb8dc"])+lg(P+"cr",["#a9c2cc","#e4eef2","#a9c2cc"])
  +lg(P+"ms",["#9d1f27","#e0525a","#f27a80","#c93a41","#8f1a22"])+lg(P+"mr",["#d98a8f","#f7d3d5","#fbe6e7","#eeb4b7","#d98a8f"])+lg(P+"td",["#bdb8ac","#f6f4ee","#fffefb","#d9d5c9","#b4afa2"])
  +rg(P+"lu",["#fbe0e0","#f0b3b3","#e08e8e"],.4,.35,.9)+rg(P+"ht",["#f08a8f","#d9444b","#a8242b"],.4,.3,.9)+'</defs>';return d}
function Z(z){return COL[z||"n"]}
/* عظمة طويلة: مضلَّع بطرفين منتفخين (نهايتان مستديرتان) + لمعة */
function lb(x1,y1,x2,y2,w0,wm,w1,z,P,hl){var c=Z(z),dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,n=64,l=[],r=[],e=.06;
 for(var i=0;i<=n;i++){var t=i/n,w=wm+(w0-wm)*Math.exp(-Math.pow(t/.12,2))+(w1-wm)*Math.exp(-Math.pow((1-t)/.12,2)),cp=1;
  if(t<e){var s=t/e;cp=Math.sqrt(1-(1-s)*(1-s))}else if(t>1-e){var s2=(1-t)/e;cp=Math.sqrt(1-(1-s2)*(1-s2))}
  w*=cp;var cx=x1+dx*t,cy=y1+dy*t;l.push(N(cx+nx*w/2)+","+N(cy+ny*w/2));r.push(N(cx-nx*w/2)+","+N(cy-ny*w/2))}
 var o='<path d="M'+l.concat(r.reverse()).join(" L")+'Z" fill="url(#'+P+'b'+(z||"n")+')" stroke="'+c.s+'" stroke-width="1.2" stroke-linejoin="round"/>';
 if(hl!==0){var a=.08,b=.92,o2=-wm*.2;o+='<path d="M'+N(x1+dx*a+nx*o2)+","+N(y1+dy*a+ny*o2)+" L"+N(x1+dx*b+nx*o2)+","+N(y1+dy*b+ny*o2)+'" stroke="#fffdf2" stroke-opacity=".7" stroke-width="'+N(wm*.16)+'" stroke-linecap="round" fill="none"/>'}
 return o}
function ball(x,y,r,z,P){var c=Z(z);return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+P+'k'+(z||"n")+')" stroke="'+c.s+'" stroke-width="1.2"/>'}
function ell(x,y,rx,ry,z,P,rot){var c=Z(z);return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="url(#'+P+'k'+(z||"n")+')" stroke="'+c.s+'" stroke-width="1"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'/>'}
function pth(d,z,P,vert){var c=Z(z);return '<path d="'+d+'" fill="url(#'+P+'k'+(z||"n")+')" stroke="'+c.s+'" stroke-width="1.3" stroke-linejoin="round"/>'}
function zig(f,x0,x1,amp,steps){var d="";for(var i=0;i<=steps;i++){var x=x0+(x1-x0)*i/steps,y=f(x)+(i%2?amp:-amp);d+=(i?" L":"M")+N(x)+","+N(y)}return d}
function side(cx,s,body){return '<g transform="translate('+cx+',0) scale('+s+',1)">'+body+'</g>'}
/* ---------- الجمجمة (أمامية، إحداثيات مركزها x=0، من y=12 إلى y=86) ---------- */
function skull(z,P){var c=Z(z),o='';
 o+='<path d="M-25,50 C-26,64 -22,76 -12,84 C-6,87 6,87 12,84 C22,76 26,64 25,50 L19,52 C19,62 17,70 12,75 C6,78 -6,78 -12,75 C-17,70 -19,62 -19,52Z" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1.3" stroke-linejoin="round"/>';
 o+='<path d="M-26,48 C-24,54 -22,56 -20,56 M26,48 C24,54 22,56 20,56" stroke="'+c.s+'" stroke-width="1" fill="none"/>';
 o+='<rect x="-10" y="74" width="20" height="5" rx="1.2" fill="#fffdf3" stroke="#b9a470" stroke-width=".7"/><path d="M-6.7,74V79M-3.4,74V79M0,74V79M3.4,74V79M6.7,74V79" stroke="#b9a470" stroke-width=".6"/>';
 o+='<path d="M0,12 C21,12 32,27 31,44 C31,52 29,58 25,62 C22,68 19,71 15,73 L-15,73 C-19,71 -22,68 -25,62 C-29,58 -31,52 -31,44 C-32,27 -21,12 0,12Z" fill="url(#'+P+'k'+z+')" stroke="'+c.s+'" stroke-width="1.5" stroke-linejoin="round"/>';
 o+='<path d="'+zig(function(x){return 25-7*(1-Math.pow(x/29,2))},-27,27,1,26)+'" fill="none" stroke="'+c.s+'" stroke-width=".9" stroke-opacity=".8"/>';
 o+='<path d="M-21,41 C-16,36 -8,37 -3,40 M21,41 C16,36 8,37 3,40" fill="none" stroke="'+c.s+'" stroke-width="1.2" stroke-opacity=".7"/>';
 [-1,1].forEach(function(s){o+='<ellipse cx="'+(s*12.5)+'" cy="47" rx="8.8" ry="7.6" fill="#6d5c3d" stroke="'+c.s+'" stroke-width="1.5"/><ellipse cx="'+(s*12.5)+'" cy="48.4" rx="6" ry="4.9" fill="#2e261a"/>'+
  '<path d="M'+(s*27)+',50 C'+(s*25)+',58 '+(s*20)+',62 '+(s*14)+',64" fill="none" stroke="'+c.s+'" stroke-width="1" stroke-opacity=".8"/>'});
 o+='<path d="M0,53 C-5,58 -6,64 -2.5,66.5 L0,64.5 L2.5,66.5 C6,64 5,58 0,53Z" fill="#33291b" stroke="'+c.s+'" stroke-width=".8"/>';
 o+='<rect x="-13" y="67.5" width="26" height="6.5" rx="1.6" fill="#fffdf3" stroke="#b9a470" stroke-width=".7"/><path d="M-9.7,67.5V74M-6.5,67.5V74M-3.2,67.5V74M0,67.5V74M3.2,67.5V74M6.5,67.5V74M9.7,67.5V74" stroke="#b9a470" stroke-width=".6"/>';
 return o}
/* ---------- القفص الصدري (إحداثيات مركزها x=0، y من 96 إلى 240) ---------- */
function thorax(z,P,o2){o2=o2||{};var c=Z(z),o='',S='stroke-linecap="round" stroke-linejoin="round" fill="none"';
 if(o2.organs){[-1,1].forEach(function(s){o+='<path transform="scale('+s+',1)" d="M9,108 C32,102 54,118 54,150 C54,174 48,190 32,194 C18,196 10,188 10,172Z" fill="url(#'+P+'lu)" stroke="#d27a7a" stroke-width="1.3"/><path transform="scale('+s+',1)" d="M26,122 C30,140 28,160 22,178 M36,130 C41,146 40,164 34,182" fill="none" stroke="#e9a0a0" stroke-width="1"/>'});
  o+='<path d="M-2,138 C-14,142 -18,160 -12,176 C-6,190 6,194 12,186 C22,176 26,156 16,142 C10,134 4,134 -2,138Z" fill="url(#'+P+'ht)" stroke="#a8242b" stroke-width="1.3"/><path d="M-1,140 C2,128 8,126 10,134" fill="none" stroke="#a8242b" stroke-width="3" stroke-linecap="round"/>'}
 var W=[27,38,47,53,56,57,57,55,52,47,38,28],X=[],i;
 for(i=0;i<12;i++){var yA=100+i*10.4,w=W[i],free=i>=10,dr=free?(i==10?12:9):6+i*3.1,yl=yA+dr*.45,ye=yA+dr,xe=w*.5;X.push([xe,ye]);
  var fc=free&&o2.markFree,mid=fc?"#ffe596":c.m,st=fc?"#b38600":c.s;
  var bone='M8,'+N(yA)+' C'+N(8+(w-8)*.5)+','+N(yA-6)+' '+N(w-1)+','+N(yA+1)+' '+N(w)+','+N(yl)+' C'+N(w+.5)+','+N(yA+dr*.7)+' '+N(w*.78)+','+N(yA+dr*.95)+' '+N(xe)+','+N(ye);
  if(free)bone='M8,'+N(yA)+' C'+N(8+(w-8)*.5)+','+N(yA-5)+' '+N(w-3)+','+N(yA+1)+' '+N(w)+','+N(yA+dr);
  var cart="";
  if(!free){var sx=i<7?6:[0,0,0,0,0,0,0,13,18,22][i],sy=i<7?103+i*12.2:[0,0,0,0,0,0,0,190,196,202][i];
   cart='<path d="M'+N(xe)+','+N(ye)+' C'+N(xe-6)+','+N(ye-4)+' '+N(sx+9)+','+N(sy+8)+' '+sx+','+sy+'" stroke="'+(o2.cart||"#7d97a3")+'" stroke-width="5.2" '+S+'/><path d="M'+N(xe)+','+N(ye)+' C'+N(xe-6)+','+N(ye-4)+' '+N(sx+9)+','+N(sy+8)+' '+sx+','+sy+'" stroke="#dcebf0" stroke-width="3.1" '+S+'/>'}
  [-1,1].forEach(function(s){o+='<g transform="scale('+s+',1)"><path d="'+bone+'" stroke="'+st+'" stroke-width="5.4" '+S+'/><path d="'+bone+'" stroke="'+mid+'" stroke-width="3.5" '+S+'/><path d="'+bone+'" stroke="#fffdf0" stroke-opacity=".55" stroke-width="1.1" '+S+' transform="translate(-.4,-.9)"/>'+cart+'</g>'})}
 o+='<path d="M-12,98 L12,98 L13.5,108 L7.5,121 L-7.5,121 L-13.5,108Z" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1.3" stroke-linejoin="round"/>'
  +'<path d="M-7.5,121 L7.5,121 L8.5,180 L5,189 L-5,189 L-8.5,180Z" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1.3" stroke-linejoin="round"/>'
  +'<path d="M-4,189 L4,189 L0,204Z" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1.2" stroke-linejoin="round"/><path d="M-6,121 L6,121 M-7.5,150 L7.5,150" stroke="'+c.s+'" stroke-width=".8" stroke-opacity=".6"/>';
 return o}
/* ---------- العمود الفقاري أمامياً (x=0): عنقي ٧ وصدري ١٢ وقطني ٥ + العجز والعصعص ---------- */
function spineFront(z,P){var c=Z(z),o='',y=82,seg=[[7,4.2,11,14,1.2,3],[12,5.6,15,22,1.4,5.5],[5,9.4,26,31,2.2,9]];
 seg.forEach(function(g,gi){for(var i=0;i<g[0];i++){var w=g[2]+(g[3]-g[2])*i/Math.max(1,g[0]-1);
  o+='<rect x="'+N(-w/2)+'" y="'+N(y)+'" width="'+N(w)+'" height="'+g[1]+'" rx="2.2" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1"/>';
  var tp=g[5];o+='<rect x="'+N(-w/2-tp)+'" y="'+N(y+g[1]*.28)+'" width="'+N(tp)+'" height="'+N(g[1]*.44)+'" rx="1.3" fill="url(#'+P+'k'+z+')" stroke="'+c.s+'" stroke-width=".8"/><rect x="'+N(w/2)+'" y="'+N(y+g[1]*.28)+'" width="'+N(tp)+'" height="'+N(g[1]*.44)+'" rx="1.3" fill="url(#'+P+'k'+z+')" stroke="'+c.s+'" stroke-width=".8"/>';
  y+=g[1];if(!(gi==2&&i==g[0]-1)){o+='<rect x="'+N(-w/2+1)+'" y="'+N(y)+'" width="'+N(w-2)+'" height="'+g[4]+'" rx=".8" fill="url(#'+P+'dc)" stroke="#6f9cc4" stroke-width=".5"/>';y+=g[4]}}});
 o+='<path d="M-17,'+N(y)+' C-9,'+N(y-2)+' 9,'+N(y-2)+' 17,'+N(y)+' L12,'+N(y+24)+' L4,'+N(y+38)+' L0,'+N(y+42)+' L-4,'+N(y+38)+' L-12,'+N(y+24)+'Z" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1.2" stroke-linejoin="round"/>'
  +'<circle cx="-5" cy="'+N(y+13)+'" r="1.6" fill="#6d5c3d"/><circle cx="5" cy="'+N(y+13)+'" r="1.6" fill="#6d5c3d"/><circle cx="-3.4" cy="'+N(y+24)+'" r="1.3" fill="#6d5c3d"/><circle cx="3.4" cy="'+N(y+24)+'" r="1.3" fill="#6d5c3d"/>';
 return o}
/* ---------- الحوض (x=0، y من 232 إلى 316) ---------- */
function pelvis(z,P){var c=Z(z),o='';
 [-1,1].forEach(function(s){o+='<g transform="scale('+s+',1)">'+
  '<path d="M13,250 C20,234 45,226 63,236 C72,242 74,252 69,262 C63,270 58,276 56,284 C54,292 48,298 42,306 C38,313 30,316 24,311 C20,307 20,302 18,300 L8,304 C4,302 3,296 5,292 C11,284 14,270 13,250Z" fill="url(#'+P+'k'+z+')" stroke="'+c.s+'" stroke-width="1.5" stroke-linejoin="round"/>'+
  '<path d="M20,256 C32,246 50,246 62,252 M18,268 C30,262 44,262 56,268" fill="none" stroke="'+c.s+'" stroke-width="1" stroke-opacity=".5"/>'+
  '<ellipse cx="29" cy="298" rx="6" ry="9" transform="rotate(-12 29 298)" fill="#5e4f34" stroke="'+c.s+'" stroke-width="1.2"/><circle cx="42" cy="282" r="8.5" fill="#8a7650" stroke="'+c.s+'" stroke-width="1.2"/></g>'});
 o+='<path d="M-24,248 C-12,243 12,243 24,248 L18,276 L9,300 L0,308 L-9,300 L-18,276Z" fill="url(#'+P+'b'+z+')" stroke="'+c.s+'" stroke-width="1.3" stroke-linejoin="round"/><circle cx="-6" cy="266" r="1.7" fill="#6d5c3d"/><circle cx="6" cy="266" r="1.7" fill="#6d5c3d"/><circle cx="-4" cy="280" r="1.4" fill="#6d5c3d"/><circle cx="4" cy="280" r="1.4" fill="#6d5c3d"/>';
 return o}
/* ---------- اليد (x محلي موجب = خارجاً) ---------- */
function finger(bx,by,ang,lens,w,z,P){var o='',x=bx,y=by,a=ang*Math.PI/180;lens.forEach(function(L,i){var x2=x+Math.sin(a)*L,y2=y+Math.cos(a)*L;o+=lb(x,y,x2,y2,w[i],w[i]*.58,w[i],z,P,0);x=x2+Math.sin(a)*1.4;y=y2+Math.cos(a)*1.4});return o}
function hand(z,P){var o='',cs=[[98,312],[104,310],[110,311],[115,314],[96,319],[103,320],[110,320],[115,321]];
 cs.forEach(function(p,i){o+=ell(p[0],p[1],i<4?4.6:4.2,4,z,P,i*17)});
 var f=[[97,324,-7,[19,10,7,6],[5.4,4.6,4,3.6]],[103.5,324,-3,[24,13,8,7],[5.6,4.8,4.2,3.8]],[110,324,1,[26,14,9,7],[5.8,5,4.4,4]],[115.5,324,6,[22,12,8,6],[5.6,4.8,4.2,3.8]]];
 f.forEach(function(g){o+=finger(g[0],g[1],g[2],g[3],g[4],z,P)});
 o+=finger(114,316,32,[22,13,10],[6,5.2,4.4],z,P);return o}
/* ---------- القدم (منظر علوي، الأصابع إلى الأسفل) ---------- */
function foot(z,P){var o='',t=[[28,523,9,7],[37,531,7.5,6],[27,535,7,5.5],[40,543,6.5,5.5],[24,545,5,4.6],[32,545,5,4.6],[34,540,4,3.6]];
 t.forEach(function(p,i){o+=ell(p[0],p[1],p[2],p[3],z,P,i*23)});
 var mt=[[19,551,16,5.4],[26,552,17,5.2],[34,553,18,5],[42,552,17,4.8],[49,550,16,4.6]];
 mt.forEach(function(m,i){o+=lb(m[0]+ (i-2)*.5,m[1],m[0]+(i-2)*2.6,m[1]+m[2],m[3]+1.6,m[3]*.62,m[3]+1.6,z,P,0)});
 var ph=[[13.8,572,0,[10,6]],[21.2,573.5,0,[7,5]],[30,575,0,[7,5]],[39,574,0,[6,4]],[47.5,572,0,[6,4]]];
 [[19-.5*2+(-2)*2.6*0,0]];o+=finger(14.6,568,-8,[10,7],[8,6.6],z,P);o+=finger(22.6,569.5,-4,[7,5,4],[5.4,4.6,4],z,P);o+=finger(31.2,571,0,[7,5,4],[5.2,4.4,3.8],z,P);o+=finger(39.4,570.5,4,[6,5,4],[5,4.2,3.6],z,P);o+=finger(47,568.5,8,[5,4,4],[4.8,4,3.6],z,P);return o}
/* ---------- الهيكل كاملاً ---------- */
function skelSVG(zone){var P="s"+(uid++),cx=180,za=zone?"a":"n",zp=zone?"p":"n",o=defs(P,zone),body='';
 /* الخلف: لوحا الكتف */
 body+=side(cx,1,'<path d="M56,112 L82,114 C89,114 92,119 87,124 L77,130 C73,142 74,156 72,168 C67,174 60,170 57,160 C53,144 53,126 56,112Z" fill="url(#'+P+'k'+zp+')" stroke="'+Z(zp).s+'" stroke-width="1.3" stroke-linejoin="round"/><path d="M58,121 C66,121 74,124 82,123" fill="none" stroke="'+Z(zp).s+'" stroke-width="1.2"/>');
 body+=side(cx,-1,'<path d="M56,112 L82,114 C89,114 92,119 87,124 L77,130 C73,142 74,156 72,168 C67,174 60,170 57,160 C53,144 53,126 56,112Z" fill="url(#'+P+'k'+zp+')" stroke="'+Z(zp).s+'" stroke-width="1.3" stroke-linejoin="round"/><path d="M58,121 C66,121 74,124 82,123" fill="none" stroke="'+Z(zp).s+'" stroke-width="1.2"/>');
 var arm=lb(86,128,96,218,18,9.5,19,zp,P)+ball(84,126,10,zp,P)+lb(100,226,109,303,9,6,13,zp,P)+lb(91,224,99,305,12,6.4,8,zp,P)+hand(zp,P);
 var leg=lb(48,298,30,396,14,11.5,18,zp,P)+'<path d="M42,284 L57,294" stroke="'+Z(zp).s+'" stroke-width="11" stroke-linecap="round"/><path d="M42,284 L57,294" stroke="'+Z(zp).m+'" stroke-width="9" stroke-linecap="round"/>'+ball(42,284,10,zp,P)+ell(61,298,6.5,9,zp,P,18)+ell(21,401,10.5,8.6,zp,P)+ell(39,401,10.5,8.6,zp,P)+lb(33,413,28,514,25,9.5,15,zp,P)+lb(48,418,45,516,8,4.6,9,zp,P)+ell(32,408,7.6,8.6,zp,P)+foot(zp,P);
 [-1,1].forEach(function(s){body+=side(cx,s,arm)});
 body+='<g transform="translate('+cx+',0)">'+spineFront(za,P)+'</g>';
 body+='<g transform="translate('+cx+',0)">'+pelvis(zp,P)+'</g>';
 [-1,1].forEach(function(s){body+=side(cx,s,leg)});
 body+='<g transform="translate('+cx+',0)">'+thorax(za,P,{cart:Z(za).s})+'</g>';
 [-1,1].forEach(function(s){body+=side(cx,s,'<path d="M7,101 C17,97 29,103 43,106 C58,109 71,107 83,112" stroke="'+Z(zp).s+'" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M7,101 C17,97 29,103 43,106 C58,109 71,107 83,112" stroke="'+Z(zp).m+'" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="M9,100 C18,97 29,102 43,105" stroke="#fffdf0" stroke-opacity=".6" stroke-width="1.1" stroke-linecap="round" fill="none"/>')});
 body+='<g transform="translate('+cx+',0)">'+skull(za,P)+'</g>';
 return svg(360,590,o+'<g filter="url(#'+P+'sh)">'+body+'</g>',zone?"الهيكل العظمي ملوَّناً: المحوري أخضر والطرفي أصفر":"الهيكل العظمي للإنسان")}
/* ---------- الأضلاع وحدها مع القلب والرئتين ---------- */
function ribsSVG(){var P="r"+(uid++),o=defs(P,0);
 o+='<g filter="url(#'+P+'sh)"><g transform="translate(150,-158) scale(1.78)">'+'<rect x="-9" y="94" width="18" height="140" rx="5" fill="url(#'+P+'bn)" stroke="#9c8656" stroke-width="1" opacity=".9"/>'+thorax("n",P,{organs:1,markFree:1,cart:"#7d97a3"})+'</g></g>';
 o+='<rect x="14" y="282" width="14" height="14" rx="4" fill="#ecdcaf" stroke="#9c8656" stroke-width="1.5"/><text x="36" y="294" text-anchor="end" font-size="13" font-weight="700" fill="#0a5230">١٠ أزواج متصلة بعظمة القص</text><rect x="14" y="304" width="14" height="14" rx="4" fill="#ffe596" stroke="#b38600" stroke-width="1.5"/><text x="36" y="316" text-anchor="end" font-size="13" font-weight="700" fill="#0a5230">زوجان حرّان (غير متصلين)</text>';
 return svg(300,330,o,"القفص الصدري: ١٢ زوجاً من الأضلاع تحيط بالقلب والرئتين")}
/* ---------- الفقرات والأقراص (منظر جانبي) ---------- */
function vert(x,y,sc,P,tag){var c=Z("n"),o='<g transform="translate('+x+','+y+') scale('+sc+')">';
 o+='<path d="M52,6 C66,0 84,8 94,22 L132,40 C138,43 136,50 130,50 L96,46 C92,56 82,62 72,62 L52,62Z" fill="url(#'+P+'kn)" stroke="'+c.s+'" stroke-width="1.4" stroke-linejoin="round"/>';
 o+='<path d="M58,18 C70,14 80,20 84,30 C86,40 78,48 66,48 L58,48Z" fill="#6d5c3d" stroke="'+c.s+'" stroke-width="1"/>';
 o+='<path d="M60,60 C80,62 90,52 96,46 L110,52 C106,62 94,70 78,70 L60,70Z" fill="url(#'+P+'kn)" stroke="'+c.s+'" stroke-width="1.2" stroke-linejoin="round"/>';
 o+='<rect x="0" y="0" width="56" height="62" rx="12" fill="url(#'+P+'bv)" stroke="'+c.s+'" stroke-width="1.5"/><path d="M8,12 L8,50" stroke="#fffdf0" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>';
 return o+'</g>'}
function spineSVG(){var P="v"+(uid++),o='<defs>'+lg(P+"bn",COL.n.g)+rg(P+"kn",[COL.n.g[1],COL.n.m,COL.n.g[0]],.4,.3,.9)+lg(P+"bv",["#d6c08d","#f8efd6","#d9c595"])+lg(P+"dc",["#8fb8dc","#d4e7f6","#8fb8dc"],1)+'<filter id="'+P+'sh" x="-10%" y="-5%" width="120%" height="115%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#3b2f15" flood-opacity=".28"/></filter></defs>',c=Z("n");
 var g='';
 /* عمود كامل جانبي على اليمين: ٢٤ فقرة بانحناءاته */
 function curve(t){/* t من 0 إلى 1 → x */return 62+14*Math.sin(t*Math.PI*2.1+.2)*(t<.15?.3:1)-t*4}
 g+='<g transform="translate(34,16)">';
 var n=16,y=0;
 for(var i=0;i<n;i++){var t=i/(n-1),h=i<5?10:i<12?13:18,w=i<5?20:i<12?26:34,xx=96+ (i<5?-14*Math.sin(t*3.0)*1:0) + 20*Math.sin(t*Math.PI*2.3)-6*t*0;
  xx=58+16*Math.sin(t*Math.PI*2.25-.6);
  g+='<rect x="'+N(xx-w/2)+'" y="'+N(y)+'" width="'+w+'" height="'+h+'" rx="4" fill="url(#'+P+'bn)" stroke="'+c.s+'" stroke-width="1.1"/><path d="M'+N(xx+w/2-1)+','+N(y+h*.3)+' l11,'+N(h*.55)+'" stroke="'+c.s+'" stroke-width="3" stroke-linecap="round"/><path d="M'+N(xx+w/2-1)+','+N(y+h*.3)+' l11,'+N(h*.55)+'" stroke="'+COL.n.m+'" stroke-width="1.6" stroke-linecap="round"/>';
  y+=h;if(i<n-1){g+='<rect x="'+N(xx-w/2+1)+'" y="'+N(y)+'" width="'+(w-2)+'" height="3" rx="1.2" fill="url(#'+P+'dc)" stroke="#6f9cc4" stroke-width=".5"/>';y+=3}}
 g+='<path d="M'+N(58+16*Math.sin(Math.PI*2.25-.6)-16)+','+N(y)+' C40,'+N(y+6)+' 60,'+N(y+30)+' 70,'+N(y+50)+' L78,'+N(y+34)+' C82,'+N(y+12)+' 76,'+N(y+4)+' 76,'+N(y)+'Z" fill="url(#'+P+'bn)" stroke="'+c.s+'" stroke-width="1.2"/></g>';
 /* الجمجمة جانبياً فوق العمود */
 o+='<g filter="url(#'+P+'sh)">'+g;
 /* تفصيل مكبّر: فقرتان وقرص بينهما */
 o+='<rect x="146" y="8" width="156" height="318" rx="20" fill="#fffaf0" stroke="#e9dfc8" stroke-width="2"/>';
 function dsc(y){return '<rect x="160" y="'+y+'" width="52" height="22" rx="8" fill="url(#'+P+'dc)" stroke="#6f9cc4" stroke-width="1.6"/><path d="M165,'+(y+7)+' C178,'+(y+13)+' 196,'+(y+13)+' 207,'+(y+7)+'" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/>'}
 o+=vert(158,20,.86,P)+dsc(76)+vert(158,100,.86,P)+dsc(156)+vert(158,180,.86,P);
 o+='</g>';
 o+='<text x="224" y="314" text-anchor="middle" font-size="12" font-weight="700" fill="#0a5230">تكبير: فقرات وأقراص</text>';
 return svg(310,342,o,"فقرات تفصل بينها أقراص غضروفية")}
/* ---------- أشكال العظام: مسطحة وطويلة وقصيرة ---------- */
function bonetypesSVG(){var P="t"+(uid++),c=Z("n"),o=defs(P,0);
 o+='<g filter="url(#'+P+'sh)">';
 /* جمجمة جانبية (عظام مسطحة) */
 o+='<path d="M36,96 C34,104 40,110 48,111 L84,111 C90,111 92,106 91,100 L88,92 C88,92 70,98 56,94Z" fill="url(#'+P+'bn)" stroke="'+c.s+'" stroke-width="1.3" stroke-linejoin="round"/><rect x="42" y="94" width="22" height="7" rx="1.5" fill="#fffdf3" stroke="#b9a470" stroke-width=".7"/><path d="M47,94V101M52,94V101M57,94V101" stroke="#b9a470" stroke-width=".6"/>';
 o+='<path d="M22,66 C20,34 44,12 74,12 C100,12 116,34 114,60 C113,72 108,80 100,86 L98,98 C96,106 90,108 84,108 L62,104 C58,102 56,98 56,92 C40,92 30,86 26,78 C23,74 22,70 22,66Z" fill="url(#'+P+'kn)" stroke="'+c.s+'" stroke-width="1.6" stroke-linejoin="round"/>';
 /* درزات: إكليلية ولامية بزقزاق */
 var d1='',d2='',k;for(k=0;k<=14;k++){var t=k/14,yy=16+t*52,xx=70+ (Math.sin(t*3.1)*8) - t*10;d1+=(k?' L':'M')+N(xx+(k%2?2:-2))+','+N(yy)}
 for(k=0;k<=14;k++){var t2=k/14,y2=22+t2*50,x2=104-Math.sin(t2*3.0)*12;d2+=(k?' L':'M')+N(x2+(k%2?2:-2))+','+N(y2)}
 o+='<path d="'+d1+'" fill="none" stroke="'+c.s+'" stroke-width="1.1" stroke-opacity=".85"/><path d="'+d2+'" fill="none" stroke="'+c.s+'" stroke-width="1.1" stroke-opacity=".85"/>';
 o+='<ellipse cx="42" cy="64" rx="9.5" ry="9" fill="#6d5c3d" stroke="'+c.s+'" stroke-width="1.4"/><ellipse cx="42" cy="65.5" rx="6.4" ry="5.6" fill="#2e261a"/><path d="M22,70 C26,74 28,82 26,86 L36,84" fill="none" stroke="'+c.s+'" stroke-width="1.1"/><ellipse cx="80" cy="72" rx="4" ry="5.4" fill="#4a3f2d" stroke="'+c.s+'" stroke-width="1"/>';
 /* عظمة الفخذ (طويلة) */
 o+=lb(170,52,152,134,22,15.5,28,"n",P)+'<path d="M180,40 L164,54" stroke="'+c.s+'" stroke-width="13" stroke-linecap="round"/><path d="M180,40 L164,54" stroke="'+COL.n.m+'" stroke-width="10.6" stroke-linecap="round"/>'+ball(182,34,13,"n",P)+ell(158,56,8,10.5,"n",P,16)+ell(143,138,13.5,10.5,"n",P)+ell(163,138,13.5,10.5,"n",P)+'<path d="M153,128 L153,142" stroke="'+c.s+'" stroke-width="1"/>';
 /* عظام الأصابع (قصيرة) */
 o+=lb(272,18,272,62,24,13,24,"n",P,0)+lb(272,68,272,98,20,11.4,20,"n",P,0)+lb(272,104,272,124,17,9.6,17,"n",P,0);
 o+='</g>';
 o+='<text x="62" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">مسطّحة</text><text x="62" y="154" text-anchor="middle" font-size="11.5" font-weight="500" fill="#4a5a50">الجمجمة</text>'+
    '<text x="162" y="164" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">طويلة</text><text x="162" y="181" text-anchor="middle" font-size="11.5" font-weight="500" fill="#4a5a50">عظمة الفخذ</text>'+
    '<text x="272" y="146" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">قصيرة</text><text x="272" y="164" text-anchor="middle" font-size="11.5" font-weight="500" fill="#4a5a50">أصابع اليد والقدم</text>';
 return svg(330,190,o,"أشكال العظام: مسطحة وطويلة وقصيرة")}
/* ---------- المفاصل الثلاثة ---------- */
function arrowDef(P){return '<marker id="'+P+'ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10z" fill="#d63c3c"/></marker><marker id="'+P+'ab" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10z" fill="#1565c0"/></marker>'}
function jointsSVG(){var P="j"+(uid++),c=Z("n"),o=defs(P,0).replace("</defs>",arrowDef(P)+"</defs>");
 o+='<g filter="url(#'+P+'sh)">';
 /* ثابت: درزة مسننة */
 var zz=[],k;for(k=0;k<=11;k++)zz.push([52+(k%2?5:-5),30+k*8.4]);
 var left='M8,32 Q8,24 18,24 L52,24 L'+zz.map(function(q){return N(q[0])+','+N(q[1])}).join(' L')+' L52,122 L18,124 Q8,124 8,116Z';
 var right='M108,32 Q108,24 98,24 L52,24 L'+zz.map(function(q){return N(q[0])+','+N(q[1])}).join(' L')+' L52,122 L98,124 Q108,124 108,116Z';
 o+='<path d="'+right+'" fill="url(#'+P+'bn)" stroke="'+c.s+'" stroke-width="1.5" stroke-linejoin="round"/><path d="'+left+'" fill="url(#'+P+'bn)" stroke="'+c.s+'" stroke-width="1.5" stroke-linejoin="round"/>';
 o+='<path d="M'+zz.map(function(q){return N(q[0])+','+N(q[1])}).join(' L')+'" fill="none" stroke="#5e4f34" stroke-width="2.2" stroke-linejoin="round"/>';
 o+='<path d="M16,34 L16,112 M100,34 L100,112" stroke="#fffdf2" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>';
 /* محدود: مرفق */
 o+=lb(150,18,152,92,20,12,22,"n",P)+ball(152,96,12,"n",P)+'<g transform="rotate(-94 152 96)">'+lb(152,100,156,182,13,8.2,14,"n",P)+lb(144,100,147,178,13,7,8,"n",P)+'</g>'+ball(152,96,8.5,"n",P)
  +'<path d="M178,68 C206,62 224,82 214,112" fill="none" stroke="#d63c3c" stroke-width="3.4" stroke-linecap="round" marker-end="url(#'+P+'ar)"/>';
 /* واسع: كتف (كرة وحقّ) */
 o+='<path d="M236,30 C262,30 280,58 264,92 C256,104 240,108 232,106 L230,92 C246,86 250,60 238,46Z" fill="url(#'+P+'bn)" stroke="'+c.s+'" stroke-width="1.5" stroke-linejoin="round"/><path d="M233,42 C246,50 248,74 232,98" fill="none" stroke="#5e4f34" stroke-width="2.4" stroke-linecap="round"/>'+
  lb(262,70,290,168,22,13,24,"n",P)+ball(258,66,18,"n",P)+'<path d="M232,16 C206,16 192,42 200,66" fill="none" stroke="#1565c0" stroke-width="3" stroke-linecap="round" marker-end="url(#'+P+'ab)" transform="translate(88,2)"/><path d="M300,40 C318,60 316,96 296,108" fill="none" stroke="#1565c0" stroke-width="3" stroke-linecap="round" marker-end="url(#'+P+'ab)"/>';
 o+='</g>';
 o+='<text x="58" y="148" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">ثابت</text><text x="58" y="166" text-anchor="middle" font-size="11.5" fill="#4a5a50">الجمجمة</text>'+
    '<text x="170" y="196" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">محدود الحركة</text><text x="170" y="214" text-anchor="middle" font-size="11.5" fill="#4a5a50">المرفق والركبة</text>'+
    '<text x="272" y="196" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">واسع الحركة</text><text x="272" y="214" text-anchor="middle" font-size="11.5" fill="#4a5a50">الكتف والحوض</text>';
 return svg(330,224,o,"أنواع المفاصل الثلاثة: ثابت ومحدود الحركة وواسع الحركة")}
/* ---------- العضلتان المتقابلتان ---------- */
function belly(P,xc,ya,yb,hw,rel,tag){var L=yb-ya,k=hw*1.35,g=rel?"mr":"ms",s=rel?"#c77d82":"#7e141b",o='<path d="M'+xc+','+ya+' C'+N(xc+k)+','+N(ya+L*.22)+' '+N(xc+k)+','+N(yb-L*.22)+' '+xc+','+yb+' C'+N(xc-k)+','+N(yb-L*.22)+' '+N(xc-k)+','+N(ya+L*.22)+' '+xc+','+ya+'Z" fill="url(#'+P+g+')" stroke="'+s+'" stroke-width="1.6" stroke-linejoin="round"/>';
 for(var f=-3;f<=3;f++){if(!f)continue;var q=f/3.6;o+='<path d="M'+xc+','+ya+' C'+N(xc+k*q*1.15)+','+N(ya+L*.22)+' '+N(xc+k*q*1.15)+','+N(yb-L*.22)+' '+xc+','+yb+'" fill="none" stroke="'+(rel?"#c77d82":"#7e141b")+'" stroke-opacity="'+(rel?.45:.4)+'" stroke-width="1"/>'}
 o+='<path d="M'+N(xc-hw*.35)+','+N(ya+L*.2)+' C'+N(xc-hw*.55)+','+N(ya+L*.4)+' '+N(xc-hw*.55)+','+N(ya+L*.6)+' '+N(xc-hw*.3)+','+N(ya+L*.78)+'" fill="none" stroke="#fff" stroke-opacity="'+(rel?.55:.4)+'" stroke-width="2.4" stroke-linecap="round"/>';return o}
function tendon(P,x1,y1,x2,y2,w){var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L*w/2,ny=dx/L*w/2;return '<path d="M'+N(x1+nx)+','+N(y1+ny)+' L'+N(x2+nx*.55)+','+N(y2+ny*.55)+' L'+N(x2-nx*.55)+','+N(y2-ny*.55)+' L'+N(x1-nx)+','+N(y1-ny)+'Z" fill="url(#'+P+'td)" stroke="#8d887a" stroke-width="1.1" stroke-linejoin="round"/>'}
function armSide(P,x,flex){var o='',el=[x,134],th=-100*Math.PI/180;
 function R(dx,dy){return [N(el[0]+dx*Math.cos(th)-dy*Math.sin(th)),N(el[1]+dx*Math.sin(th)+dy*Math.cos(th))]}
 /* الكتف: لوح الكتف خلف العضد */
 o+='<path d="M'+(x-26)+',12 C'+(x-8)+',2 '+(x+10)+',6 '+(x+16)+',16 L'+(x+8)+',40 L'+(x-14)+',44 C'+(x-28)+',34 '+(x-32)+',22 '+(x-26)+',12Z" fill="url(#'+P+'kn)" stroke="'+Z("n").s+'" stroke-width="1.3" stroke-linejoin="round"/>';
 o+=lb(x,30,x,132,20,11,22,"n",P);
 var fa='<g'+(flex?' transform="rotate(-100 '+el[0]+' '+el[1]+')"':'')+'>'+lb(x+3.5,132,x+4.5,226,11,6.4,13,"n",P)+lb(x-3.8,132,x-3.2,226,13,6.4,8,"n",P);
 fa+=ell(x+3,232,7,4.5,"n",P)+finger(x-7,238,-6,[14,9,6],[5,4.4,3.8],"n",P)+finger(x-2,239,-2,[17,10,7],[5.2,4.6,4],"n",P)+finger(x+3.5,239,2,[18,11,7],[5.4,4.8,4.2],"n",P)+finger(x+9,238,6,[15,9,6],[5.2,4.4,3.8],"n",P)+finger(x+11,232,26,[14,9],[5.6,4.8],"n",P);
 fa+='</g>';o+=fa;
 var fRel=!flex,bRel=flex;
 /* العضلة الخلفية */
 var b0=44,b1=bRel?124:106,bh=bRel?6.5:12.5,fy0=46,fy1=fRel?122:104,fh=fRel?6.5:12.5,at=R(-3,-6),af=R(3.5,12);
 o+=tendon(P,x-8,32,x-9,b0+2,5)+belly(P,x-12,b0,b1,bh,bRel)+tendon(P,x-12,b1-2,at[0],at[1],6);
 o+=tendon(P,x+9,34,x+10,fy0+2,5)+belly(P,x+12,fy0,fy1,fh,fRel)+tendon(P,x+12,fy1-2,af[0],af[1],6);
 o+=ball(x,30,11,"n",P)+ball(x,134,8.5,"n",P);
 return o}
function musclepairSVG(){var P="m"+(uid++),o=defs(P,0).replace("</defs>",rg(P+"kn",[COL.n.g[1],COL.n.m,COL.n.g[0]],.4,.3,.9).replace(/^/,"")+"</defs>");
 o+='<g filter="url(#'+P+'sh)">'+armSide(P,56,0)+armSide(P,150,1)+'</g>';
 o+='<text x="56" y="292" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">مدّ الذراع</text><text x="226" y="176" text-anchor="middle" font-size="15" font-weight="800" fill="#0a5230">ثني الذراع</text>';
 o+='<rect x="288" y="226" width="14" height="14" rx="4" fill="#e0525a" stroke="#7e141b" stroke-width="1.5"/><text x="280" y="238" font-size="13" font-weight="700" fill="#0a5230">عضلة منقبضة</text><rect x="288" y="252" width="14" height="14" rx="4" fill="#f7d3d5" stroke="#c77d82" stroke-width="1.5"/><text x="280" y="264" font-size="13" font-weight="700" fill="#0a5230">عضلة منبسطة</text>';
 return svg(320,300,o,"عضلتان متقابلتان تحرّكان الذراع")}
/* ---------- نقاط اللمس: الاسم والمعلومة (من نص الكتاب فقط) ---------- */
var HS={
skel:[
 [180,34,"الجمجمة","عظامها مسطحة، تحمي الدماغ وتحيط بتجاويف العين والأنف والأذن."],
 [180,80,"الفك السفلي","هو الجزء المتحرك من الجمجمة؛ بمفصله المتحرك نفتح الفم ونغلقه ونمضغ الطعام."],
 [180,138,"عظمة القص","ترتبط بها ١٠ أزواج من الأضلاع، وهي مع الأضلاع تحيط بالقلب والرئتين."],
 [211,176,"القفص الصدري","١٢ زوجاً من الأضلاع مع عظمة القص، تحيط بالقلب والرئتين وتحميهما."],
 [180,236,"العمود الفقاري","فقرات متتالية يفصل بين كل فقرتين قرص غضروفي، ترتكز عليه الجمجمة."],
 [246,134,"عظام الكتف","منطقة اتصال الأطراف العلوية بالعمود الفقاري."],
 [271,168,"عظمة العضد","عظمة الذراع العليا، وتتصل بالكتف بمفصل واسع الحركة."],
 [276,224,"المرفق","مفصل محدود الحركة: يتحرك باتجاه واحد."],
 [285,270,"عظمتا الساعد","عظمتان تتكوّن منهما مع العضد وعظام الكف الطرف العلوي (الذراع)."],
 [288,338,"عظام الكف","من عظام الطرف العلوي؛ وعظام أصابع اليد قصيرة."],
 [241,262,"عظام الحوض","منطقة اتصال الأطراف السفلية بالعمود الفقاري، ومفصل الحوض واسع الحركة."],
 [219,350,"عظمة الفخذ","من العظام الطويلة، وهي أولى عظام الطرف السفلي (الرجل)."],
 [214,412,"الركبة","مفصل محدود الحركة: يتحرك باتجاه واحد."],
 [210,468,"عظمتا الساق","عظمتان تتكوّن منهما مع الفخذ وعظام القدم الطرف السفلي."],
 [212,540,"عظام القدم","آخر عظام الطرف السفلي؛ وعظام أصابع القدم قصيرة."]],
skelzones:[
 [180,150,"الهيكل المحوري","الجمجمة والعمود الفقاري والقفص الصدري. سُمّي محورياً لأنه يشكّل محور الجسم، أي الجزء الأوسط الذي تتصل به الأطراف."],
 [273,196,"الطرف العلوي (الذراع)","عظمة العضد وعظمتا الساعد وعظام الكف؛ وهو من الهيكل الطرفي."],
 [215,372,"الطرف السفلي (الرجل)","عظمة الفخذ وعظمتا الساق وعظام القدم؛ وهو من الهيكل الطرفي."],
 [245,134,"عظام الكتف","منطقة اتصال الأطراف العلوية بالعمود الفقاري."],
 [241,262,"عظام الحوض","منطقة اتصال الأطراف السفلية بالعمود الفقاري."]],
bonetypes:[
 [62,52,"العظام المسطحة","مثل عظام الجمجمة."],
 [162,92,"العظام الطويلة","مثل عظمة الفخذ."],
 [272,66,"العظام القصيرة","مثل عظام أصابع اليد وأصابع القدم."]],
spine:[
 [100,170,"العمود الفقاري","فقرات متتالية ترتكز عليها الجمجمة؛ وتسمّى الكائنات التي لها عمود فقاري الفقاريات، والإنسان منها."],
 [186,126,"الفقرة","ترتبط معظم الفقرات بمفاصل محدودة الحركة، فنثني الجزء العلوي من الجسم بمدى محدود."],
 [186,87,"القرص الغضروفي","بين كل فقرتين؛ يعطي العمود الفقاري المرونة ويساعده على تحمّل الضغط."]],
ribs:[
 [150,70,"عظمة القص","ترتبط بها ١٠ أزواج من الأضلاع."],
 [236,104,"أضلاع متصلة بعظمة القص","١٠ أزواج من الأضلاع الـ١٢ تتصل بعظمة القص."],
 [208,226,"الأضلاع الحرّة","زوجان من الأضلاع يبقيان بشكل حر، لا يتصلان بعظمة القص."],
 [176,146,"القلب","يحميه القفص الصدري: الأضلاع وعظمة القص تحيط به كما يحيط القفص بما بداخله."],
 [74,108,"الرئتان","تحميهما الأضلاع وعظمة القص؛ ١٢ زوجاً أي ٢٤ ضلعاً."]],
joints:[
 [58,72,"مفصل ثابت","لا يتحرك، مثل الدرزات المسننة بين عظام الجمجمة."],
 [152,96,"مفصل محدود الحركة","يتحرك باتجاه واحد أو بمدى محدود، مثل المرفق والركبة ومفاصل العمود الفقاري."],
 [262,70,"مفصل واسع الحركة","يتحرك في الاتجاهات جميعها، مثل مفصل الكتف ومفصل الحوض."]],
musclepair:[
 [70,66,"العضلة الأمامية (مدّ الذراع)","منبسطة: ترتخي وتعود إلى حالتها الطبيعية."],
 [43,98,"العضلة الخلفية (مدّ الذراع)","منقبضة: تقصر وتتصلّب فتشدّ العظمة التي ترتبط بها فتتحرك."],
 [56,196,"العظمة","تتحرك حين تشدّها العضلة المنقبضة؛ وتتصل بها العضلات الهيكلية بوساطة الأوتار."],
 [164,80,"العضلة الأمامية (ثني الذراع)","منقبضة: تقصر وتتصلّب فتشدّ العظمة التي ترتبط بها فتتحرك."],
 [137,66,"العضلة الخلفية (ثني الذراع)","منبسطة: ترتخي وتعود إلى حالتها الطبيعية."],
 [167,126,"الوتر","تتصل العضلات الهيكلية بالعظام بوساطة الأوتار."]]
};
return {_:{N:N,svg:svg},HS:HS,art:{skel:function(){return skelSVG(0)},skelzones:function(){return skelSVG(1)},ribs:ribsSVG,spine:spineSVG,bonetypes:bonetypesSVG,joints:jointsSVG,musclepair:musclepairSVG}}})();
/* ---------- النقاط الصفراء القابلة للضغط (مثل نقاط درس الخلية) ---------- */
window.PAH=(function(){
var css='.pfw{position:relative}.pfig .pfw svg{max-height:none;width:100%}'
+'.ph{position:absolute;transform:translate(-50%,-50%);border:0;border-radius:50%;width:22px;height:22px;padding:0;background:rgba(255,255,255,.5);color:#fff;font:900 .95rem inherit;box-shadow:0 0 0 3px #ffc107,0 2px 8px rgba(0,0,0,.35);cursor:pointer;animation:phpulse 1.8s infinite;-webkit-tap-highlight-color:transparent}.ph::before{content:"";position:absolute;inset:-12px}'
+'.ph.dn{background:#00a152;box-shadow:0 0 0 3px #fff,0 3px 10px rgba(0,0,0,.35);animation:none}.ph.dn::after{content:"\\2713";position:absolute;inset:0;display:grid;place-items:center;font-size:.8rem}.ph.on{background:#ffc107;box-shadow:0 0 0 4px #00a152,0 0 0 10px rgba(0,161,82,.28);animation:none;z-index:2}.ph.on::after{content:""}'
+'.pinf{margin:8px 2px 2px;min-height:64px;background:#fff8dc;border:2px solid #ffc107;border-radius:16px;padding:9px 12px;text-align:right;line-height:1.7;font-size:1rem}.pinf b{display:block;color:#0a5230;font-size:1.1rem}.pinf span{color:#3a4a40}.pinf.sel{background:#fffdf0}'
+'@keyframes phpulse{50%{box-shadow:0 0 0 2px #ffc107,0 0 0 9px rgba(255,193,7,.3)}}@media(prefers-reduced-motion:reduce){.ph{animation:none}}';
(function(){try{var s=document.createElement("style");s.textContent=css;document.head.appendChild(s)}catch(e){}})();
function has(k){return !!(window.PAB&&PAB.HS[k]&&PAB.art[k])}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function wrap(k){var sv=PAB.art[k](),m=/viewBox="0 0 (\d+) (\d+)"/.exec(sv),w=+m[1],h=+m[2];
 return '<div class="pfw" data-k="'+k+'">'+sv+PAB.HS[k].map(function(p,i){return '<button type="button" class="ph" data-i="'+i+'" aria-label="'+esc(p[2])+'" style="left:'+(Math.round(p[0]/w*1000)/10)+'%;top:'+(Math.round(p[1]/h*1000)/10)+'%"></button>'}).join("")+'</div><div class="pinf" aria-live="polite"><b>👆 اضغط النقاط الصفراء</b><span>لتعرف اسم كلّ جزء ومعلومة عنه</span></div>'}
function wire(deck){[].forEach.call(deck.querySelectorAll(".pfw"),function(w){var k=w.dataset.k,hs=PAB.HS[k],inf=w.parentNode.querySelector(".pinf"),bs=w.querySelectorAll(".ph");
 [].forEach.call(bs,function(b){b.onclick=function(e){e.stopPropagation();var p=hs[+b.dataset.i];[].forEach.call(bs,function(x){x.classList.remove("on")});b.classList.remove("dn");b.classList.add("on");b.dataset.seen=1;
  inf.classList.add("sel");inf.innerHTML="<b></b><span></span>";inf.firstChild.textContent=p[2];inf.lastChild.textContent=p[3];
  [].forEach.call(bs,function(x){if(x.dataset.seen&&x!==b)x.classList.add("dn")})}})})}
return {has:has,wrap:wrap,wire:wire}})();
if(window.PA&&window.PAB)for(var k in PAB.art)PA[k]=PAB.art[k];
