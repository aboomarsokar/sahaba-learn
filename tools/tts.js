/* قراءة صوتية «🔊 اسمع» — الابتدائي (math5 / science5 / math6 / science6: يُحقن مع primary_fx.js حين CFG.primary)،
   والصفوف ٧–٩ (math7/8/9 وscience7/8/9) بالصوت وحده حين CFG.tts (وضع «lite»: زرّ اسمع أسفل عنوان البطاقة + 🔊 على أسئلة التحقّق والاختبارات + 🎧 تلقائي)، بلا قراءة تدريجية ولا تغيير في الخط.
   - speechSynthesis بصوتٍ عربي (ar-SA ثم ar-EG ثم أيّ ar، والمحلّي أولاً) ويُعاد البحث عنه ~٢ث (أندرويد يتأخّر).
   - النصّ المنطوق: نصّ مشكَّل من tts-map.js (يُحمَّل كسولاً عند أول ضغطة؛ مفتاحه norm(النص)) وإلا النصّ العادي، ثم fix() لتطبيع الرموز والأرقام.
   - القراءة مقاطع (≤٢٠٠ حرف) بالتتابع؛ الإيقاف والتخطّي؛ تظليل الفقرة الجارية؛ تتزامن مع القراءة التدريجية (PFX.reveal عبر card.__rv).
   - «كتم الأصوات» (sahaba-fx-mute) للمؤثرات فقط ولا يمسّ القراءة.
   وحدة الاختبار في Node: tools/tts_data/test_fix.js (module.exports). */
(function(){
var G=typeof window!="undefined"?window:globalThis;
var KR="sahaba-tts-rate",KA="sahaba-tts-auto",KM="sahaba-tts-msg";
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function lite(){return !(typeof CFG!="undefined"&&CFG&&CFG.primary)}   /* CFG من نطاق التطبيق (القالب)؛ غيابه (اختبار Node) = lite */
/* ======================= تطبيع النص (يطابق tools/tts_data/norm.py) ======================= */
function norm(s){return String(s==null?"":s).replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/ /g," ").replace(/\s+/g," ").trim()}
/* ======================= أرقام بالكلمات (للكسور والعشرية) ======================= */
var ONES=["صِفْر","وَاحِد","اثْنَان","ثَلَاثَة","أَرْبَعَة","خَمْسَة","سِتَّة","سَبْعَة","ثَمَانِيَة","تِسْعَة","عَشَرَة"];
var TEENS=["","أَحَدَ عَشَر","اثْنَا عَشَر","ثَلَاثَةَ عَشَر","أَرْبَعَةَ عَشَر","خَمْسَةَ عَشَر","سِتَّةَ عَشَر","سَبْعَةَ عَشَر","ثَمَانِيَةَ عَشَر","تِسْعَةَ عَشَر"];
var TENS=["","","عِشْرُون","ثَلَاثُون","أَرْبَعُون","خَمْسُون","سِتُّون","سَبْعُون","ثَمَانُون","تِسْعُون"];
var HUND=["","مِئَة","مِئَتَان","ثَلَاثُمِئَة","أَرْبَعُمِئَة","خَمْسُمِئَة","سِتُّمِئَة","سَبْعُمِئَة","ثَمَانُمِئَة","تِسْعُمِئَة"];
function below1000(n){var p=[],h=Math.floor(n/100),r=n%100;if(h)p.push(HUND[h]);
 if(r){if(r<=10)p.push(ONES[r]);else if(r<20)p.push(TEENS[r-10]);else{var o=r%10,t=Math.floor(r/10);p.push(o?ONES[o]+" وَ"+TENS[t]:TENS[t])}}
 return p.join(" وَ")}
function numWords(n){n=Math.floor(Number(n));if(!(n>=0)||n>999999)return String(n);if(n==0)return ONES[0];
 var th=Math.floor(n/1000),r=n%1000,p=[];
 if(th){if(th==1)p.push("أَلْف");else if(th==2)p.push("أَلْفَان");else if(th<=10)p.push(ONES[th]+" آلَاف");else p.push(below1000(th)+" أَلْف")}
 if(r)p.push(below1000(r));return p.join(" وَ")}
var VULG={"½":"نِصْف","⅓":"ثُلْث","¼":"رُبْع","¾":"ثَلَاثَةُ أَرْبَاع","⅔":"ثُلْثَان","⅕":"خُمْس","⅖":"خُمْسَان","⅗":"ثَلَاثَةُ أَخْمَاس","⅘":"أَرْبَعَةُ أَخْمَاس","⅙":"سُدْس","⅛":"ثُمْن","⅜":"ثَلَاثَةُ أَثْمَان","⅝":"خَمْسَةُ أَثْمَان","⅞":"سَبْعَةُ أَثْمَان"};
var SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9"};
var UN={"كم":"كِيلُومِتْر","سم":"سَنْتِيمِتْر","مم":"مِلِّيمِتْر","دسم":"دِيسِيمِتْر","م":"مِتْر"};
var LET={"أ":"أَلِف","ا":"أَلِف","ب":"بَاء","ت":"تَاء","ج":"جِيم","د":"دَال","هـ":"هَاء","ه":"هَاء","س":"سِين","ص":"صَاد","ع":"عَيْن","م":"مِيم","ن":"نُون","ل":"لَام","ك":"كَاف","ق":"قَاف","ط":"طَاء","ر":"رَاء","ح":"حَاء","خ":"خَاء","و":"وَاو","ي":"يَاء"};
var CUE=/^(?:المثلث|الدائرة|النقطة|النقطتين|الزاوية|المستقيم|القطعة|الشكل|المتغير|العدد|قيمة|الرمز|الحرف|الضلع|الرباعي|المربع|المستطيل|القطر|مركزها|مركز|الارتفاع|ارتفاع|الوتر|المتوازي|المعين)$/;
var EMO=/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2460}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0E}\u{FE0F}\u{200D}\u{200E}\u{200F}\u{202A}-\u{202E}\u{2066}-\u{2069}\u{25A0}-\u{25FF}]/gu;
function frac(a,b){a=+a;b=+b;if(a>999999||b>999999||b==0)return a+" عَلَى "+b;return numWords(a)+" عَلَى "+numWords(b)}
function dec(i,f){var ip=numWords(i);var fp=(f.length>3||f[0]=="0")?f.split("").map(function(d){return ONES[+d]}).join(" "):numWords(+f);return ip+" فَاصِلَة "+fp}
/* تطبيع النطق للرموز والأرقام (يعمل على النصّ بعد اختيار المشكَّل/العادي) */
function fix(s){s=String(s==null?"":s);
 s=s.replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-0x660)}).replace(/[۰-۹]/g,function(d){return String(d.charCodeAt(0)-0x6F0)});
 s=s.replace(EMO," ").replace(/ـ/g,"").replace(/ /g," ");
 s=s.replace(/(\d)٫(?=\d)/g,"$1.");                                  /* فاصلة عشرية ٫ */
 var pr;do{pr=s;s=s.replace(/(\d)[,٬](\d{3})(?!\d)/g,"$1$2")}while(s!=pr);  /* فاصل الآلاف */
 s=s.replace(/(\d),(?=\d)/g,"$1.");
 s=s.replace(/[¼½¾⅓⅔⅕⅖⅗⅘⅙⅛⅜⅝⅞]/g,function(c){return " "+VULG[c]+" "});
 s=s.replace(/(\d+)\s+(\d+)\s*[\/⁄∕]\s*(\d+)/g,function(m,w,a,b){return w+" وَ"+frac(a,b)});
 s=s.replace(/(\d+)\s*[\/⁄∕]\s*(\d+)/g,function(m,a,b){return " "+frac(a,b)+" "});
 s=s.replace(/(\d+)\.(\d+)/g,function(m,i,f){return " "+dec(i,f)+" "});
 s=s.replace(/(\d)\s*[%٪]/g,"$1 بِالْمِئَة").replace(/[%٪]/g," بِالْمِئَة ");
 s=s.replace(/(\d)\s*:\s*(?=\d)/g,"$1 إِلَى ");                             /* نسبة ٣ : ٤ */
 /* وحدات */
 s=s.replace(/م\s*\/\s*ث\s*[²2]/g,"مِتْر لِكُلِّ ثَانِيَةٍ مُرَبَّعَة").replace(/(^|[^ء-ي])م\s*\/\s*ث(?![ء-ي])/g,"$1مِتْر فِي الثَّانِيَة").replace(/(^|[^ء-ي])كم\s*\/\s*س(?![ء-ي])/g,"$1كِيلُومِتْر فِي السَّاعَة");
 s=s.replace(/(^|[^ء-ي])(كم|سم|مم|دسم|م)\s*([²³])/g,function(m,p,u,e){return p+UN[u]+(e=="²"?" مُرَبَّع":" مُكَعَّب")});
 s=s.replace(/(\d)\s*(كم|سم|مم|م|كغ|غ|مل|ث)(?![ء-يً-ٟ])/g,function(m,d,u){var n={"كم":"كِيلُومِتْر","سم":"سَنْتِيمِتْر","مم":"مِلِّيمِتْر","م":"مِتْر","كغ":"كِيلُوغْرَام","غ":"غْرَام","مل":"مِلِلِتْر","ث":"ثَانِيَة"}[u];return d+" "+n});
 s=s.replace(/(\d)\s*°\s*(?:[Cc]|م|س)?/g,function(m){return /[Ccمس]$/.test(m.trim())?m.replace(/°.*$/,"")+" دَرَجَةً مِئَوِيَّة":m.replace(/°.*$/,"")+" دَرَجَة"}).replace(/°/g," دَرَجَة ");
 /* أسّ */
 if(lite())s=s.replace(/⁻([⁰¹²³⁴-⁹]+)/g,function(m,d){return " أُسّ سَالِب "+d.split("").map(function(c){return SUP[c]||c}).join("")+" "});
 s=s.replace(/([⁰¹²³⁴-⁹]+)/g,function(m){return " أُسّ "+m.split("").map(function(c){return SUP[c]||c}).join("")+" "});
 s=s.replace(/\^\s*\(?\s*(−|-)?\s*(\d+)\s*\)?/g,function(m,n,d){return " أُسّ "+(n?"سَالِب ":"")+d+" "});
 /* جذور وثوابت */
 s=s.replace(/√/g," الجَذْرُ التَّرْبِيعِيُّ لِلْعَدَد ").replace(/∛/g," الجَذْرُ التَّكْعِيبِيُّ لِلْعَدَد ").replace(/π/g," بَاي ");
 /* مقارنات وتساوٍ */
 s=s.replace(/≤|⩽/g," أَصْغَرُ مِنْ أَوْ يُسَاوِي ").replace(/≥|⩾/g," أَكْبَرُ مِنْ أَوْ يُسَاوِي ").replace(/≠/g," لَا يُسَاوِي ").replace(/≈/g," يُقَارِب ");
 s=s.replace(/</g," أَصْغَرُ مِنْ ").replace(/>/g," أَكْبَرُ مِنْ ").replace(/=/g," يُسَاوِي ");
 /* عمليات: القاسم والضرب */
 s=s.replace(/[×✕✖⨯·∙*]/g," فِي ").replace(/(\d)\s*[xX]\s*(?=\d)/g,"$1 فِي ").replace(/÷|∶/g," مَقْسُومٌ عَلَى ");
 s=s.replace(/\+/g," زَائِد ");
 /* ناقص / سالب / إلى */
 s=s.replace(/(\d)\s*[–]\s*(?=\d)/g,"$1 إِلَى ");
 s=s.replace(/(\d)-(?=\d)/g,"$1 إِلَى ");
 s=s.replace(/([\d)ء-ي])\s*[−−]\s*/g,"$1 نَاقِص ").replace(/(^|[\s=(،:])[−−]\s*(?=\d)/g,"$1 سَالِب ");
 s=s.replace(/([\d)ء-ي])\s+[-–]\s+(?=[\d(ء-ي])/g,"$1 نَاقِص ").replace(/(^|[\s=(،:])-(?=\d)/g,"$1 سَالِب ").replace(/^\s*[-•]\s+/,"");
 s=s.replace(/[−−]/g," نَاقِص ");
 s=s.replace(/[—–]/g," ، ").replace(/→|⟶|➜|⇒/g," ثُمَّ ").replace(/↔|↔/g," وَالْعَكْس ");
 /* فراغات الأسئلة */
 s=s.replace(/_{2,}|▁+|\.{4,}|(?:\.\s){3,}\.?/g," فَرَاغ ").replace(/…|\.{3}/g," ، ");
 s=s.replace(/\u0001/g," فَرَاغ ");
 if(lite())s=s.replace(/(\d|(?:^|[^ء-ي])[أبجدهسصعلمنقطك])\s*[\/⁄]\s*(?=\d|[أبجدهسصعلمنقطك](?![ء-ي]))/g,"$1 عَلَى ");   /* أ/ب ، ٣/ب ← «على» لا «أو» */
 s=s.replace(/\s*\/\s*/g," أَوْ ");
 /* حروف مفردة: أ ب ج / س + ٣ */
 if(lite())s=latin(symbols(s));
 s=letters(s);
 s=s.replace(/[()\[\]{}«»"“”‘’'`#|\\~^_]/g," ").replace(/\s*=>\s*/g," ").replace(/\*/g," ");
 return s.replace(/\s+([،؛؟!.,:])/g,"$1").replace(/\s+/g," ").trim()}
/* لاتينية (الصفوف ٧–٩: رموز العناصر والصيغ وsin/cos وx وy…): تُهجّأ أسماء الحروف بالعربية؛ والرموز السفلية ₂ أرقام */
var LAT={a:"إِيه",b:"بِي",c:"سِي",d:"دِي",e:"إِي",f:"إِف",g:"جِي",h:"إِتْش",i:"آي",j:"جَيْ",k:"كَيْ",l:"إِل",m:"إِم",n:"إِن",o:"أَوْ",p:"بِي",q:"كِيُو",r:"آر",s:"إِس",t:"تِي",u:"يُو",v:"فِي",w:"دَبْلِيُو",x:"إِكْس",y:"وَايْ",z:"زِيد"};
var LW={sin:"جَا",cos:"جَتَا",tan:"ظَا",Shift:"شِفْت"};
function latin(s){s=s.replace(/[₀-₉]/g,function(d){return " "+(d.charCodeAt(0)-0x2080)+" "});
 return s.replace(/[A-Za-z]+/g,function(w){if(LW[w])return " "+LW[w]+" ";if(w.length>3&&w!=w.toUpperCase())return w;return " "+w.toLowerCase().split("").map(function(c){return LAT[c]}).join(" ")+" "})}
/* رموز المجموعات والإحصاء والهندسة (الصفوف ٧–٩) */
var SYM={"∩":"تَقَاطُع","∪":"اتِّحَاد","∈":"تَنْتَمِي إِلَى","∉":"لَا تَنْتَمِي إِلَى","⊂":"مَجْمُوعَةٌ جُزْئِيَّةٌ مِنْ","⊆":"مَجْمُوعَةٌ جُزْئِيَّةٌ مِنْ","⊈":"لَيْسَتْ مَجْمُوعَةً جُزْئِيَّةً مِنْ","⊇":"مَجْمُوعَةٌ شَامِلَةٌ لِـ","Ø":"المَجْمُوعَةُ الخَالِيَة","∅":"المَجْمُوعَةُ الخَالِيَة","∞":"مَا لَا نِهَايَة","∠":"الزَّاوِيَة","Σ":"مَجْمُوع","Δ":"دَلْتَا","Ω":"أُومِيغَا","σ":"سِيغْمَا","ρ":"رُو","±":"زَائِد أَوْ نَاقِص","∼":"يُشَابِه","∘":"تَرْكِيب","⟹":"وَمِنْهَا","⃞":"فَرَاغ","⊥":"عَمُودِيٌّ عَلَى","∥":"يُوَازِي","△":"المُثَلَّث","∴":"إِذَنْ","≅":"يُطَابِق","⁺":"مُوجَب","⁻":"سَالِب","′":"شَرْطَة","ⁿ":"أُسّ إِن","ₙ":"إِن","₋":"نَاقِص"};
function symbols(s){return s.replace(/[\u0304\u0305\u1D2C]/g,"").replace(/[∩∪∈∉⊂⊆⊈⊇Ø∅∞∠ΣΔΩσρ±∼∘⟹⃞⊥∥△∴≅⁺⁻′ⁿₙ₋]/g,function(c){return " "+SYM[c]+" "})}
var OPW=/^(?:يُسَاوِي|زَائِد|نَاقِص|فِي|أَصْغَرُ|أَكْبَرُ|مِنْ|مَقْسُومٌ|عَلَى|لَا|يُقَارِب|إِلَى|سَالِب|أُسّ|أَوْ)$/;
function letters(s){
 s=s.replace(/ع\s*\.\s*م\s*\.\s*أ/g," الْعَامِلُ الْمُشْتَرَكُ الْأَكْبَر ").replace(/م\s*\.\s*م\s*\.\s*أ/g," الْمُضَاعَفُ الْمُشْتَرَكُ الْأَصْغَر ");
 s=s.replace(/(^|[^\u0621-\u064A\u064B-\u065F])نق(?![\u0621-\u064A\u064B-\u065F])/g,"$1 نِصْف الْقُطْر ");
 return s.replace(/(^|[^\u0621-\u064A\u064B-\u065F])([أبجدهسصعلمنقطك])(?![\u0621-\u064A\u064B-\u065F])/g,function(m,p,c){return p+" "+LET[c]+" "})}
/* ======================= تقطيع إلى مقاطع ≤٢٠٠ حرف ======================= */
function chunk(text,max){max=max||200;text=String(text).replace(/\s+/g," ").trim();if(!text)return [];var out=[],sents=text.split(/(?<=[.!؟?؛:\n])\s+/);
 function push(s){s=s.trim();if(s)out.push(s)}
 function longSplit(s){if(s.length<=max)return push(s);var parts=s.split(/(?<=[،,])\s+/),cur="";
  parts.forEach(function(p){if(p.length>max){if(cur){push(cur);cur=""}var ws=p.split(" "),c2="";ws.forEach(function(w){if(c2&&(c2+" "+w).length>max){push(c2);c2=w}else c2=c2?c2+" "+w:w});if(c2)cur=c2;return}
   if(cur&&(cur+" "+p).length>max){push(cur);cur=p}else cur=cur?cur+" "+p:p});if(cur)push(cur)}
 var cur="";sents.forEach(function(s){if(s.length>max){if(cur){push(cur);cur=""}longSplit(s);return}
  if(cur&&(cur+" "+s).length>max){push(cur);cur=s}else cur=cur?cur+" "+s:s});if(cur)push(cur);return out}
/* ======================= خريطة النصوص المشكَّلة ======================= */
var MAP=null,KEYS=null,WIX=null,cacheL={};
function stripP(w){return w.replace(/[.,،؛:：؟?!"“”«»()\[\]]/g,"")}
function prepMap(){if(MAP)return;MAP={};var src=G.TTSMAP;if(src){if(Array.isArray(src))src.forEach(function(v){if(typeof v=="string")MAP[norm(v)]=v;else if(v&&v.length==2)MAP[v[0]]=v[1]});else Object.keys(src).forEach(function(k){MAP[norm(k)]=src[k]})}}
function buildIx(){if(WIX)return;prepMap();WIX={};KEYS=Object.keys(MAP);KEYS.forEach(function(k,ei){var kw=k.split(" "),vw=String(MAP[k]).trim().split(/\s+/);if(kw.length!=vw.length)return;kw.forEach(function(w,j){var sw=stripP(w);if(!sw)return;(WIX[sw]||(WIX[sw]=[])).push([ei,j])})})}
/* نتيجة {v:المشكَّل|null,how:"exact"|"slice"|null} */
var STATIC={"أجب عن كل سؤال في ذهنك أو على ورقة، وعلّم ما أجبت عنه:":"أَجِبْ عَنْ كُلِّ سُؤَالٍ فِي ذِهْنِكَ أَوْ عَلَى وَرَقَةٍ، وَعَلِّمْ مَا أَجَبْتَ عَنْهُ:","طابِق كلّ كلمةٍ بمعناها":"طَابِقْ كُلَّ كَلِمَةٍ بِمَعْنَاهَا"};
Object.keys(STATIC).forEach(function(k){STATIC[norm(k)]=STATIC[k]});
function lookup(text){var q=norm(text);if(!q)return {v:null,how:null};if(cacheL[q])return cacheL[q];prepMap();var r;
 if(MAP[q])r={v:MAP[q],how:"exact"};
 else if(STATIC[q])r={v:STATIC[q],how:"exact"};
 else{buildIx();var qw=q.split(" ").map(stripP).filter(Boolean),found=[];
  if(qw.length&&WIX[qw[0]]){var cands=WIX[qw[0]];for(var c=0;c<cands.length&&found.length<6;c++){var e=cands[c][0],j=cands[c][1],kw=KEYS[e].split(" "),ok=true;if(j+qw.length>kw.length)continue;for(var t=1;t<qw.length;t++)if(stripP(kw[j+t])!=qw[t]){ok=false;break}
    if(ok){var vw=String(MAP[KEYS[e]]).trim().split(/\s+/);found.push(vw.slice(j,j+qw.length).join(" "))}}}
  if(found.length&&(qw.length>1||found.every(function(x){return x==found[0]})))r={v:found[0],how:"slice"};else r={v:null,how:null}}
 cacheL[q]=r;return r}
function spokenOf(t){if(t&&t.r!=null)return fix(t.r);var l=lookup(t);return fix(l.v!=null?l.v:t)}
function joinParts(ps){var o="";ps.forEach(function(p,i){var t=spokenOf(p);if(!t)return;o+=(o?(ps[i-1]&&ps[i-1].r!=null?" ":" ، "):"")+t});return o}
function spokenSeg(seg){if(seg.whole){var l=lookup(seg.whole);if(l.v!=null){var v=fix(seg.blank!=null?blankOut(l.v,seg.blank):l.v);return v}}
 return joinParts(seg.parts)}
function blankOut(v,i){var w=String(v).split(/\s+/);if(i>=0&&i<w.length)w[i]="فَرَاغ";return w.join(" ")}
var mapState=0,mapCbs=[];
function loadMap(cb){if(G.TTSMAP||mapState==2||typeof document=="undefined")return cb();if(mapState==1){mapCbs.push(cb);return}mapState=1;mapCbs.push(cb);
 var done=function(){if(mapState==2)return;mapState=2;MAP=null;WIX=null;cacheL={};var q=mapCbs.splice(0);q.forEach(function(f){try{f()}catch(e){}})};
 try{var s=document.createElement("script");s.src="tts-map.js";s.onload=done;s.onerror=done;document.head.appendChild(s);setTimeout(done,4500)}catch(e){done()}}
/* ======================= الصوت العربي ======================= */
var voice=null,state="wait",t0=0,pollT=0,waiters=[],blind=false;
function vscore(v){var l=String(v.lang||"").replace(/_/g,"-").toLowerCase();if(l.indexOf("ar")!=0||(l.length>2&&l[2]!="-"))return -1;var s=l=="ar-sa"?3:l=="ar-eg"?2:1;if(v.localService)s+=1.5;return s}
function bestOf(vs){var b=null,bs=-1;(vs||[]).forEach(function(v){var s=vscore(v);if(s>bs){bs=s;b=v}});return b}
function setState(s){if(state==s)return;state=s;try{document.documentElement.classList.toggle("tts-none",s=="none")}catch(e){}if(s!="wait"){var w=waiters.splice(0);w.forEach(function(f){try{f(s=="ok")}catch(e){}})}}
function scan(){var vs=[];try{vs=speechSynthesis.getVoices()||[]}catch(e){}var b=bestOf(vs);if(b){voice=b;setState("ok");return true}return false}
function init(){if(typeof speechSynthesis=="undefined"||typeof SpeechSynthesisUtterance=="undefined"){setState("none");return}
 t0=Date.now();if(scan())return;try{speechSynthesis.addEventListener("voiceschanged",scan)}catch(e){try{speechSynthesis.onvoiceschanged=scan}catch(x){}}
 pollT=setInterval(function(){if(scan()){clearInterval(pollT);return}if(Date.now()-t0>2200){clearInterval(pollT);blind=true;setState("ok")}},250)}
function whenReady(f){if(state=="wait")waiters.push(f);else f(state=="ok")}
/* ======================= سرعة القراءة ======================= */
function slow(){return ls(KR)=="slow"}
function rate(){return slow()?0.65:0.85}
function auto(){return ls(KA)=="1"}
/* ======================= محرّك التشغيل ======================= */
var run=0,itok=0,cur=null,wd=0,gap=0;
function cancelNow(){try{speechSynthesis.cancel()}catch(e){}}
function failBlind(){if(!blind)return;blind=false;itok++;try{cancelNow()}catch(e){}try{endRun(true)}catch(e){}setState("none");noVoice()}
function say(text,cb,tok){var u,started=false;try{u=new SpeechSynthesisUtterance(text)}catch(e){return cb()}
 u.lang=voice&&voice.lang?String(voice.lang).replace(/_/g,"-"):"ar-SA";if(voice)u.voice=voice;u.rate=rate();u.pitch=1;u.volume=1;var fin=false;
 function f(){if(fin)return;fin=true;clearTimeout(wd);if(tok!=itok)return;cb()}
 u.onstart=function(){started=true};u.onend=f;u.onerror=function(e){if(blind&&!started&&e&&/language|synthesis|invalid|not-allowed|unavailable/i.test(String(e.error||""))){failBlind();return}f()};if(blind)setTimeout(function(){if(blind&&!started&&tok==itok&&!fin)failBlind()},3500);clearTimeout(wd);wd=setTimeout(function(){if(tok!=itok||fin)return;cancelNow();f()},4000+text.length*(slow()?260:190));
 try{speechSynthesis.speak(u)}catch(e){f()}}
function paint(btn,on){if(!btn)return;btn.classList.toggle("on",!!on);if(btn.dataset.tts=="all"){btn.textContent=on?"⏹ إيقاف":"🔊 اسمع"}else if(btn.classList.contains("tts1"))btn.textContent=on?"⏹":"🔊";var row=btn.parentNode;if(row&&row.classList&&row.classList.contains("ttsrow")){var sk=row.querySelector(".tts-skip");if(sk)sk.hidden=!on}}
function hl(el,on){if(!el)return;el.classList.toggle("ttsh",!!on);if(on){try{var r=el.getBoundingClientRect(),h=innerHeight;if(r.top<70||r.bottom>h-90)el.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}}}
function endRun(manual){var c=cur;cur=null;clearTimeout(wd);clearTimeout(gap);if(!c)return;hl(c.el,false);paint(c.btn,false);var cards=document.querySelectorAll?document.querySelectorAll(".dc"):[];[].forEach.call(cards,function(d){if(d.__ttsHold){d.__ttsHold=false;if(d.__rv)try{d.__rv.plan()}catch(e){}}});if(c.done)try{c.done(manual)}catch(e){}}
function stop(){run++;itok++;cancelNow();endRun(true)}
function skip(){if(!cur)return;itok++;cancelNow();var c=cur;hl(c.el,false);c.adv()}
/* items: [{el,parts|whole,unit,gate,card}] */
function play(items,o){o=o||{};stop();if(!items.length)return;var my=++run;cur={btn:o.btn,el:null,done:o.done,adv:null};if(o.card){o.card.__ttsHold=true}paint(o.btn,true);
 var uns=o.unlock;
 function next(i){if(my!=run)return;if(cur&&cur.el){hl(cur.el,false);cur.el=null}if(i>=items.length){return endRun(false)}
  var it=items[i];if(it.unit&&it.card&&it.card.__rv)try{it.card.__rv.to(it.unit)}catch(e){}
  var text=spokenSeg(it);if(!text){return next(i+1)}
  cur.el=it.el;hl(it.el,true);if(o.onItem)try{o.onItem(it,i)}catch(e){}
  var tok=++itok,cs=chunk(text),k=0;
  var after=function(){if(my!=run)return;if(it.gate){hl(it.el,false);if(o.onGate)o.onGate(it,i);return endRun(false)}clearTimeout(gap);gap=setTimeout(function(){next(i+1)},o.gap!=null?o.gap:260)};
  cur.adv=function(){next(i+1)};
  (function step(){if(my!=run||tok!=itok)return;if(k>=cs.length)return after();var c=cs[k++];say(c,step,tok)})()}
 setTimeout(function(){if(my==run)next(o.from||0)},90)}
/* ======================= بناء المقاطع من البطاقة ======================= */
var ORD=["الأَوَّل","الثَّانِي","الثَّالِث","الرَّابِع","الخَامِس","السَّادِس"];
function txt(el,ex){var c=el.cloneNode(true);[].forEach.call(c.querySelectorAll(".tts1,.ttsrow,small,.kxm,.rvn,.pkf,.ck-f,.ck-h,.gfb,.fxcv,.bnk"+(ex?","+ex:"")),function(x){x.remove()});
 [].forEach.call(c.querySelectorAll(lite()?".cl:not(.rv),.blk:not(.rvd)":".cl,.blk:not(.rvd)"),function(b){b.replaceWith("\u0001")});return c.textContent.replace(EMO,"").replace(/\s+/g," ").trim()}
function splitParts(t){var out=[];t.split("\u0001").forEach(function(x,i,a){x=x.trim();if(x)out.push(x);if(i<a.length-1)out.push({r:"فَرَاغ"})});return out}
function optSegs(qEl,opts,qText){var out=[];if(qEl)out.push({el:qEl,parts:[qText!=null?qText:txt(qEl)]});opts.forEach(function(o,i){out.push({el:o,parts:[{r:"الخِيَارُ "+(ORD[i]||"")+":"},txt(o)]})});return out}
function segOf(u){var s=[],c=u.classList;
 if(c.contains("lv")||c.contains("sec")||c.contains("card")||c.contains("empty")||c.contains("gm"))return s;
 if(c.contains("ttsrow")||c.contains("rvn")||c.contains("pfig")||c.contains("kxm")||c.contains("ipb")||c.contains("ipt"))return s;
 if(c.contains("chk")){optSegs(u.querySelector(".ck-q"),[].slice.call(u.querySelectorAll(".ck-o"))).forEach(function(x){x.gate=0;s.push(x)});if(s.length){s[s.length-1].gate=1}return s}
 if(c.contains("pk")){var q=u.querySelector(".qh");s=optSegs(q,[].slice.call(u.querySelectorAll(".pkb")),txt(q));s.push({el:null,parts:[{r:"اُضْغَطْ عَلَى كُلِّ الْإِجَابَاتِ الصَّحِيحَة"}]});s[s.length-1].gate=1;return s}
 if(c.contains("od")){var q2=u.querySelector(".qh");s=[{el:q2,parts:[txt(q2)]}];[].forEach.call(u.querySelectorAll(".odb"),function(b){s.push({el:b,parts:[txt(b)]})});s.push({el:null,parts:[{r:"رَتِّبِ الْخُطُوَاتِ بِالضَّغْط"}]});s[s.length-1].gate=1;return s}
 if(c.contains("mt")){var q3=u.querySelector(".qh");s=[{el:q3,parts:[txt(q3)]}];[].forEach.call(u.querySelectorAll(".mtl .mtb"),function(b){s.push({el:b,parts:[txt(b)]})});s[s.length-1].gate=1;return s}
 if(c.contains("fcs")){[].forEach.call(u.querySelectorAll(".fc"),function(b){s.push(fcSeg(b))});return s}
 if(c.contains("fc")){return [fcSeg(u)]}
 if(c.contains("tbw")){[].forEach.call(u.querySelectorAll("tr"),function(r){var cells=[].map.call(r.children,function(x){return lite()&&x.classList.contains("mk")&&!x.classList.contains("rv")?{r:"فَرَاغ"}:txt(x)}).filter(function(x){return x&&(x.r!=null||x)});if(cells.length)s.push({el:r,parts:cells})});return s}
 if(c.contains("nt")){var b2=u.querySelector(".bd2");return [{el:u,parts:[txt(b2||u)]}]}
 if(c.contains("ex2")){var h=u.querySelector(".hd2"),b=u.querySelector(".bd2");var qq=h?txt(h):"";var aa="";if(b){var bb=b.cloneNode(true);var bq=bb.querySelector("b");if(bq){bq.remove();aa=bb.textContent.replace(/\s+/g," ").trim()}}
  var o=[];if(qq)o.push(qq);if(aa){o.push({r:"الحَلّ:"});o.push(aa)}return [{el:u,parts:o}]}
 if(c.contains("rq")){return [{el:u,parts:[txt(u).replace(/^✓\s*/,"")]}]}
 if(c.contains("cz")||c.contains("ip")||u.tagName=="P"){var tt=txt(u),ps=splitParts(tt),sg={el:u,parts:ps};
  if(tt.indexOf("\u0001")>=0){var ans=u.dataset.a||(u.querySelector(".cl")&&u.querySelector(".cl").dataset.w)||"";if(ans){var ws=tt.split(" "),bi=-1;ws.forEach(function(w,i){if(w.indexOf("\u0001")>=0)bi=i});if(bi>=0){ws[bi]=ws[bi].replace("\u0001",ans);sg.whole=ws.join(" ");sg.blank=bi}}}
  return ps.length?[sg]:[]}
 var t=txt(u);return t?[{el:u,parts:[t]}]:[]}
function fcSeg(b){var f=b.querySelector(".ff b"),m=b.querySelector(".fb"),a=f?txt(f):"",d=m?txt(m):"";return {el:b,parts:[a,d],whole:a&&d?a+": "+d:null}}
function collect(card){var kids=[].slice.call(card.children),st=0,out=[];kids.forEach(function(e,i){if(e.classList.contains("ipt"))st=i+1});
 if(!card.dataset.k){st=0;kids.forEach(function(e,i){if(e.tagName=="H3")st=i+1})}
 kids.slice(st).forEach(function(u){segOf(u).forEach(function(s){s.unit=u;s.card=card;out.push(s)})});return out}
/* ======================= واجهة ======================= */
function unlock(){try{if(/iP(hone|ad|od)|Mac/.test(navigator.platform||navigator.userAgent||"")){var u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}}catch(e){}}
function toast(msg,ms){try{var o=document.querySelector(".ttsmsg");if(o)o.remove();var d=document.createElement("div");d.className="ttsmsg";d.setAttribute("role","alert");d.innerHTML='<span></span><button type="button" aria-label="إغلاق">✓ حسناً</button>';d.firstChild.textContent=msg;document.body.appendChild(d);d.lastChild.onclick=function(){d.remove()};setTimeout(function(){if(d.parentNode)d.remove()},ms||14000)}catch(e){}}
var NOVOICE="جهازك لا يحوي صوتاً عربياً للقراءة.\nعلى أندرويد: الإعدادات ← اللغة ← تحويل النص إلى كلام ← نزّل العربية.\nوعلى الآيفون: الإعدادات ← إمكانية الوصول ← المحتوى المنطوق ← الأصوات ← العربية.";
function noVoice(){toast(NOVOICE,16000);if(ls(KM)!="1"){ls(KM,"1")}try{document.documentElement.classList.add("tts-hide")}catch(e){}}
function guard(fn,btn){unlock();whenReady(function(ok){if(!ok){return noVoice()}loadMap(function(){fn()})})}
function readAll(card,btn){if(cur&&cur.btn===btn){return stop()}
 guard(function(){var items=collect(card),from=0;if(card.__ttsPos!=null){var pos=card.__ttsPos;card.__ttsPos=null;if(pos>0&&pos<items.length)from=pos}
  play(items,{btn:btn,card:card,from:from,onGate:function(it,i){card.__ttsPos=i+1},done:function(manual){}})},btn)}
function readMini(btn,items){if(cur&&cur.btn===btn){return stop()}guard(function(){play(items,{btn:btn,gap:200})},btn)}
function mk(cls,txt2,aria){var b=document.createElement("button");b.type="button";b.className=cls;b.textContent=txt2;if(aria)b.setAttribute("aria-label",aria);return b}
function addRow(card){if(card.querySelector(".ttsrow"))return;var row=document.createElement("div");row.className="ttsrow";
 var main=mk("ttsb ttsmain","🔊 اسمع");main.dataset.tts="all";main.onclick=function(e){e.stopPropagation();readAll(card,main)};
 var sk=mk("ttsb sec tts-skip","⏭ التالي","تخطّي الفقرة");sk.hidden=true;sk.onclick=function(e){e.stopPropagation();skip()};
 var sp=mk("ttsb sec tts-sec",slow()?"🐢 بطيء":"🚶 عادي","سرعة القراءة");sp.onclick=function(e){e.stopPropagation();ls(KR,slow()?"normal":"slow");[].forEach.call(document.querySelectorAll(".tts-sec"),function(x){x.textContent=slow()?"🐢 بطيء":"🚶 عادي"});if(cur&&cur.btn===main){/* تُطبَّق على الفقرة التالية */}};
 row.appendChild(main);row.appendChild(sk);row.appendChild(sp);var h=card.querySelector("h3");if(h&&h.nextSibling)card.insertBefore(row,h.nextSibling);else card.appendChild(row);return row}
function addMini(host,before,getItems){if(!host||host.querySelector(":scope > .tts1"))return;var b=mk("tts1","🔊","اسمع");b.dataset.tts="1";b.onpointerdown=function(e){e.stopPropagation()};b.onclick=function(e){e.stopPropagation();e.preventDefault();readMini(b,getItems())};
 if(before)host.insertBefore(b,host.firstChild);else host.appendChild(b);return b}
function gameItems(host){var q=host.querySelector(".gq"),tfq=host.querySelector(".tfq");
 if(q)return optSegs(q,[].slice.call(host.querySelectorAll(".gmo")));
 if(tfq){var a=host.querySelector(".tfa");return [{el:tfq,parts:[txt(tfq)]},{el:a,parts:[{r:"الجَوَابُ المُقْتَرَح:"},txt(a)]},{el:null,parts:[{r:"هَلْ هَذَا الجَوَابُ صَحِيح؟"}]}]}
 return []}
function decGame(host){var q=host.querySelector(".gq,.tfq");if(q)addMini(q,true,function(){return gameItems(host)})}
function decorate(deck,ls_){stop();var card=deck.querySelector(".dc");if(!card)return;
 if(state=="none"&&ls(KM)=="1")document.documentElement.classList.add("tts-hide");
 try{document.documentElement.classList.toggle("tts-lite",lite())}catch(e){}
 if(card.dataset.k||card.querySelector(".rq"))addRow(card);
 [].forEach.call(card.querySelectorAll(".chk"),function(c){addMini(c.querySelector(".ck-q"),true,function(){return optSegs(c.querySelector(".ck-q"),[].slice.call(c.querySelectorAll(".ck-o")))})});
 if(!lite())[].forEach.call(card.querySelectorAll(".fc"),function(f){var ff=f.querySelector(".ff");if(!ff||ff.querySelector(".tts1"))return;var b=document.createElement("span");b.className="tts1 tts1s";b.setAttribute("role","button");b.setAttribute("aria-label","اسمع");b.textContent="🔊";b.dataset.tts="1";b.onpointerdown=function(e){e.stopPropagation()};b.onclick=function(e){e.stopPropagation();e.preventDefault();readMini(b,[fcSeg(f)])};ff.appendChild(b)});
 var gm=lite()?null:card.querySelector(".gm");if(gm){decGame(gm);try{new MutationObserver(function(){decGame(gm)}).observe(gm,{childList:true})}catch(e){}}
 if(card.dataset.k&&auto()&&state!="none"){whenReady(function(ok){if(ok&&deck.contains(card))loadMap(function(){if(!deck.contains(card))return;var b=card.querySelector(".ttsmain");if(b&&!cur)readAll(card,b)})})}}
/* شاشة الاختبار (الصفوف ٧–٩): 🔊 بجانب السؤال يقرأ السؤال ثم الخيارات مرقّمة؛ والقراءة التلقائية (🎧) تقرؤه عند ظهوره */
function quizDecor(q,getOps){if(!q)return;stop();try{document.documentElement.classList.toggle("tts-lite",lite())}catch(e){}
 if(state=="none"&&ls(KM)=="1")document.documentElement.classList.add("tts-hide");
 var items=function(){return optSegs(q,getOps())},b=addMini(q,true,items);
 if(b&&auto()&&state!="none")whenReady(function(ok){if(ok&&document.contains(q))loadMap(function(){if(document.contains(q)&&!cur)readMini(b,items())})})}
function autoTgl(b){var on=!auto();ls(KA,on?"1":"0");[].forEach.call(document.querySelectorAll(".ttsa"),function(x){x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false")});toast(on?"القراءة التلقائية: مفعّلة. ستُقرأ كل بطاقة وحدها.":"القراءة التلقائية: متوقّفة.",2600);if(!on)stop()}
function autoBtn(){if(typeof speechSynthesis=="undefined")return "";return '<button type="button" class="ib ttsa'+(auto()?" on":"")+'" aria-pressed="'+(auto()?"true":"false")+'" aria-label="قراءة تلقائية لكل بطاقة" onclick="TTS.autoTgl(this)">🎧</button>'}
/* ======================= أنماط ======================= */
var css='.ttsrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0 10px}'
+'.ttsb{border:0;border-radius:99px;background:var(--g);color:#fff;font-weight:700;font-size:1.12rem;padding:11px 24px;min-height:48px;box-shadow:0 4px 0 #007a3d;cursor:pointer}.ttsb.on{background:#c62828;box-shadow:0 4px 0 #8e1b1b}'
+'.ttsb.sec{background:#fff;color:#0a5230;border:2px solid var(--y);box-shadow:none;font-size:.98rem;padding:6px 14px;min-height:44px}.ttsb[hidden]{display:none}'
+'.tts1{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;border:2px solid var(--y);background:#fffdf0;color:#0a5230;font-size:1.05rem;margin-inline-end:8px;vertical-align:middle;cursor:pointer;padding:0;line-height:1}.tts1.on{background:#fde9e9;border-color:#c62828}'
+'.tts1s{width:34px;height:34px;margin:0 8px 0 0;font-size:.95rem}'
+'.ttsh{background:#fff1b8!important;box-shadow:0 0 0 5px #fff1b8!important;border-radius:10px;transition:background .2s}'
+'.ttsa{position:relative}.ttsa:not(.on){opacity:.55}.ttsa.on{background:var(--y);opacity:1}'
+'.ttsmsg{position:fixed;inset-inline:12px;bottom:calc(86px + env(safe-area-inset-bottom));max-width:480px;margin:0 auto;z-index:90;background:#fffdf0;border:3px solid var(--y);border-radius:20px;padding:12px 14px;box-shadow:0 8px 22px rgba(0,0,0,.28);font-size:1.08rem;line-height:1.8;color:#073d22;white-space:pre-line}.ttsmsg button{display:block;margin:8px auto 0;border:0;border-radius:99px;background:var(--g);color:#fff;font-weight:700;font-size:1rem;padding:9px 24px}'
+'html.tts-none .tts1,html.tts-none .ttsa,html.tts-none .tts-sec,html.tts-none .tts-skip{display:none}html.tts-none.tts-hide .ttsrow{display:none}html.tts-none .ttsmain{background:#9aa79f;box-shadow:0 4px 0 #78857d}'
+'html.tts-lite .ttsrow{margin:2px 0 8px;gap:6px}html.tts-lite .ttsb{font-size:.95rem;padding:6px 16px;min-height:42px;box-shadow:none}html.tts-lite .ttsb.sec{font-size:.88rem;padding:4px 12px;min-height:38px}html.tts-lite .tts1{width:34px;height:34px;font-size:.95rem}'
+'@media(prefers-reduced-motion:reduce){.ttsh{transition:none}}';
try{if(typeof document!="undefined"){var st=document.createElement("style");st.textContent=css;document.head.appendChild(st)}}catch(e){}
function vis(){try{if(document.hidden)stop()}catch(e){}}
try{if(typeof window!="undefined"){addEventListener("pagehide",stop);addEventListener("hashchange",stop);addEventListener("beforeunload",stop);document.addEventListener("visibilitychange",vis)}}catch(e){}
init();
var API={fix:fix,norm:norm,numWords:numWords,chunk:chunk,lookup:lookup,collect:collect,spokenSeg:spokenSeg,decorate:decorate,quizDecor:quizDecor,optSegs:optSegs,txt:txt,stop:stop,skip:skip,play:play,autoTgl:autoTgl,autoBtn:autoBtn,state:function(){return state},voice:function(){return voice},pick:bestOf,vscore:vscore,rate:rate,loadMap:loadMap,reset:function(){MAP=null;WIX=null;cacheL={}}};
G.TTS=API;
if(typeof module!="undefined"&&module.exports)module.exports=API;
})();
