(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addI18n) return;
SEN.mods=SEN.mods||[]; if(SEN.mods.indexOf('4m')>=0) return; SEN.mods.push('4m');
var D=document, st=SEN.st, esc=SEN.esc;
function T(k,p){return SEN.t(k,p)}
SEN.addI18n({
fa:{'ly.noMedia':'ابتدا یک آهنگ پخش کن، بعد متنش را بگذار.','ly.none':'برای این آهنگ هنوز متنی گذاشته نشده است.',
 'ly.noSong':'هنوز آهنگی پخش نمی‌شود.','ly.by':'گذاشته‌شده توسط {name}',
 'ly.edit':'✏️ گذاشتن یا عوض‌کردن متن','ly.ph':'متن آهنگ را اینجا بچسبان…',
 'ly.save':'ثبت برای همه','ly.file':'📂 انتخاب فایل .lrc یا .txt','ly.clear':'🗑 پاک‌کردن',
 'ly.saved':'متن آهنگ برای همه گذاشته شد','ly.cleared':'متن آهنگ پاک شد','ly.sync':'همگام با آهنگ','ly.plain':'متن ساده',
 'ly.hint':'فایل .lrc همگام با آهنگ، خط‌به‌خط جلو می‌رود. متن ساده فقط نمایش داده می‌شود.','ly.off':'به اتاق وصل نیستی'},
en:{'ly.noMedia':'Play a song first, then add its lyrics.','ly.none':'No lyrics have been added for this song yet.',
 'ly.noSong':'No song is playing yet.','ly.by':'Added by {name}',
 'ly.edit':'✏️ Add or change lyrics','ly.ph':'Paste the lyrics here…',
 'ly.save':'Save for everyone','ly.file':'📂 Pick a .lrc or .txt file','ly.clear':'🗑 Clear',
 'ly.saved':'Lyrics shared with the room','ly.cleared':'Lyrics cleared','ly.sync':'Synced','ly.plain':'Plain text',
 'ly.hint':'A .lrc file follows the song line by line. Plain text is only displayed.','ly.off':'Not connected to the room'},
ar:{'ly.noMedia':'شغّل أغنية أولاً ثم أضف كلماتها.','ly.none':'لم تتم إضافة كلمات لهذه الأغنية بعد.',
 'ly.noSong':'لا توجد أغنية قيد التشغيل.','ly.by':'أضافها {name}',
 'ly.edit':'✏️ إضافة أو تغيير الكلمات','ly.ph':'الصق كلمات الأغنية هنا…',
 'ly.save':'حفظ للجميع','ly.file':'📂 اختيار ملف .lrc أو .txt','ly.clear':'🗑 مسح',
 'ly.saved':'تمت مشاركة الكلمات مع الغرفة','ly.cleared':'تم مسح الكلمات','ly.sync':'متزامن','ly.plain':'نص عادي',
 'ly.hint':'ملف .lrc يتحرك مع الأغنية سطراً بسطر. النص العادي يُعرض فقط.','ly.off':'غير متصل بالغرفة'}
});
var P=D.getElementById('pLyric'); if(!P) return;
var map={}, parsed=null, parsedFor='', active=-1;
function hash(s){var h=5381;s=String(s);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
function media(){return SEN.player&&SEN.player.media||null}
function mkey(){var m=media();return m?String(m.name||'')+'|'+(m.size||0):''}
function kvKey(){var k=mkey();return k?'ly_'+hash(k).toString(36):''}
function pv(v){if(typeof v==='string'){try{return JSON.parse(v)}catch(e){return null}}return v}
/* ---------- تجزیهٔ LRC ---------- */
function parseText(text){
  var lines=String(text).split(/\r?\n/), out=[], off=0, re=/\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  lines.forEach(function(line){
    var mo=line.match(/^\s*\[offset:\s*(-?\d+)\s*\]/i); if(mo){off=(+mo[1])/1000;return}
    var stamps=[],m,last=0; re.lastIndex=0;
    while((m=re.exec(line))){
      stamps.push((+m[1])*60+(+m[2])+(m[3]?(+m[3])/Math.pow(10,m[3].length):0));
      last=re.lastIndex;
    }
    if(!stamps.length) return;
    var tx=line.slice(last).trim();
    stamps.forEach(function(t){out.push({t:t,s:tx})});
  });
  if(out.length>=2){
    out.sort(function(a,b){return a.t-b.t});
    out.forEach(function(x){x.t=Math.max(0,x.t-off)});
    return {sync:true,lines:out};
  }
  return {sync:false,lines:lines.map(function(s){return{t:0,s:s}})};
}
/* ---------- نمایش ---------- */
function build(){
  P.innerHTML='<div class="ly"><div class="ly-h"><b id="lyName"></b><small id="lyBy"></small></div>'+
  '<div id="lyBox" class="ly-box"></div>'+
  '<details class="ly-ed" id="lyEd"><summary id="lyEdS"></summary>'+
  '<textarea id="lyTa" dir="auto" rows="6"></textarea>'+
  '<div class="ly-b"><button type="button" id="lySave" class="ly-gold"></button><button type="button" id="lyFile"></button><button type="button" id="lyClr"></button></div>'+
  '<div class="ly-hint" id="lyHint"></div></details></div>';
  var s=D.createElement('style');
  s.textContent='.ly{display:flex;flex-direction:column;gap:10px;padding:12px;flex:1;min-height:0}'+
  '.ly-h{display:flex;flex-direction:column;gap:2px}.ly-h b{color:var(--gold);word-break:break-word}.ly-h small{color:var(--muted)}'+
  '.ly-box{flex:1;min-height:140px;overflow-y:auto;text-align:center;font-size:16px;line-height:2.1;padding:12px;border-radius:14px;background:var(--card2);border:1px solid var(--line);position:relative}'+
  '.ly-box .ly-l{opacity:.5;transition:opacity .25s,color .25s,font-size .25s;padding:0 4px;word-break:break-word}'+
  '.ly-box .ly-l.on{opacity:1;color:var(--gold);font-size:19px;font-weight:800}'+
  '.ly-box .ly-p{padding:0 4px;word-break:break-word;min-height:1.4em}.ly-empty{color:var(--muted);padding:30px 8px;font-size:14px}'+
  '.ly-ed{border:1px solid var(--line);border-radius:14px;padding:8px 10px;background:var(--card)}.ly-ed summary{cursor:pointer;font-weight:700;padding:4px 0}'+
  '.ly-ed textarea{width:100%;margin-top:8px;padding:10px;border-radius:12px;background:var(--card2);color:var(--text);border:1px solid var(--line);resize:vertical;font:inherit;outline:none}'+
  '.ly-b{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ly-b button{flex:1;min-width:110px;padding:9px 10px;border-radius:10px;background:var(--card2);color:var(--text);border:1px solid var(--line);font:inherit;cursor:pointer}'+
  '.ly-b .ly-gold{background:linear-gradient(135deg,var(--gold2),var(--gold3));color:#1a1405;border-color:transparent;font-weight:700}'+
  '.ly-hint{color:var(--muted);font-size:12px;line-height:1.8;margin-top:6px}';
  D.head.appendChild(s);
  D.getElementById('lySave').onclick=function(){save(D.getElementById('lyTa').value)};
  D.getElementById('lyFile').onclick=pickFile;
  D.getElementById('lyClr').onclick=clearLy;
}
function texts(){
  D.getElementById('lyEdS').textContent=T('ly.edit');
  D.getElementById('lyTa').placeholder=T('ly.ph');
  D.getElementById('lySave').textContent=T('ly.save');
  D.getElementById('lyFile').textContent=T('ly.file');
  D.getElementById('lyClr').textContent=T('ly.clear');
  D.getElementById('lyHint').textContent=T('ly.hint');
}
function refresh(){
  var box=D.getElementById('lyBox'); if(!box) return;
  var m=media(), k=kvKey(), rec=k?pv(map[k]):null;
  D.getElementById('lyName').textContent=m?(m.name||''):T('ly.noSong');
  D.getElementById('lyBy').textContent=(rec&&rec.o)?T('ly.by',{name:rec.o}):'';
  active=-1;
  if(!m){box.innerHTML='<div class="ly-empty">'+esc(T('ly.noMedia'))+'</div>';parsed=null;return}
  if(!rec||!rec.x){box.innerHTML='<div class="ly-empty">'+esc(T('ly.none'))+'</div>';parsed=null;D.getElementById('lyEd').open=true;return}
  if(parsedFor!==k+'|'+rec.x.length+'|'+hash(rec.x)){parsed=parseText(rec.x);parsedFor=k+'|'+rec.x.length+'|'+hash(rec.x)}
  var h='';
  parsed.lines.forEach(function(l,i){
    h+=parsed.sync?'<div class="ly-l" dir="auto" data-i="'+i+'">'+esc(l.s||'♪')+'</div>':'<div class="ly-p" dir="auto">'+esc(l.s)+'</div>';
  });
  box.innerHTML=h;
}
function tick(){
  if(!parsed||!parsed.sync||!P.classList.contains('on')) return;
  var v=SEN.player&&SEN.player.video; if(!v) return;
  var t=v.currentTime||0, L=parsed.lines, ix=-1;
  for(var i=0;i<L.length;i++){if(L[i].t<=t+0.15)ix=i;else break}
  if(ix===active) return;
  active=ix;
  var box=D.getElementById('lyBox'), els=box.querySelectorAll('.ly-l');
  for(var j=0;j<els.length;j++) els[j].classList.toggle('on',j===ix);
  if(ix>=0&&els[ix]){
    var el=els[ix];
    box.scrollTo({top:el.offsetTop-box.clientHeight/2+el.clientHeight/2,behavior:'smooth'});
  }
}
/* ---------- ثبت و پاک‌کردن ---------- */
function save(text){
  var m=media(), k=kvKey();
  if(!m||!k){SEN.toast(T('ly.noMedia'));return}
  text=String(text||'').replace(/\u0000/g,'').replace(/^\uFEFF/,'').slice(0,40000);
  if(!text.trim()) return;
  var val=JSON.stringify({mk:mkey(),nm:m.name||'',o:(st.user&&st.user.name)||'',x:text});
  if(!SEN.send({t:'set',key:k,value:val})){SEN.toast(T('ly.off'));return}
  D.getElementById('lyTa').value='';
  D.getElementById('lyEd').open=false;
  SEN.toast(T('ly.saved'));
}
function clearLy(){
  var k=kvKey(); if(!k) return;
  if(SEN.send({t:'set',key:k,value:null})) SEN.toast(T('ly.cleared'));
}
function decode(buf){
  var txt;
  try{txt=new TextDecoder('utf-8',{fatal:true}).decode(buf)}
  catch(e){try{txt=new TextDecoder('windows-1256').decode(buf)}catch(e2){txt=new TextDecoder().decode(buf)}}
  return txt.replace(/^\uFEFF/,'');
}
function pickFile(){
  if(!media()){SEN.toast(T('ly.noMedia'));return}
  var i=D.createElement('input'); i.type='file'; i.accept='.lrc,.txt,text/plain';
  i.onchange=function(){
    var f=i.files&&i.files[0]; if(!f) return;
    if(f.size>400000){SEN.toast('File too large');return}
    f.arrayBuffer().then(function(b){save(decode(b))});
  };
  i.click();
}
/* ---------- رویدادها ---------- */
SEN.on('ws:set',function(m){
  if(!m||m.key==null) return;
  var k=String(m.key).replace(/^kv:/,'');
  if(k.indexOf('ly_')!==0) return;
  if(m.value===null||m.value===undefined) delete map[k]; else map[k]=m.value;
  refresh();
});
SEN.on('room:enter',function(){map={};parsed=null;parsedFor='';refresh()});
SEN.on('room:leave',function(){map={};parsed=null;parsedFor='';refresh()});
SEN.on('player:media',function(){setTimeout(refresh,200)});
SEN.on('ws:media',function(){setTimeout(refresh,400)});
SEN.on('ws:init',function(){setTimeout(refresh,600)});
SEN.on('tab',function(t){if(t==='lyric'){refresh();tick()}});
SEN.on('lang',function(){texts();refresh()});
build(); texts(); refresh();
setInterval(tick,300);
})();
