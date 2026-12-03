(function(){
'use strict';
var SEN=window.SEN; if(!SEN||SEN.dr)return;
var SA=window.senApp||null;
var st=SEN.st;
var STUN=[{urls:'stun:stun.l.google.com:19302'}];
function T(k){return SEN.t?SEN.t(k):k}
function sig(to,data){try{SEN.send({t:'sig',to:to,data:data})}catch(e){}}
function rnd(){return Math.random().toString(36).slice(2,10)}
function myId(){return st&&st.me&&st.me.id}
function mkey(m){return m?(m.key||m.url||((m.name||'')+':'+(m.size||''))):''}
function vid(){var p=SEN.player;return p&&p.video||null}
function runNow(){var v=vid();return !!v&&!v.paused&&!v.seeking&&!v.ended}
function isMem(id){return ((st&&st.members)||[]).some(function(x){return x.id===id})}
function nameOf(id){var m=((st&&st.members)||[]).filter(function(x){return x.id===id})[0];return m?(m.name||''):''}
var iceC=null;
function ice(){
  if(iceC&&Date.now()-iceC.t<300000)return Promise.resolve(iceC.l);
  return Promise.resolve().then(function(){return SEN.api('ice')}).then(function(r){return r&&r.iceServers}).catch(function(){return null}).then(function(l){
    if(!l||!l.length)l=STUN;
    iceC={t:Date.now(),l:l};return l;
  });
}
function iceNow(){return (iceC&&iceC.l)||STUN}
/* ================= سمت دارندهٔ برنامهٔ ویندوز (فرستندهٔ صدا) ================= */
var rel={},ctx=null,bv=null;
function AC(){
  if(ctx&&ctx.state!=='closed')return ctx;
  var C=window.AudioContext||window.webkitAudioContext;ctx=new C();return ctx;
}
function go(r){
  var v=vid();if(!v||!r.a||!r.base)return;
  var run=runNow();
  var t=Math.max(0,(v.currentTime||0)+r.off+(run?r.lat:0));
  r.t0=t;r.rs=Date.now();r.run0=run;r.lm=0;
  r.a.src=r.base+'?t='+t.toFixed(2)+'&n='+(++r.n);
  if(run)r.a.play().catch(function(){});
}
function drop(id){
  var r=rel[id];if(!r)return;
  delete rel[id];
  clearTimeout(r.dt);
  if(r.pc){try{r.pc.close()}catch(e){}}
  if(r.a){try{r.a.pause();r.a.removeAttribute('src');r.a.load()}catch(e){}}
  if(r.node){try{r.node.disconnect()}catch(e){}}
}
function dropAll(){Object.keys(rel).forEach(drop)}
function onWant(from,d){
  var di=SEN.dubInfo&&SEN.dubInfo();
  if(!SA||!SA.dubOpen||!di||di.key!==d.key||!Number.isInteger(d.i))return;
  if(!di.streams.some(function(x){return x.i===d.i}))return;
  drop(from);
  var r=rel[from]={id:from,sid:String(d.sid||''),i:d.i,key:di.key,off:.3,lat:.7,a:null,node:null,dest:null,pc:null,q:[],base:'',t0:0,n:0,rs:0,run0:false,lm:0,dt:0};
  function bad(){if(rel[from]===r){sig(from,{k:'dr-no',sid:r.sid});drop(from)}}
  SA.dubOpen(di.src,d.i).then(function(x){
    if(rel[from]!==r)return;
    if(!x||!x.ok){bad();return}
    r.base=x.url;
    var c=AC();try{c.resume()}catch(e){}
    var a=new Audio();a.crossOrigin='anonymous';a.preload='auto';r.a=a;
    r.node=c.createMediaElementSource(a);
    r.dest=c.createMediaStreamDestination();
    r.node.connect(r.dest);
    a.addEventListener('playing',function(){
      if(r.a!==a||!r.run0||r.lm)return;
      r.lm=1;
      var l=(Date.now()-r.rs)/1000;
      r.lat=Math.min(2.5,Math.max(.15,r.lat*.4+l*.6));
    });
    return ice().then(function(l){
      if(rel[from]!==r)return;
      var pc=new RTCPeerConnection({iceServers:l,bundlePolicy:'max-bundle'});
      r.pc=pc;
      var tk=r.dest.stream.getAudioTracks()[0];
      if(!tk){bad();return}
      pc.addTrack(tk,r.dest.stream);
      pc.onicecandidate=function(e){if(e.candidate)sig(from,{k:'dr-ice',sid:r.sid,c:e.candidate.toJSON()})};
      pc.onconnectionstatechange=function(){
        if(rel[from]!==r)return;
        var cs=pc.connectionState;
        if(cs==='connected')clearTimeout(r.dt);
        else if(cs==='failed'||cs==='closed')drop(from);
        else if(cs==='disconnected'){clearTimeout(r.dt);r.dt=setTimeout(function(){if(rel[from]===r&&pc.connectionState!=='connected')drop(from)},10000)}
      };
      go(r);
      return pc.createOffer().then(function(o){return pc.setLocalDescription(o)}).then(function(){
        sig(from,{k:'dr-offer',sid:r.sid,d:{type:'offer',sdp:pc.localDescription.sdp}});
      });
    });
  }).catch(bad);
}
function tickA(){
  var v=vid();
  if(v&&v!==bv){
    bv=v;
    v.addEventListener('seeked',function(){Object.keys(rel).forEach(function(k){go(rel[k])})});
  }
  var di=SEN.dubInfo&&SEN.dubInfo();
  Object.keys(rel).forEach(function(k){
    var r=rel[k];
    if(!di||di.key!==r.key||!isMem(k)){drop(k);return}
    var a=r.a;if(!a||!v)return;
    if(!runNow()){if(!a.paused)a.pause();return}
    if(a.paused&&a.readyState>=2)a.play().catch(function(){});
    var since=Date.now()-r.rs,diff=((v.currentTime||0)+r.off)-(r.t0+a.currentTime);
    if((a.currentTime>.3||since>6000)&&since>2500&&Math.abs(diff)>.4){go(r);return}
    a.playbackRate=(v.playbackRate||1)*(1+((a.currentTime>.3&&Math.abs(diff)>.06)?Math.max(-.06,Math.min(.06,diff*.4)):0));
  });
}
function announce(){
  var di=SEN.dubInfo&&SEN.dubInfo();
  if(!SA||!di)return;
  var me0=myId();
  var list=di.streams.slice(0,6).map(function(x){return {i:x.i,codec:x.codec,lang:x.lang,ch:x.ch,title:x.title}});
  ((st&&st.members)||[]).forEach(function(m){if(m.id!==me0)sig(m.id,{k:'dr-have',key:di.key,list:list})});
}
/* ================= سمت بیننده (مرورگر یا اپ بدون ffmpeg) ================= */
var offers={},cur=null;
function offerList(){
  var p=SEN.player;
  if(!p||p.mode!=='play'||!p.media)return [];
  var k=mkey(p.media),out=[];
  Object.keys(offers).forEach(function(id){
    var o=offers[id];
    if(Date.now()-o.ts>25000||!isMem(id)){delete offers[id];return}
    if(o.key!==k||!o.list.length)return;
    out.push({from:id,name:nameOf(id),list:o.list});
  });
  return out;
}
function stop(notify){
  var c=cur;if(!c)return;
  cur=null;
  clearTimeout(c.tm);clearTimeout(c.dt);
  if(notify)sig(c.from,{k:'dr-stop',sid:c.sid});
  if(c.pc){try{c.pc.close()}catch(e){}}
  try{c.a.pause();c.a.srcObject=null}catch(e){}
}
function fail(c){
  if(cur!==c)return;
  stop(true);
  try{SEN.toast&&SEN.toast(T('dr.fail'),6000)}catch(e){}
  if(SEN.emit)SEN.emit('dr:end');
}
function pick(from,i){
  stop(true);
  var sid=rnd(),a=new Audio();a.autoplay=true;a.preload='auto';
  var c=cur={from:from,i:i,sid:sid,pc:null,a:a,q:[],ms:null,dt:0,tm:0};
  var p=SEN.player,key=mkey(p&&p.media);
  ice().then(function(){
    if(cur!==c)return;
    sig(from,{k:'dr-want',key:key,i:i,sid:sid});
    c.tm=setTimeout(function(){if(cur===c&&!c.ms)fail(c)},20000);
  });
  return a;
}
function onOffer(from,d){
  var c=cur;
  if(!c||from!==c.from||String(d.sid)!==c.sid||!d.d)return;
  if(c.pc){try{c.pc.close()}catch(e){}}
  var pc=new RTCPeerConnection({iceServers:iceNow(),bundlePolicy:'max-bundle'});
  c.pc=pc;c.q=[];
  pc.onicecandidate=function(e){if(e.candidate)sig(from,{k:'dr-ice',sid:c.sid,c:e.candidate.toJSON()})};
  pc.ontrack=function(e){
    var ms=(e.streams&&e.streams[0])||new MediaStream([e.track]);
    c.ms=ms;clearTimeout(c.tm);
    try{c.a.srcObject=ms}catch(x){}
    c.a.play().catch(function(){});
  };
  pc.onconnectionstatechange=function(){
    if(cur!==c||c.pc!==pc)return;
    var cs=pc.connectionState;
    if(cs==='connected')clearTimeout(c.dt);
    else if(cs==='failed'||cs==='closed')fail(c);
    else if(cs==='disconnected'){clearTimeout(c.dt);c.dt=setTimeout(function(){if(cur===c&&pc.connectionState!=='connected')fail(c)},8000)}
  };
  pc.setRemoteDescription(d.d)
    .then(function(){var q=c.q;c.q=[];q.forEach(function(x){pc.addIceCandidate(x).catch(function(){})});return pc.createAnswer()})
    .then(function(a){return pc.setLocalDescription(a)})
    .then(function(){sig(from,{k:'dr-answer',sid:c.sid,d:{type:'answer',sdp:pc.localDescription.sdp}})})
    .catch(function(){fail(c)});
}
/* ================= پیام‌های سیگنال ================= */
SEN.on('ws:sig',function(m){
  var d=m&&m.data;if(!d||typeof d!=='object'||String(d.k||'').indexOf('dr-')!==0)return;
  var from=m.from;
  switch(d.k){
    case 'dr-have':
      if(Array.isArray(d.list))offers[from]={key:String(d.key||''),list:d.list.slice(0,6),ts:Date.now()};
      break;
    case 'dr-want':onWant(from,d);break;
    case 'dr-offer':onOffer(from,d);break;
    case 'dr-answer':{
      var r=rel[from];
      if(r&&r.pc&&String(d.sid)===r.sid&&r.pc.signalingState==='have-local-offer'&&d.d){
        r.pc.setRemoteDescription(d.d).then(function(){var q=r.q;r.q=[];q.forEach(function(x){r.pc.addIceCandidate(x).catch(function(){})})}).catch(function(){});
      }
      break;
    }
    case 'dr-ice':{
      if(!d.c)break;
      var r2=rel[from];
      if(r2&&String(d.sid)===r2.sid){if(r2.pc&&r2.pc.remoteDescription)r2.pc.addIceCandidate(d.c).catch(function(){});else r2.q.push(d.c)}
      else if(cur&&cur.from===from&&String(d.sid)===cur.sid){
        if(cur.pc&&cur.pc.remoteDescription)cur.pc.addIceCandidate(d.c).catch(function(){});else cur.q.push(d.c);
      }
      break;
    }
    case 'dr-off':{
      var r3=rel[from];
      if(r3&&String(d.sid)===r3.sid){var x=Number(d.off);if(isFinite(x)){r3.off=Math.max(-3,Math.min(6,.3+x));go(r3)}}
      break;
    }
    case 'dr-stop':{var r4=rel[from];if(r4&&String(d.sid)===r4.sid)drop(from);break}
    case 'dr-no':if(cur&&cur.from===from&&String(d.sid)===cur.sid)fail(cur);break;
  }
});
SEN.on('ws:log',function(){announce()});
SEN.on('player:media',function(){setTimeout(announce,1500)});
SEN.on('room:leave',function(){dropAll();stop(false);offers={}});
setInterval(tickA,250);
setInterval(announce,8000);
SEN.dr={
  offers:offerList,
  pick:pick,
  stop:function(){stop(true)},
  off:function(x){if(cur)sig(cur.from,{k:'dr-off',sid:cur.sid,off:x})}
};
})();
