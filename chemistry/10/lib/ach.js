/* ملخّص الإنجاز للبوابة (إنجازاتي وشهاداتي): الدرس يُحسب منجزاً بنيل وسامه لا بفتحه */
(function(){var K=PCB_ACTIVE_SUBJECT;
 function ac(){try{var p=PG(),L=lsGet(),tl=0,vis=0,done=0,un=0,badges=[],certs=[];
  (DATA[K]||[]).forEach(function(u,ui){var c=0;(u||[]).forEach(function(x,li){tl++;var key=K+"-"+ui+"-"+li;if(p.d&&p.d[key])vis++;
    if(L[key]&&L[key].b){done++;c++;var ls=lessonOf(key);badges.push({i:"🏅",t:ls&&ls.t?ls.t:key})}});
    if((u||[]).length&&c==(u||[]).length)un++});
  if(L["S"+K]&&L["S"+K].b)certs.push({t:"إتمام مادة الكيمياء",d:new Date(L["S"+K].b).toLocaleDateString("ar")});
  localStorage.setItem("sahaba-ach:chemistry/10",JSON.stringify({pct:tl?Math.round(done*100/tl):0,units:{done:un,total:U[K].length},certs:certs,badges:badges,extra:["👁️ دروس زرتَها: "+vis+" من "+tl].concat(window.MistPcb&&MistPcb.fixedN()?["🛠️ أخطاء صحّحتُها: "+MistPcb.fixedN()]:[]),updated:new Date().toISOString()}))}catch(e){}}
 ac();var _d=draw;draw=function(){var r=_d.apply(this,arguments);ac();return r}})();
