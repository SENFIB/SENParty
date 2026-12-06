(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addI18n) return;
var st=SEN.st, esc=SEN.esc;
SEN.addI18n({
fa:{'lib.tonight':'امشب','lib.mine':'کتابخانهٔ من','lib.friends':'دوستان','lib.movies':'فیلم‌ها','lib.music':'موسیقی',
'lib.empty':'لیست خالی است. از «کتابخانهٔ من» یا «دوستان» آیتم اضافه کنید.','lib.addLink':'افزودن لینک','lib.linkName':'نام (اختیاری)','lib.add':'افزودن',
'lib.badLink':'لینک باید با http یا https شروع شود.','lib.poll':'رای‌گیری از این لیست','lib.pollV':'امشب چه ببینیم؟','lib.pollM':'امشب چه گوش دهیم؟',
'lib.pollNeed':'برای رای‌گیری دست‌کم دو آیتم در لیست لازم است.','lib.pollNew':'رای‌گیری تازه','lib.end':'پایان رای‌گیری','lib.win':'برنده','lib.tie':'(تساوی؛ به‌صورت تصادفی انتخاب شد)',
'lib.addDir':'افزودن پوشه','lib.addFiles':'افزودن فایل‌ها','lib.rescan':'به‌روزرسانی','lib.perm':'فعال‌سازی دسترسی','lib.noDirs':'هنوز پوشه‌ای اضافه نشده است.',
'lib.noFriends':'هنوز دوستی کتابخانه‌ای به اشتراک نگذاشته است.',
'lib.hint':'پوشه را باز کنید و فقط فایل‌های دلخواه را تیک بزنید؛ دوستان فقط فایل‌های تیک‌دار را در فهرست خود می‌بینند. خود فایل‌ها هرگز آپلود نمی‌شوند؛ فقط نامشان دیده می‌شود.',
'lib.hintMob':'در گوشی پوشه باز نمی‌شود؛ چند فایل (مثلاً همهٔ قسمت‌های یک سریال) را با هم انتخاب کنید. فهرست نام‌ها می‌ماند و دوستان آن را می‌بینند، ولی برای پخش از دستگاه شما باید فایل دوباره انتخاب شود.',
'lib.noNext':'آیتم بعدی در لیست امشب نیست.','lib.noPrev':'آیتم قبلی در لیست امشب نیست.','lib.noCur':'ابتدا چیزی را پخش کنید.',
'lib.dup':'این مورد قبلاً در لیست هست.','lib.added':'به لیست امشب اضافه شد.','lib.scanning':'در حال بررسی پوشه‌ها…',
'lib.needperm':'برای پخش خودکار از کتابخانه، در بخش «کتابخانهٔ من» دسترسی را فعال کنید.','lib.session':'فایل‌های انتخاب‌شده',
'lib.shared':'برای دوستان قابل‌مشاهده','lib.all':'انتخاب همه','lib.none':'برداشتن همه',
'lib.mobDir':'پوشه را باز کن و همهٔ فایل‌ها را انتخاب کن (در انتخاب‌گر: ⋮ ← انتخاب همه).',
'lib.permT':'برای پخش «{f}» از کتابخانهٔ تو، یک‌بار اجازهٔ دسترسی به پوشه‌ها را بده.',
'lib.picked':'{n} فایل اضافه شد.',
'lib.fromDev':'پخش از دستگاه او (فقط وقتی آنلاین است)','lib.ownerOff':'صاحب این فایل اکنون آنلاین نیست.',
'lib.askSent':'درخواست برای {n} فرستاده شد؛ منتظر تأیید او باشید.','lib.askT':'{n} می‌خواهد «{f}» را از دستگاه تو برای همه پخش کند.',
'lib.needT':'{n} فایل «{f}» را ندارد. از دستگاه تو برای همه پخش شود؟',
'lib.auto':'«{f}» را همه ندارند؛ از دستگاه تو برای همه پخش می‌شود.',
'lib.noShare':'پخش از دستگاه شما در این نسخه یا حساب ممکن نیست.',
'lib.askGo':'پخش','lib.askNo':'رد','lib.askBad':'فایل انتخاب‌شده «{f}» نیست. همان فایل را انتخاب کن.','lib.askDeny':'{n} درخواست را رد کرد.',
'lib.once':'فقط این بار','lib.always':'همیشه مجاز','lib.pickBtn':'انتخاب فایل','lib.revoke':'لغو',
'lib.okT':'افراد مجاز: بدون پرسش از دستگاه تو برایشان پخش می‌شود.','lib.okOn':'{n} مجاز شد. از «کتابخانهٔ من» می‌توانی لغو کنی.',
'lib.repickT':'از «{f}» بعد از بستن برنامه فقط نام مانده است. برای پخش، یک‌بار همان فایل را انتخاب کن.',
'lib.cold':'فایل‌هایی که بعد از بستن برنامه فقط نامشان مانده است، هنگام پخش یک‌بار از شما خواسته می‌شود دوباره انتخاب شوند.'},
en:{'lib.tonight':'Tonight','lib.mine':'My library','lib.friends':'Friends','lib.movies':'Movies','lib.music':'Music',
'lib.empty':'The list is empty. Add items from "My library" or "Friends".','lib.addLink':'Add link','lib.linkName':'Name (optional)','lib.add':'Add',
'lib.badLink':'The link must start with http or https.','lib.poll':'Poll from this list','lib.pollV':'What do we watch tonight?','lib.pollM':'What do we listen to tonight?',
'lib.pollNeed':'You need at least two items in the list for a poll.','lib.pollNew':'New poll','lib.end':'End poll','lib.win':'Winner','lib.tie':'(tie; picked randomly)',
'lib.addDir':'Add folder','lib.addFiles':'Add files','lib.rescan':'Refresh','lib.perm':'Enable access','lib.noDirs':'No folders added yet.',
'lib.noFriends':'No friend has shared a library yet.',
'lib.hint':'Open a folder and tick only the files you want; friends see only the ticked files in their list. Files are never uploaded; only names are shown.',
'lib.hintMob':'On a phone folders cannot be opened; pick several files together (e.g. all episodes of a series). The name list is kept and friends can see it, but to play from your device you must pick the file again.',
'lib.noNext':'No next item in tonight list.','lib.noPrev':'No previous item in tonight list.','lib.noCur':'Play something first.',
'lib.dup':'Already in the list.','lib.added':'Added to tonight list.','lib.scanning':'Scanning folders…',
'lib.needperm':'For auto-play from your library, enable access in "My library".','lib.session':'Picked files',
'lib.shared':'visible to friends','lib.all':'Select all','lib.none':'Clear all',
'lib.mobDir':'Open the folder and select all its files (in the picker: ⋮ → Select all).',
'lib.permT':'To play "{f}" from your library, allow access to your folders once.',
'lib.picked':'{n} files added.',
'lib.fromDev':'Play from their device (only while online)','lib.ownerOff':'The owner of this file is not online now.',
'lib.askSent':'Request sent to {n}; wait for approval.','lib.askT':'{n} wants to play "{f}" from your device for everyone.',
'lib.needT':'{n} does not have "{f}". Play it from your device for everyone?',
'lib.auto':'Not everyone has "{f}"; it is now played from your device for everyone.',
'lib.noShare':'Playing from your device is not possible in this version or account.',
'lib.askGo':'Play','lib.askNo':'Decline','lib.askBad':'The selected file is not "{f}". Pick that exact file.','lib.askDeny':'{n} declined the request.',
'lib.once':'Only once','lib.always':'Always allow','lib.pickBtn':'Pick file','lib.revoke':'Revoke',
'lib.okT':'Allowed people: played from your device for them without asking.','lib.okOn':'{n} is now allowed. You can revoke it in "My library".',
'lib.repickT':'Only the name of "{f}" remains after the app was closed. Pick that file once to play it.',
'lib.cold':'Files that only kept their name after the app was closed will ask you once to pick them again when played.'},
ar:{'lib.tonight':'الليلة','lib.mine':'مكتبتي','lib.friends':'الأصدقاء','lib.movies':'الأفلام','lib.music':'الموسيقى',
'lib.empty':'القائمة فارغة. أضف عناصر من «مكتبتي» أو «الأصدقاء».','lib.addLink':'إضافة رابط','lib.linkName':'الاسم (اختياري)','lib.add':'إضافة',
'lib.badLink':'يجب أن يبدأ الرابط بـ http أو https.','lib.poll':'تصويت من هذه القائمة','lib.pollV':'ماذا نشاهد الليلة؟','lib.pollM':'ماذا نسمع الليلة؟',
'lib.pollNeed':'يلزم عنصران على الأقل في القائمة للتصويت.','lib.pollNew':'تصويت جديد','lib.end':'إنهاء التصويت','lib.win':'الفائز','lib.tie':'(تعادل؛ اختير عشوائياً)',
'lib.addDir':'إضافة مجلد','lib.addFiles':'إضافة ملفات','lib.rescan':'تحديث','lib.perm':'تفعيل الوصول','lib.noDirs':'لم تتم إضافة مجلدات بعد.',
'lib.noFriends':'لم يشارك أي صديق مكتبة بعد.',
'lib.hint':'افتح المجلد وحدّد الملفات المطلوبة فقط؛ يرى الأصدقاء الملفات المحددة فقط. لا يتم رفع الملفات أبداً؛ تظهر الأسماء فقط.',
'lib.hintMob':'في الهاتف لا يمكن فتح المجلدات؛ اختر عدة ملفات معاً (مثل كل حلقات مسلسل). تبقى قائمة الأسماء ويراها الأصدقاء، ولكن للتشغيل من جهازك يجب اختيار الملف مرة أخرى.',
'lib.noNext':'لا يوجد عنصر تالٍ في قائمة الليلة.','lib.noPrev':'لا يوجد عنصر سابق في قائمة الليلة.','lib.noCur':'شغّل شيئاً أولاً.',
'lib.dup':'موجود في القائمة.','lib.added':'تمت الإضافة إلى قائمة الليلة.','lib.scanning':'جارٍ فحص المجلدات…',
'lib.needperm':'للتشغيل التلقائي من مكتبتك، فعّل الوصول في «مكتبتي».','lib.session':'الملفات المختارة',
'lib.shared':'ظاهر للأصدقاء','lib.all':'تحديد الكل','lib.none':'إلغاء الكل',
'lib.mobDir':'افتح المجلد وحدّد كل ملفاته (في المنتقي: ⋮ ← تحديد الكل).',
'lib.permT':'لتشغيل «{f}» من مكتبتك، اسمح بالوصول إلى المجلدات مرة واحدة.',
'lib.picked':'تمت إضافة {n} ملفات.',
'lib.fromDev':'التشغيل من جهازه (فقط أثناء اتصاله)','lib.ownerOff':'صاحب هذا الملف غير متصل الآن.',
'lib.askSent':'تم إرسال الطلب إلى {n}؛ انتظر موافقته.','lib.askT':'{n} يريد تشغيل «{f}» من جهازك للجميع.',
'lib.needT':'{n} لا يملك الملف «{f}». هل تشغّله من جهازك للجميع؟',
'lib.auto':'ليس لدى الجميع «{f}»؛ يتم تشغيله الآن من جهازك للجميع.',
'lib.noShare':'التشغيل من جهازك غير ممكن في هذه النسخة أو الحساب.',
'lib.askGo':'تشغيل','lib.askNo':'رفض','lib.askBad':'الملف المختار ليس «{f}». اختر الملف نفسه.','lib.askDeny':'رفض {n} الطلب.',
'lib.once':'هذه المرة فقط','lib.always':'السماح دائماً','lib.pickBtn':'اختيار الملف','lib.revoke':'إلغاء',
'lib.okT':'المسموح لهم: يُشغَّل لهم من جهازك دون سؤال.','lib.okOn':'تم السماح لـ {n}. يمكنك الإلغاء من «مكتبتي».',
'lib.repickT':'لم يبق من «{f}» سوى الاسم بعد إغلاق التطبيق. اختر الملف نفسه مرة واحدة لتشغيله.',
'lib.cold':'الملفات التي بقي اسمها فقط بعد إغلاق التطبيق سيُطلب منك اختيارها مرة أخرى عند التشغيل.'}
});
var T=function(k,p){return SEN.t(k,p)};
var kv={}, seg='video', sub='tonight', dirs=[], memDirs=[], idx=new Map(), scanning=false, reg=[], dirty=false, linkOpen=false, loaded=false;
var queue=[], permAsked='';
var isMob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
/* انتخاب پوشهٔ واقعی فقط در کامپیوتر؛ در گوشی (حتی اگر WebView این تابع را نشان بدهد) همیشه انتخاب چند فایل */
var hasDir=!!window.showDirectoryPicker&&!isMob;
var shares={}; try{shares=JSON.parse(localStorage.getItem('sen-libshare')||'{}')||{}}catch(e){}
var openSet=new Set();
function saveShares(){try{localStorage.setItem('sen-libshare',JSON.stringify(shares))}catch(e){}}
/* افراد مجاز: بدون پرسش از دستگاه من پخش می‌شود */
function okList(){try{var a=JSON.parse(localStorage.getItem('sen-libok')||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function isOk(n){return okList().indexOf(String(n).toLowerCase())>=0}
function setOk(n,v){
  n=String(n).toLowerCase();var a=okList().filter(function(x){return x!==n});if(v)a.push(n);
  try{localStorage.setItem('sen-libok',JSON.stringify(a))}catch(e){}
}
var VEXT=/\.(mp4|mkv|webm|mov|avi|m4v|wmv|flv|3gp|mpg|mpeg)$/i, AEXT=/\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|wma|amr)$/i;
function tyOf(n){return VEXT.test(n||'')?'video':AEXT.test(n||'')?'audio':''}
function hash(s){var h=5381;s=String(s);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
function myName(){
  var u=st.user||st.me;
  if(u&&typeof u==='object')u=u.name||u.username||u.user||u.u;
  if(!u){try{var r=localStorage.getItem('sen-user');try{r=JSON.parse(r)}catch(e){}u=(r&&typeof r==='object')?(r.name||r.username):r}catch(e){}}
  return String(u||'user');
}
function uid(){return hash(myName().toLowerCase()).toString(36)}
function parse(v){if(typeof v==='string'){try{return JSON.parse(v)}catch(e){return v}}return v}
function setKV(key,val){kv[key]=parse(val);SEN.send({t:'set',key:key,value:val});onKV()}
function memberCount(){var m=st.members;return Array.isArray(m)?m.length:(m?Object.keys(m).length:1)}
function memberByName(n){var m=st.members,me=st.me&&st.me.id;return Array.isArray(m)?(m.filter(function(x){return x.name===n&&x.id!==me})[0]||null):null}
function nameOf(id){var m=Array.isArray(st.members)?st.members.filter(function(x){return x.id===id})[0]:null;return m?(m.name||''):''}
function fmtSize(b){if(!b)return'';return b>1e9?(b/1e9).toFixed(1)+'GB':(b/1e6).toFixed(b<1e7?1:0)+'MB'}
function ikey(i){return i.u?i.u:i.s+':'+i.n}
function cur(){return SEN.player&&SEN.player.media||null}
function mkey(m){return m?(m.key||m.url||((m.size||'')+':'+m.name)):''}
function mty(m){return tyOf(m.name||'')||tyOf(m.url||'')||m.type||'video'}
function leader(){return !!(SEN.player&&SEN.player.isLeader&&SEN.player.isLeader())}
/* ---------- IndexedDB ---------- */
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('sen-lib',1);r.onupgradeneeded=function(){r.result.createObjectStore('dirs',{keyPath:'id'})};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function dbAll(){return idb().then(function(d){return new Promise(function(res){var q=d.transaction('dirs').objectStore('dirs').getAll();q.onsuccess=function(){res(q.result||[])};q.onerror=function(){res([])}})}).catch(function(){return[]})}
function dbPut(o){return idb().then(function(d){return new Promise(function(res){var q=d.transaction('dirs','readwrite').objectStore('dirs').put(o);q.onsuccess=q.onerror=function(){res()}})}).catch(function(){})}
function dbDel(id){return idb().then(function(d){return new Promise(function(res){var q=d.transaction('dirs','readwrite').objectStore('dirs').delete(id);q.onsuccess=q.onerror=function(){res()}})}).catch(function(){})}
function toCat(fl){return (fl||[]).slice(0,4000).map(function(f){return[f.n,f.s,f.ty==='video'?'v':'a',f.p]})}
function fromCat(c,id){return (c||[]).map(function(a){return{n:a[0],s:a[1],ty:a[2]==='a'?'audio':'video',p:a[3]||'',d:id}})}
function saveDir(d){return dbPut(d.handle?{id:d.id,name:d.name,handle:d.handle,cat:toCat(d.files)}:{id:d.id,name:d.name,mem:true,cat:toCat(d.files)})}
/* ---------- scanning ---------- */
function allDirs(){return dirs.concat(memDirs)}
function perm(h,ask){return Promise.resolve().then(function(){return h.queryPermission({mode:'read'})}).then(function(p){
  if(p==='granted')return true;
  if(ask)return h.requestPermission({mode:'read'}).then(function(q){return q==='granted'});
  return false}).catch(function(){return false})}
async function walk(h,path,d,out){
  for await(var ent of h.entries()){
    if(out.length>4000)return;
    var name=ent[0],e=ent[1];
    if(e.kind==='directory'){await walk(e,path?path+'/'+name:name,d,out)}
    else{var ty=tyOf(name);if(!ty)continue;try{var f=await e.getFile();out.push({n:name,p:path,s:f.size,ty:ty,h:e,d:d.id})}catch(_){}}
  }
}
async function scan(ask){
  if(scanning)return;scanning=true;if(ask!==undefined)render();
  for(var i=0;i<dirs.length;i++){
    var d=dirs[i],ok=await perm(d.handle,ask);d.state=ok?'ok':'prompt';
    if(ok){try{var out=[];await walk(d.handle,'',d,out);d.files=out;saveDir(d)}catch(e){d.state='err'}}
  }
  rebuildIdx();scanning=false;publishLib();render();
}
function rebuildIdx(){idx=new Map();allDirs().forEach(function(d){(d.files||[]).forEach(function(f){idx.set(f.s+':'+f.n,f)})})}
function warm(rec){return !!(rec&&(rec.f||rec.h))}
function getFile(rec){return rec.f?Promise.resolve(rec.f):rec.h?rec.h.getFile():Promise.reject()}
async function addFolder(){
  try{
    var h=await window.showDirectoryPicker({mode:'read'});
    var d={id:'d'+Date.now().toString(36),name:h.name,handle:h};
    await dbPut(d);dirs.push({id:d.id,name:d.name,handle:h,state:'ok',files:[]});
    openSet.add('D|'+d.id);await scan(false);
  }catch(e){if(e&&e.name==='AbortError')return;SEN.toast('⚠ '+((e&&e.message)||e),6000)}
}
/* ورودی‌های ثابت بیرون از لیست؛ دکمه‌ها label هستند و مستقیم انتخاب‌گر گوشی را باز می‌کنند */
var OFF='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';
function mkIn(id,dir){
  var i=document.createElement('input');i.type='file';i.id=id;i.multiple=true;
  i.style.cssText=OFF;
  if(dir)i.webkitdirectory=true;
  document.body.appendChild(i);
  i.addEventListener('change',function(){var fs=Array.prototype.slice.call(i.files||[]);i.value='';if(fs.length)picked(fs,dir)});
}
/* ورودی تک‌فایل برای «همان فایل را دوباره انتخاب کن» (در گوشی بدون فیلتر پسوند تا انتخاب‌گر اندروید حتماً باز شود) */
var pk=null,askTm=0;
function mkPickA(){
  var i=document.createElement('input');i.type='file';i.id='lbPickA';i.style.cssText=OFF;
  if(!isMob)i.accept='video/*,audio/*,.mkv,.mp4,.mp3,.flac,.opus,.m4a';
  document.body.appendChild(i);
  i.addEventListener('change',function(){
    var f=i.files&&i.files[0];i.value='';var c=pk;if(!f||!c)return;
    if(f.name!==c.n){SEN.toast(T('lib.askBad',{f:c.n}),6000);return}
    pk=null;closeAsk();c.rec.f=f;c.cb(f);
  });
}
function closeAsk(){clearTimeout(askTm);var o=document.getElementById('lbAsk');if(o)o.remove()}
function askCard(text,bs,onBtn){
  closeAsk();
  var c=document.createElement('div');c.id='lbAsk';c.className='lbAsk';
  c.innerHTML='<div>📡 '+esc(text)+'</div><div class="bt">'+bs.map(function(b){
    return b.pick?'<label class="'+b.k+'" data-k="'+b.k+'" for="lbPickA">'+esc(b.t)+'</label>':'<button class="'+b.k+'" data-k="'+b.k+'">'+esc(b.t)+'</button>';
  }).join('')+'</div>';
  document.body.appendChild(c);
  askTm=setTimeout(function(){closeAsk();pk=null},60000);
  c.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b)onBtn(b.getAttribute('data-k'))});
}
function picked(fs,folder){
  try{
    var root=(folder&&fs[0].webkitRelativePath)?fs[0].webkitRelativePath.split('/')[0]:T('lib.session');
    var id=folder?'m'+hash(root).toString(36):'mfiles';
    var d=memDirs.filter(function(x){return x.id===id})[0];
    if(!d){d={id:id,name:root,mem:true,state:'ok',files:[]};memDirs.push(d)}
    d.name=root;var n=0;
    fs.forEach(function(f){
      var ty=tyOf(f.name)||(/^video\//.test(f.type)?'video':/^audio\//.test(f.type)?'audio':'');if(!ty)return;
      var rel=f.webkitRelativePath?f.webkitRelativePath.split('/').slice(1,-1).join('/'):'';
      var old=d.files.filter(function(x){return x.n===f.name&&x.s===f.size&&x.p===rel})[0];
      var rec=old||{n:f.name,p:rel,s:f.size,ty:ty,d:d.id};
      rec.f=f;if(!old)d.files.push(rec);
      if(!folder)shares[d.id+'|'+fileFull(rec)]=true;
      n++;
    });
    saveShares();saveDir(d);
    openSet.add('D|'+d.id);rebuildIdx();publishLib();render();
    SEN.toast(T('lib.picked',{n:n}));
  }catch(e){SEN.toast('⚠ '+((e&&e.message)||e),8000)}
}
/* ---------- sharing ---------- */
function fileFull(f){return f.p?f.p+'/'+f.n:f.n}
function eff(d,full){
  var p=full;
  while(true){var k=d+'|'+p;if(k in shares)return !!shares[k];if(p==='')return false;var i=p.lastIndexOf('/');p=i<0?'':p.slice(0,i)}
}
function setShare(d,path,val){
  var pre=path===''?d+'|':d+'|'+path+'/';
  Object.keys(shares).forEach(function(k){if(k!==d+'|'+path&&k.indexOf(pre)===0)delete shares[k]});
  shares[d+'|'+path]=val;saveShares();publishLib();
}
function selectAll(did,val){
  var d=allDirs().filter(function(x){return x.id===did})[0];if(!d)return;
  (d.files||[]).forEach(function(f){if(f.ty===seg)shares[did+'|'+fileFull(f)]=!!val});
  saveShares();publishLib();render();
}
var pubT=0,lastPub='';
function publishLib(){
  clearTimeout(pubT);
  pubT=setTimeout(function(){
    if(!loaded||!st.room)return;
    if(!st.connected){pubT=setTimeout(publishLib,2000);return}
    var it=[];
    allDirs().forEach(function(d){(d.files||[]).forEach(function(f){if(eff(d.id,fileFull(f)))it.push([f.n,f.s,f.ty==='video'?'v':'a',f.p])})});
    if(!it.length&&!kv['lib_'+uid()])return;
    var val=JSON.stringify({o:myName(),it:it});
    while(val.length>500000&&it.length>10){it=it.slice(0,Math.floor(it.length*.8));val=JSON.stringify({o:myName(),it:it})}
    if(val===lastPub)return;lastPub=val;setKV('lib_'+uid(),val);
  },1200);
}
/* ---------- tonight list ---------- */
function merged(){
  var out=[],me='pl_'+uid();
  Object.keys(kv).forEach(function(k){
    if(k.indexOf('pl_')!==0)return;var v=kv[k];if(!v||!v.it)return;
    v.it.forEach(function(i){out.push({n:i.n,s:i.s,ty:i.ty,u:i.u,t:i.t,id:k+':'+i.t,by:v.o||'',own:k===me})});
  });
  out.sort(function(a,b){return a.t-b.t});return out;
}
function addToTonight(o){
  var key=ikey(o);
  if(merged().some(function(i){return ikey(i)===key&&i.ty===o.ty}))return SEN.toast(T('lib.dup'));
  var k='pl_'+uid(),v=kv[k]||{o:myName(),it:[]};v.o=myName();
  if(v.it.length>=150)v.it.shift();
  v.it.push({n:o.n,s:o.s||0,ty:o.ty,u:o.u||'',t:SEN.srvNow()});
  setKV(k,JSON.stringify(v));SEN.toast(T('lib.added'));
}
function removeMine(id){
  var k='pl_'+uid();if(id.indexOf(k+':')!==0)return;var t=id.slice(k.length+1),v=kv[k];if(!v)return;
  v.it=v.it.filter(function(i){return String(i.t)!==t});setKV(k,JSON.stringify(v));
}
/* ---------- playing ---------- */
var pend=null,oc=HTMLInputElement.prototype.click,mine=null;
HTMLInputElement.prototype.click=function(){
  if(pend&&this.type==='file'){
    var f=pend;pend=null;
    try{var dt=new DataTransfer();dt.items.add(f);this.files=dt.files;this.dispatchEvent(new Event('change',{bubbles:true}));return}catch(e){}
  }
  return oc.apply(this,arguments);
};
function inject(file,id){
  var S=SEN.sources||[];
  var s=S.filter(function(x){return x.id===(id||'file')})[0]||(id?null:S.filter(function(x){return /📁/.test(x.icon||'')})[0]);
  if(!s)return false;
  pend=file;setTimeout(function(){pend=null},700);
  try{s.run()}catch(e){}
  return !pend;
}
function playRec(rec){return getFile(rec).then(function(f){return inject(f)}).catch(function(){return false})}
function sendRaw(i){SEN.send({t:'media',mode:'file',type:i.ty,name:i.n,size:i.s,dur:0,key:ikey(i)})}
function playItem(i,auto){
  if(!i)return;
  if(i.u){SEN.send({t:'media',mode:'url',type:i.ty,name:i.n,size:0,dur:0,key:i.u,url:i.u});return}
  var rec=idx.get(ikey(i));
  mine={k:ikey(i),t:Date.now()};
  if(warm(rec)){playRec(rec).then(function(ok){if(!ok)sendRaw(i)});return}
  if(rec&&!auto){
    /* فایل روی این دستگاه است ولی بعد از بستن برنامه باز نیست: یک‌بار انتخاب شود */
    pk={n:i.n,rec:rec,cb:function(f){if(!inject(f))sendRaw(i)}};
    askCard(T('lib.repickT',{f:i.n}),[{k:'go',t:T('lib.pickBtn'),pick:true},{k:'no',t:T('lib.askNo')}],function(k){if(k==='no'){closeAsk();pk=null}});
    return;
  }
  sendRaw(i);
}
var warned=false,needSent='';
function sendSig(to,data){SEN.send({t:'sig',to:to,data:data})}
function reportNeed(m){
  var k=mkey(m);if(needSent===k)return;needSent=k;
  var me=st.me&&st.me.id,ms=Array.isArray(st.members)?st.members:[];
  ms.forEach(function(x){if(x.id!==me)sendSig(x.id,{k:'lib-need',n:m.name,s:m.size||0,ty:m.type==='audio'?'audio':'video'})});
}
function autoMatch(last){
  var p=SEN.player;if(!p||p.mode!=='need'||!p.media)return;
  var m=p.media;
  if(m.mode&&m.mode!=='file')return;
  var rec=idx.get(mkey(m))||idx.get((m.size||'')+':'+m.name);
  if(!warm(rec)){
    /* پوشهٔ ذخیره‌شدهٔ مرورگر که اجازه‌اش باید دوباره با یک کلیک داده شود */
    var dd=rec&&dirs.filter(function(x){return x.id===rec.d})[0];
    if(dd&&dd.state==='prompt'){
      var pkey=mkey(m);
      if(permAsked!==pkey){
        permAsked=pkey;pk=null;
        askCard(T('lib.permT',{f:m.name}),[{k:'go',t:T('lib.perm')},{k:'no',t:T('lib.askNo')}],function(b){
          closeAsk();
          if(b==='go')scan(true).then(function(){autoMatch(false)});
          else reportNeed(m);
        });
      }
      return;
    }
    if(last===true)reportNeed(m);
    return;
  }
  playRec(rec).then(function(ok){if(!ok&&!warned){warned=true;SEN.toast(T('lib.needperm'))}});
}
/* فایل‌های هم‌پوشه با فایلی که با ▶ از کتابخانه یا دوستان پخش شد (به ترتیب نام) */
function siblings(x){
  var arr=[];
  if(x.__m==='mine'){var d=allDirs().filter(function(q){return q.id===x.__o})[0];arr=d?(d.files||[]):[]}
  else{var v=kv[x.__o];arr=(v&&v.it)?v.it.map(function(a){return{n:a[0],s:a[1],ty:a[2]==='a'?'audio':'video',p:a[3]||''}}):[]}
  return arr.filter(function(f){return f.ty===x.ty&&(f.p||'')===(x.p||'')})
    .sort(function(a,b){return a.n<b.n?-1:1})
    .map(function(f){return{n:f.n,s:f.s,ty:f.ty}});
}
function step(dir,auto,m0){
  var m=m0||cur();
  if(!m){if(!auto)SEN.toast(T('lib.noCur'));return false}
  var ty=mty(m),k=mkey(m);
  function find(L){for(var j=0;j<L.length;j++){if(ikey(L[j])===k||(L[j].n===m.name&&String(L[j].s)===String(m.size)))return j}return -1}
  var L=merged().filter(function(i){return i.ty===ty}),ix=find(L),wrap=true;
  if(ix<0){
    var Q=queue.filter(function(i){return i.ty===ty}),qi=find(Q);
    if(qi>=0){L=Q;ix=qi;wrap=false}
  }
  if(ix<0){
    if(!L.length||auto){if(!auto)SEN.toast(dir>0?T('lib.noNext'):T('lib.noPrev'));return false}
    ix=dir>0?-1:L.length;
  }
  var n=ix+dir;
  if(n>=L.length||n<0){
    if(wrap&&ty==='audio'&&L.length>1){n=(n+L.length)%L.length}
    else{if(!auto)SEN.toast(dir>0?T('lib.noNext'):T('lib.noPrev'));return false}
  }
  playItem(L[n],auto);return true;
}
function hookNav(){
  try{navigator.mediaSession.setActionHandler('nexttrack',function(){step(1)});navigator.mediaSession.setActionHandler('previoustrack',function(){step(-1)})}catch(e){}
  var nb=document.getElementById('nowBar');
  if(nb&&!nb.querySelector('.lbNav')){var d=document.createElement('span');d.className='lbNav';d.innerHTML='<button data-n="-1">⏮</button><button data-n="1">⏭</button>';nb.appendChild(d)}
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.lbNav button');if(!b)return;
  e.stopPropagation();step(+b.getAttribute('data-n'));
},true);
/* ---------- پخش از دستگاهِ دارندهٔ فایل ---------- */
function askOwner(k,x){
  var v=kv[k],m=v&&memberByName(v.o);
  if(!m)return SEN.toast(T('lib.ownerOff'));
  sendSig(m.id,{k:'lib-ask',n:x.n,s:x.s,ty:x.ty});
  SEN.toast(T('lib.askSent',{n:v.o}));
}
function startShare(f){
  if(SEN.share&&SEN.share.start)SEN.share.start(f);
  else SEN.toast(T('lib.noShare'),6000);
}
var needAt={};
function offer(from,d,need){
  var n=String(d.n||'').slice(0,200),s=Number(d.s)||0,rec=idx.get(s+':'+n),nm=nameOf(from)||'?';
  if(!n||!rec){if(!need)sendSig(from,{k:'lib-no'});return}
  if(need){
    var m=cur();
    if(!m||m.name!==n||(SEN.player&&SEN.player.mode==='live'))return;
    if(needAt[n]&&Date.now()-needAt[n]<20000)return;
    needAt[n]=Date.now();
  }
  /* بدون پرسش: فایلی که همین الان خودم پخش کردم، یا درخواست از فرد مجاز */
  var auto=(need&&mine&&mine.k===s+':'+n&&Date.now()-mine.t<6e5)||isOk(nm);
  if(auto&&warm(rec)){
    SEN.toast(T('lib.auto',{f:n}),5000);
    getFile(rec).then(startShare).catch(function(){});
    return;
  }
  var cold=!warm(rec);
  pk={n:n,rec:rec,cb:startShare};
  askCard(T(need?'lib.needT':'lib.askT',{n:nm,f:n}),
    [{k:'go',t:T(cold?'lib.pickBtn':'lib.askGo'),pick:cold},{k:'alw',t:T('lib.always'),pick:cold},{k:'no',t:T('lib.askNo')}],
    function(k){
      if(k==='no'){closeAsk();pk=null;if(!need)sendSig(from,{k:'lib-no'});return}
      if(k==='alw'){setOk(nm,true);SEN.toast(T('lib.okOn',{n:nm}),5000);render()}
      if(!cold){closeAsk();pk=null;getFile(rec).then(startShare).catch(function(){SEN.toast(T('lib.askBad',{f:n}),6000)})}
    });
}
SEN.on('ws:sig',function(m){
  var d=m&&m.data;if(!d||typeof d!=='object')return;
  if(d.k==='lib-ask')offer(m.from,d,false);
  else if(d.k==='lib-need')offer(m.from,d,true);
  else if(d.k==='lib-no')SEN.toast(T('lib.askDeny',{n:nameOf(m.from)||'?'}));
});
/* ---------- tonight poll ---------- */
function tally(p){
  var c=p.opts.map(function(){return 0}),total=0;
  Object.keys(kv).forEach(function(k){
    if(k.indexOf('vv_')!==0)return;var v=kv[k];
    if(v&&v.p===p.id&&c[v.i]!==undefined){c[v.i]++;total++}
  });
  return{c:c,total:total};
}
function startPoll(){
  var L=merged().filter(function(i){return i.ty===seg});
  if(L.length<2)return SEN.toast(T('lib.pollNeed'));
  var p={id:SEN.srvNow().toString(36),title:T(seg==='audio'?'lib.pollM':'lib.pollV'),ty:seg,
    opts:L.slice(0,12).map(function(i){return{n:i.n,s:i.s,ty:i.ty,u:i.u||''}}),by:myName(),at:SEN.srvNow()};
  setKV('vp',JSON.stringify(p));
}
function vote(i){
  var p=kv.vp;if(!p||p.done)return;
  setKV('vv_'+uid(),JSON.stringify({p:p.id,i:i}));
}
function finish(p){
  if(!kv.vp||kv.vp.done||kv.vp.id!==p.id)return;
  var t=tally(p),c=t.c;
  if(!t.total){setKV('vp',JSON.stringify(Object.assign({},p,{done:1,win:-1,dat:SEN.srvNow()})));return}
  var max=Math.max.apply(null,c),tied=[];c.forEach(function(x,i){if(x===max)tied.push(i)});
  var w=tied[hash(p.id)%tied.length];
  setKV('vp',JSON.stringify(Object.assign({},p,{done:1,win:w,tie:tied.length>1,dat:SEN.srvNow()})));
  playItem(p.opts[w]);
}
function checkPoll(){
  var p=kv.vp;if(!p||!p.opts||p.done)return;
  if(tally(p).total>=Math.max(1,memberCount())&&leader())finish(p);
}
var dismissed={},lastPoll='',doneTimer={};
function pollCard(){
  var c=document.getElementById('lbPoll'),p=kv.vp,show=false;
  if(p&&p.opts&&!dismissed[p.id]){
    var now=SEN.srvNow();
    if(!p.done&&now-p.at<6*3600e3)show=true;
    if(p.done&&now-(p.dat||0)<12000){show=true;if(!doneTimer[p.id]){doneTimer[p.id]=1;setTimeout(pollCard,12100)}}
  }
  if(!show){if(c)c.remove();return}
  if(p.id!==lastPoll){lastPoll=p.id;if(!p.done&&p.by!==myName())SEN.toast('🗳️ '+T('lib.pollNew')+': '+p.title)}
  var t=tally(p),mn=kv['vv_'+uid()],h='<div class="hd"><b>🗳️ '+esc(p.title)+'</b><span class="x" data-x="1">✕</span></div>';
  p.opts.forEach(function(o,i){
    var pc=t.total?Math.round(t.c[i]*100/t.total):0;
    h+='<div class="o'+(mn&&mn.p===p.id&&mn.i===i?' me':'')+(p.done&&p.win===i?' win':'')+'" data-i="'+i+'"><i style="width:'+pc+'%"></i><span>'+esc(o.n)+'</span><em>'+t.c[i]+'</em></div>';
  });
  if(p.done){if(p.win>=0)h+='<div class="rs">🏆 '+T('lib.win')+': '+esc(p.opts[p.win].n)+(p.tie?' '+T('lib.tie'):'')+'</div>'}
  else h+='<button class="fin" data-e="1">'+T('lib.end')+'</button>';
  if(!c){
    c=document.createElement('div');c.id='lbPoll';c.className='lbPoll';document.body.appendChild(c);
    c.addEventListener('click',function(e){
      var q=kv.vp;if(!q)return;
      if(e.target.closest('[data-x]')){dismissed[q.id]=1;pollCard();return}
      if(e.target.closest('[data-e]')){finish(q);return}
      var o=e.target.closest('.o');if(o)vote(+o.getAttribute('data-i'));
    });
  }
  c.innerHTML=h;
}
/* ---------- rendering ---------- */
function segHead(){
  return '<div class="lbHead">'+(seg==='audio'?'🎵 '+T('lib.music'):'🎬 '+T('lib.movies'))+'</div>';
}
function buildTree(files){
  var root={f:{},a:[],c:0};
  files.forEach(function(x){
    var n=root;n.c++;
    if(x.p)x.p.split('/').forEach(function(s){n=n.f[s]||(n.f[s]={f:{},a:[],c:0});n.c++});
    n.a.push(x);
  });
  return root;
}
function treeHTML(node,pre,path,mode,owner){
  var h='';
  Object.keys(node.f).sort().forEach(function(name){
    var ch=node.f[name],p=path?path+'/'+name:name,k=pre+'|'+p,op=openSet.has(k);
    h+='<details data-k="'+esc(k)+'"'+(op?' open':'')+'><summary>';
    if(mode==='mine')h+='<input type="checkbox" data-sh="1" data-d="'+esc(owner)+'" data-p="'+esc(p)+'"'+(eff(owner,p)?' checked':'')+'> ';
    h+='📁 '+esc(name)+'<small>'+ch.c+'</small></summary>';
    if(op)h+=treeHTML(ch,pre,p,mode,owner);
    h+='</details>';
  });
  node.a.sort(function(a,b){return a.n<b.n?-1:1}).forEach(function(x){
    x.__o=owner;x.__m=mode;
    var r=reg.push(x)-1;
    h+='<div class="lbF">';
    if(mode==='mine')h+='<input type="checkbox" data-sh="1" data-d="'+esc(owner)+'" data-p="'+esc(fileFull(x))+'"'+(eff(owner,fileFull(x))?' checked':'')+'>';
    h+='<span class="nm">'+(x.ty==='audio'?'🎵':'🎬')+' '+esc(x.n)+'<small>'+fmtSize(x.s)+'</small></span>';
    if(mode==='fr')h+='<button class="sm" title="'+esc(T('lib.fromDev'))+'" data-a="fdev" data-r="'+r+'" data-o="'+esc(owner)+'">📡</button>';
    h+='<button class="sm" data-a="fplay" data-r="'+r+'">▶</button><button class="sm" data-a="fadd" data-r="'+r+'">＋</button></div>';
  });
  return h;
}
function tonightHTML(){
  var L=merged().filter(function(i){return i.ty===seg}),m=cur(),ck=m?mkey(m):'';
  var h='<div class="lbBar"><button data-a="prev">⏮</button><button data-a="next">⏭</button><button data-a="poll">🗳️ '+T('lib.poll')+'</button></div>';
  if(!L.length)h+='<p class="lbHint">'+T('lib.empty')+'</p>';
  else{
    h+='<ol class="lbList">';
    L.forEach(function(i,n){
      h+='<li class="lbIt'+(ck&&ikey(i)===ck?' cur':'')+'"><span class="no">'+(n+1)+'</span><span class="nm">'+esc(i.n)+'<small>'+esc(i.by)+'</small></span><button class="sm" data-a="play" data-id="'+esc(i.id)+'">▶</button>'+(i.own?'<button class="sm" data-a="del" data-id="'+esc(i.id)+'">✕</button>':'')+'</li>';
    });
    h+='</ol>';
  }
  h+='<details class="lbLink"'+(linkOpen?' open':'')+'><summary>🔗 '+T('lib.addLink')+'</summary><input id="lbU" dir="ltr" placeholder="https://…"><input id="lbN" placeholder="'+esc(T('lib.linkName'))+'"><button data-a="addlink">'+T('lib.add')+'</button></details>';
  return h;
}
function lab(id,ico,key,a){return '<label class="b" for="'+id+'"'+(a?' data-a="'+a+'"':'')+'>'+ico+' '+T(key)+'</label>'}
function mineHTML(){
  var h='<div class="lbBar">'+(hasDir?'<button data-a="addDir">📁 '+T('lib.addDir')+'</button>':isMob?lab('lbPickF','📁','lib.addDir','mobhint'):lab('lbPickD','📁','lib.addDir'))+
    lab('lbPickF',seg==='audio'?'🎵':'🎞️','lib.addFiles')+'<button data-a="rescan">↻ '+T('lib.rescan')+'</button>';
  if(dirs.some(function(d){return d.state==='prompt'}))h+='<button data-a="perm" class="on">🔓 '+T('lib.perm')+'</button>';
  h+='</div>';
  if(scanning)h+='<p class="lbHint">'+T('lib.scanning')+'</p>';
  h+='<p class="lbHint">'+T('lib.hint')+(hasDir?'':' '+T('lib.hintMob'))+'</p>';
  var ok=okList();
  if(ok.length)h+='<div class="lbOk"><p class="lbHint">'+T('lib.okT')+'</p>'+ok.map(function(n){
    return '<span class="chipx">👤 '+esc(n)+' <button class="sm" data-a="unok" data-n="'+esc(n)+'">✕ '+T('lib.revoke')+'</button></span>';
  }).join(' ')+'</div>';
  var ds=allDirs();
  if(!ds.length)return h+'<p class="lbHint">'+T('lib.noDirs')+'</p>';
  if(ds.some(function(d){return(d.files||[]).some(function(f){return !warm(f)})}))h+='<p class="lbHint">'+T('lib.cold')+'</p>';
  ds.forEach(function(d){
    var k='D|'+d.id,op=openSet.has(k);
    var fl=(d.files||[]).filter(function(f){return f.ty===seg});
    var cnt=fl.filter(function(f){return eff(d.id,fileFull(f))}).length;
    h+='<details class="lbRoot" data-k="'+esc(k)+'"'+(op?' open':'')+'><summary><input type="checkbox" data-sh="1" data-d="'+esc(d.id)+'" data-p=""'+(eff(d.id,'')?' checked':'')+'> 💽 '+esc(d.name)+(d.state==='prompt'?' 🔒':'')+'<small>'+cnt+' / '+fl.length+'</small><button class="sm" data-a="rmdir" data-d="'+esc(d.id)+'">✕</button></summary>';
    if(op){
      h+='<div class="lbSel"><span>✔ '+cnt+' / '+fl.length+' '+T('lib.shared')+'</span><button class="sm" data-a="selall" data-d="'+esc(d.id)+'">'+T('lib.all')+'</button><button class="sm" data-a="selnone" data-d="'+esc(d.id)+'">'+T('lib.none')+'</button></div>';
      h+=treeHTML(buildTree(fl),k,'','mine',d.id);
    }
    h+='</details>';
  });
  return h;
}
function friendsHTML(){
  var h='',me='lib_'+uid(),any=false;
  Object.keys(kv).sort().forEach(function(k){
    if(k.indexOf('lib_')!==0||k===me)return;var v=kv[k];if(!v||!v.it||!v.it.length)return;
    var files=v.it.map(function(a){return{n:a[0],s:a[1],ty:a[2]==='a'?'audio':'video',p:a[3]||''}}).filter(function(f){return f.ty===seg});
    if(!files.length)return;
    any=true;
    var kk='F|'+k,op=openSet.has(kk);
    h+='<details class="lbRoot" data-k="'+esc(kk)+'"'+(op?' open':'')+'><summary>👤 '+esc(v.o||'')+(memberByName(v.o)?' 🟢':'')+'<small>'+files.length+'</small></summary>';
    if(op)h+=treeHTML(buildTree(files),kk,'','fr',k);
    h+='</details>';
  });
  return any?h:'<p class="lbHint">'+T('lib.noFriends')+'</p>';
}
function render(){
  var P=document.getElementById('pLib'),body=document.getElementById('lbBody');if(!P||!body)return;
  var ae=document.activeElement;
  if(ae&&body.contains(ae)&&/INPUT|TEXTAREA/.test(ae.tagName)&&ae.type!=='checkbox'){dirty=true;return}
  dirty=false;reg=[];
  var sc=[P,document.getElementById('side')].map(function(e){return e?e.scrollTop:0});
  var pf=document.getElementById('lbPickF');if(pf&&!isMob)pf.accept=seg==='audio'?'audio/*,.mp3,.flac,.opus,.m4a,.mka':'video/*,.mkv,.mp4';
  P.querySelectorAll('.lbTabs button').forEach(function(b){
    b.classList.toggle('on',b.getAttribute('data-s')===sub);
    var k={tonight:'lib.tonight',mine:'lib.mine',friends:'lib.friends'}[b.getAttribute('data-s')];
    b.textContent={tonight:'🌙 ',mine:'📚 ',friends:'👥 '}[b.getAttribute('data-s')]+T(k);
  });
  body.innerHTML=segHead()+(sub==='tonight'?tonightHTML():sub==='mine'?mineHTML():friendsHTML());
  [P,document.getElementById('side')].forEach(function(e,i){if(e)e.scrollTop=sc[i]});
}
var rT=0;
function onKV(){clearTimeout(rT);rT=setTimeout(function(){render();pollCard();checkPoll()},60)}
/* ارتفاع پنل کناری در گوشی: تا لبهٔ پایین صفحه (و بالای کیبورد) تا کادر چت زیر صفحه نرود */
function fit(){
  var sd=document.getElementById('side');if(!sd)return;
  var w=window.innerWidth,vh=(window.visualViewport&&window.visualViewport.height)||window.innerHeight;
  if(w>900||w>vh||document.fullscreenElement||sd.offsetParent===null){if(sd.__h){sd.__h=0;sd.style.removeProperty('height')}return}
  var top=sd.getBoundingClientRect().top+window.scrollY,h=Math.max(260,Math.floor(vh-top-10));
  if(sd.__h!==h){sd.__h=h;sd.style.setProperty('height',h+'px','important')}
}
/* ---------- init ---------- */
function css(){
  var s=document.createElement('style');
  s.textContent='.lb{padding:10px;display:flex;flex-direction:column;gap:10px}.lbTabs,.lbSeg,.lbBar{display:flex;gap:6px;flex-wrap:wrap}'+
  '.lbHead{font-weight:800;color:var(--gold);font-size:15px;padding:2px 2px 0}'+
  '.lb button,.lb label.b{font:inherit;color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:7px 11px;cursor:pointer}'+
  '.lb label.b{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}'+
  '.lb button.on{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1200;border-color:transparent;font-weight:700}'+
  '.lbTabs button,.lbSeg button{flex:1}.lb .sm{padding:3px 9px;flex:none}'+
  '.lbOk{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.lbOk .lbHint{flex:1 0 100%}'+
  '.chipx{display:inline-flex;align-items:center;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:3px 6px 3px 10px}'+
  '.lbList{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}'+
  '.lbIt,.lbF{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line)}'+
  '.lbIt.cur{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}.lbIt .no{color:var(--gold);min-width:18px;text-align:center}'+
  '.lb .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lb small{color:var(--muted);margin-inline-start:6px}'+
  '.lbHint{color:var(--muted);font-size:12.5px;line-height:1.8;margin:0}.lb summary{cursor:pointer;display:flex;align-items:center;gap:6px;padding:6px 2px}'+
  '.lb summary small{margin-inline-start:auto}.lb details details{margin-inline-start:14px}.lbRoot{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:4px 10px}'+
  '.lbSel{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:4px 2px 6px;color:var(--muted);font-size:12.5px}.lbSel span{flex:1;min-width:0}'+
  '.lbF{margin:4px 0;background:transparent;border-color:transparent;padding:4px 2px}.lb input[type=text],.lbLink input{width:100%;box-sizing:border-box;margin:4px 0;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit}'+
  '.lb input[type=checkbox]{accent-color:var(--gold);width:17px;height:17px}.lbNav{margin-inline-start:8px;display:inline-flex;gap:4px}'+
  '.lbNav button{background:transparent;border:1px solid var(--line);color:var(--text);border-radius:8px;cursor:pointer;padding:1px 7px}'+
  '.lbPoll,.lbAsk{position:fixed;z-index:90;left:50%;transform:translateX(-50%);width:min(420px,calc(100% - 20px));background:var(--bg);border:1px solid var(--gold);border-radius:16px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.45);color:var(--text)}'+
  '.lbPoll{bottom:84px}.lbAsk{top:70px;z-index:95;line-height:1.8}.lbAsk .bt{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}'+
  '.lbAsk button,.lbAsk label{flex:1;text-align:center;font:inherit;color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:8px;cursor:pointer;white-space:nowrap}'+
  '.lbAsk .go{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1200;border-color:transparent;font-weight:700}'+
  '.lbPoll .hd{display:flex;justify-content:space-between;align-items:center}.lbPoll .x{cursor:pointer;opacity:.7;padding:2px 6px}'+
  '.lbPoll .o{position:relative;display:flex;justify-content:space-between;gap:8px;padding:8px 10px;margin-top:6px;border:1px solid var(--line);border-radius:10px;cursor:pointer;overflow:hidden}'+
  '.lbPoll .o i{position:absolute;inset:0 auto 0 0;background:var(--gold);opacity:.22;transition:width .3s}.lbPoll .o span,.lbPoll .o em{position:relative;font-style:normal}'+
  '.lbPoll .o.me{border-color:var(--gold)}.lbPoll .o.win{border-color:var(--gold);box-shadow:0 0 12px var(--gold)}'+
  '.lbPoll .rs{margin-top:8px;color:var(--gold);font-weight:700}.lbPoll .fin{margin-top:8px;width:100%;font:inherit;color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:7px;cursor:pointer}'+
  '#pLib{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;min-height:0}'+
  '#msgs{overflow-y:auto;min-height:0}#pChat{min-height:0}'+
  '@media (max-width:900px){'+
  'body #stageWrap.senMusic{height:min(46vh,340px)!important;min-height:280px!important}'+
  'body.sticky #stageWrap.senMusic,body.sticky #stageWrap.senHide{position:relative!important;top:auto!important}'+
  '#side .panel:not(#pChat){overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}}';
  document.head.appendChild(s);
}
function init(){
  var P=document.getElementById('pLib');if(!P)return;
  css();mkIn('lbPickF',false);if(!isMob)mkIn('lbPickD',true);mkPickA();
  P.innerHTML='<div class="lb"><div class="lbTabs"><button data-s="tonight"></button><button data-s="mine"></button><button data-s="friends"></button></div><div id="lbBody"></div></div>';
  P.addEventListener('click',function(e){
    var b=e.target.closest('[data-s],[data-a]');if(!b)return;
    if(b.hasAttribute('data-s')){sub=b.getAttribute('data-s');render();if(sub==='mine')scan(false);return}
    var a=b.getAttribute('data-a'),id=b.getAttribute('data-id');
    var x=b.hasAttribute('data-r')?reg[+b.getAttribute('data-r')]:null;
    if(a==='play'){playItem(merged().filter(function(i){return i.id===id})[0])}
    else if(a==='del')removeMine(id);
    else if(a==='prev')step(-1);
    else if(a==='next')step(1);
    else if(a==='poll')startPoll();
    else if(a==='addlink'){
      var u=(document.getElementById('lbU').value||'').trim();
      if(!/^https?:\/\//i.test(u))return SEN.toast(T('lib.badLink'));
      var n=(document.getElementById('lbN').value||'').trim();
      if(!n){try{n=decodeURIComponent(u.split('?')[0].split('/').pop())||u}catch(_){n=u}}
      linkOpen=false;addToTonight({n:n,s:0,ty:tyOf(n)||seg,u:u});
    }
    else if(a==='addDir')addFolder();
    else if(a==='mobhint')SEN.toast(T('lib.mobDir'),6000);
    else if(a==='rescan')scan(false);
    else if(a==='perm')scan(true);
    else if(a==='unok'){setOk(b.getAttribute('data-n'),false);render()}
    else if(a==='selall')selectAll(b.getAttribute('data-d'),true);
    else if(a==='selnone')selectAll(b.getAttribute('data-d'),false);
    else if(a==='rmdir'){
      e.preventDefault();var did=b.getAttribute('data-d');
      dirs=dirs.filter(function(d){return d.id!==did});memDirs=memDirs.filter(function(d){return d.id!==did});
      dbDel(did);rebuildIdx();publishLib();render();
    }
    else if(a==='fdev'&&x)askOwner(b.getAttribute('data-o'),x);
    else if(a==='fplay'&&x){queue=siblings(x);playItem({n:x.n,s:x.s,ty:x.ty})}
    else if(a==='fadd'&&x)addToTonight({n:x.n,s:x.s,ty:x.ty});
  });
  P.addEventListener('change',function(e){
    var c=e.target;if(c.getAttribute&&c.getAttribute('data-sh')){setShare(c.getAttribute('data-d'),c.getAttribute('data-p'),c.checked);render()}
  });
  P.addEventListener('toggle',function(e){
    var d=e.target;if(!d.getAttribute)return;var k=d.getAttribute('data-k');
    if(k){if(d.classList.contains('lbLink')){linkOpen=d.open;return}
      if(d.open){if(!openSet.has(k)){openSet.add(k);render()}}else openSet.delete(k)}
    else if(d.classList&&d.classList.contains('lbLink'))linkOpen=d.open;
  },true);
  P.addEventListener('focusout',function(){setTimeout(function(){if(dirty)render()},200)});
  render();
  dbAll().then(function(rows){
    rows.forEach(function(r){
      if(r.mem)memDirs.push({id:r.id,name:r.name,mem:true,state:'ok',files:fromCat(r.cat,r.id)});
      else dirs.push({id:r.id,name:r.name,handle:r.handle,state:'prompt',files:fromCat(r.cat,r.id)});
    });
    loaded=true;rebuildIdx();render();
    return scan(false);
  });
  setInterval(function(){var p=document.getElementById('pLib');if(p&&p.offsetParent!==null&&!scanning&&sub==='mine')scan(false)},60000);
  setInterval(hookNav,2000);
  setInterval(fit,600);
  window.addEventListener('resize',fit);window.addEventListener('orientationchange',function(){setTimeout(fit,300)});
  if(window.visualViewport)window.visualViewport.addEventListener('resize',fit);
  fit();
}
SEN.on('ws:set',function(m){
  if(!m||m.key==null)return;
  kv[String(m.key).replace(/^kv:/,'')]=parse(m.value);onKV();
});
SEN.on('ws:init',function(m){
  if(m&&m.kv&&typeof m.kv==='object'){Object.keys(m.kv).forEach(function(k){kv[k.replace(/^kv:/,'')]=parse(m.kv[k])});onKV()}
});
SEN.on('ws:log',function(){setTimeout(checkPoll,400);render()});
SEN.on('room:enter',function(){kv={};lastPub='';needSent='';needAt={};queue=[];permAsked='';render();pollCard();publishLib();setTimeout(fit,300)});
SEN.on('room:leave',function(){kv={};queue=[];permAsked='';closeAsk();pk=null;render();pollCard()});
SEN.on('lang',render);
SEN.on('tab',function(t){
  if(t==='movie')seg='video';
  else if(t==='music')seg='audio';
  else if(t!=='lib'){setTimeout(fit,100);return}
  render();scan(false);setTimeout(fit,100);
});
SEN.on('player:media',function(){setTimeout(autoMatch,250);setTimeout(function(){autoMatch(true)},1800);hookNav();render();setTimeout(fit,300)});
/* بعد از پایان هر فایل، دستگاهی که آن را پخش کرده نوبتی آیتم بعدی را می‌زند؛ اگر دستگاه دیگری زودتر زده باشد، بقیه کاری نمی‌کنند */
SEN.on('player:ended',function(){
  var m=cur();if(!m)return;
  var me=st.me&&st.me.id,ids=[];
  (Array.isArray(st.members)?st.members:[]).forEach(function(x){if(ids.indexOf(x.id)<0)ids.push(x.id)});
  if(me&&ids.indexOf(me)<0)ids.push(me);
  ids.sort();
  var rank=Math.max(0,ids.indexOf(me));
  setTimeout(function(){
    var c=cur();if(!c||c.id!==m.id)return;
    step(1,true,m);
  },700+rank*1500);
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
