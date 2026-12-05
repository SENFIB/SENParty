(function(){
'use strict';
var SEN=window.SEN; if(!SEN) return;
if(!/SENFREE/.test(navigator.userAgent)) return;
SEN.mods=SEN.mods||[]; SEN.mods.push('4t');
var URL='https://senparty.efmfib-1373.workers.dev/';
if(SEN.addI18n)SEN.addI18n({
  fa:{'site.visit':'🌐 دیدن سایت ما'},
  en:{'site.visit':'🌐 Visit our website'},
  ar:{'site.visit':'🌐 زيارة موقعنا'}
});
function label(){
  var s=SEN.t?SEN.t('site.visit'):'';
  return (s&&s!=='site.visit')?s:'🌐 Website';
}
function put(id){
  var ref=document.getElementById(id);
  if(!ref||!ref.parentNode) return;
  var n=ref.nextElementSibling;
  if(n&&n.classList&&n.classList.contains('senSite')){
    var l=label(); if(n.textContent!==l) n.textContent=l;
    return;
  }
  var a=document.createElement('a');
  a.className=((ref.className||'')+' senSite').trim();
  a.href=URL; a.target='_blank'; a.rel='noopener';
  a.textContent=label();
  a.style.cssText='display:block;text-align:center;text-decoration:none;margin:8px auto;cursor:pointer';
  ref.parentNode.insertBefore(a,ref.nextSibling);
}
setInterval(function(){put('buyJoin');put('buyRow')},1000);
})();
