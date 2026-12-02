(function(){
'use strict';
var SEN=window.SEN; if(!SEN) return;
SEN.mods=SEN.mods||[]; SEN.mods.push('4d');
function q(s,r){return (r||document).querySelector(s)}
function LSg(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function T(k){return SEN.t?SEN.t(k):k}
function esc(s){return SEN.esc?SEN.esc(s):String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

if(SEN.addI18n)SEN.addI18n({
fa:{'pl.subs':'زیرنویس','pl.audio':'صدا و دوبله','pl.off':'خاموش','pl.addSub':'افزودن فایل زیرنویس (srt / vtt / ass)','pl.addDub':'افزودن فایل صدای دوبله','pl.orig':'صدای اصلی فیلم','pl.delay':'تأخیر','pl.size':'اندازهٔ متن','pl.unlock':'برای باز کردن به راست بکشید','pl.embSub':'داخل فایل','pl.rm':'حذف','pl.nonav':'برای رفتن به مورد بعد، ابتدا از تب کتابخانه فهرست «امشب» را بسازید.','pl.badSub':'این فایل زیرنویس قابل‌خواندن نبود.',
'pl.codec':'این فایل تصویر قابل‌نمایش ندارد؛ مرورگر کدک تصویر آن (معمولاً H.265 / HEVC) را پشتیبانی نمی‌کند و فقط صدا پخش می‌شود. راه‌حل: فایل را با برنامهٔ رایگان HandBrake به MP4 (H.264) تبدیل کنید.',
'pl.subHint':'زیرنویس فقط روی دستگاه شما بارگذاری می‌شود و برای دیگران فرستاده نمی‌شود؛ هر دوست می‌تواند زیرنویس خودش را بگذارد.','pl.dubHint':'هر دوست می‌تواند دوبلهٔ دلخواه خودش را بگذارد؛ این صدا فقط روی دستگاه خودش پخش می‌شود.'},
en:{'pl.subs':'Subtitles','pl.audio':'Audio & dubbing','pl.off':'Off','pl.addSub':'Add subtitle file (srt / vtt / ass)','pl.addDub':'Add dubbing audio file','pl.orig':'Original audio','pl.delay':'Delay','pl.size':'Text size','pl.unlock':'Swipe right to unlock','pl.embSub':'embedded','pl.rm':'Remove','pl.nonav':'Build the "Tonight" list in the Library tab first.','pl.badSub':'Could not read this subtitle file.',
'pl.codec':'No picture can be shown: the browser does not support this video codec (usually H.265 / HEVC), so only sound plays. Fix: convert to MP4 (H.264) with the free HandBrake.',
'pl.subHint':'Subtitles are loaded only on your device and are not sent to others; each friend can use their own.','pl.dubHint':'Each friend can add their own dubbing; the audio plays only on their device.'},
ar:{'pl.subs':'الترجمة','pl.audio':'الصوت والدبلجة','pl.off':'إيقاف','pl.addSub':'إضافة ملف ترجمة (srt / vtt / ass)','pl.addDub':'إضافة ملف صوت الدبلجة','pl.orig':'الصوت الأصلي','pl.delay':'التأخير','pl.size':'حجم النص','pl.unlock':'اسحب لليمين لفتح القفل','pl.embSub':'داخل الملف','pl.rm':'حذف','pl.nonav':'أنشئ قائمة «الليلة» من تبويب المكتبة أولاً.','pl.badSub':'تعذرت قراءة ملف الترجمة.',
'pl.codec':'لا يمكن عرض الصورة: المتصفح لا يدعم ترميز الفيديو (غالباً H.265 / HEVC) فيُشغَّل الصوت فقط. الحل: حوّل الملف إلى MP4 (H.264) ببرنامج HandBrake المجاني.',
'pl.subHint':'تُحمَّل الترجمة على جهازك فقط ولا تُرسل للآخرين؛ لكل صديق ترجمته.','pl.dubHint':'يمكن لكل صديق إضافة دبلجته؛ يُشغَّل الصوت على جهازه فقط.'}
});

var VX={mp4:1,mkv:1,mov:1,avi:1,m4v:1,wmv:1,flv:1,'3gp':1,mpg:1,mpeg:1,ts:1};
var AX={mp3:1,m4a:1,aac:1,wav:1,flac:1,oga:1,opus:1,wma:1,amr:1,mka:1};
function extOf(s){var m=String(s||'').trim().split('?')[0].match(/\.([a-z0-9]{2,5})$/i);return m?m[1].toLowerCase():''}
function fmt(s){s=Math.max(0,Math.floor(s||0));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+('0'+m).slice(-2):m)+':'+('0'+x).slice(-2)}
function cleanName(n){return String(n||'').replace(/\.[a-z0-9]{2,5}$/i,'')}
function mk(m){return m?(m.key||m.url||((m.name||'')+':'+(m.size||''))):''}

var P_={
play:'<path d="M8 5v14l11-7z"/>',
pause:'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
prev:'<path d="M6 6h2.2v12H6zM19 6v12L9.5 12z"/>',
next:'<path d="M15.8 6H18v12h-2.2zM5 6l9.5 6L5 18z"/>',
vol:'<path d="M3 9v6h4l5 4V5L7 9z"/><path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
mute:'<path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
xfs:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>',
gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
b10:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12a7 7 0 1 0 2.2-5.1"/><path d="M5 4v4h4"/></g><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',
f10:'<g transform="translate(24 0) scale(-1 1)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12a7 7 0 1 0 2.2-5.1"/><path d="M5 4v4h4"/></g><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>'
};
function ic(n,c){return '<svg class="ic '+(c||'')+'" viewBox="0 0 24 24" fill="currentColor">'+P_[n]+'</svg>'}

var S={vol:Math.min(1,Math.max(0,+LSg('sen-vol',1))),muted:false,lock:false,menu:false,hideT:0,lkT:0,drag:false,df:0,
 cues:null,subName:'',subOff:0,subSize:+LSg('sen-subsz',22)||22,embIdx:-1,embText:'',shown:null,
 dub:null,dubOff:0,warnOff:'',curKey:null,kind:'',cssfs:false,lastMedia:0,mm:0,pt:'',title:''};
var ui=null,w=null,v=null,fill,thumb,buf,t1,t2,bar,menu,sub,warn,knob,pill,titleEl,vol;

function V(){var p=SEN.player;return p&&p.video||null}
function dur(){var p=SEN.player,d=v&&v.duration;return (d&&isFinite(d))?d:((p&&p.media&&p.media.dur)||0)}

/* ---------- css ---------- */
var css=document.createElement('style');
css.textContent=
'#senUI{position:absolute;inset:0;z-index:30;pointer-events:none;direction:ltr;color:#fff;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;font-family:inherit;--sz:22px}'+
'#senUI:not(.m-play):not(.m-live){display:none}'+
'#senUI .ic{width:22px;height:22px;display:block;fill:currentColor}'+
'#senUI .sc-b{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:#fff;cursor:pointer;padding:0;transition:background .2s,transform .15s}'+
'#senUI .sc-b:hover{background:rgba(255,255,255,.14)}#senUI .sc-b:active{transform:scale(.9)}'+
'#senUI .sc-top,#senUI .sc-bot{opacity:0;pointer-events:none;transition:opacity .35s,transform .35s}'+
'#senUI.on .sc-top,#senUI.on .sc-bot{opacity:1}#senUI.on .sc-top>*,#senUI.on .sc-bot>*{pointer-events:auto}'+
'#senUI .sc-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:6px;padding:10px 12px 26px;background:linear-gradient(rgba(0,0,0,.6),transparent);transform:translateY(-8px)}'+
'#senUI.on .sc-top{transform:none}'+
'#senUI .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px;font-weight:600;text-shadow:0 1px 4px #000;unicode-bidi:plaintext;text-align:start}'+
'#senUI .sc-exit,#senUI .sc-lockb{display:none}#senUI.fs .sc-exit,#senUI.fs .sc-lockb{display:flex}'+
'#senUI .sc-bot{position:absolute;left:10px;right:10px;bottom:10px;padding:8px 14px 6px;border-radius:22px;background:rgba(16,13,8,.58);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);border:1px solid rgba(255,215,130,.28);box-shadow:0 12px 40px rgba(0,0,0,.5);transform:translateY(10px)}'+
'#senUI.on .sc-bot{transform:none}'+
'#senUI .sc-seek{display:flex;align-items:center;gap:10px;font-size:12px;font-variant-numeric:tabular-nums}'+
'#senUI .sc-bar{position:relative;flex:1;height:24px;cursor:pointer;touch-action:none}'+
'#senUI .sc-tr{position:absolute;left:0;right:0;top:9px;height:6px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden}'+
'#senUI .sc-tr i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:6px}'+
'#senUI .sc-buf{background:rgba(255,255,255,.3)}'+
'#senUI .sc-fill{background:linear-gradient(90deg,var(--gold,#d4af37),var(--gold2,#f5d77a))}'+
'#senUI .sc-thumb{position:absolute;top:4px;left:0;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,var(--gold2,#f5d77a) 45%,var(--gold,#d4af37));box-shadow:0 0 0 3px rgba(212,175,55,.28),0 2px 8px rgba(0,0,0,.6);transition:transform .15s}'+
'#senUI .sc-bar:hover .sc-thumb{transform:scale(1.25)}'+
'#senUI .sc-row{display:flex;align-items:center;gap:2px;margin-top:2px}#senUI .sc-sp{flex:1}'+
'#senUI .sc-pp{width:48px;height:48px;background:linear-gradient(135deg,var(--gold2,#f5d77a),var(--gold,#d4af37));color:#1a1200;margin:0 4px;box-shadow:0 4px 18px rgba(212,175,55,.45)}'+
'#senUI .sc-pp:hover{background:linear-gradient(135deg,var(--gold2,#f5d77a),var(--gold,#d4af37));filter:brightness(1.1)}'+
'#senUI .sc-pp .ic{width:26px;height:26px}'+
'#senUI .i-pause,#senUI .i-mute{display:none}#senUI.playing .i-play{display:none}#senUI.playing .i-pause{display:block}'+
'#senUI.muted .i-vol{display:none}#senUI.muted .i-mute{display:block}'+
'#senUI .i-xfs{display:none}#senUI.fs .i-fs{display:none}#senUI.fs .i-xfs{display:block}'+
'#senUI .sc-vol{pointer-events:auto;width:84px;accent-color:var(--gold,#d4af37);height:4px}'+
'#senUI.m-live .sc-seek,#senUI.m-live [data-c=b10],#senUI.m-live [data-c=f10],#senUI.m-live [data-c=prev],#senUI.m-live [data-c=next],#senUI.m-live .sc-pp,#senUI.m-live [data-c=menu]{display:none}'+
'#senUI .sc-big{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:0;display:none;align-items:center;justify-content:center;color:#1a1200;background:linear-gradient(135deg,var(--gold2,#f5d77a),var(--gold,#d4af37));box-shadow:0 0 0 10px rgba(212,175,55,.18),0 10px 40px rgba(0,0,0,.55);cursor:pointer;pointer-events:auto;animation:scBig 2.4s ease-in-out infinite}'+
'#senUI .sc-big .ic{width:40px;height:40px;margin-left:4px}'+
'#senUI.m-play:not(.playing):not(.locked):not(.aud) .sc-big{display:flex}'+
'@keyframes scBig{50%{box-shadow:0 0 0 18px rgba(212,175,55,.06),0 10px 40px rgba(0,0,0,.55)}}'+
'#senUI.wait .sc-bar::after{content:"";position:absolute;right:-26px;top:3px;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:var(--gold2,#f5d77a);border-radius:50%;animation:scSpn .8s linear infinite}'+
'@keyframes scSpn{to{transform:rotate(360deg)}}'+
'#senUI.locked .sc-top,#senUI.locked .sc-bot{display:none}'+
'#senUI .sc-lk{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);opacity:0;pointer-events:none;transition:opacity .3s}'+
'#senUI.lk .sc-lk{opacity:1;pointer-events:auto}'+
'#senUI .sc-pill{position:relative;width:230px;height:46px;border-radius:30px;background:rgba(16,13,8,.7);backdrop-filter:blur(14px);border:1px solid rgba(255,215,130,.4);display:flex;align-items:center;justify-content:center;font-size:12px;padding-left:44px}'+
'#senUI .sc-knob{position:absolute;left:3px;top:3px;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--gold2,#f5d77a),var(--gold,#d4af37));color:#1a1200;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab}'+
'#senUI .sc-knob .ic{width:18px;height:18px}'+
'#senUI .sc-sub{position:absolute;left:8%;right:8%;bottom:26px;text-align:center;font-size:var(--sz);line-height:1.7;color:#fff;white-space:pre-line;text-shadow:0 0 4px #000,0 2px 8px #000,0 0 2px #000;pointer-events:none;transition:bottom .3s;unicode-bidi:plaintext}'+
'#senUI.on .sc-sub{bottom:122px}#senUI.fs .sc-sub{font-size:calc(var(--sz)*1.35)}#senUI.aud .sc-sub{display:none}'+
'#senUI .sc-warn{position:absolute;left:10px;right:10px;top:56px;display:flex;gap:10px;align-items:flex-start;background:rgba(20,10,0,.92);border:1px solid var(--gold,#d4af37);border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.8;pointer-events:auto;direction:rtl}'+
'#senUI .sc-warn button{background:none;border:0;color:#fff;font-size:16px;cursor:pointer}'+
'#senUI .sc-menu{position:absolute;right:12px;top:58px;width:min(330px,calc(100% - 24px));max-height:calc(100% - 150px);overflow:auto;z-index:5;background:rgba(18,15,10,.94);backdrop-filter:blur(16px);border:1px solid rgba(255,215,130,.32);border-radius:18px;padding:12px;pointer-events:auto;scrollbar-width:thin;scrollbar-color:var(--gold,#d4af37) transparent;font-size:13px}'+
'#senUI .sc-menu h4{margin:6px 4px;color:var(--gold2,#f5d77a);font-size:13px}'+
'#senUI .sc-menu button{font:inherit;color:#fff;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:7px 10px;cursor:pointer}'+
'#senUI .sc-menu .mi{display:block;width:100%;text-align:start;margin:4px 0;unicode-bidi:plaintext}'+
'#senUI .sc-menu .mi.on{background:linear-gradient(135deg,var(--gold2,#f5d77a),var(--gold,#d4af37));color:#1a1200;font-weight:700}'+
'#senUI .sc-menu .mr{display:flex;align-items:center;gap:8px;margin:6px 0}#senUI .sc-menu .mr span{flex:1}#senUI .sc-menu .mr b{min-width:46px;text-align:center;direction:ltr}'+
'#senUI .sc-menu .mh{margin:6px 4px;opacity:.65;font-size:12px;line-height:1.8}'+
'#stageWrap.senMusic{aspect-ratio:auto!important;height:min(74vh,560px)!important;min-height:420px}'+
'#stageWrap.senFs{aspect-ratio:auto!important;max-height:none!important;height:100%!important;width:100%!important;border-radius:0!important;background:#000}'+
'#stageWrap.senFs #stage,#stageWrap.senFs video{width:100%!important;height:100%!important;object-fit:contain!important}'+
'#stageWrap.senFsCss{position:fixed!important;inset:0!important;z-index:9999!important}'+
'#stageWrap video::-webkit-media-controls{display:none!important}'+
'#msgs{scrollbar-width:thin}';
document.head.appendChild(css);

/* ---------- build ---------- */
function build(){
  if(ui)return true;
  w=document.getElementById('stageWrap'); if(!w)return false;
  if(getComputedStyle(w).position==='static')w.style.position='relative';
  ui=document.createElement('div');ui.id='senUI';ui.dir='ltr';
  ui.innerHTML=
  '<div class="sc-top"><button class="sc-b sc-exit" data-c="fs">'+ic('xfs')+'</button><div class="sc-title" dir="auto"></div><button class="sc-b sc-lockb" data-c="lock">'+ic('lock')+'</button><button class="sc-b" data-c="menu">'+ic('gear')+'</button></div>'+
  '<button class="sc-big" data-c="play">'+ic('play')+'</button>'+
  '<div class="sc-warn" hidden><span>'+esc(T('pl.codec'))+'</span><button data-c="warnx">✕</button></div>'+
  '<div class="sc-sub" dir="auto" hidden></div>'+
  '<div class="sc-menu" hidden></div>'+
  '<div class="sc-lk"><div class="sc-pill"><span>'+esc(T('pl.unlock'))+'</span><div class="sc-knob">'+ic('next')+'</div></div></div>'+
  '<div class="sc-bot"><div class="sc-seek"><span class="sc-t1">0:00</span><div class="sc-bar" data-c="seek"><div class="sc-tr"><i class="sc-buf"></i><i class="sc-fill"></i></div><b class="sc-thumb"></b></div><span class="sc-t2">0:00</span></div>'+
  '<div class="sc-row"><button class="sc-b" data-c="prev">'+ic('prev')+'</button><button class="sc-b" data-c="b10">'+ic('b10')+'</button><button class="sc-b sc-pp" data-c="play">'+ic('play','i-play')+ic('pause','i-pause')+'</button><button class="sc-b" data-c="f10">'+ic('f10')+'</button><button class="sc-b" data-c="next">'+ic('next')+'</button><span class="sc-sp"></span><button class="sc-b" data-c="mute">'+ic('vol','i-vol')+ic('mute','i-mute')+'</button><input class="sc-vol" type="range" min="0" max="1" step="0.02"><button class="sc-b" data-c="fs">'+ic('fs','i-fs')+ic('xfs','i-xfs')+'</button></div></div>';
  w.appendChild(ui);
  fill=q('.sc-fill',ui);thumb=q('.sc-thumb',ui);buf=q('.sc-buf',ui);t1=q('.sc-t1',ui);t2=q('.sc-t2',ui);bar=q('.sc-bar',ui);
  menu=q('.sc-menu',ui);sub=q('.sc-sub',ui);warn=q('.sc-warn',ui);knob=q('.sc-knob',ui);pill=q('.sc-pill',ui);titleEl=q('.sc-title',ui);vol=q('.sc-vol',ui);
  vol.value=S.vol;ui.style.setProperty('--sz',S.subSize+'px');
  SEN.stage=w;

  ui.addEventListener('click',function(e){
    var b=e.target.closest('[data-c]');if(!b||b.getAttribute('data-c')==='seek')return;
    var c=b.getAttribute('data-c');
    if(c==='play')toggle();else if(c==='b10')skip(-10);else if(c==='f10')skip(10);
    else if(c==='prev')nav(-1);else if(c==='next')nav(1);
    else if(c==='mute'){S.muted=!S.muted;applyVol()}
    else if(c==='fs')toggleFs();else if(c==='lock')lock();
    else if(c==='menu'){S.menu?closeMenu():openMenu()}
    else if(c==='warnx'){S.warnOff=mk(SEN.player.media);warn.hidden=true}
    show();
  });
  vol.addEventListener('input',function(){S.vol=+vol.value;S.muted=false;applyVol();try{localStorage.setItem('sen-vol',S.vol)}catch(e){}});

  function frac(e){var r=bar.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))}
  bar.addEventListener('pointerdown',function(e){if(!dur())return;S.drag=true;try{bar.setPointerCapture(e.pointerId)}catch(x){}S.df=frac(e);paint(S.df);show()});
  bar.addEventListener('pointermove',function(e){if(S.drag){S.df=frac(e);paint(S.df)}});
  bar.addEventListener('pointerup',function(){if(!S.drag)return;S.drag=false;SEN.send({t:'seek',pos:S.df*dur()});show()});
  bar.addEventListener('pointercancel',function(){S.drag=false});

  var kx=0,kd=false;
  function kmax(){return pill.clientWidth-knob.clientWidth-6}
  knob.addEventListener('pointerdown',function(e){kd=true;kx=e.clientX;try{knob.setPointerCapture(e.pointerId)}catch(x){}clearTimeout(S.lkT)});
  knob.addEventListener('pointermove',function(e){if(!kd)return;var d=Math.min(kmax(),Math.max(0,e.clientX-kx));knob.style.transform='translateX('+d+'px)'});
  function kend(e){if(!kd)return;kd=false;var d=Math.min(kmax(),Math.max(0,e.clientX-kx));if(d>=kmax()*.85)unlock();else{knob.style.transform='';show()}}
  knob.addEventListener('pointerup',kend);knob.addEventListener('pointercancel',function(){kd=false;knob.style.transform=''});

  menu.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('[data-m]');if(b){menuAct(b.getAttribute('data-m'))}});

  w.addEventListener('pointerdown',function(e){S.pt=e.pointerType},true);
  w.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&Date.now()-S.mm>400){S.mm=Date.now();show()}});
  w.addEventListener('click',function(e){
    if(!SEN.player||SEN.player.mode==='empty')return;
    if(e.target.closest('button,input,a,label,.sc-menu,.sc-bot,.sc-top,.sc-lk,.sc-warn,.lbPoll'))return;
    if(S.menu){closeMenu();return}
    if(S.lock){show();return}
    if(S.pt==='mouse'){show();return}
    ui.classList.contains('on')?hide():show();
  });
  return true;
}

/* ---------- controls ---------- */
function pos(){return v?v.currentTime:0}
function toggle(){if(!v)return;if(v.paused||v.ended)SEN.send({t:'play',pos:pos()});else SEN.send({t:'pause',pos:pos()})}
function skip(d){if(!v)return;var m=dur()||1e9;SEN.send({t:'seek',pos:Math.max(0,Math.min(m,v.currentTime+d))})}
function nav(d){var b=document.querySelector('.lbNav button[data-n="'+d+'"]');if(b)b.click();else if(SEN.toast)SEN.toast(T('pl.nonav'))}
function paint(f){f=Math.max(0,Math.min(1,f||0));fill.style.width=f*100+'%';thumb.style.left=f*100+'%';t1.textContent=fmt(f*dur())}
function applyVol(){
  if(!v)return;
  if(S.dub){v.muted=true;S.dub.a.volume=S.vol;S.dub.a.muted=S.muted}else{v.muted=S.muted;v.volume=S.vol}
  ui.classList.toggle('muted',S.muted||S.vol===0);
}
function show(){
  if(!ui)return;
  if(S.lock){ui.classList.add('lk');clearTimeout(S.lkT);S.lkT=setTimeout(function(){ui.classList.remove('lk')},2500);return}
  ui.classList.add('on');clearTimeout(S.hideT);
  if(v&&!v.paused&&!S.menu&&!S.drag&&S.kind!=='audio')S.hideT=setTimeout(hide,3500);
}
function hide(){if(S.menu||S.drag||S.kind==='audio')return;ui.classList.remove('on')}

/* ---------- fullscreen / lock ---------- */
function 
