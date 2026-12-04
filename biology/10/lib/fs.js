/*PCB-FS*/
(function(){var R=document.documentElement;
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null}
function canFs(){return!!(R.requestFullscreen||R.webkitRequestFullscreen)}
function setFs(on){R.classList.toggle("fsm",on);
 try{if(on&&!fsEl()&&canFs()){var p=(R.requestFullscreen||R.webkitRequestFullscreen).call(R);if(p&&p.catch)p.catch(function(){})}
 else if(!on&&fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}}catch(e){}
 try{localStorage.setItem("pcbFs",on?"1":"0")}catch(e){}}
window.fsToggle=function(){var on=!R.classList.contains("fsm");setFs(on);
 if(on&&!canFs()){try{toast(lang=="en"?"Focus mode on. For true full screen on iPhone, add the app to your Home Screen.":"تم توسيع مساحة العمل. لملء الشاشة الكامل على الآيفون أضف التطبيق إلى الشاشة الرئيسية.")}catch(e){}}};
function onc(){if(!fsEl()&&R.classList.contains("fsm")&&canFs())R.classList.remove("fsm")}
document.addEventListener("fullscreenchange",onc);document.addEventListener("webkitfullscreenchange",onc);
})();
