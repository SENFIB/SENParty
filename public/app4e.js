(function(){
'use strict';
var SEN=window.SEN; if(!SEN) return;
SEN.mods=SEN.mods||[]; SEN.mods.push('4e');
function q(s){return document.querySelector(s)}
function T(k){return SEN.t?SEN.t(k):k}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

if(SEN.addI18n)SEN.addI18n({
fa:{'sc.sad':'غمگین','sc.happy':'شاد','sc.calm':'آرام','sc.energy':'پرانرژی','sc.random':'تصادفی','sc.song':'در حال پخش'},
en:{'sc.sad':'Sad','sc.happy':'Happy','sc.calm':'Calm','sc.energy':'Energetic','sc.random':'Random','sc.song':'Now playing'},
ar:{'sc.sad':'حزين','sc.happy':'سعيد','sc.calm':'هادئ','sc.energy':'حماسي','sc.random':'عشوائي','sc.song':'يُشغَّل الآن'}
});

function wave(y,a){return 'M0 '+y+' q25 -'+a+' 50 0 '+'t50 0 '.repeat(11)+'V300 H0z'}
function rain(n){var s='';for(var i=0;i<n;i++){var x=(i*37)%420;s+='<line class="scRn" x1="'+x+'" y1="-20" x2="'+(x-6)+'" y2="0" style="animation-duration:'+(.6+(i%5)*.12).toFixed(2)+'s;animation-delay:-'+((i%7)*.4).toFixed(1)+'s"/>'}return s}
function balloons(n){var s='',c=['#ff6b6b','#ffd93d','#6bcB77','#4d96ff','#ff9ff3','#ff9f43'];for(var i=0;i<n;i++){var x=20+(i*53)%360;s+='<g transform="translate('+x+',0)"><g class="scBal" style="animation-duration:'+(9+(i%5)*2)+'s;animation-delay:-'+((i*2.3)%11).toFixed(1)+'s"><ellipse rx="11" ry="14" fill="'+c[i%6]+'"/><path d="M0 14 q-4 14 0 28" stroke="#fff" fill="none" opacity=".7"/></g></g>'}return s}
function leaves(n){var s='',c=['#e0742a','#c4501f','#e8a33c','#a8391a'];for(var i=0;i<n;i++){var x=(i*53)%400,d=7+(i%5)*1.6;s+='<g transform="translate('+x+',-20)"><g class="scLf" style="animation-duration:'+d+'s;animation-delay:-'+((i*1.7)%d).toFixed(1)+'s"><path class="scLs" d="M0 0 q7 -9 14 0 q-7 9 -14 0z" fill="'+c[i%4]+'"/></g></g>'}return s}
function embers(n){var s='';for(var i=0;i<n;i++){var x=(i*61)%400;s+='<circle class="scEm" cx="'+x+'" cy="215" r="'+(1.5+(i%3))+'" fill="#ffcf4a" style="animation-duration:'+(3+(i%4))+'s;animation-delay:-'+((i*1.1)%5).toFixed(1)+'s"/>'}return s}
function hlines(){var s='';for(var i=0;i<8;i++){var y=160+i*20;s+='<line x1="0" x2="400" y1="'+y+'" y2="'+y+'" stroke="#ff2e88" stroke-width="1.2" opacity=".8"/>'}return s}
function vlines(){var s='';for(var x=-400;x<=800;x+=100)s+='<line x1="200" y1="180" x2="'+x+'" y2="300" stroke="#ff2e88" stroke-width="1" opacity=".55"/>';return s}
var SV='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
var ART={
sad:function(){return SV+'<defs><linearGradient id="sa1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a33"/><stop offset=".6" stop-color="#5b3f66"/><stop offset="1" stop-color="#c9795f"/></linearGradient><linearGradient id="sa2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3358"/><stop offset="1" stop-color="#0a0d1c"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#sa1)"/><g class="scSunk"><circle cx="200" cy="170" r="40" fill="#ffb07a" opacity=".8"/></g>'+
'<g class="scCl1"><ellipse cx="90" cy="70" rx="60" ry="12" fill="#2a2342" opacity=".7"/><ellipse cx="130" cy="82" rx="50" ry="9" fill="#2a2342" opacity=".6"/></g>'+
'<g class="scCl2"><ellipse cx="300" cy="110" rx="70" ry="11" fill="#33284a" opacity=".6"/></g>'+
'<rect y="172" width="400" height="130" fill="url(#sa2)"/>'+
'<g class="scGl"><rect x="170" y="180" width="60" height="3" rx="1.5" fill="#ffb07a" opacity=".5"/><rect x="180" y="190" width="40" height="3" rx="1.5" fill="#ffb07a" opacity=".4"/><rect x="188" y="200" width="24" height="3" rx="1.5" fill="#ffb07a" opacity=".3"/></g>'+
'<g class="scWv" style="animation-duration:9s"><path d="'+wave(195,7)+'" fill="#26224a" opacity=".65"/></g>'+
'<g class="scWv" style="animation-duration:6s"><path d="'+wave(225,9)+'" fill="#171a38" opacity=".8"/></g>'+
'<g class="scWv" style="animation-duration:4s"><path d="'+wave(255,10)+'" fill="#0c0e22"/></g>'+rain(22)+'</svg>'},
happy:function(){return SV+'<defs><linearGradient id="ha1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb4f5"/><stop offset="1" stop-color="#fff2b0"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#ha1)"/><circle cx="320" cy="70" r="46" fill="#ffe066" opacity=".35"/>'+
'<g class="scSpin" style="transform-origin:320px 70px"><g stroke="#ffd43b" stroke-width="3" stroke-linecap="round"><line x1="320" y1="14" x2="320" y2="26"/><line x1="320" y1="114" x2="320" y2="126"/><line x1="264" y1="70" x2="276" y2="70"/><line x1="364" y1="70" x2="376" y2="70"/><line x1="280" y1="30" x2="288" y2="38"/><line x1="352" y1="102" x2="360" y2="110"/><line x1="360" y1="30" x2="352" y2="38"/><line x1="288" y1="102" x2="280" y2="110"/></g></g>'+
'<circle cx="320" cy="70" r="30" fill="#ffd43b"/>'+
'<g class="scCl1"><ellipse cx="90" cy="60" rx="38" ry="12" fill="#fff"/><ellipse cx="115" cy="52" rx="26" ry="11" fill="#fff"/></g><g class="scCl2"><ellipse cx="220" cy="105" rx="34" ry="10" fill="#fff" opacity=".9"/></g>'+
'<path d="M0 230 Q100 170 200 215 T400 200 V300 H0z" fill="#66bb6a"/><path d="M0 262 Q120 212 240 257 T400 240 V300 H0z" fill="#43a047"/>'+balloons(9)+'</svg>'},
calm:function(){return SV+'<defs><linearGradient id="ca1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a3f"/><stop offset=".5" stop-color="#d9622b"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#ca1)"/><circle class="scPulse" cx="200" cy="190" r="70" fill="#ffd27a" opacity=".25"/><circle cx="200" cy="190" r="44" fill="#ffd27a" opacity=".9"/>'+
'<path d="M0 215 Q100 190 200 210 T400 205 V300 H0z" fill="#7a3a1e"/>'+
'<rect x="66" y="165" width="8" height="75" fill="#2b1810"/><circle cx="70" cy="150" r="30" fill="#c4501f"/><circle cx="48" cy="166" r="22" fill="#e0742a"/><circle cx="93" cy="166" r="24" fill="#b8431b"/><circle cx="70" cy="128" r="20" fill="#e89a3c"/>'+
'<rect x="326" y="178" width="7" height="65" fill="#2b1810"/><circle cx="330" cy="165" r="26" fill="#b8431b"/><circle cx="310" cy="178" r="19" fill="#e89a3c"/><circle cx="351" cy="178" r="20" fill="#c4501f"/><circle cx="330" cy="146" r="17" fill="#e0742a"/>'+
'<path d="M0 238 Q200 218 400 238 V300 H0z" fill="#2a170d"/>'+leaves(16)+'</svg>'},
energy:function(){return SV+'<defs><linearGradient id="en1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0221"/><stop offset=".55" stop-color="#4a0a6b"/><stop offset="1" stop-color="#ff2e88"/></linearGradient><linearGradient id="en2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ff2e88"/></linearGradient><clipPath id="en3"><rect y="180" width="400" height="120"/></clipPath></defs>'+
'<rect width="400" height="300" fill="url(#en1)"/>'+
'<g class="scBeat" style="transform-origin:200px 150px"><circle cx="200" cy="150" r="56" fill="url(#en2)"/><rect x="140" y="152" width="120" height="3" fill="#4d0b6d"/><rect x="140" y="163" width="120" height="4" fill="#4d0b6d"/><rect x="140" y="175" width="120" height="5" fill="#4d0b6d"/></g>'+
'<path d="M0 182 L60 140 L110 176 L170 128 L230 178 L300 134 L360 170 L400 148 V182 H0z" fill="#1a0536"/><path d="M0 182 L60 140 L110 176 L170 128 L230 178 L300 134 L360 170 L400 148" fill="none" stroke="#ff5cc8" stroke-width="1.2" opacity=".7"/>'+
'<rect y="180" width="400" height="120" fill="#12002b"/><g clip-path="url(#en3)">'+vlines()+'<g class="scGr">'+hlines()+'</g></g>'+embers(14)+'</svg>'}
};
var NAMES=['sad','happy','calm','energy'],CHIPS=[['sad','🌙'],['happy','☀️'],['calm','🍃'],['energy','🔥'],['random','🎲']];

var bars='';for(var i=0;i<30;i++)bars+='<i style="animation-duration:'+(.45+((i*7)%10)/10*.9).toFixed(2)+'s;animation-delay:-'+(i*.13).toFixed(2)+'s"></i>';
var css=document.createElement('style');
css.textContent=
'#senMus{position:absolute;inset:0;z-index:20;display:none;overflow:hidden;border-radius:inherit;direction:ltr;background:#0b0b14}'+
'#stageWrap.mplay #senMus{display:block}'+
'#senMus .sm-bg{position:absolute;inset:0}#senMus .sm-bg svg{position:absolute;inset:0;width:100%;height:100%}'+
'#senMus .sm-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.08),rgba(0,0,0,.55))}'+
'#senMus .sm-card{position:absolute;left:50%;top:36%;transform:translate(-50%,-50%);width:min(86%,460px);padding:22px 20px 18px;border-radius:28px;background:rgba(10,8,18,.4);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,225,160,.3);box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center;color:#fff}'+
'#senMus .sm-eq{display:flex;gap:4px;align-items:flex-end;justify-content:center;height:58px}'+
'#senMus .sm-eq i{width:5px;height:100%;border-radius:3px;background:linear-gradient(var(--gold2,#f5d77a),var(--gold,#d4af37));transform-origin:bottom;transform:scaleY(.18);animation:smEq 1s ease-in-out infinite alternate;animation-play-state:paused}'+
'#senMus.pl .sm-eq i{animation-play-state:running}@keyframes smEq{from{transform:scaleY(.15)}to{transform:scaleY(1)}}'+
'#senMus .sm-t{margin:14px 0 4px;font-size:clamp(18px,3.4vw,26px);font-weight:700;color:#fff;word-break:break-word;unicode-bidi:plaintext}'+
'#senMus .sm-s{margin:0;opacity:.75;font-size:13px;color:#fff}'+
'#senMus .sm-sc{position:absolute;left:0;right:0;bottom:124px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;padding:0 10px}'+
'#senMus .sm-sc button{font:inherit;font-size:13px;color:#fff;background:rgba(10,8,18,.5);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:6px 13px;cursor:pointer;transition:transform .15s}'+
'#senMus .sm-sc button:active{transform:scale(.93)}'+
'#senMus .sm-sc button.on{background:linear-gradient(135deg,var(--gold2,#f5d77a),var(--gold,#d4af37));color:#1a1200;border-color:transparent;font-weight:700}'+
'.scRn{stroke:#cfd8ff;stroke-opacity:.35;stroke-width:1;animation:scRf linear infinite}@keyframes scRf{to{transform:translate(-40px,330px)}}'+
'.scSunk{animation:scSk 40s ease-in-out infinite alternate}@keyframes scSk{to{transform:translateY(34px)}}'+
'.scCl1{animation:scCd 60s linear infinite alternate}.scCl2{animation:scCd 80s linear infinite alternate-reverse}@keyframes scCd{to{transform:translateX(60px)}}'+
'.scGl{transform-origin:200px 190px;animation:scGg 4s ease-in-out infinite alternate}@keyframes scGg{from{opacity:.4;transform:scaleX(.8)}to{opacity:1;transform:scaleX(1.1)}}'+
'.scWv{animation:scWw linear infinite}@keyframes scWw{to{transform:translateX(-100px)}}'+
'.scSpin{animation:scSp 30s linear infinite}@keyframes scSp{to{transform:rotate(360deg)}}'+
'.scBal{animation:scRs linear infinite}@keyframes scRs{from{transform:translateY(340px)}to{transform:translateY(-70px)}}'+
'.scPulse{transform-origin:200px 190px;animation:scPl 5s ease-in-out infinite alternate}@keyframes scPl{to{transform:scale(1.25);opacity:.4}}'+
'.scLf{animation:scLfl linear infinite}@keyframes scLfl{to{transform:translateY(340px)}}'+
'.scLs{transform-box:fill-box;transform-origin:center;animation:scLsw 2.4s ease-in-out infinite alternate}@keyframes scLsw{from{transform:translateX(-14px) rotate(-40deg)}to{transform:translateX(14px) rotate(50deg)}}'+
'.scBeat{animation:scBt .6s ease-in-out infinite alternate}@keyframes scBt{to{transform:scale(1.07)}}'+
'.scGr{animation:scGrr 1s linear infinite}@keyframes scGrr{to{transform:translateY(20px)}}'+
'.scEm{animation:scEmm linear infinite}@keyframes scEmm{from{transform:translateY(0);opacity:1}to{transform:translateY(-200px);opacity:0}}';
document.head.appendChild(css);

var el=null,bg,tt,ss,cur='sad',shown='',rndAt=0,lastKey='';
try{cur=localStorage.getItem('sen-scene2')||'sad'}catch(e){}
if(!ART[cur]&&cur!=='random')cur='sad';
function pick(not){var l=NAMES.filter(function(x){return x!==not});return l[Math.floor(Math.random()*l.length)]}
function cleanName(n){return String(n||'').replace(/\.[a-z0-9]{2,5}$/i,'')}

function build(){
  if(el)return true;
  var w=document.getElementById('stageWrap');if(!w)return false;
  el=document.createElement('div');el.id='senMus';
  el.innerHTML='<div class="sm-bg"></div><div class="sm-card"><div class="sm-eq">'+bars+'</div><h2 class="sm-t" dir="auto"></h2><p class="sm-s"></p></div><div class="sm-sc"></div>';
  w.appendChild(el);
  bg=el.querySelector('.sm-bg');tt=el.querySelector('.sm-t');ss=el.querySelector('.sm-s');
  el.querySelector('.sm-sc').addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    cur=b.getAttribute('data-s');rndAt=0;lastKey='';
    try{localStorage.setItem('sen-scene2',cur)}catch(x){}
    tick();
  });
  return true;
}
function chips(){
  var c=el.querySelector('.sm-sc'),h='';
  CHIPS.forEach(function(x){h+='<button data-s="'+x[0]+'" class="'+(cur===x[0]?'on':'')+'">'+x[1]+' '+esc(T('sc.'+x[0]))+'</button>'});
  if(c.getAttribute('data-h')!==h){c.setAttribute('data-h',h);c.innerHTML=h}
}
function tick(){
  if(!build())return;
  var w=document.getElementById('stageWrap');
  if(!w||!w.classList.contains('mplay'))return;
  var p=SEN.player,m=(p&&p.media)||{},key=(m.key||m.url||m.name||'')+'';
  if(cur==='random'){
    if(key!==lastKey||!rndAt||Date.now()-rndAt>35000){shown=pick(shown);rndAt=Date.now()}
  }else shown=cur;
  lastKey=key;
  if(bg.getAttribute('data-r')!==shown){bg.setAttribute('data-r',shown);bg.innerHTML=ART[shown]()}
  var n=cleanName(m.name);if(tt.textContent!==n)tt.textContent=n;
  var sl=T('sc.song')+' · '+T('sc.'+(cur==='random'?'random':shown));if(ss.textContent!==sl)ss.textContent=sl;
  el.classList.toggle('pl',!!(p&&p.video&&!p.video.paused));
  chips();
}
setInterval(tick,500);
SEN.on('player:media',function(){rndAt=0;setTimeout(tick,150)});
SEN.on('lang',function(){var c=el&&el.querySelector('.sm-sc');if(c)c.setAttribute('data-h','');tick()});

/* بارگذاری فایل‌های بخش‌های بعدی (در صورت وجود) */
['i','j','k','l','m'].forEach(function(c){
  var s=document.createElement('script');s.src='/app4'+c+'.js';s.async=false;s.onerror=function(){};
  document.body.appendChild(s);
});
})();
