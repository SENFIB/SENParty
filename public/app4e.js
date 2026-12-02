(function(){
'use strict';
var SEN=window.SEN; if(!SEN) return;
SEN.mods=SEN.mods||[]; SEN.mods.push('4e');
function T(k){return SEN.t?SEN.t(k):k}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
if(SEN.addI18n)SEN.addI18n({
fa:{'sc.sad':'غمگین','sc.happy':'شاد','sc.calm':'آرام','sc.energy':'پرانرژی','sc.night':'شب پرستاره','sc.snow':'برفی','sc.sakura':'بهاری','sc.space':'فضایی','sc.random':'تصادفی','sc.song':'در حال پخش'},
en:{'sc.sad':'Sad','sc.happy':'Happy','sc.calm':'Calm','sc.energy':'Energetic','sc.night':'Starry night','sc.snow':'Snowy','sc.sakura':'Spring','sc.space':'Space','sc.random':'Random','sc.song':'Now playing'},
ar:{'sc.sad':'حزين','sc.happy':'سعيد','sc.calm':'هادئ','sc.energy':'حماسي','sc.night':'ليل مرصع بالنجوم','sc.snow':'ثلجي','sc.sakura':'ربيعي','sc.space':'فضائي','sc.random':'عشوائي','sc.song':'يُشغَّل الآن'}
});
function wave(y,a){return 'M0 '+y+' q25 -'+a+' 50 0 '+'t50 0 '.repeat(11)+'V300 H0z'}
function rain(n){var s='';for(var i=0;i<n;i++){var x=(i*37)%420;s+='<line class="scRn" x1="'+x+'" y1="-20" x2="'+(x-6)+'" y2="0" style="animation-duration:'+(.6+(i%5)*.12).toFixed(2)+'s;animation-delay:-'+((i%7)*.4).toFixed(1)+'s"/>'}return s}
function balloons(n){var s='',c=['#ff6b6b','#ffd93d','#6bcB77','#4d96ff','#ff9ff3','#ff9f43'];for(var i=0;i<n;i++){var x=20+(i*53)%360;s+='<g transform="translate('+x+',0)"><g class="scBal" style="animation-duration:'+(9+(i%5)*2)+'s;animation-delay:-'+((i*2.3)%11).toFixed(1)+'s"><ellipse rx="11" ry="14" fill="'+c[i%6]+'"/><path d="M0 14 q-4 14 0 28" stroke="#fff" fill="none" opacity=".7"/></g></g>'}return s}
function leaves(n){var s='',c=['#e0742a','#c4501f','#e8a33c','#a8391a'];for(var i=0;i<n;i++){var x=(i*53)%400,d=7+(i%5)*1.6;s+='<g transform="translate('+x+',-20)"><g class="scLf" style="animation-duration:'+d+'s;animation-delay:-'+((i*1.7)%d).toFixed(1)+'s"><path class="scLs" d="M0 0 q7 -9 14 0 q-7 9 -14 0z" fill="'+c[i%4]+'"/></g></g>'}return s}
function petals(n){var s='',c=['#ffb7d5','#ff9ec4','#ffd6e7','#ffc2dc'];for(var i=0;i<n;i++){var x=(i*47)%400,d=8+(i%5)*1.5;s+='<g transform="translate('+x+',-20)"><g class="scLf" style="animation-duration:'+d+'s;animation-delay:-'+((i*1.9)%d).toFixed(1)+'s"><ellipse class="scLs" rx="6" ry="3.4" fill="'+c[i%4]+'"/></g></g>'}return s}
function embers(n){var s='';for(var i=0;i<n;i++){var x=(i*61)%400;s+='<circle class="scEm" cx="'+x+'" cy="215" r="'+(1.5+(i%3))+'" fill="#ffcf4a" style="animation-duration:'+(3+(i%4))+'s;animation-delay:-'+((i*1.1)%5).toFixed(1)+'s"/>'}return s}
function hlines(){var s='';for(var i=0;i<8;i++){var y=160+i*20;s+='<line x1="0" x2="400" y1="'+y+'" y2="'+y+'" stroke="#ff2e88" stroke-width="1.2" opacity=".8"/>'}return s}
function vlines(){var s='';for(var x=-400;x<=800;x+=100)s+='<line x1="200" y1="180" x2="'+x+'" y2="300" stroke="#ff2e88" stroke-width="1" opacity=".55"/>';return s}
function stars(n,h){var s='';for(var i=0;i<n;i++){var x=(i*47+13)%400,y=(i*29+7)%h,r=(.6+(i%3)*.5).toFixed(1);s+='<circle class="scTw" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" style="animation-duration:'+(1.5+(i%5)*.6).toFixed(1)+'s;animation-delay:-'+((i%7)*.5).toFixed(1)+'s"/>'}return s}
function snow(n){var s='';for(var i=0;i<n;i++){var x=(i*43)%410,d=6+(i%6)*1.3;s+='<circle class="scSn" cx="'+x+'" cy="-10" r="'+(1.2+(i%3)*.8).toFixed(1)+'" fill="#fff" style="animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+((i*1.3)%d).toFixed(1)+'s"/>'}return s}
function pine(x,y,k){return '<g transform="translate('+x+','+y+') scale('+k+')"><path d="M0 -52 L15 -24 H7 L20 2 H-20 L-7 -24 H-15z" fill="#1f3a40"/><path d="M0 -52 L8 -36 H-8z" fill="#eef3fa" opacity=".9"/><rect x="-2.5" y="2" width="5" height="9" fill="#3b2a20"/></g>'}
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
'<rect y="180" width="400" height="120" fill="#12002b"/><g clip-path="url(#en3)">'+vlines()+'<g class="scGr">'+hlines()+'</g></g>'+embers(14)+'</svg>'},
night:function(){return SV+'<defs><linearGradient id="ni1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset=".65" stop-color="#14204a"/><stop offset="1" stop-color="#2a3a72"/></linearGradient><radialGradient id="ni2"><stop offset="0" stop-color="#fff7d6" stop-opacity=".6"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></radialGradient></defs>'+
'<rect width="400" height="300" fill="url(#ni1)"/>'+stars(46,170)+
'<circle class="scGlow" cx="300" cy="80" r="70" fill="url(#ni2)"/><circle cx="300" cy="80" r="26" fill="#fff4cf"/><circle cx="292" cy="74" r="5" fill="#eadfae" opacity=".7"/><circle cx="310" cy="88" r="3.5" fill="#eadfae" opacity=".6"/>'+
'<g class="scSh" style="animation-duration:7s;animation-delay:-2s"><line x1="0" y1="0" x2="34" y2="-15" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>'+
'<g transform="translate(0,50)"><g class="scSh" style="animation-duration:11s;animation-delay:-7s"><line x1="0" y1="0" x2="30" y2="-13" stroke="#cfe3ff" stroke-width="1.4" stroke-linecap="round"/></g></g>'+
'<path d="M0 232 L60 176 L120 218 L190 150 L260 214 L330 172 L400 222 V300 H0z" fill="#0a1030"/>'+
'<rect y="236" width="400" height="64" fill="#0b1438"/>'+
'<g class="scRef"><rect x="278" y="244" width="44" height="3" rx="1.5" fill="#fff4cf" opacity=".55"/><rect x="286" y="254" width="28" height="3" rx="1.5" fill="#fff4cf" opacity=".4"/><rect x="292" y="264" width="16" height="3" rx="1.5" fill="#fff4cf" opacity=".3"/></g>'+
'<g class="scWv" style="animation-duration:8s"><path d="'+wave(262,5)+'" fill="#081030" opacity=".7"/></g>'+
'<g class="scWv" style="animation-duration:5s"><path d="'+wave(282,6)+'" fill="#050a22"/></g></svg>'},
snow:function(){return SV+'<defs><linearGradient id="sn1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a5e"/><stop offset=".65" stop-color="#8d9fc4"/><stop offset="1" stop-color="#e6d9d0"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#sn1)"/>'+stars(18,110)+
'<circle class="scGlow" cx="80" cy="64" r="34" fill="#fff6e0" opacity=".25"/><circle cx="80" cy="64" r="17" fill="#fff6e0" opacity=".9"/>'+
'<path d="M0 200 Q100 165 200 198 T400 185 V300 H0z" fill="#cfd9ec"/>'+pine(40,205,1.1)+pine(78,210,.8)+pine(350,200,1)+pine(318,206,.75)+
'<path d="M0 248 Q120 214 260 244 T400 234 V300 H0z" fill="#f2f6fc"/>'+
'<rect x="225" y="222" width="50" height="32" fill="#5a3b28"/><rect x="266" y="198" width="7" height="18" fill="#3b2a20"/>'+
'<path d="M216 224 L250 198 L284 224z" fill="#2f2420"/><path d="M221 223 L250 202 L279 223 Q250 215 221 223z" fill="#fff"/>'+
'<rect class="scWin" x="237" y="232" width="13" height="13" fill="#ffcf6b"/><rect x="236" y="231" width="15" height="15" fill="none" stroke="#2f2420" stroke-width="1.5"/>'+
'<circle class="scSm" cx="269" cy="196" r="5" fill="#e9edf5" style="animation-delay:0s"/><circle class="scSm" cx="269" cy="196" r="5" fill="#e9edf5" style="animation-delay:-1.5s"/><circle class="scSm" cx="269" cy="196" r="5" fill="#e9edf5" style="animation-delay:-3s"/>'+
snow(38)+'</svg>'},
sakura:function(){return SV+'<defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9e0"/><stop offset=".7" stop-color="#ffe6d0"/><stop offset="1" stop-color="#fff5dd"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#sk1)"/>'+
'<circle class="scGlow" cx="80" cy="84" r="52" fill="#fff" opacity=".35"/><circle cx="80" cy="84" r="30" fill="#fff8ea"/>'+
'<g class="scCl1"><ellipse cx="180" cy="70" rx="46" ry="11" fill="#fff" opacity=".8"/><ellipse cx="210" cy="62" rx="30" ry="9" fill="#fff" opacity=".8"/></g>'+
'<path d="M0 210 Q100 170 210 205 T400 195 V300 H0z" fill="#b6dfa6"/><path d="M0 250 Q130 212 250 246 T400 236 V300 H0z" fill="#8fcb86"/>'+
'<g class="scSw"><path d="M410 28 Q335 38 285 80 T185 104" fill="none" stroke="#5b3a2e" stroke-width="7" stroke-linecap="round"/><path d="M300 62 Q292 34 272 20" fill="none" stroke="#5b3a2e" stroke-width="4" stroke-linecap="round"/>'+
'<g fill="#ffb3d1"><circle cx="372" cy="34" r="15"/><circle cx="338" cy="46" r="17"/><circle cx="304" cy="66" r="16"/><circle cx="270" cy="90" r="17"/><circle cx="238" cy="100" r="15"/><circle cx="206" cy="104" r="14"/><circle cx="276" cy="22" r="13"/></g>'+
'<g fill="#ff8fba" opacity=".85"><circle cx="360" cy="42" r="9"/><circle cx="322" cy="56" r="10"/><circle cx="286" cy="80" r="9"/><circle cx="252" cy="96" r="9"/><circle cx="292" cy="30" r="8"/></g>'+
'<g fill="#ffe0ee" opacity=".9"><circle cx="384" cy="26" r="8"/><circle cx="346" cy="38" r="8"/><circle cx="262" cy="104" r="8"/><circle cx="222" cy="108" r="7"/></g></g>'+
petals(20)+'</svg>'},
space:function(){return SV+'<defs><linearGradient id="sp1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04020c"/><stop offset="1" stop-color="#190a38"/></linearGradient><radialGradient id="sp2" cx=".35" cy=".3"><stop offset="0" stop-color="#ffd59a"/><stop offset=".6" stop-color="#d9772f"/><stop offset="1" stop-color="#7a2f12"/></radialGradient><filter id="sp9"><feGaussianBlur stdDeviation="18"/></filter></defs>'+
'<rect width="400" height="300" fill="url(#sp1)"/>'+
'<g filter="url(#sp9)"><ellipse cx="290" cy="90" rx="110" ry="50" fill="#7a3cff" opacity=".4"/><ellipse cx="320" cy="220" rx="90" ry="40" fill="#ff4fa3" opacity=".3"/><ellipse cx="90" cy="250" rx="90" ry="34" fill="#2f7bff" opacity=".3"/></g>'+
stars(70,300)+
'<g class="scSh" style="animation-duration:9s;animation-delay:-4s"><line x1="0" y1="0" x2="36" y2="-16" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>'+
'<g class="scFl"><circle cx="130" cy="170" r="46" fill="url(#sp2)"/><ellipse cx="130" cy="170" rx="80" ry="17" transform="rotate(-20 130 170)" fill="none" stroke="#f6d9a8" stroke-width="5" opacity=".65"/>'+
'<g class="scOrb" style="transform-origin:130px 170px"><circle cx="218" cy="170" r="7" fill="#cfd6ff"/></g></g>'+
'<circle cx="330" cy="70" r="14" fill="#aab6ff" opacity=".9"/><circle cx="325" cy="66" r="4" fill="#8794e8" opacity=".7"/></svg>'}
};
var NAMES=['sad','happy','calm','energy','night','snow','sakura','space'];
var CHIPS=[['sad','🌙'],['happy','☀️'],['calm','🍃'],['energy','🔥'],['night','🌌'],['snow','❄️'],['sakura','🌸'],['space','🪐'],['random','🎲']];
var bars='';for(var i=0;i<30;i++)bars+='<i style="animation-duration:'+(.45+((i*7)%10)/10*.9).toFixed(2)+'s;animation-delay:-'+(i*.13).toFixed(2)+'s"></i>';
var css=document.createElement('style');
css.textContent=
'#senMus{position:absolute;inset:0;z-index:20;display:none;overflow:hidden;border-radius:inherit;direction:ltr;background:#0b0b14}'+
'#stageWrap.mplay #senMus{display:block}'+
'#senMus .sm-bg{position:absolute;inset:0}#senMus .sm-bg svg{position:absolute;inset:0;width:100%;height:100%}'+
'#senMus .sm-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.08),rgba(0,0,0,.6))}'+
'#senMus .sm-card{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);width:min(86%,460px);padding:20px 20px 16px;border-radius:28px;background:rgba(10,8,18,.4);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,225,160,.3);box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center;color:#fff}'+
'#senMus .sm-eq{display:flex;gap:4px;align-items:flex-end;justify-content:center;height:54px}'+
'#senMus .sm-eq i{width:5px;height:100%;border-radius:3px;background:linear-gradient(var(--gold2,#f5d77a),var(--gold,#d4af37));transform-origin:bottom;transform:scaleY(.18);animation:smEq 1s ease-in-out infinite alternate;animation-play-state:paused}'+
'#senMus.pl .sm-eq i{animation-play-state:running}@keyframes smEq{from{transform:scaleY(.15)}to{transform:scaleY(1)}}'+
'#senMus .sm-t{margin:12px 0 4px;font-size:clamp(18px,3.4vw,26px);font-weight:800;color:#fff;word-break:break-word;unicode-bidi:plaintext}'+
'#senMus .sm-s{margin:0;opacity:.75;font-size:13px;color:#fff}'+
'#senMus .sm-sc{position:absolute;left:0;right:0;bottom:168px;display:flex;justify-content:center;gap:7px;flex-wrap:wrap;padding:0 10px}'+
'#senMus .sm-sc button{font:inherit;font-size:12px;font-weight:600;color:#fff;background:rgba(10,8,18,.5);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:5px 11px;cursor:pointer;transition:transform .15s}'+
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
'.scEm{animation:scEmm linear infinite}@keyframes scEmm{from{transform:translateY(0);opacity:1}to{transform:translateY(-200px);opacity:0}}'+
'.scTw{animation:scTwk ease-in-out infinite alternate}@keyframes scTwk{from{opacity:.15}to{opacity:1}}'+
'.scSh{opacity:0;animation:scShk linear infinite}@keyframes scShk{0%{transform:translate(380px,0);opacity:0}6%{opacity:1}28%{transform:translate(160px,96px);opacity:0}100%{transform:translate(160px,96px);opacity:0}}'+
'.scSn{animation:scSnk linear infinite}@keyframes scSnk{to{transform:translate(24px,320px)}}'+
'.scWin{animation:scWn 3s ease-in-out infinite alternate}@keyframes scWn{from{opacity:.7}to{opacity:1}}'+
'.scSm{transform-box:fill-box;transform-origin:center;animation:scSmk 4.5s ease-out infinite}@keyframes scSmk{0%{transform:translate(0,0) scale(.6);opacity:.7}100%{transform:translate(16px,-48px) scale(1.9);opacity:0}}'+
'.scGlow{transform-box:fill-box;transform-origin:center;animation:scGw 5s ease-in-out infinite alternate}@keyframes scGw{to{transform:scale(1.2);opacity:.6}}'+
'.scRef{transform-box:fill-box;transform-origin:center;animation:scGg 4s ease-in-out infinite alternate}'+
'.scSw{transform-box:fill-box;transform-origin:100% 0;animation:scSwy 6s ease-in-out infinite alternate}@keyframes scSwy{to{transform:rotate(2.5deg)}}'+
'.scOrb{animation:scSp 14s linear infinite}'+
'.scFl{animation:scFlt 9s ease-in-out infinite alternate}@keyframes scFlt{to{transform:translateY(12px)}}';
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
