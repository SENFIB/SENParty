(function(){
'use strict';
var S=window.SEN; if(!S||!S.addI18n) return;
(S.mods=S.mods||[]).push('4i');
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

S.addI18n({
fa:{d_src:'تغییر منبع',d_sync:'همگام‌سازی',d_aud:'صدا',d_synced:'همگام‌سازی انجام شد',
 d_aud_t:'صدا و دوبله',d_orig:'صدای اصلی فایل',d_trk:'آهنگ صوتی {n}',
 d_none:'این مرورگر آهنگ‌های صوتی داخل این فایل را نشان نمی‌دهد (کروم و اج برای بیشتر فایل‌های mkv این امکان را ندارند). می‌توانی صدای دوبله را به‌صورت فایل جدا اضافه کنی.',
 d_add:'افزودن فایل دوبله',d_dub:'دوبله: {name}',d_delay:'تأخیر صدا',d_rm:'حذف دوبله',
 d_tip:'برای جدا کردن صدا از فایل mkv می‌توانی از برنامهٔ رایگان MKVToolNix (بخش mkvextract) استفاده کنی. صدای دوبله فقط روی همین دستگاه پخش می‌شود. در زمان دوبله، با نوار صدای پلیر بلندی را تنظیم کن.',
 d_close:'بستن'},
en:{d_src:'Source',d_sync:'Sync',d_aud:'Audio',d_synced:'Synced',
 d_aud_t:'Audio & dubbing',d_orig:'Original audio',d_trk:'Audio track {n}',
 d_none:'This browser does not expose the audio tracks inside this file (Chrome and Edge cannot for most mkv files). You can add the dub as a separate audio file.',
 d_add:'Add dub file',d_dub:'Dub: {name}',d_delay:'Audio delay',d_rm:'Remove dub',
 d_tip:'To extract audio from an mkv you can use the free MKVToolNix (mkvextract). The dub plays on this device only. While a dub is active, use the player volume slider.',
 d_close:'Close'},
ar:{d_src:'تغيير المصدر',d_sync:'مزامنة',d_aud:'الصوت',d_synced:'تمت المزامنة',
 d_aud_t:'الصوت والدبلجة',d_orig:'الصوت الأصلي',d_trk:'المسار الصوتي {n}',
 d_none:'هذا المتصفح لا يعرض المسارات الصوتية داخل الملف (كروم وإيدج لا يدعمانها لأغلب ملفات mkv). يمكنك إضافة الدبلجة كملف صوتي منفصل.',
 d_add:'إضافة ملف دبلجة',d_dub:'الدبلجة: {name}',d_delay:'تأخير الصوت',d_rm:'حذف الدبلجة',
 d_tip:'لاستخراج الصوت من mkv يمكنك استخدام برنامج MKVToolNix المجاني (mkvextract). تعمل الدبلجة على هذا الجهاز فقط. أثناء الدبلجة استخدم شريط الصوت في المشغل.',
 d_close:'إغلاق'}
});
var T=function(k,p){return S.t(k,p)};

var css=
'#nowBar{display:none!important}'+
'[class*="lbNav"],[id*="lbNav"],[class*="lbBar"],[id*="lbBar"]{direction:ltr!important}'+
'[class*="lbNav"]>*,[id*="lbNav"]>*,[class*="lbBar"]>*,[id*="lbBar"]>*{unicode-bidi:plaintext}'+
'html{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}'+
'button,input,textarea,select{font-family:inherit}'+
'#sdDock{position:absolute;z-index:99999;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:7px;border-radius:20px;max-width:calc(100% - 16px);direction:ltr;'+
 'background:rgba(20,17,12,.55);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);'+
 'border:1px solid rgba(255,215,130,.25);box-shadow:0 10px 30px rgba(0,0,0,.45);transform:translateX(-50%);'+
 'opacity:0;visibility:hidden;pointer-events:none;transition:opacity .22s ease}'+
'#sdDock.on{opacity:1;visibility:visible;pointer-events:auto}'+
'.sdChip{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.14);'+
 'background:rgba(255,255,255,.08);color:#fff;font-family:inherit;font-size:12.5px;font-weight:600;line-height:1;cursor:pointer;white-space:nowrap;unicode-bidi:plaintext;transition:background .15s,transform .15s}'+
'.sdChip:hover{background:rgba(255,215,130,.28)}.sdChip:active{transform:scale(.95)}'+
'.sdChip:disabled{opacity:.4;cursor:default}'+
'.sdChip.ico{padding:8px 12px;font-size:15px}'+
'.sdChip.act{background:linear-gradient(135deg,var(--gold,#e8c36a),var(--gold2,#b8892b));color:#1a1306;border-color:transparent}'+
'.sdBack{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:12px}'+
'.sdPop{width:min(94vw,390px);max-height:82vh;overflow:auto;border-radius:22px;padding:16px;color:#fff;font-family:inherit;'+
 'background:rgba(24,20,14,.94);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,215,130,.3);box-shadow:0 20px 60px rgba(0,0,0,.6)}'+
'.sdH{font-size:16px;font-weight:800;margin-bottom:12px;color:var(--gold,#e8c36a)}'+
'.sdRow{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:11px 12px;margin-bottom:6px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#fff;font-family:inherit;font-size:14px;cursor:pointer}'+
'.sdRow:hover{background:rgba(255,255,255,.12)}'+
'.sdRow i{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.5);flex:none}'+
'.sdRow.on{border-color:var(--gold,#e8c36a);background:rgba(232,195,106,.16)}'+
'.sdRow.on i{background:var(--gold,#e8c36a);border-color:var(--gold,#e8c36a)}'+
'.sdNote{font-size:12.5px;line-height:1.9;opacity:.8;margin:8px 2px}'+
'.sdDel{display:flex;align-items:center;gap:8px;margin:10px 0;font-size:13px}'+
'.sdDel b{min-width:48px;text-align:center;direction:ltr}'+
'.sdBtn{padding:8px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);color:#fff;font-family:inherit;font-size:13px;cursor:pointer}'+
'.sdBtn.g{background:linear-gradient(135deg,var(--gold,#e8c36a),var(--gold2,#b8892b));color:#1a1306;border-color:transparent;font-weight:700}'+
'.sdBtn.r{background:rgba(220,60,60,.25);border-color:rgba(220,60,60,.5)}'+
'.sdBtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}';
if(S.addCss) S.addCss(css); else {var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}

var wrap=function(){return $('#stageWrap')};
var V=function(){return (S.player&&S.player.video)||$('#stageWrap video')};
var ctlShow=function(){try{S.ctl&&S.ctl.show&&S.ctl.show()}catch(e){}};
var isRtl=function(){var l=S.st&&S.st.lang;return l==='fa'||l==='ar'};
var music=function(){var w=wrap();return !!(w&&(w.classList.contains('mplay')||w.classList.contains('senMusic')))};

/* ---------- دوبلهٔ جدا ---------- */
var dub=null,dubUrl=null,dubName='',dubDelay=0,dubTimer=0,wasMuted=null,vidBound=null;
var EVS=['play','pause','seeking','seeked','ratechange','volumechange','waiting','playing','ended'];
function onVid(){dubSync()}
function bindVid(v){unbindVid();vidBound=v;EVS.forEach(function(e){v.addEventListener(e,onVid)})}
function unbindVid(){if(vidBound){EVS.forEach(function(e){vidBound.removeEventListener(e,onVid)});vidBound=null}}
function dubSync(force){
  if(!dub)return; var v=V(); if(!v)return;
  var tgt=Math.max(0,v.currentTime+dubDelay);
  try{dub.playbackRate=v.playbackRate||1}catch(e){}
  if(force||Math.abs(dub.currentTime-tgt)>0.3){try{dub.currentTime=tgt}catch(e){}}
  dub.volume=Math.max(0,Math.min(1,v.volume));
  if(!v.muted)v.muted=true;
  if(v.paused||v.ended||v.seeking||v.readyState<3){if(!dub.paused)dub.pause()}
  else if(dub.paused){var p=dub.play();if(p&&p.catch)p.catch(function(){})}
}
function stopDub(){
  clearInterval(dubTimer);dubTimer=0;unbindVid();
  if(dub){try{dub.pause();dub.removeAttribute('src');dub.load()}catch(e){}dub=null}
  if(dubUrl){URL.revokeObjectURL(dubUrl);dubUrl=null}
  var v=V(); if(v&&wasMuted!==null)v.muted=wasMuted; wasMuted=null; dubName='';
}
function startDub(file){
  var v=V(); if(!v)return; stopDub();
  wasMuted=v.muted; dubUrl=URL.createObjectURL(file); dub=new Audio(dubUrl); dub.preload='auto';
  dubName=file.name; dubDelay=0; bindVid(v); dubSync(true); dubTimer=setInterval(dubSync,400);
}

/* ---------- پنجرهٔ صدا ---------- */
var back=null,popTimer=0;
var LN={fa:'فارسی',en:'English',ar:'العربية',tr:'Türkçe',de:'Deutsch',fr:'Français',es:'Español',ru:'Русский',ja:'日本語',ko:'한국어',hi:'हिन्दी',it:'Italiano'};
function audioTracks(){
  var v=V(),L=v&&v.audioTracks; if(!L||L.length<2)return [];
  var a=[];for(var i=0;i<L.length;i++)a.push(L[i]);return a;
}
function closePop(){if(back){back.remove();back=null}clearInterval(popTimer);popTimer=0}
function openAudio(){
  closePop();
  back=document.createElement('div');back.className='sdBack';back.dir=isRtl()?'rtl':'ltr';
  back.onclick=function(e){if(e.target===back)closePop()};
  var box=document.createElement('div');box.className='sdPop';back.appendChild(box);
  (document.fullscreenElement||document.webkitFullscreenElement||document.body).appendChild(back);
  renderPop();popTimer=setInterval(ctlShow,2000);
}
function renderPop(){
  if(!back)return; var box=back.firstChild,tr=audioTracks(),h='';
  h+='<div class="sdH">🎧 '+esc(T('d_aud_t'))+'</div>';
  if(tr.length){
    tr.forEach(function(t,i){
      var nm=t.label||LN[(t.language||'').slice(0,2)]||T('d_trk',{n:(S.num?S.num(i+1):i+1)});
      if(t.label&&t.language&&LN[t.language.slice(0,2)])nm+=' — '+LN[t.language.slice(0,2)];
      h+='<button class="sdRow'+((!dub&&t.enabled)?' on':'')+'" data-a="trk" data-i="'+i+'"><i></i><span dir="auto">'+esc(nm)+'</span></button>';
    });
  }else{
    h+='<button class="sdRow'+(!dub?' on':'')+'" data-a="orig"><i></i><span>'+esc(T('d_orig'))+'</span></button>';
    if(!dub)h+='<div class="sdNote">'+esc(T('d_none'))+'</div>';
  }
  if(dub){
    h+='<button class="sdRow on" data-a="none"><i></i><span dir="auto">'+esc(T('d_dub',{name:dubName}))+'</span></button>';
    var d=(dubDelay>=0?'+':'−')+Math.abs(dubDelay).toFixed(1);
    h+='<div class="sdDel"><span>'+esc(T('d_delay'))+'</span><button class="sdBtn" data-a="dm">−0.1</button><b>'+d+'</b><button class="sdBtn" data-a="dp">+0.1</button></div>';
  }
  h+='<div class="sdBtns"><button class="sdBtn g" data-a="add">＋ '+esc(T('d_add'))+'</button>';
  if(dub)h+='<button class="sdBtn r" data-a="rm">'+esc(T('d_rm'))+'</button>';
  h+='<button class="sdBtn" data-a="x">'+esc(T('d_close'))+'</button></div>';
  h+='<div class="sdNote">'+esc(T('d_tip'))+'</div>';
  box.innerHTML=h;
  box.onclick=function(e){
    var el=e.target.closest('[data-a]');if(!el)return;var a=el.getAttribute('data-a');
    if(a==='x'){closePop();return}
    if(a==='trk'){stopDub();var L=audioTracks(),i=+el.getAttribute('data-i');L.forEach(function(t,k){t.enabled=(k===i)})}
    else if(a==='orig'){stopDub()}
    else if(a==='rm'){stopDub()}
    else if(a==='dm'){dubDelay=Math.round((dubDelay-0.1)*10)/10;dubSync(true)}
    else if(a==='dp'){dubDelay=Math.round((dubDelay+0.1)*10)/10;dubSync(true)}
    else if(a==='add'){
      var inp=document.createElement('input');inp.type='file';inp.style.display='none';
      inp.accept='audio/*,.mka,.mp3,.m4a,.aac,.wav,.flac,.opus,.ogg,.ac3';
      inp.onchange=function(){var f=inp.files&&inp.files[0];inp.remove();if(f){startDub(f);renderPop();lastSig=null}};
      document.body.appendChild(inp);inp.click();return;
    }
    renderPop();lastSig=null;
  };
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePop()});

/* ---------- ردیف دکمه‌ها ---------- */
var dock=document.createElement('div');dock.id='sdDock';
['click','dblclick','pointerdown','pointerup','mousedown','touchstart','touchend'].forEach(function(ev){
  dock.addEventListener(ev,function(e){e.stopPropagation();ctlShow()},{passive:true});
});
var bar=null,lastSig=null;

function chip(icon,label,fn){
  var b=document.createElement('button');b.type='button';b.className='sdChip';
  b.innerHTML='<i style="font-style:normal">'+icon+'</i><span>'+esc(label)+'</span>';
  b.onclick=function(e){e.stopPropagation();try{fn()}catch(x){}ctlShow()};return b;
}
function mirrorList(){
  var nb=$('#nowBar');if(!nb)return [];
  return Array.prototype.slice.call(nb.querySelectorAll('button')).filter(function(o){
    if(o.classList.contains('lbNav')||o.closest('.lbNav'))return false;
    if(o.hidden||o.style.display==='none')return false;
    return getComputedStyle(o).display!=='none';
  });
}
function doSync(){
  try{S.send({t:'get-state',type:'get-state'})}catch(e){}
  try{S.toast(T('d_synced'))}catch(e){}
  dubSync(true);
}
function sig(list){
  var P=S.player||{};
  return [P.mode,music()?1:0,dub?1:0,S.st&&S.st.lang].concat(list.map(function(o){return o.innerHTML+'|'+o.disabled+'|'+o.title})).join('§');
}
function build(list){
  dock.innerHTML='';
  var names=list.map(function(o){return (o.textContent+' '+(o.title||'')).toLowerCase()}).join(' ');
  var has=function(w){return w.some(function(x){return names.indexOf(x)>-1})};
  list.forEach(function(o){
    var b=document.createElement('button');b.type='button';b.className='sdChip';
    b.innerHTML=o.innerHTML;b.title=o.title||o.getAttribute('aria-label')||'';b.disabled=o.disabled;
    if((o.textContent||'').trim().length<=2)b.classList.add('ico');
    b.onclick=function(e){e.stopPropagation();o.click();ctlShow()};
    dock.appendChild(b);
  });
  var mode=(S.player||{}).mode;
  if(!has(['منبع','source','المصدر']))dock.appendChild(chip('🔁',T('d_src'),function(){S.player.openSources()}));
  if((mode==='play'||mode==='need')&&!has(['همگام','sync','مزامنة']))dock.appendChild(chip('🎯',T('d_sync'),doSync));
  if(mode==='play'&&!music()){var c=chip('🎧',T('d_aud'),openAudio);if(dub)c.classList.add('act');dock.appendChild(c)}
}
function findBar(){
  var ui=$('#senUI');if(!ui)return null;
  var seed=ui.querySelector('input[type=range]');
  if(!seed){
    var bs=Array.prototype.slice.call(ui.querySelectorAll('button')).filter(function(b){return b.getBoundingClientRect().width>0});
    bs.sort(function(a,b){return b.getBoundingClientRect().bottom-a.getBoundingClientRect().bottom});
    seed=bs[0];
  }
  if(!seed)return null;
  var el=seed,best=seed;
  while(el.parentElement&&el.parentElement!==ui){
    el=el.parentElement;var r=el.getBoundingClientRect();
    if(r.height>=170)break; if(r.height>0)best=el;
  }
  return best;
}
function vis(el,w){
  var o=1;
  for(var e=el;e;e=e.parentElement){
    var cs=getComputedStyle(e);
    if(cs.display==='none'||cs.visibility==='hidden')return false;
    o*=parseFloat(cs.opacity||1);
    if(e===w)break;
  }
  return o>0.12;
}
function ensureDock(){
  var w=wrap();if(!w)return false;
  if(dock.parentElement!==w){
    if(getComputedStyle(w).position==='static')w.style.position='relative';
    w.appendChild(dock);
  }
  return true;
}
function tick(){
  if(!ensureDock())return;
  var w=wrap(),mode=(S.player||{}).mode,list=mirrorList(),sg=sig(list);
  if(sg!==lastSig){lastSig=sg;build(list)}
  var show=false;
  if($('#senUI')&&mode&&mode!=='empty'&&w.getClientRects().length){
    if(!bar||!bar.isConnected)bar=findBar();
    if(bar){
      var wr=w.getBoundingClientRect(),br=bar.getBoundingClientRect();
      show=vis(bar,w)&&br.height>0&&br.top<wr.bottom-4;
      if(show){
        var top=br.top-wr.top-dock.offsetHeight-8;if(top<6)top=6;
        dock.style.top=top+'px';
        dock.style.left=(br.left-wr.left+br.width/2)+'px';
      }
    }
  }
  dock.classList.toggle('on',show);
}
setInterval(tick,250);
S.on('player:media',function(){stopDub();closePop();bar=null;lastSig=null});
S.on('lang',function(){lastSig=null});
S.on('kind',function(){lastSig=null;bar=null});
})();
