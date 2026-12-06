(() => {
'use strict';
const SEN = window.SEN; if (!SEN) return;
const { $, st } = SEN;
const T = (k, p) => SEN.t(k, p);
const lc = (s) => String(s || '').toLowerCase();
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const btn = (txt, fn, cls) => { const b = el('button', cls || 'lbB', txt); b.type = 'button'; b.onclick = fn; return b; };
const LG = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const LP = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const hs = (s) => { s = lc(s); let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (((a << 5) + a) ^ c) >>> 0; b = (((b << 5) + b) ^ c) >>> 0; } return a.toString(36) + b.toString(36); };
const isMob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
const hasDir = !!window.showDirectoryPicker && !isMob;

SEN.addI18n({
  fa: {
    'lb.tonight': 'امشب', 'lb.mine': 'کتابخانهٔ من', 'lb.friends': 'دوستان',
    'lb.addDir': 'افزودن پوشه', 'lb.addFiles': 'افزودن فایل‌ها',
    'lb.hintMob': 'در گوشی نمی‌شود پوشه باز کرد؛ همهٔ فایل‌های همان پوشه را با هم انتخاب کن.',
    'lb.hint': 'با تیک زدن، دوستانت آن مورد را در کتابخانهٔ تو می‌بینند (ویژهٔ نسخهٔ Premium).',
    'lb.empty': 'چیزی در این فهرست نیست', 'lb.selAll': 'تیک همه', 'lb.selNone': 'برداشتن تیک‌ها',
    'lb.share': 'نمایش برای دوستان', 'lb.rm': 'حذف از فهرست', 'lb.addT': 'افزودن به امشب', 'lb.dev': 'پخش از دستگاه او',
    'lb.cold': 'برای پخش باید فایل را دوباره انتخاب کنی',
    'lb.dup': 'این مورد قبلاً در فهرست امشب هست', 'lb.added': 'به فهرست امشب اضافه شد',
    'lb.offl': '{name} الان آنلاین نیست', 'lb.asked': 'درخواست برای دستگاه {name} فرستاده شد',
    'lb.ask': '{name} می‌خواهد فایل «{file}» از دستگاه تو برای همه پخش شود',
    'lb.once': 'فقط این بار', 'lb.always': 'همیشه مجاز', 'lb.deny': 'رد',
    'lb.pickT': 'فایل «{file}» را انتخاب کن تا برای همه پخش شود', 'lb.pickB': 'انتخاب فایل',
    'lb.noshare': 'پخش از دستگاه در این نسخه فعال نیست',
    'lb.permT': 'برای پخش از پوشه‌های ذخیره‌شده باید دوباره اجازهٔ دسترسی بدهی', 'lb.permB': 'فعال‌سازی دسترسی', 'lb.permNo': 'رد',
    'lb.allowed': 'افراد مجاز', 'lb.revoke': 'لغو',
    'lb.nonext': 'مورد بعدی یا قبلی در فهرست نیست', 'lb.n': '{n} فایل اضافه شد', 'lb.nomedia': 'فایل آهنگ یا فیلمی پیدا نشد',
    'lb.scan': 'در حال خواندن پوشه…', 'lb.nofr': 'هنوز دوستی کتابخانه‌اش را نمایش نداده',
    'vp.tv': '🎬 امشب چی ببینیم؟', 'vp.ta': '🎵 امشب چی گوش بدیم؟',
    'vp.name': 'نام', 'vp.desc': 'توضیح (اختیاری)', 'vp.link': 'لینک تیزر یا تریلر (اختیاری)', 'vp.img': 'عکس (اختیاری)',
    'vp.start': 'شروع رأی‌گیری با این گزینه', 'vp.addB': 'افزودن گزینه',
    'vp.lock': 'پایان افزودن و شروع امتیازدهی', 'vp.end': 'پایان رأی‌گیری و ثبت رتبه', 'vp.del': 'حذف رأی‌گیری',
    'vp.phAdd': 'همه گزینه‌ها را معرفی می‌کنند؛ بعد مدیر امتیازدهی را شروع می‌کند', 'vp.phVote': 'به هر گزینه ستاره بده',
    'vp.low': 'کم', 'vp.mid': 'متوسط', 'vp.high': 'زیاد', 'vp.needName': 'نام گزینه را بنویس', 'vp.badLink': 'لینک معتبر نیست',
    'vp.rank': 'رتبه‌بندی', 'vp.last': 'نتیجهٔ آخرین رأی‌گیری', 'vp.clear': 'پاک‌کردن همهٔ رتبه‌ها', 'vp.ended': 'رأی‌گیری تمام شد و رتبه‌ها ثبت شد',
    'vp.sure': 'مطمئنی؟', 'vp.votes': 'رأی', 'vp.teaser': 'تیزر',
  },
  en: {
    'lb.tonight': 'Tonight', 'lb.mine': 'My library', 'lb.friends': 'Friends',
    'lb.addDir': 'Add folder', 'lb.addFiles': 'Add files',
    'lb.hintMob': 'A phone cannot open folders; select all the files of that folder together.',
    'lb.hint': 'Ticked items are visible to your friends (Premium).',
    'lb.empty': 'Nothing in this list', 'lb.selAll': 'Tick all', 'lb.selNone': 'Untick all',
    'lb.share': 'Show to friends', 'lb.rm': 'Remove from list', 'lb.addT': 'Add to tonight', 'lb.dev': 'Play from their device',
    'lb.cold': 'Choose the file again to play it',
    'lb.dup': 'Already in tonight list', 'lb.added': 'Added to tonight list',
    'lb.offl': '{name} is offline', 'lb.asked': 'Request sent to {name}',
    'lb.ask': '{name} wants to play "{file}" from your device for everyone',
    'lb.once': 'Only this time', 'lb.always': 'Always allow', 'lb.deny': 'Deny',
    'lb.pickT': 'Choose "{file}" to play it for everyone', 'lb.pickB': 'Choose file',
    'lb.noshare': 'Playing from a device is not available in this version',
    'lb.permT': 'Allow access again to play from saved folders', 'lb.permB': 'Enable access', 'lb.permNo': 'Dismiss',
    'lb.allowed': 'Allowed people', 'lb.revoke': 'Revoke',
    'lb.nonext': 'No next or previous item in the list', 'lb.n': '{n} files added', 'lb.nomedia': 'No audio or video files found',
    'lb.scan': 'Reading folder…', 'lb.nofr': 'No friend has shared a library yet',
    'vp.tv': '🎬 What do we watch tonight?', 'vp.ta': '🎵 What do we listen to tonight?',
    'vp.name': 'Name', 'vp.desc': 'Description (optional)', 'vp.link': 'Teaser or trailer link (optional)', 'vp.img': 'Picture (optional)',
    'vp.start': 'Start voting with this option', 'vp.addB': 'Add option',
    'vp.lock': 'Close adding and start rating', 'vp.end': 'End voting and save ranking', 'vp.del': 'Delete poll',
    'vp.phAdd': 'Everyone introduces options; then the admin starts rating', 'vp.phVote': 'Give each option stars',
    'vp.low': 'Low', 'vp.mid': 'Medium', 'vp.high': 'High', 'vp.needName': 'Type the option name', 'vp.badLink': 'Invalid link',
    'vp.rank': 'Ranking', 'vp.last': 'Last poll result', 'vp.clear': 'Clear all rankings', 'vp.ended': 'Voting ended and the ranking was saved',
    'vp.sure': 'Are you sure?', 'vp.votes': 'votes', 'vp.teaser': 'Teaser',
  },
  ar: {
    'lb.tonight': 'الليلة', 'lb.mine': 'مكتبتي', 'lb.friends': 'الأصدقاء',
    'lb.addDir': 'إضافة مجلد', 'lb.addFiles': 'إضافة ملفات',
    'lb.hintMob': 'لا يمكن فتح المجلدات في الهاتف؛ اختر كل ملفات المجلد معاً.',
    'lb.hint': 'العناصر المحددة يراها أصدقاؤك (Premium).',
    'lb.empty': 'لا شيء في هذه القائمة', 'lb.selAll': 'تحديد الكل', 'lb.selNone': 'إلغاء التحديد',
    'lb.share': 'إظهار للأصدقاء', 'lb.rm': 'حذف من القائمة', 'lb.addT': 'إضافة إلى الليلة', 'lb.dev': 'تشغيل من جهازه',
    'lb.cold': 'اختر الملف مرة أخرى لتشغيله',
    'lb.dup': 'موجود في قائمة الليلة', 'lb.added': 'تمت الإضافة إلى قائمة الليلة',
    'lb.offl': '{name} غير متصل', 'lb.asked': 'تم إرسال الطلب إلى {name}',
    'lb.ask': '{name} يريد تشغيل «{file}» من جهازك للجميع',
    'lb.once': 'هذه المرة فقط', 'lb.always': 'السماح دائماً', 'lb.deny': 'رفض',
    'lb.pickT': 'اختر «{file}» ليُشغَّل للجميع', 'lb.pickB': 'اختيار ملف',
    'lb.noshare': 'التشغيل من الجهاز غير متاح في هذه النسخة',
    'lb.permT': 'اسمح بالوصول مرة أخرى للتشغيل من المجلدات المحفوظة', 'lb.permB': 'تفعيل الوصول', 'lb.permNo': 'تجاهل',
    'lb.allowed': 'الأشخاص المسموح لهم', 'lb.revoke': 'إلغاء',
    'lb.nonext': 'لا يوجد عنصر تالٍ أو سابق في القائمة', 'lb.n': 'تمت إضافة {n} ملف', 'lb.nomedia': 'لم يتم العثور على ملفات صوت أو فيديو',
    'lb.scan': 'جارٍ قراءة المجلد…', 'lb.nofr': 'لم يشارك أي صديق مكتبته بعد',
    'vp.tv': '🎬 ماذا نشاهد الليلة؟', 'vp.ta': '🎵 ماذا نستمع الليلة؟',
    'vp.name': 'الاسم', 'vp.desc': 'وصف (اختياري)', 'vp.link': 'رابط مقطع تشويقي (اختياري)', 'vp.img': 'صورة (اختياري)',
    'vp.start': 'ابدأ التصويت بهذا الخيار', 'vp.addB': 'إضافة خيار',
    'vp.lock': 'إنهاء الإضافة وبدء التقييم', 'vp.end': 'إنهاء التصويت وحفظ الترتيب', 'vp.del': 'حذف التصويت',
    'vp.phAdd': 'الجميع يقدمون الخيارات ثم يبدأ المدير التقييم', 'vp.phVote': 'أعطِ كل خيار نجوماً',
    'vp.low': 'قليل', 'vp.mid': 'متوسط', 'vp.high': 'كثير', 'vp.needName': 'اكتب اسم الخيار', 'vp.badLink': 'رابط غير صالح',
    'vp.rank': 'الترتيب', 'vp.last': 'نتيجة آخر تصويت', 'vp.clear': 'مسح كل الترتيبات', 'vp.ended': 'انتهى التصويت وتم حفظ الترتيب',
    'vp.sure': 'هل أنت متأكد؟', 'vp.votes': 'صوت', 'vp.teaser': 'مقطع تشويقي',
  },
});

SEN.addCss(`
#lbRoot,#vpRoot{padding:10px;display:flex;flex-direction:column;gap:12px}
.lbNav{display:flex;gap:8px;align-items:center}
.lbNav span{flex:1;text-align:center;font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lbSec{border:1px solid var(--line);border-radius:14px;padding:10px;background:var(--card2)}
.lbSec h4,.lbSec h5{margin:0 0 8px;font-size:14px}
.lbItem{display:flex;align-items:center;gap:6px;padding:7px 4px;border-bottom:1px solid var(--line)}
.lbItem:last-child{border-bottom:0}
.lbItem.on{background:#d4af3718;border-radius:8px}
.lbT{flex:1;min-width:0}
.lbT b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.lbT small,.lbHint,.vpOpt small{color:var(--muted);font-size:11px}
.lbHint{display:block;margin:4px 0}
.lbB{display:inline-flex;align-items:center;justify-content:center;height:32px;min-width:32px;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:inherit;cursor:pointer;font:inherit;font-size:12px;white-space:nowrap}
.lbB.gold{border-color:var(--gold)}
.lbRow{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}
.lbFr{font-weight:700;font-size:13px;margin:8px 0 2px}
.lbWarn{border:1px solid var(--gold);border-radius:12px;padding:8px;margin-bottom:8px;font-size:12px}
.lbIn{position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0}
#lbAsk{position:fixed;top:10px;inset-inline:10px;z-index:100;display:flex;flex-direction:column;gap:8px;pointer-events:none}
.lbCard{pointer-events:auto;padding:12px;border-radius:14px;background:#14141a;border:1px solid #d4af37;color:#f1ece0;box-shadow:0 8px 30px #000a}
.lbCt{margin-bottom:8px;font-size:13px;line-height:1.7}
.vpOpt{border:1px solid var(--line);border-radius:12px;padding:8px;margin-bottom:8px;display:flex;flex-direction:column;gap:4px;align-items:flex-start}
.vpImg{max-width:100%;max-height:160px;object-fit:contain;border-radius:8px}
.vpStars{display:flex;align-items:center;gap:2px;direction:ltr}
.vpS{background:none;border:0;font-size:24px;color:#d4af37;cursor:pointer;padding:0 2px}
.vpForm{margin-top:8px}
.vpForm input{width:100%;box-sizing:border-box;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:inherit;font:inherit;margin-bottom:6px}
@media (max-width:900px){
  body #stageWrap.senMusic{height:min(50vh,380px)!important;min-height:300px!important}
  body.sticky #stageWrap.senMusic,body.sticky #stageWrap.senHide{position:relative;top:auto}
  body.sticky #stageWrap.senMusic~#side,body.sticky #stageWrap.senHide~#side{height:70dvh}
  #side .panel:not(#pChat){overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
}
`);

/* ───────── وضعیت ───────── */
let ME = { id: '', name: '' }, kv = {}, polls = {}, room = {}, tab = 'movie', dirs = [], needPerm = [], permHide = false, pending = null, libBody = null, navT = null;
let mine = LG('sen-lib4', []); // [{k,n,s,t,d,sh}]
const fobj = new Map(); // کلید → فایل (فقط تا بستن برنامه)
const meName = () => ME.name || (st.me && st.me.name) || '';
const meId = () => ME.id || (st.me && st.me.id) || '';
const online = (n) => (st.members || []).some((x) => lc(x.name) === lc(n));
const isOwner = () => !!room.owner && lc(room.owner) === lc(meName());
const getOk = () => LG('sen-libok', []);
const fkey = (f) => (f.size + ':' + f.name).slice(0, 200);
const AUDX = /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|wma|weba)$/i, VIDX = /\.(mkv|mp4|webm|mov|avi|m4v|ts|wmv|mpg|mpeg|3gp)$/i;
const isAud = (f) => (f.type && f.type.startsWith('audio')) || AUDX.test(f.name);
const isMed = (f) => isAud(f) || (f.type && f.type.startsWith('video')) || VIDX.test(f.name);
const ACC = 'video/*,audio/*,.mkv,.mp3,.m4a,.flac,.opus,.wav,.ogg,.aac,.mp4,.webm';
const fmtSize = (b) => { if (!b) return ''; const mb = b / 1048576; return SEN.num(mb >= 1024 ? (mb / 1024).toFixed(1) + ' GB' : Math.round(mb) + ' MB'); };
const findSync = (key, name) => fobj.get(key) || [...fobj.values()].find((f) => f.name === name) || null;
const haveLocal = (it) => !!findSync(it.k, it.n);
const same = (x, m) => !!m && ((m.key && x.k === m.key) || (m.url && x.u === m.url) || x.n === m.name);
const mediaOf = (it) => {
  const m = { mode: it.u ? 'url' : 'file', type: it.t === 'a' ? 'audio' : 'video', name: String(it.n).slice(0, 160) };
  if (it.u) m.url = it.u; else { m.size = it.s; m.key = it.k; }
  return m;
};
let rt = 0;
const render = () => { clearTimeout(rt); rt = setTimeout(() => { try { renderLib(); renderVote(); } catch (e) { console.error(e); } }, 40); };
const canShare = () => { let p = false; try { p = !!SEN.premium(); } catch {} if (!p) { try { SEN.needPrem('host'); } catch {} } return p; };

/* ───────── ذخیرهٔ پوشه‌ها (کامپیوتر) ───────── */
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('sen-lib2', 1); r.onupgradeneeded = () => r.result.createObjectStore('dirs', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const dbDo = (mode, fn) => idb().then((d) => new Promise((ok, no) => { const t = d.transaction('dirs', mode), q = fn(t.objectStore('dirs')); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }));
const dbAll = () => dbDo('readonly', (s) => s.getAll());
const dbPut = (v) => dbDo('readwrite', (s) => s.put(v));

/* ───────── کتابخانهٔ من ───────── */
let pt = 0;
const pubLater = () => { clearTimeout(pt); pt = setTimeout(publish, 600); };
function saveMine() { LP('sen-lib4', mine); pubLater(); }
function publish() {
  const me = meName(); if (!me || !st.connected || !st.room) return;
  const items = mine.filter((x) => x.sh).slice(0, 1500).map((x) => ({ k: x.k, n: x.n, s: x.s, t: x.t }));
  const key = 'lib_' + hs(me);
  if (!items.length && !kv[key]) return;
  SEN.send({ t: 'set', key, value: items.length ? { by: me, ts: Date.now(), items } : null });
}
function addFiles(fl, did, only) {
  let n = 0; const have = new Set(mine.map((x) => x.k));
  for (const f of fl) {
    if (!isMed(f)) continue;
    const k = fkey(f);
    if (only && !have.has(k)) continue;
    fobj.set(k, f);
    if (!have.has(k) && mine.length < 3000) { have.add(k); mine.push({ k, n: f.name.slice(0, 160), s: f.size, t: isAud(f) ? 'a' : 'v', d: did || '', sh: 0 }); n++; }
  }
  saveMine();
  const c = SEN.player && SEN.player.media;
  if (c && SEN.player.mode === 'need') SEN.emit('ws:media', { media: c }); // دوباره دنبال فایل می‌گردد
  render();
  return n;
}
async function scanDir(d, only) {
  const out = [];
  const walk = async (h, depth) => {
    for await (const [n, e] of h.entries()) {
      if (e.kind === 'file') { if (AUDX.test(n) || VIDX.test(n)) { try { out.push(await e.getFile()); } catch {} } }
      else if (depth < 4) await walk(e, depth + 1);
    }
  };
  await walk(d.handle, 0);
  const n = addFiles(out, d.id, only);
  if (!only) SEN.toast(n ? T('lb.n', { n: SEN.num(String(n)) }) : T('lb.nomedia'));
}
async function addDir() {
  let h; try { h = await window.showDirectoryPicker({ mode: 'read' }); } catch { return; }
  const d = { id: 'd' + Date.now().toString(36), name: h.name, handle: h };
  try { await dbPut(d); } catch {}
  dirs.push(d);
  SEN.toast(T('lb.scan'));
  try { await scanDir(d, false); } catch {}
}
async function refreshPerm() {
  const n = [];
  for (const d of dirs) { try { if ((await d.handle.queryPermission({ mode: 'read' })) !== 'granted') n.push(d); } catch { n.push(d); } }
  needPerm = n; render();
}
async function regain() {
  for (const d of dirs) {
    try {
      let p = await d.handle.queryPermission({ mode: 'read' });
      if (p !== 'granted') p = await d.handle.requestPermission({ mode: 'read' });
      if (p === 'granted') await scanDir(d, true);
    } catch {}
  }
  await refreshPerm();
}
async function findLocal(key, name) {
  let f = findSync(key, name); if (f) return f;
  if (dirs.length) { await regain(); f = findSync(key, name); }
  return f;
}
const mkIn = (id, multi, dir) => {
  const i = document.createElement('input'); i.type = 'file'; i.id = id; i.className = 'lbIn';
  if (multi) i.multiple = true;
  if (dir) { i.setAttribute('webkitdirectory', ''); i.multiple = true; } else if (!isMob) i.accept = ACC;
  document.body.appendChild(i); return i;
};
const inF = mkIn('lbPickF', true), inD = mkIn('lbPickD', true, true), inR = mkIn('lbPickR', true);
[inF, inD].forEach((i) => { i.onchange = () => { const fl = Array.from(i.files || []); i.value = ''; const n = addFiles(fl, '', false); SEN.toast(n ? T('lb.n', { n: SEN.num(String(n)) }) : T('lb.nomedia')); }; });
inR.onchange = () => {
  const fl = Array.from(inR.files || []); inR.value = '';
  addFiles(fl, '', false);
  if (!pending) return;
  const f = findSync(pending.key, pending.name);
  if (f) { pending.c.remove(); pending = null; startShare(f); }
};

/* ───────── امشب و دوستان ───────── */
const plKey = () => 'pl_' + hs(meName());
const myPl = () => { const v = kv[plKey()]; return v && Array.isArray(v.items) ? v.items : []; };
function addTonight(it) {
  const l = myPl();
  if (l.some((x) => x.k === it.k || x.n === it.n)) { SEN.toast(T('lb.dup')); return; }
  const x = { k: it.k, n: it.n, s: it.s, t: it.t, o: it.o || meName(), by: meName(), ts: Date.now() };
  if (it.u) x.u = it.u;
  SEN.send({ t: 'set', key: plKey(), value: { by: meName(), items: l.concat(x).slice(-200) } });
  SEN.toast(T('lb.added'));
}
function rmTonight(x) {
  const v = kv[x.pk]; if (!v) return;
  const items = v.items.filter((y) => !(y.k === x.k && y.ts === x.ts));
  SEN.send({ t: 'set', key: x.pk, value: items.length ? { by: v.by, items } : null });
}
const tonight = (ty) => {
  const out = [];
  for (const k of Object.keys(kv)) if (k.startsWith('pl_') && kv[k] && Array.isArray(kv[k].items)) kv[k].items.forEach((x) => out.push({ ...x, pk: k, o: x.o || x.by }));
  out.sort((a, b) => (a.ts || 0) - (b.ts || 0));
  return ty ? out.filter((x) => x.t === ty) : out;
};
const mineList = (ty) => mine.filter((x) => x.t === ty).map((x) => ({ ...x, o: meName() }));
const friendLibs = () => Object.keys(kv).filter((k) => k.startsWith('lib_') && kv[k] && Array.isArray(kv[k].items) && lc(kv[k].by) !== lc(meName())).map((k) => ({ by: kv[k].by, items: kv[k].items }));

/* ───────── پخش ───────── */
async function playItem(it) {
  const mineIt = !it.o || lc(it.o) === lc(meName());
  if (mineIt && !it.u && !haveLocal(it) && dirs.length) await regain();
  if (it.u || mineIt || haveLocal(it) || !online(it.o)) {
    if (!SEN.send({ t: 'media', media: mediaOf(it) })) SEN.toast(T('offline'));
    return;
  }
  askOwner(it);
}
function askOwner(it) {
  const m = (st.members || []).find((x) => lc(x.name) === lc(it.o));
  if (!m) { SEN.toast(T('lb.offl', { name: it.o })); return; }
  SEN.send({ t: 'sig', to: m.id, data: { k: 'lib-need', key: it.k, name: it.n } });
  SEN.toast(T('lb.asked', { name: it.o }));
}
function card(build) {
  let box = $('#lbAsk');
  if (!box) { box = el('div'); box.id = 'lbAsk'; document.body.appendChild(box); }
  const c = el('div', 'lbCard'); build(c); box.appendChild(c); return c;
}
function startShare(f) { if (SEN.share && SEN.share.start) SEN.share.start(f); else SEN.toast(T('lb.noshare')); }
function pickCard(key, name) {
  const c = card((c) => {
    c.appendChild(el('div', 'lbCt', T('lb.pickT', { file: name })));
    const r = el('div', 'lbRow'), lab = el('label', 'lbB gold', T('lb.pickB')); lab.htmlFor = 'lbPickR';
    r.append(lab, btn(T('lb.deny'), () => { c.remove(); pending = null; }));
    c.appendChild(r);
  });
  pending = { key, name, c };
}
async function serve(key, name) {
  const f = await findLocal(key, name);
  if (f) startShare(f); else pickCard(key, name);
}
function askCard(key, name, who) {
  const c = card((c) => {
    c.appendChild(el('div', 'lbCt', T('lb.ask', { name: who, file: name })));
    const r = el('div', 'lbRow');
    r.append(
      btn(T('lb.once'), () => { c.remove(); serve(key, name); }, 'lbB gold'),
      btn(T('lb.always'), () => { const l = getOk(); if (!l.includes(lc(who))) { l.push(lc(who)); LP('sen-libok', l); } c.remove(); render(); serve(key, name); }),
      btn(T('lb.deny'), () => c.remove()));
    c.appendChild(r);
  });
}
SEN.on('ws:sig', (m) => {
  const d = m && m.data; if (!d || d.k !== 'lib-need') return;
  const fr = (st.members || []).find((x) => x.id === m.from); if (!fr) return;
  const key = String(d.key || '').slice(0, 200), name = String(d.name || '').slice(0, 160);
  if (getOk().includes(lc(fr.name))) serve(key, name); else askCard(key, name, fr.name);
});

/* ───────── مورد بعدی و قبلی ───────── */
function queueOf(m) {
  if (!m || m.mode === 'live') return null;
  const ty = m.type === 'audio' ? 'a' : 'v';
  const lists = [['pl', tonight(ty)], ['me', mineList(ty)]].concat(friendLibs().map((f) => ['fr', f.items.filter((x) => x.t === ty).map((x) => ({ ...x, o: f.by }))]));
  for (const [src, list] of lists) { const i = list.findIndex((x) => same(x, m)); if (i >= 0) return { src, list, i }; }
  return null;
}
const nextIt = (q, d) => {
  const L = q.list, j = q.i + d;
  if (L[j]) return L[j];
  return q.src === 'pl' && L.length > 1 && L[0].t === 'a' ? L[d > 0 ? 0 : L.length - 1] : null;
};
function step(d) {
  const q = queueOf(SEN.player.media), it = q && nextIt(q, d);
  if (!it) { SEN.toast(T('lb.nonext')); return; }
  playItem(it);
}
SEN.on('player:ended', (m) => {
  const q = queueOf(m), it = q && nextIt(q, 1); if (!it) return;
  const me = meId(), ids = (st.members || []).map((x) => x.id).concat(me).sort(), rank = Math.max(0, ids.indexOf(me));
  setTimeout(() => {
    const c = SEN.player.media;
    if (!c || c.id !== m.id) return; // دستگاه دیگری زودتر رفته
    SEN.send({ t: 'ended', mid: m.id, next: mediaOf(it) });
  }, 700 + rank * 1500);
});
SEN.player.lookup = (m) => findSync(m.key, m.name);

/* ───────── ساخت صفحهٔ کتابخانه ───────── */
const pLib = $('#pLib');
if (pLib) {
  const root = el('div'); root.id = 'lbRoot';
  const nav = el('div', 'lbNav');
  const pv = btn('⏮', () => step(-1)), nx = btn('⏭', () => step(1));
  pv.dataset.n = '-1'; nx.dataset.n = '1';
  navT = el('span'); nav.append(pv, navT, nx);
  libBody = el('div');
  root.append(nav, libBody); pLib.appendChild(root);
}
const lab = (id, txt) => { const l = el('label', 'lbB gold', txt); l.htmlFor = id; return l; };
function renderLib() {
  if (!libBody) return;
  const ty = tab === 'music' ? 'a' : 'v', me = meName(), cur = SEN.player.media, b = libBody;
  navT.textContent = cur ? cur.name : '';
  b.textContent = '';
  const sec = (title) => { const s = el('section', 'lbSec'); s.appendChild(el('h4', null, title)); b.appendChild(s); return s; };
  const empty = (s, k) => s.appendChild(el('small', 'lbHint', T(k || 'lb.empty')));
  const row = (it, acts, sub, num) => {
    const r = el('div', 'lbItem' + (same(it, cur) ? ' on' : '')), t = el('div', 'lbT');
    t.appendChild(el('b', null, (num ? SEN.num(String(num)) + '. ' : '') + (it.t === 'a' ? '🎵 ' : '🎬 ') + it.n));
    const meta = [fmtSize(it.s), sub].filter(Boolean).join(' · ');
    if (meta) t.appendChild(el('small', null, meta));
    r.appendChild(t); acts.forEach((a) => r.appendChild(a));
    return r;
  };
  /* امشب */
  const s1 = sec('🌙 ' + T('lb.tonight')), tl = tonight(ty);
  if (!tl.length) empty(s1);
  tl.slice(0, 400).forEach((x, i) => {
    const acts = [btn('▶', () => playItem(x))];
    if (lc(x.by) === lc(me) || isOwner()) acts.push(btn('✕', () => rmTonight(x)));
    s1.appendChild(row(x, acts, x.by, i + 1));
  });
  /* کتابخانهٔ من */
  const s2 = sec('📚 ' + T('lb.mine'));
  if (needPerm.length && !permHide) {
    const w = el('div', 'lbWarn'); w.appendChild(el('div', null, T('lb.permT')));
    const r = el('div', 'lbRow'); r.append(btn(T('lb.permB'), () => regain(), 'lbB gold'), btn(T('lb.permNo'), () => { permHide = true; render(); }));
    w.appendChild(r); s2.appendChild(w);
  }
  const r1 = el('div', 'lbRow');
  if (hasDir) r1.appendChild(btn('📁 ' + T('lb.addDir'), addDir, 'lbB gold'));
  else if (!isMob) r1.appendChild(lab('lbPickD', '📁 ' + T('lb.addDir')));
  r1.appendChild(lab('lbPickF', '➕ ' + T('lb.addFiles')));
  s2.appendChild(r1);
  s2.appendChild(el('small', 'lbHint', T(isMob ? 'lb.hintMob' : 'lb.hint')));
  const ml = mine.filter((x) => x.t === ty);
  if (ml.length) {
    const setSh = (on) => { if (on && !canShare()) return; ml.forEach((x) => { x.sh = on ? 1 : 0; }); saveMine(); render(); };
    const r2 = el('div', 'lbRow'); r2.append(btn(T('lb.selAll'), () => setSh(true)), btn(T('lb.selNone'), () => setSh(false)));
    s2.appendChild(r2);
  } else empty(s2);
  ml.slice(0, 400).forEach((x) => {
    const cb = el('input'); cb.type = 'checkbox'; cb.checked = !!x.sh; cb.title = T('lb.share');
    cb.onchange = () => { if (cb.checked && !canShare()) { cb.checked = false; return; } x.sh = cb.checked ? 1 : 0; saveMine(); render(); };
    const it = { ...x, o: me };
    s2.appendChild(row(it, [cb, btn('▶', () => playItem(it)), btn('＋', () => addTonight(it)), btn('✕', () => { mine = mine.filter((y) => y !== x); saveMine(); render(); })], haveLocal(x) ? '' : T('lb.cold')));
  });
  const ok = getOk();
  if (ok.length) {
    s2.appendChild(el('small', 'lbHint', T('lb.allowed')));
    const w = el('div', 'lbRow');
    ok.forEach((n) => w.appendChild(btn(n + ' ✕ ' + T('lb.revoke'), () => { LP('sen-libok', getOk().filter((y) => y !== n)); render(); })));
    s2.appendChild(w);
  }
  /* دوستان */
  const s3 = sec('👥 ' + T('lb.friends')), fl = friendLibs();
  if (!fl.length) empty(s3, 'lb.nofr');
  fl.forEach((f) => {
    const items = f.items.filter((x) => x.t === ty), on = online(f.by);
    if (!items.length) return;
    s3.appendChild(el('div', 'lbFr', (on ? '🟢 ' : '⚪ ') + f.by));
    items.slice(0, 400).forEach((x) => {
      const it = { ...x, o: f.by }, acts = [btn('▶', () => playItem(it))];
      if (on) acts.push(btn('📡', () => askOwner(it)));
      acts.push(btn('＋', () => addTonight(it)));
      s3.appendChild(row(it, acts, ''));
    });
  });
}

/* ───────── رأی‌گیری ───────── */
const KINDS = [['pv', 'vp.tv', 'rank_v', 'rank_lv'], ['pa', 'vp.ta', 'rank_a', 'rank_la']];
const VB = {};
const activePoll = (kind) => Object.values(polls).find((p) => p.kind === kind);
const shrink = (f) => new Promise((ok) => {
  const im = new Image(), u = URL.createObjectURL(f);
  im.onload = () => {
    const r = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.width * r)); c.height = Math.max(1, Math.round(im.height * r));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.6));
  };
  im.onerror = () => { URL.revokeObjectURL(u); ok(''); };
  im.src = u;
});
async function submitOpt(kind, f) {
  const label = f.nm.value.trim().slice(0, 100);
  if (!label) { SEN.toast(T('vp.needName')); return; }
  const o = { k: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), label, desc: f.ds.value.trim().slice(0, 200), tz: null };
  const lk = f.lk.value.trim();
  if (lk) {
    if (!/^https?:\/\/\S+$/i.test(lk) || lk.length > 500) { SEN.toast(T('vp.badLink')); return; }
    o.tz = { t: 'link', url: lk };
  } else if (f.im.files && f.im.files[0]) {
    const d = await shrink(f.im.files[0]);
    if (d && d.length < 550000) { const key = 'tz_' + Math.random().toString(36).slice(2, 12); SEN.send({ t: 'set', key, value: d }); o.tz = { t: 'img', key }; }
  }
  const p = activePoll(kind);
  if (p) SEN.send({ t: 'poll-add', id: p.id, options: [o] });
  else SEN.send({ t: 'poll-start', poll: { kind, options: [o] } });
  f.nm.value = ''; f.ds.value = ''; f.lk.value = ''; f.im.value = '';
}
function buildVote() {
  const root = $('#pVote'); if (!root) return;
  const box = el('div'); box.id = 'vpRoot'; root.appendChild(box);
  KINDS.forEach(([kind]) => {
    const s = el('section', 'lbSec'), h = el('h4'), info = el('div'), form = el('div', 'vpForm'), rank = el('div');
    const f = { nm: el('input'), ds: el('input'), lk: el('input'), im: el('input') };
    f.nm.maxLength = 100; f.ds.maxLength = 200; f.lk.maxLength = 500; f.lk.dir = 'ltr';
    f.im.type = 'file'; f.im.accept = 'image/*';
    const imL = el('small', 'lbHint'), go = btn('', () => submitOpt(kind, f), 'lbB gold');
    form.append(f.nm, f.ds, f.lk, imL, f.im, go);
    s.append(h, info, form, rank); box.appendChild(s);
    VB[kind] = { h, info, form, rank, f, go, imL };
  });
}
const link = (url, txt) => { const a = el('a', null, txt); a.href = url; a.target = '_blank'; a.rel = 'noopener'; return a; };
function stars(p, o) {
  const my = ((p.rates || {})[o.k] || {})[lc(meName())] || 0, w = el('div', 'vpStars');
  for (let i = 1; i <= 5; i++) {
    const b = el('button', 'vpS', i <= my ? '★' : '☆'); b.type = 'button';
    b.onclick = () => SEN.send({ t: 'rate', id: p.id, k: o.k, v: my === i ? 0 : i });
    w.appendChild(b);
  }
  w.appendChild(el('small', null, my ? T(my <= 2 ? 'vp.low' : my === 3 ? 'vp.mid' : 'vp.high') : ''));
  return w;
}
function rankView(box, rkKey, lastKey) {
  const rk = kv[rkKey], ls = kv[lastKey], own = isOwner();
  const list = (title, arr, key, wrap) => {
    box.appendChild(el('h5', null, title));
    arr.forEach((x, i) => {
      const r = el('div', 'lbItem'), t = el('div', 'lbT');
      t.appendChild(el('b', null, SEN.num(String(i + 1)) + '. ' + x.n));
      const avg = x.a != null ? x.a : (x.c ? x.s / x.c : 0);
      t.appendChild(el('small', null, '★ ' + SEN.num(Number(avg).toFixed(1)) + ' · ' + SEN.num(String(x.c || 0)) + ' ' + T('vp.votes') + (x.d ? ' · ' + x.d : '')));
      r.appendChild(t);
      if (x.z) r.appendChild(link(x.z, '🔗'));
      if (own) r.appendChild(btn('✕', () => { const rest = arr.filter((y) => y !== x); SEN.send({ t: 'set', key, value: rest.length ? wrap(rest) : null }); }));
      box.appendChild(r);
    });
  };
  if (rk && Array.isArray(rk.l) && rk.l.length) {
    list(T('vp.rank'), rk.l, rkKey, (l) => ({ l }));
    if (own) box.appendChild(btn(T('vp.clear'), () => { if (confirm(T('vp.sure'))) SEN.send({ t: 'set', key: rkKey, value: null }); }));
  }
  if (ls && Array.isArray(ls.l) && ls.l.length) list(T('vp.last'), ls.l, lastKey, (l) => ({ ...ls, l }));
}
function renderVote() {
  const own = isOwner(), me = meName();
  KINDS.forEach(([kind, tk, rk, lk]) => {
    const v = VB[kind]; if (!v) return;
    const p = activePoll(kind);
    v.h.textContent = T(tk);
    v.f.nm.placeholder = T('vp.name'); v.f.ds.placeholder = T('vp.desc'); v.f.lk.placeholder = T('vp.link'); v.imL.textContent = T('vp.img');
    v.form.hidden = !!p && p.phase !== 'add';
    v.go.textContent = T(p ? 'vp.addB' : 'vp.start');
    v.info.textContent = ''; v.rank.textContent = '';
    if (p) {
      v.info.appendChild(el('small', 'lbHint', T(p.phase === 'add' ? 'vp.phAdd' : 'vp.phVote')));
      p.options.forEach((o) => {
        const c = el('div', 'vpOpt');
        c.appendChild(el('b', null, o.label));
        if (o.desc) c.appendChild(el('small', null, o.desc));
        if (o.tz && o.tz.t === 'link') c.appendChild(link(o.tz.url, '🔗 ' + T('vp.teaser')));
        else if (o.tz && o.tz.t === 'img' && typeof kv[o.tz.key] === 'string') { const im = el('img', 'vpImg'); im.src = kv[o.tz.key]; c.appendChild(im); }
        if (o.by) c.appendChild(el('small', null, '— ' + o.by));
        if (p.phase === 'vote') {
          c.appendChild(stars(p, o));
          const rs = (p.rates || {})[o.k] || {}, ns = Object.keys(rs), sum = ns.reduce((a, n) => a + rs[n], 0);
          if (ns.length) c.appendChild(el('small', null, '★ ' + SEN.num((sum / ns.length).toFixed(1)) + ' (' + SEN.num(String(ns.length)) + ')'));
        }
        if (own || (p.phase === 'add' && o.by === me)) c.appendChild(btn('✕', () => SEN.send({ t: 'poll-rm', id: p.id, k: o.k })));
        v.info.appendChild(c);
      });
      if (own) {
        const r = el('div', 'lbRow');
        if (p.phase === 'add') r.appendChild(btn(T('vp.lock'), () => SEN.send({ t: 'poll-lock', id: p.id }), 'lbB gold'));
        else r.appendChild(btn(T('vp.end'), () => { if (confirm(T('vp.sure'))) SEN.send({ t: 'poll-end', id: p.id }); }, 'lbB gold'));
        r.appendChild(btn(T('vp.del'), () => { if (confirm(T('vp.sure'))) SEN.send({ t: 'poll-del', id: p.id }); }));
        v.info.appendChild(r);
      }
    }
    rankView(v.rank, rk, lk);
  });
}

/* ───────── چت در گوشی: کادر نوشتن زیر صفحه نرود ───────── */
function fit() {
  const side = $('#side'), inp = $('#chatIn'); if (!side) return;
  const small = window.matchMedia('(max-width:900px)').matches;
  if (small && inp && document.activeElement === inp) {
    const vv = window.visualViewport, vh = vv ? vv.height : innerHeight, r = side.getBoundingClientRect();
    if (r.top > 0 && r.top < vh - 220) side.style.setProperty('height', Math.round(vh - r.top - 2) + 'px', 'important');
    else side.style.removeProperty('height');
    const f = $('#chatForm'); if (f) f.scrollIntoView({ block: 'end' });
  } else side.style.removeProperty('height');
}
const fitLater = () => { setTimeout(fit, 120); setTimeout(fit, 450); };
document.addEventListener('focusin', fitLater);
document.addEventListener('focusout', fitLater);
if (window.visualViewport) { window.visualViewport.addEventListener('resize', fit); window.visualViewport.addEventListener('scroll', fit); }
window.addEventListener('resize', fit);

/* ───────── رویدادها ───────── */
const reset = () => { kv = {}; polls = {}; room = {}; ME = { id: '', name: '' }; render(); };
SEN.on('room:enter', reset);
SEN.on('room:leave', reset);
SEN.on('ws:init', (m) => {
  if (m.you) ME = m.you;
  room = m.room || {}; polls = {};
  (m.polls || []).forEach((p) => { polls[p.id] = p; });
  render(); setTimeout(publish, 2500);
});
SEN.on('ws:room', (m) => { room = m; render(); });
SEN.on('ws:set', (m) => { if (m.value === null || m.value === undefined) delete kv[m.key]; else kv[m.key] = m.value; render(); });
SEN.on('ws:poll', (m) => { if (m.poll) { polls[m.poll.id] = m.poll; render(); } });
SEN.on('ws:poll-tie', (m) => { if (m.poll) { polls[m.poll.id] = m.poll; render(); } });
SEN.on('ws:poll-end', (m) => { delete polls[m.id]; if (m.k === 'rank') SEN.toast(T('vp.ended')); render(); });
SEN.on('ws:log', render);
SEN.on('player:media', render);
SEN.on('lang', render);
SEN.on('tab', (name) => { if (name === 'music') tab = 'music'; else if (name === 'movie' || name === 'lib') tab = 'movie'; render(); });

buildVote();
if (hasDir) dbAll().then(async (a) => {
  dirs = a || [];
  for (const d of dirs) { try { if ((await d.handle.queryPermission({ mode: 'read' })) === 'granted') await scanDir(d, true); } catch {} }
  refreshPerm();
}).catch(() => {});
render();
})();
