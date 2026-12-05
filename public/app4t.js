(function(){
if(!/SENFREE/.test(navigator.userAgent))return;
var SEN=window.SEN;if(!SEN)return;
SEN.mods=SEN.mods||[];SEN.mods.push('4t');
var site='https://senparty.efmfib-1373.workers.dev/';
SEN.addI18n({fa:{'site.visit':'🌐 دیدن سایت ما'},en:{'site.visit':'🌐 Visit our website'},ar:{'site.visit':'🌐 زيارة موقعنا'}});
try{fetch('/api/config').then(function(r){return r.json()}).then(function(c){if(c&&/^https?:\/\/\S+$/i.test(c.site||''))site=c.site}).catch(function(){})}catch(e){}
function put(id){
var r=document.getElementById(id);if(!r||!r.parentNode)return;
var a=r.nextElementSibling;
if(!a||!a.classList.contains('senSite')){
a=document.createElement('a');a.className=r.className+' senSite';a.target='_blank';a.rel='noopener';
a.style.cssText='display:block;text-align:center;text-decoration:none;margin:8px auto;cursor:pointer';
r.parentNode.insertBefore(a,r.nextSibling);
}
if(a.href!==site)a.href=site;
var t=SEN.t('site.visit');if(a.textContent!==t)a.textContent=t;
}
setInterval(function(){put('buyJoin');put('buyRow')},1000);
})();
