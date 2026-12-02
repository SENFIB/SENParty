(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addI18n) return;
SEN.mods=SEN.mods||[]; if(SEN.mods.indexOf('4l')>=0) return; SEN.mods.push('4l');
var D=document;
function T(k,p){return SEN.t(k,p)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
SEN.addI18n({
fa:{'rm.title':'👑 مدیریت اتاق','rm.admin':'ادمین اتاق: {name}',
 'rm.open':'همه آزاد باشند (بدون نیاز به اجازه)',
 'rm.openD':'اگر خاموش باشد، هر کس بخواهد فیلم یا آهنگ جدیدی پخش کند، ابتدا باید ادمین اجازه بدهد.',
 'rm.noteMember':'برای پخش فیلم یا آهنگ جدید باید ادمین اتاق اجازه بدهد. پخش، توقف و جلو و عقب‌کردن برای همه آزاد است.',
 'rm.allowed':'همیشه مجاز:','rm.give':'واگذاری مدیریت به…','rm.giveBtn':'واگذاری',
 'rm.del':'🗑 حذف اتاق','rm.delAsk':'اتاق «{room}» برای همیشه حذف شود؟ همهٔ اعضا بیرون می‌روند و گفتگو، لیست‌ها و رأی‌ها پاک می‌شوند.',
 'rm.deleted':'اتاق توسط {name} حذف شد','rm.wait':'درخواست تو برای ادمین ({name}) فرستاده شد. منتظر اجازه بمان…',
 'rm.ok':'ادمین اجازه داد','rm.no':'ادمین اجازه نداد','rm.req':'{name} می‌خواهد «{title}» را پخش کند',
 'rm.once':'فقط این بار','rm.always':'همیشه','rm.deny':'نه',
 'rm.pw':'🔑 رمز اتاق','rm.pwOn':'رمز دارد','rm.pwOff':'بدون رمز (هر کس کد اتاق را بداند وارد می‌شود)',
 'rm.pwPh':'رمز تازه (حداقل ۴ کاراکتر)','rm.pwSave':'ثبت رمز','rm.pwClear':'حذف رمز',
 'rm.pwD':'با عوض‌کردن رمز، کسانی که قبلاً وارد شده بودند و الان بیرون هستند، دوباره باید رمز را بزنند.',
 'rm.pwOk':'رمز ذخیره شد','rm.pwShort':'رمز حداقل ۴ کاراکتر باشد','rm.pwGone':'رمز حذف شد',
 'rm.inv':'🔗 کپی لینک دعوت','rm.invNew':'ساخت لینک تازه','rm.invCopied':'لینک دعوت کپی شد','rm.invReset':'لینک قبلی باطل شد؛ لینک تازه ساخته شد'},
en:{'rm.title':'👑 Room management','rm.admin':'Room admin: {name}',
 'rm.open':'Everyone is free (no permission needed)',
 'rm.openD':'When off, anyone who wants to play a new movie or song must first get the admin’s permission.',
 'rm.noteMember':'The room admin must allow you to play a new movie or song. Play, pause and seeking are free for everyone.',
 'rm.allowed':'Always allowed:','rm.give':'Hand over admin to…','rm.giveBtn':'Hand over',
 'rm.del':'🗑 Delete room','rm.delAsk':'Delete room “{room}” permanently? Everyone is removed and chat, lists and polls are erased.',
 'rm.deleted':'The room was deleted by {name}','rm.wait':'Your request was sent to the admin ({name}). Please wait…',
 'rm.ok':'The admin allowed it','rm.no':'The admin declined','rm.req':'{name} wants to play “{title}”',
 'rm.once':'Only this time','rm.always':'Always','rm.deny':'No',
 'rm.pw':'🔑 Room password','rm.pwOn':'Has a password','rm.pwOff':'No password (anyone who knows the room code can enter)',
 'rm.pwPh':'New password (at least 4 characters)','rm.pwSave':'Save password','rm.pwClear':'Remove password',
 'rm.pwD':'When you change the password, people who joined before and are currently out must enter it again.',
 'rm.pwOk':'Password saved','rm.pwShort':'Password must be at least 4 characters','rm.pwGone':'Password removed',
 'rm.inv':'🔗 Copy invite link','rm.invNew':'New link','rm.invCopied':'Invite link copied','rm.invReset':'The old link no longer works; a new one was made'},
ar:{'rm.title':'👑 إدارة الغرفة','rm.admin':'مشرف الغرفة: {name}',
 'rm.open':'الجميع أحرار (بدون إذن)',
 'rm.openD':'عند الإيقاف، يجب على كل من يريد تشغيل فيلم أو أغنية جديدة أن يحصل أولاً على إذن المشرف.',
 'rm.noteMember':'يجب أن يسمح لك مشرف الغرفة بتشغيل فيلم أو أغنية جديدة. التشغيل والإيقاف والتقديم متاحة للجميع.',
 'rm.allowed':'مسموح دائماً:','rm.give':'نقل الإشراف إلى…','rm.giveBtn':'نقل',
 'rm.del':'🗑 حذف الغرفة','rm.delAsk':'حذف الغرفة «{room}» نهائياً؟ سيخرج الجميع وتُمسح الدردشة والقوائم والتصويتات.',
 'rm.deleted':'تم حذف الغرفة بواسطة {name}','rm.wait':'تم إرسال طلبك إلى المشرف ({name}). يرجى الانتظار…',
 'rm.ok':'سمح المشرف','rm.no':'رفض المشرف','rm.req':'{name} يريد تشغيل «{title}»',
 'rm.once':'هذه المرة فقط','rm.always':'دائماً','rm.deny':'لا',
 'rm.pw':'🔑 كلمة مرور الغرفة','rm.pwOn':'لها كلمة مرور','rm.pwOff':'بدون كلمة مرور (يدخل كل من يعرف رمز الغرفة)',
 'rm.pwPh':'كلمة مرور جديدة (٤ أحرف على الأقل)','rm.pwSave':'حفظ','rm.pwClear':'حذف كلمة المرور',
 'rm.pwD':'عند تغيير كلمة المرور، يحتاج من دخل سابقاً وهو خارج الآن إلى إدخالها من جديد.',
 'rm.pwOk':'تم حفظ كلمة المرور','rm.pwShort':'كلمة المرور ٤ أحرف على الأقل','rm.pwGone':'تم حذف كلمة المرور',
 'rm.inv':'🔗 نسخ رابط الدعوة','rm.invNew':'رابط جديد','rm.invCopied':'تم نسخ رابط الدعوة','rm.invReset':'الرابط القديم لم يعد يعمل؛ تم إنشاء رابط جديد'}
});
var R={owner:'',open:false,allow:[],locked:false,inv:''};
function me(){var u=SEN.st&&SEN.st.user;return String((u&&u.name)||'').toLowerCase()}
function admin(){return !!R.owner&&R.owner.toLowerCase()===me()}
function setRoom(x){R={owner:(x&&x.owner)||'',open:!!(x&&x.open),allow:(x&&x.allow)||[],locked:!!(x&&x.locked),inv:(x&&x.inv)||''};render();card()}
SEN.roomInfo=function(){return R};
SEN.isAdmin=admin;
function inviteLink(){return location.origin+'/?r='+encodeURIComponent(SEN.st.room)+'&i='+encodeURIComponent(R.inv)}
function copyText(s,okMsg){
  function done(){SEN.toast(okMsg)}
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(done,function(){window.prompt('',s)});return}
  }catch(e){}
  try{
    var ta=D.createElement('textarea');ta.value=s;ta.style.position='fixed';ta.style.opacity='0';D.body.appendChild(ta);ta.select();
    var ok=D.execCommand('copy');ta.remove();if(ok){done();return}
  }catch(e){}
  window.prompt('',s);
}
/* ───── بخش «مدیریت اتاق» در تنظیمات ───── */
function box(){
  var ms=D.getElementById('mSet'); if(!ms) return null;
  var b=D.getElementById('roomBox');
  if(!b){
    b=D.createElement('div'); b.id='roomBox'; b.className='roomBox'; b.hidden=true;
    var slot=D.getElementById('lookSlot'), sh=ms.querySelector('.sheet');
    if(slot&&slot.parentNode) slot.parentNode.insertBefore(b,slot); else if(sh) sh.appendChild(b); else return null;
    b.addEventListener('change',function(e){
      if(e.target.id==='rbOpen') SEN.send({t:'room-set',open:e.target.checked});
    });
    b.addEventListener('click',function(e){
      var t=e.target;
      var rv=t.closest&&t.closest('[data-rv]');
      if(rv){SEN.send({t:'room-set',revoke:rv.getAttribute('data-rv')});return}
      if(t.id==='rbGiveBtn'){
        var v=D.getElementById('rbGive').value;
        if(v) SEN.send({t:'room-set',owner:v});
        return;
      }
      if(t.id==='rbPassBtn'){
        var inp=D.getElementById('rbPass'), pv=(inp.value||'').trim();
        if(pv.length<4){SEN.toast(T('rm.pwShort'));return}
        SEN.send({t:'room-set',pass:pv}); inp.value=''; SEN.toast(T('rm.pwOk'));
        return;
      }
      if(t.id==='rbPassClr'){SEN.send({t:'room-set',pass:''});SEN.toast(T('rm.pwGone'));return}
      if(t.id==='rbInv'){ if(R.inv) copyText(inviteLink(),T('rm.invCopied')); return }
      if(t.id==='rbInvNew'){SEN.send({t:'room-set',newInv:true});SEN.toast(T('rm.invReset'));return}
      if(t.id==='rbDel'){
        if(window.confirm(T('rm.delAsk',{room:SEN.st.room}))) SEN.send({t:'room-delete'});
      }
    });
  }
  return b;
}
function others(){
  var seen={},out=[],m=(SEN.st&&SEN.st.members)||[],mine=me();
  m.forEach(function(x){var k=String(x.name).toLowerCase();if(k===mine||seen[k])return;seen[k]=1;out.push(x.name)});
  return out;
}
function render(){
  var b=box(); if(!b) return;
  var ae=D.activeElement; if(ae&&ae.id==='rbPass') return;
  if(!SEN.st||!SEN.st.room||!R.owner){b.hidden=true;b.innerHTML='';return}
  b.hidden=false;
  var h='<div class="rb-t">'+esc(T('rm.title'))+'</div><div class="rb-s">'+esc(T('rm.admin',{name:R.owner}))+'</div>';
  if(admin()){
    h+='<label class="rb-r"><span>'+esc(T('rm.open'))+'</span><input type="checkbox" class="sw" id="rbOpen"'+(R.open?' checked':'')+'></label>';
    h+='<div class="rb-h">'+esc(T('rm.openD'))+'</div>';
    if(R.allow.length){
      h+='<div class="rb-h">'+esc(T('rm.allowed'))+'</div><div class="rb-c">'+
        R.allow.map(function(n){return '<span class="rb-chip">'+esc(n)+' <b data-rv="'+esc(n)+'">✕</b></span>'}).join('')+'</div>';
    }
    h+='<div class="rb-t2">'+esc(T('rm.pw'))+' — '+esc(R.locked?T('rm.pwOn'):T('rm.pwOff'))+'</div>';
    h+='<div class="rb-r"><input id="rbPass" dir="ltr" autocomplete="off" placeholder="'+esc(T('rm.pwPh'))+'"><button type="button" id="rbPassBtn">'+esc(T('rm.pwSave'))+'</button>'+
      (R.locked?'<button type="button" id="rbPassClr">'+esc(T('rm.pwClear'))+'</button>':'')+'</div>';
    h+='<div class="rb-h">'+esc(T('rm.pwD'))+'</div>';
    h+='<div class="rb-r"><button type="button" id="rbInv">'+esc(T('rm.inv'))+'</button><button type="button" id="rbInvNew">'+esc(T('rm.invNew'))+'</button></div>';
    var o=others();
    if(o.length){
      h+='<div class="rb-r"><select id="rbGive"><option value="">'+esc(T('rm.give'))+'</option>'+
        o.map(function(n){return '<option value="'+esc(n)+'">'+esc(n)+'</option>'}).join('')+'</select>'+
        '<button type="button" id="rbGiveBtn">'+esc(T('rm.giveBtn'))+'</button></div>';
    }
    h+='<button type="button" class="rb-del" id="rbDel">'+esc(T('rm.del'))+'</button>';
  }else{
    h+='<div class="rb-h">'+esc(T('rm.noteMember'))+'</div>';
  }
  b.innerHTML=h;
}
/* ───── کارت درخواست برای ادمین ───── */
var reqs={};
function card(){
  var c=D.getElementById('permCard'), ids=Object.keys(reqs);
  if(!admin()||!ids.length){if(c)c.remove();return}
  if(!c){
    c=D.createElement('div'); c.id='permCard'; c.className='permCard'; D.body.appendChild(c);
    c.addEventListener('click',function(e){
      var b=e.target.closest('button[data-a]'); if(!b) return;
      var rid=b.getAttribute('data-r'), a=b.getAttribute('data-a');
      SEN.send({t:'perm-res',rid:rid,ok:a!=='no',always:a==='always'});
      delete reqs[rid]; card();
    });
  }
  c.innerHTML=ids.map(function(rid){
    var q=reqs[rid];
    return '<div class="pc-i"><div class="pc-t">'+(q.type==='audio'?'🎵':'🎬')+' '+esc(T('rm.req',{name:q.by,title:q.name}))+'</div>'+
      '<div class="pc-b"><button data-a="once" data-r="'+esc(rid)+'">✔ '+esc(T('rm.once'))+'</button>'+
      '<button data-a="always" data-r="'+esc(rid)+'">⭐ '+esc(T('rm.always'))+'</button>'+
      '<button data-a="no" data-r="'+esc(rid)+'" class="no">✕ '+esc(T('rm.deny'))+'</button></div></div>';
  }).join('');
}
setInterval(function(){
  var n=Date.now(),ch=false;
  Object.keys(reqs).forEach(function(k){if(n-reqs[k].ts>300000){delete reqs[k];ch=true}});
  if(ch) card();
},30000);
/* ───── رویدادها ───── */
SEN.on('ws:init',function(m){reqs={};if(m&&m.room) setRoom(m.room);});
SEN.on('ws:room',function(m){setRoom(m)});
SEN.on('ws:log',function(){render()});
SEN.on('ws:perm-req',function(m){
  if(!m||!m.rid) return;
  reqs[m.rid]={by:m.by,name:m.name,type:m.type,ts:Date.now()};
  card();
});
SEN.on('ws:perm',function(m){
  if(!m) return;
  if(m.st==='wait') SEN.toast(T('rm.wait',{name:m.owner||R.owner}));
  else if(m.st==='ok') SEN.toast(T('rm.ok'));
  else if(m.st==='no') SEN.toast(T('rm.no'));
});
SEN.on('ws:room-deleted',function(m){
  SEN.toast(T('rm.deleted',{name:(m&&m.by)||''}));
  try{SEN.closeAll()}catch(e){}
  try{SEN.leaveRoom()}catch(e){}
  try{if(SEN.route)SEN.route()}catch(e){}
});
SEN.on('room:leave',function(){R={owner:'',open:false,allow:[],locked:false,inv:''};reqs={};render();card()});
SEN.on('lang',function(){render();card()});
var sb=D.getElementById('setBtn'); if(sb) sb.addEventListener('click',render);
var st=D.createElement('style');
st.textContent=
'.roomBox{margin:12px 0;padding:12px;border:1px solid var(--line,#ffffff22);border-radius:14px;background:var(--card2,#ffffff0d);display:flex;flex-direction:column;gap:8px}'+
'.roomBox[hidden]{display:none}'+
'.roomBox .rb-t{font-weight:700;color:var(--gold,#d4a437)}'+
'.roomBox .rb-t2{font-weight:700;font-size:13px;margin-top:6px}'+
'.roomBox .rb-s{font-size:13px}'+
'.roomBox .rb-h{font-size:12px;color:var(--muted,#999);line-height:1.8}'+
'.roomBox .rb-r{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}'+
'.roomBox .rb-r select,.roomBox .rb-r input[type=text],.roomBox .rb-r input:not([type]){flex:1;min-width:0;padding:9px;border-radius:10px;background:var(--card,#1b1b24);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit}'+
'.roomBox button{padding:8px 12px;border-radius:10px;background:var(--card,#1b1b24);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit;cursor:pointer}'+
'.roomBox .rb-c{display:flex;flex-wrap:wrap;gap:6px}'+
'.roomBox .rb-chip{padding:3px 10px;border-radius:999px;background:var(--card,#1b1b24);border:1px solid var(--line,#ffffff22);font-size:12px}'+
'.roomBox .rb-chip b{cursor:pointer;opacity:.7;margin-inline-start:4px}'+
'.roomBox .rb-del{border-color:#e5534b;color:#e5534b;align-self:flex-start}'+
'.permCard{position:fixed;z-index:95;top:calc(var(--hh,56px) + 10px);left:50%;transform:translateX(-50%);width:min(440px,calc(100% - 20px));display:flex;flex-direction:column;gap:8px}'+
'.permCard .pc-i{background:var(--bg,#0b0b0f);border:1px solid var(--gold,#d4a437);border-radius:16px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.5);color:var(--text,#fff)}'+
'.permCard .pc-t{font-weight:700;line-height:1.8;word-break:break-word}'+
'.permCard .pc-b{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}'+
'.permCard .pc-b button{flex:1;min-width:90px;padding:8px;border-radius:10px;border:1px solid var(--line,#ffffff22);background:var(--card2,#1f1f29);color:var(--text,#fff);font:inherit;cursor:pointer}'+
'.permCard .pc-b button[data-a=once]{background:linear-gradient(135deg,var(--gold2,#f3d46b),var(--gold3,#b8902a));color:#1a1405;border-color:transparent}'+
'.permCard .pc-b button.no{color:#e5534b;border-color:#e5534b}';
D.head.appendChild(st);
})();
