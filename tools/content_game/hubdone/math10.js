/* قفل الأنشطة (الرياضيات 10): يُنجَز الدرس حين يُتمّ الطالب 75% على الأقلّ من متطلبات نشاطه (req) كما تحسبها prog() في التطبيق (مفتاح التقدّم L[id].key في localStorage: done/flags). عنوانٌ مجهول يُعدّ منجزاً كي لا يعلق الطالب. */
window.HUB_DONE=function(title){
  try{
    var M={"الانسحاب والانعكاس":["transform-activity-v1",["p1","c1","p2","c2","e2","p3","c3","e3","c4","q4a","q4b","g"]],
"إشارة الاقتران":["sign-activity-v1",["p1","c1","e1","c2","e2","p3","c3","q3a","q3b","q4a","q4b","g"]],
"الاقترانات متعدّدة القاعدة":["piecewise-activity-v1",["p1","c1","e1","c2","e2","q3a","q3b","q3c","g"]],
"اقتران القيمة المطلقة":["abs-activity-v1",["p1","c1","e1","p2","c2","e2","c3","q3a","q4a","q4b","q4c","g"]],
"اقتران أكبر عدد صحيح":["floor-activity-v1",["p1","c1","e1","c2","e2","q3a","q3b","q3c","q3d","g"]],
"الأسس واللوغاريتمات":["exp-log-activity-v1",["p1","c1","e1","p2","c2","q2","q3a","q3b","q3c","q4a","q4b","g"]],
"الاقتران الأسّي":["exp-func-activity-v1",["p1","c1","e1","p2","q2a","q2b","c3","q3a","q3b","q3c","g"]],
"الاقتران اللوغاريتمي":["log-func-activity-v1",["p1","c1","e1","c2","e2","q3a","q3b","q3c","q3d","g"]],
"الارتباط الخطي":["corr-activity-v2",["p1","c1","c2","e1","g","p3","c4","e3","pr","s","p5","c3","p6","e6","q6","q7","q8"]],
"مبدأ العدّ والتباديل والتوافيق":["counting-activity-v1",["p1","c1","e1","q1","p2","c2","q2a","q2b","p3","c3","e3","q3a","q3b","sort","g"]],
"نظرية ذات الحدين":["binomial-activity-v1",["p1","c1","e1","p2","c2","e2","q3a","q3b","q3c","q4a","q4b","q4c","g"]],
"الزاوية وقياسها":["angles-activity-v1",["p1","c1","e1","p2","c2","q2a","q2b","c3","q3a","q3b","g"]],
"الاقترانات المثلثية":["trigfn-activity-v1",["p1","c1","e1","p2","c2","q2a","q2b","c3","q3a","q3b","g"]],
"تمثيل الاقترانات المثلثية بيانياً":["trigraph-activity-v1",["p1","c1","e1","p2","c2","q2a","q2b","c3","q3a","q3b","g"]],
"المتطابقات والمعادلات المثلثية":["trigid-activity-v1",["p1","c1","e1","p2","c2","q2a","q2b","c3","q3a","q3b","g"]]};
    var C=["p1","c1","e1","q1b","p2","c2","q2a","q2b","p3","c3","q3a","q3b","g"];
    M["الإنشاءات الهندسية (1)"]=["cons1-activity-v1",C];M["الإنشاءات الهندسية (2)"]=["cons2-activity-v1",C];
    M["المثلث"]=["triangle-activity-v1",C];M["تكافؤ الأشكال الهندسية"]=["congruence-activity-v1",C];
    M["الأسهم"]=["shares-activity-v1",C];M["التأمين"]=["insurance-activity-v1",C];
    window.HUB_KEYMAP=M;   /* للبطاقة داخل الدرس: مفتاح التقدّم ← عنوان المجموعة (shared/games_hub.js) */
    var m=M[title]; if(!m) return true;
    var s=null; try{s=JSON.parse(localStorage.getItem(m[0]))}catch(e){}
    if(!s) return false;
    var d=0,i; for(i=0;i<m[1].length;i++){var k=m[1][i]; if((s.done||[]).indexOf(k)>=0||(s.flags||{})[k]) d++}
    return d>=Math.ceil(m[1].length*0.75);
  }catch(e){return true}
};
