const $ = (id) => document.getElementById(id);
const video = $('video');
const seek = $('seek');

/* ==================== ترجمه‌ها ==================== */
const I18N = {
  fa: {
    tagline: 'با دوستانت هم‌زمان فیلم ببین و آهنگ گوش کن',
    tab_login: 'ورود', tab_reg: 'ثبت‌نام',
    ph_dispname: 'اسم نمایشی (مثلاً علی)', ph_user: 'نام کاربری (انگلیسی)', ph_pass: 'رمز عبور',
    btn_login: 'ورود', btn_register: 'ساخت حساب',
    sub_inactive: 'اشتراک فعال نیست', sub_expired: 'اشتراک تو تمام شده',
    ph_code: 'کد فعال‌سازی  SEN-XXXX-XXXX-XXXX', btn_redeem: 'فعال‌سازی اشتراک', logout: 'خروج از حساب',
    hello: 'سلام {name} 👋', days_left: '⏳ {n} روز اشتراک باقی مانده',
    lobby_hint: 'کد اتاق دلخواهت را بنویس. اگر وجود نداشته باشد همان لحظه ساخته می‌شود و دوستانت با همین کد وارد می‌شوند.',
    ph_room: 'کد اتاق', btn_enter: 'ورود / ساخت اتاق', btn_rand: '🎲 کد تصادفی',
    room_label: 'اتاق: {room}', btn_copy: '📋 کپی لینک دعوت', copied: 'کپی شد ✅', btn_leave: '🚪 خروج از اتاق',
    conn_ok: '🟢 متصل', conn_bad: '🔴 قطع شد، در حال اتصال...',
    placeholder: 'هنوز چیزی انتخاب نشده.\nاز پایین یکی از گزینه‌ها را بزن 👇',
    tap: '▶️ برای پخش ضربه بزن',
    btn_follow: '📁 انتخاب همان فایل از دستگاه من', btn_retry: '🔄 اتصال دوباره به پخش زنده', btn_syncnow: '🔄 همگام‌سازی الان',
    what_play: 'چی پخش کنیم؟',
    btn_sync: '📁 فایل از دستگاه من (هماهنگ‌سازی)', btn_url: '🔗 لینک مستقیم فیلم یا آهنگ', btn_stream: '📡 پخش زنده از دستگاه من',
    quality: 'سقف کیفیت پخش زنده (برای هر بیننده)',
    q_low: 'کم (0.5 مگابیت)', q_mid: 'متوسط (1 مگابیت)', q_good: 'خوب (2 مگابیت)', q_best: 'عالی (4 مگابیت)', q_auto: 'خودکار',
    src_hint: '«فایل از دستگاه من»: بقیه هم باید همان فایل را داشته باشند و انتخاب کنند.\n«پخش زنده»: فقط تو فایل را داری و برای بقیه پخش می‌شود (با Chrome یا Edge؛ آیفون نمی‌تواند پخش‌کننده باشد).',
    online: '👥 آنلاین', ph_chat: 'پیام...', send: 'ارسال', you: '(تو)',
    log_join: '👋 {name} وارد شد', log_leave: '🚪 {name} خارج شد',
    log_m_stream: '📡 {name} پخش زنده «{file}» را شروع کرد', log_m_sync: '📁 {name} «{file}» را انتخاب کرد',
    log_play: '▶️ {name} پخش را شروع کرد', log_pause: '⏸ {name} پخش را استپ کرد', log_seek: '⏩ {name} رفت به {time}',
    n_stream_me: '📡 داری پخش زنده می‌کنی. دکمه Play را بزن و این صفحه را نبند.',
    n_sync_picked: '✅ «{file}» انتخاب شد. به بقیه گفته شد همان فایل را انتخاب کنند.',
    n_file_ready: '✅ فایل «{file}» آماده است',
    n_stream_wait: '📡 {name} در حال پخش زنده «{file}» است. منتظر اتصال... (اگر تصویر نیامد از او بخواه Play بزند)',
    n_stream_watch: '📡 در حال دیدن پخش زنده {name}',
    n_url: '🔗 {name} یک لینک گذاشت: {file}',
    n_pick_same: '📁 {name} فایل «{file}» را انتخاب کرد. همان فایل را از دستگاه خودت انتخاب کن 👇',
    st_connecting: '⏳ در حال برقراری اتصال تصویر...',
    st_failed: '⚠️ اتصال تصویر برقرار نشد (شاید نیاز به سرور TURN باشد). دکمه «اتصال دوباره» را بزن.',
    n_open_fail: '⚠️ این فایل یا لینک در این مرورگر باز نشد',
    warn_dur: '⚠️ طول فایل تو با فایل بقیه فرق دارد. ممکن است نسخه‌اش فرق داشته باشد و زمان‌ها جابه‌جا شود.',
    alert_stream: 'این مرورگر پخش زنده را پشتیبانی نمی‌کند. از Chrome یا Edge (کامپیوتر یا اندروید) استفاده کن.',
    alert_http: 'لینک باید با http یا https شروع شود',
    prompt_url: 'لینک مستقیم فیلم یا آهنگ را بچسبان:', prompt_link: 'لینک:',
    lobby_fail: 'اتصال برقرار نشد. اینترنت یا اشتراکت را بررسی کن.',
    err_bad_username: 'نام کاربری باید ۳ تا ۲۰ حرف انگلیسی، عدد یا _ باشد',
    err_short_pass: 'رمز عبور حداقل ۶ کاراکتر باشد',
    err_taken: 'این نام کاربری قبلاً گرفته شده',
    err_bad_login: 'نام کاربری یا رمز اشتباه است',
    err_relogin: 'دوباره وارد شو',
    err_bad_code: 'کد اشتباه است',
    err_used_code: 'این کد قبلاً استفاده شده',
    err_unauthorized: 'دوباره وارد شو',
    err_net_error: 'ارتباط با سرور برقرار نشد'
  },
  en: {
    tagline: 'Watch movies and listen to music together with your friends',
    tab_login: 'Log in', tab_reg: 'Sign up',
    ph_dispname: 'Display name (e.g. Ali)', ph_user: 'Username (English letters)', ph_pass: 'Password',
    btn_login: 'Log in', btn_register: 'Create account',
    sub_inactive: 'No active subscription', sub_expired: 'Your subscription has expired',
    ph_code: 'Activation code  SEN-XXXX-XXXX-XXXX', btn_redeem: 'Activate subscription', logout: 'Log out',
    hello: 'Hello {name} 👋', days_left: '⏳ {n} days of subscription left',
    lobby_hint: 'Type any room code you like. If it does not exist it is created right away, and your friends join with the same code.',
    ph_room: 'Room code', btn_enter: 'Enter / Create room', btn_rand: '🎲 Random code',
    room_label: 'Room: {room}', btn_copy: '📋 Copy invite link', copied: 'Copied ✅', btn_leave: '🚪 Leave room',
    conn_ok: '🟢 Connected', conn_bad: '🔴 Disconnected, reconnecting...',
    placeholder: 'Nothing selected yet.\nPick one of the options below 👇',
    tap: '▶️ Tap to play',
    btn_follow: '📁 Choose the same file from my device', btn_retry: '🔄 Reconnect to live stream', btn_syncnow: '🔄 Sync now',
    what_play: 'What shall we play?',
    btn_sync: '📁 File from my device (sync)', btn_url: '🔗 Direct movie or music link', btn_stream: '📡 Live stream from my device',
    quality: 'Live stream quality cap (per viewer)',
    q_low: 'Low (0.5 Mbps)', q_mid: 'Medium (1 Mbps)', q_good: 'Good (2 Mbps)', q_best: 'Best (4 Mbps)', q_auto: 'Auto',
    src_hint: '"File from my device": everyone must have the same file and select it.\n"Live stream": only you have the file and it is streamed to the others (Chrome or Edge; an iPhone cannot be the streamer).',
    online: '👥 Online', ph_chat: 'Message...', send: 'Send', you: '(you)',
    log_join: '👋 {name} joined', log_leave: '🚪 {name} left',
    log_m_stream: '📡 {name} started a live stream of "{file}"', log_m_sync: '📁 {name} selected "{file}"',
    log_play: '▶️ {name} pressed play', log_pause: '⏸ {name} paused', log_seek: '⏩ {name} jumped to {time}',
    n_stream_me: '📡 You are live streaming. Press Play and do not close this page.',
    n_sync_picked: '✅ "{file}" selected. Others were asked to choose the same file.',
    n_file_ready: '✅ File "{file}" is ready',
    n_stream_wait: '📡 {name} is streaming "{file}". Waiting for connection... (if no picture, ask them to press Play)',
    n_stream_watch: '📡 Watching {name}\'s live stream',
    n_url: '🔗 {name} shared a link: {file}',
    n_pick_same: '📁 {name} selected the file "{file}". Choose the same file from your device 👇',
    st_connecting: '⏳ Connecting the video...',
    st_failed: '⚠️ Video connection failed (a TURN server may be needed). Press "Reconnect".',
    n_open_fail: '⚠️ This file or link could not be opened in this browser',
    warn_dur: '⚠️ Your file length differs from the others. It may be a different version and times can drift.',
    alert_stream: 'This browser does not support live streaming. Use Chrome or Edge (desktop or Android).',
    alert_http: 'The link must start with http or https',
    prompt_url: 'Paste the direct movie or music link:', prompt_link: 'Link:',
    lobby_fail: 'Could not connect. Check your internet or subscription.',
    err_bad_username: 'Username must be 3-20 English letters, digits or _',
    err_short_pass: 'Password must be at least 6 characters',
    err_taken: 'This username is already taken',
    err_bad_login: 'Wrong username or password',
    err_relogin: 'Please log in again',
    err_bad_code: 'Wrong code',
    err_used_code: 'This code has already been used',
    err_unauthorized: 'Please log in again',
    err_net_error: 'Could not reach the server'
  },
  ar: {
    tagline: 'شاهد الأفلام واستمع إلى الموسيقى مع أصدقائك في نفس الوقت',
    tab_login: 'دخول', tab_reg: 'إنشاء حساب',
    ph_dispname: 'الاسم الظاهر (مثلاً علي)', ph_user: 'اسم المستخدم (بالإنجليزية)', ph_pass: 'كلمة المرور',
    btn_login: 'دخول', btn_register: 'إنشاء الحساب',
    sub_inactive: 'لا يوجد اشتراك فعّال', sub_expired: 'انتهى اشتراكك',
    ph_code: 'رمز التفعيل  SEN-XXXX-XXXX-XXXX', btn_redeem: 'تفعيل الاشتراك', logout: 'تسجيل الخروج',
    hello: 'مرحباً {name} 👋', days_left: '⏳ متبقي {n} يوم من الاشتراك',
    lobby_hint: 'اكتب رمز الغرفة الذي تريده. إذا لم تكن موجودة تُنشأ فوراً، ويدخل أصدقاؤك بنفس الرمز.',
    ph_room: 'رمز الغرفة', btn_enter: 'دخول / إنشاء غرفة', btn_rand: '🎲 رمز عشوائي',
    room_label: 'الغرفة: {room}', btn_copy: '📋 نسخ رابط الدعوة', copied: 'تم النسخ ✅', btn_leave: '🚪 مغادرة الغرفة',
    conn_ok: '🟢 متصل', conn_bad: '🔴 انقطع الاتصال، جارٍ إعادة الاتصال...',
    placeholder: 'لم يتم اختيار شيء بعد.\nاختر أحد الخيارات في الأسفل 👇',
    tap: '▶️ اضغط للتشغيل',
    btn_follow: '📁 اختيار نفس الملف من جهازي', btn_retry: '🔄 إعادة الاتصال بالبث المباشر', btn_syncnow: '🔄 مزامنة الآن',
    what_play: 'ماذا نشغّل؟',
    btn_sync: '📁 ملف من جهازي (مزامنة)', btn_url: '🔗 رابط مباشر لفيلم أو أغنية', btn_stream: '📡 بث مباشر من جهازي',
    quality: 'الحد الأقصى لجودة البث (لكل مشاهد)',
    q_low: 'منخفضة (0.5 ميغابت)', q_mid: 'متوسطة (1 ميغابت)', q_good: 'جيدة (2 ميغابت)', q_best: 'ممتازة (4 ميغابت)', q_auto: 'تلقائي',
    src_hint: '«ملف من جهازي»: يجب أن يملك الجميع نفس الملف ويختاروه.\n«بث مباشر»: الملف عندك فقط ويُبث للآخرين (على Chrome أو Edge؛ لا يمكن للآيفون أن يكون هو المُبث).',
    online: '👥 المتصلون', ph_chat: 'اكتب رسالة...', send: 'إرسال', you: '(أنت)',
    log_join: '👋 دخل {name}', log_leave: '🚪 غادر {name}',
    log_m_stream: '📡 بدأ {name} بثاً مباشراً لـ «{file}»', log_m_sync: '📁 اختار {name} الملف «{file}»',
    log_play: '▶️ شغّل {name} التشغيل', log_pause: '⏸ أوقف {name} التشغيل مؤقتاً', log_seek: '⏩ انتقل {name} إلى {time}',
    n_stream_me: '📡 أنت تبث الآن. اضغط Play ولا تغلق هذه الصفحة.',
    n_sync_picked: '✅ تم اختيار «{file}». طُلب من الآخرين اختيار نفس الملف.',
    n_file_ready: '✅ الملف «{file}» جاهز',
    n_stream_wait: '📡 {name} يبث «{file}». بانتظار الاتصال... (إن لم تظهر الصورة اطلب منه الضغط على Play)',
    n_stream_watch: '📡 تشاهد بث {name}',
    n_url: '🔗 وضع {name} رابطاً: {file}',
    n_pick_same: '📁 اختار {name} الملف «{file}». اختر نفس الملف من جهازك 👇',
    st_connecting: '⏳ جارٍ إنشاء اتصال الصورة...',
    st_failed: '⚠️ تعذّر إنشاء اتصال الصورة (ربما يلزم خادم TURN). اضغط «إعادة الاتصال».',
    n_open_fail: '⚠️ تعذّر فتح هذا الملف أو الرابط في هذا المتصفح',
    warn_dur: '⚠️ مدة ملفك تختلف عن ملف الآخرين. قد تكون النسخة مختلفة فتتزحزح الأوقات.',
    alert_stream: 'هذا المتصفح لا يدعم البث المباشر. استخدم Chrome أو Edge (حاسوب أو أندرويد).',
    alert_http: 'يجب أن يبدأ الرابط بـ http أو https',
    prompt_url: 'الصق الرابط المباشر للفيلم أو الأغنية:', prompt_link: 'الرابط:',
    lobby_fail: 'تعذّر الاتصال. تحقق من الإنترنت أو الاشتراك.',
    err_bad_username: 'اسم المستخدم يجب أن يكون من 3 إلى 20 حرفاً إنجليزياً أو رقماً أو _',
    err_short_pass: 'كلمة المرور 6 أحرف على الأقل',
    err_taken: 'اسم المستخدم مأخوذ مسبقاً',
    err_bad_login: 'اسم المستخدم أو كلمة المرور خاطئة',
    err_relogin: 'سجّل الدخول من جديد',
    err_bad_code: 'الرمز خاطئ',
    err_used_code: 'هذا الرمز مستخدم من قبل',
    err_unauthorized: 'سجّل الدخول من جديد',
    err_net_error: 'تعذّر الاتصال بالخادم'
  }
};

let lang = localStorage.getItem('sen-lang') || 'fa';
if (!I18N[lang]) lang = 'fa';

function t(key, p) {
  let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  if (p) for (const k in p) s = s.split('{' + k + '}').join(p[k]);
  return s;
}
const errMsg = (e) => (I18N[lang]['err_' + e] || I18N.en['err_' + e] || e);

/* ==================== وضعیت کلی ==================== */
let token = localStorage.getItem('sen-token') || '';
let me = null;
let iceServers = [{ urls: 'stun:stun.l.google.com:19302' }];
let ws = null, pingTimer = null, shouldReconnect = false, joinedOnce = false, lastPong = 0, connOk = false;
let roomCode = '', myId = '';
let mode = null, isStreamer = false, currentMedia = null;
let capStream = null, peers = {}, tickTimer = null, objectUrl = null;
let pickPurpose = null, dragging = false, viewerTime = 0, viewerPaused = true;
let bitrate = Number($('bitrateSel').value);
let noticeKey = '', noticeP = {}, lastUsers = {};
let lastLocalAct = 0, forceNext = false;
let pendingReq = new Set(), reqTimer = null, reqTries = 0, gotTrack = false;
let contactText = '', authMode = 'login';
const viewerMode = () => mode === 'stream' && !isStreamer;

/* ---------- تم ---------- */
function setTheme(th) {
  document.documentElement.dataset.theme = th;
  localStorage.setItem('sen-theme', th);
  $('themeBtn').textContent = th === 'dark' ? '☀️' : '🌙';
}
setTheme(localStorage.getItem('sen-theme') || 'dark');
$('themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- زبان ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-ph]').forEach((el) => { el.placeholder = t(el.dataset.ph); });
  $('langSel').value = lang;
  renderNotice(); renderConn(); renderRoomLabel(); renderLobbyTexts(); renderUsers(lastUsers);
}
$('langSel').onchange = () => {
  lang = $('langSel').value;
  localStorage.setItem('sen-lang', lang);
  applyLang();
};

/* ---------- ابزارها ---------- */
function fmt(s) {
  if (!isFinite(s)) return '--:--';
  s = Math.floor(s);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const mm = String(m).padStart(2, '0'), ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
function addMsg(text, who) {
  const d = document.createElement('div');
  d.className = who ? 'msg' : 'msg sys';
  d.dir = 'auto';
  if (who) { const b = document.createElement('b'); b.textContent = who + ': '; d.appendChild(b); }
  d.appendChild(document.createTextNode(text));
  $('log').appendChild(d);
  $('log').scrollTop = $('log').scrollHeight;
}
let toastTimer;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}
function setNotice(key, p) { noticeKey = key || ''; noticeP = p || {}; renderNotice(); }
function renderNotice() { $('notice').textContent = noticeKey ? t(noticeKey, noticeP) : ''; }

function renderConn() {
  const el = $('conn');
  el.textContent = connOk ? t('conn_ok') : t('conn_bad');
}
function renderRoomLabel() { if (roomCode) $('roomLabel').textContent = t('room_label', { room: roomCode }); }
const daysLeft = () => Math.max(0, Math.ceil((me.expires - Date.now()) / 86400000));
const isActive = () => me && me.expires > Date.now();
function renderLobbyTexts() {
  if (!me) return;
  $('hello').textContent = t('hello', { name: me.name });
  $('daysBadge').textContent = t('days_left', { n: daysLeft() });
}

function updateUI(time, duration, paused) {
  $('playBtn').textContent = paused ? '▶️' : '⏸';
  if (isFinite(duration) && duration > 0) { seek.max = duration; seek.value = time; } else seek.value = 0;
  $('timeLabel').textContent = fmt(time) + ' / ' + fmt(duration);
}

function refreshButtons() {
  const hasSrc = !!video.getAttribute('src');
  $('followBtn').classList.toggle('hidden', !(mode === 'sync' && currentMedia && currentMedia.kind === 'file' && !hasSrc));
  $('syncBtn').classList.toggle('hidden', !(mode === 'sync' && hasSrc));
  $('retryBtn').classList.toggle('hidden', !viewerMode());
}

/* ---------- صفحه‌ها ---------- */
function showView(v) {
  ['authView', 'subView', 'lobbyView', 'roomView'].forEach((id) => $(id).classList.toggle('hidden', id !== v));
}
async function api(path, data) {
  try {
    const r = await fetch('/api/' + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...(data || {}), token })
    });
    return await r.json();
  } catch (e) {
    return { error: 'net_error' };
  }
}

/* ---------- ورود و ثبت‌نام ---------- */
function setAuthMode(m) {
  authMode = m;
  $('tabLogin').classList.toggle('on', m === 'login');
  $('tabReg').classList.toggle('on', m === 'register');
  $('fName').classList.toggle('hidden', m !== 'register');
  const k = m === 'login' ? 'btn_login' : 'btn_register';
  $('authBtn').dataset.i18n = k;
  $('authBtn').textContent = t(k);
  $('authErr').textContent = '';
}
$('tabLogin').onclick = () => setAuthMode('login');
$('tabReg').onclick = () => setAuthMode('register');

$('authBtn').onclick = async () => {
  $('authErr').textContent = '';
  const d = await api(authMode, { username: $('fUser').value, password: $('fPass').value, name: $('fName').value });
  if (d.error) return ($('authErr').textContent = errMsg(d.error));
  token = d.token;
  localStorage.setItem('sen-token', token);
  me = d.profile;
  afterAuth();
};
$('fPass').onkeydown = (e) => { if (e.key === 'Enter') $('authBtn').click(); };

function logout() {
  token = ''; me = null;
  localStorage.removeItem('sen-token');
  leaveRoom(true);
  showView('authView');
}
$('logoutBtn1').onclick = logout;
$('logoutBtn2').onclick = logout;

function afterAuth() {
  if (!isActive()) return showSub();
  showLobby();
  if (new URLSearchParams(location.search).get('room')) enterRoom();
}
function showSub() {
  const k = me.expires ? 'sub_expired' : 'sub_inactive';
  $('subStatus').dataset.i18n = k;
  $('subStatus').textContent = t(k);
  $('contactBox').textContent = contactText;
  $('subErr').textContent = '';
  showView('subView');
}
$('redeemBtn').onclick = async () => {
  const d = await api('redeem', { code: $('codeInput').value });
  if (d.error) return ($('subErr').textContent = errMsg(d.error));
  me = d.profile;
  $('codeInput').value = '';
  afterAuth();
};

function showLobby() {
  renderLobbyTexts();
  $('roomInput').value = new URLSearchParams(location.search).get('room') || $('roomInput').value;
  $('lobbyErr').textContent = '';
  showView('lobbyView');
}
const randomCode = () => Math.random().toString(36).slice(2, 7);
$('randBtn').onclick = () => { $('roomInput').value = randomCode(); };
$('roomInput').onkeydown = (e) => { if (e.key === 'Enter') $('enterBtn').click(); };
$('enterBtn').onclick = () => enterRoom();

async function enterRoom() {
  if (!isActive()) return showSub();
  const raw = $('roomInput').value.trim() || new URLSearchParams(location.search).get('room') || randomCode();
  roomCode = raw.toLowerCase().replace(/\s+/g, '-').slice(0, 30);
  const ice = await api('ice');
  if (ice.error === 'unauthorized') return logout();
  if (ice.iceServers) iceServers = ice.iceServers;
  joinedOnce = false;
  shouldReconnect = true;
  connect();
}

function leaveRoom(silent) {
  shouldReconnect = false;
  if (ws) { try { ws.onclose = null; ws.close(); } catch (e) {} ws = null; }
  clearInterval(pingTimer);
  connOk = false;
  resetPlayer();
  $('log').innerHTML = '';
  lastUsers = {};
  history.replaceState(null, '', location.pathname);
  if (!silent && me) showLobby();
}
$('leaveBtn').onclick = () => leaveRoom(false);

/* ---------- ارتباط با سرور ---------- */
const handlers = {};
function send(type, data) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify({ t: type, ...(data || {}) }));
}

function reconnect(sock) {
  if (sock !== ws) return;
  sock.onclose = null; sock.onmessage = null;
  try { sock.close(); } catch (e) {}
  clearInterval(pingTimer);
  connOk = false; renderConn();
  setTimeout(() => { if (shouldReconnect) connect(); }, 700);
}

function connect() {
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  const sock = new WebSocket(`${proto}://${location.host}/ws?room=${encodeURIComponent(roomCode)}&token=${encodeURIComponent(token)}`);
  ws = sock;
  sock.onopen = () => {
    lastPong = Date.now();
    connOk = true; renderConn();
    clearInterval(pingTimer);
    pingTimer = setInterval(() => {
      if (sock.readyState !== 1) return;
      if (Date.now() - lastPong > 50000) return reconnect(sock);
      sock.send('ping');
    }, 15000);
  };
  sock.onmessage = (e) => {
    if (e.data === 'pong') { lastPong = Date.now(); return; }
    lastPong = Date.now();
    let m; try { m = JSON.parse(e.data); } catch (err) { return; }
    if (handlers[m.t]) handlers[m.t](m);
  };
  sock.onclose = () => {
    if (sock !== ws) return;
    clearInterval(pingTimer);
    connOk = false; renderConn();
    if (!shouldReconnect) return;
    if (!joinedOnce) {
      shouldReconnect = false;
      $('lobbyErr').textContent = t('lobby_fail');
      if (me) showLobby();
      return;
    }
    setTimeout(() => { if (shouldReconnect) connect(); }, 2000);
  };
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !shouldReconnect || !joinedOnce) return;
  if (!ws || ws.readyState > 1) connect();
  else if (Date.now() - lastPong > 50000) reconnect(ws);
  else send('get-state');
});

const sameMedia = (a, b) => a && b && a.name === b.name && a.byName === b.byName && a.mode === b.mode && a.kind === b.kind;

handlers.joined = (d) => {
  myId = d.id;
  const again = joinedOnce;
  joinedOnce = true;
  showView('roomView');
  renderRoomLabel();
  history.replaceState(null, '', '?room=' + encodeURIComponent(roomCode));
  if (d.media) {
    if (!(again && sameMedia(d.media, currentMedia))) handleMedia(d.media);
    else if (mode === 'sync' && video.getAttribute('src')) { forceNext = true; send('get-state'); }
  } else if (again && isStreamer && currentMedia) {
    currentMedia.streamerId = myId;
    send('set-media', { mode: 'stream', kind: 'file', name: currentMedia.name, duration: video.duration });
  } else if (currentMedia) {
    resetPlayer();
  }
  renderUsers(d.users);
};
handlers.users = (d) => renderUsers(d.users);
handlers.log = (d) => {
  const text = t('log_' + d.k, d);
  addMsg(text);
  if (d.toast) toast(text);
};
handlers.chat = (d) => addMsg(d.text, d.name);
handlers.media = (d) => handleMedia(d.media);

function renderUsers(users) {
  lastUsers = users || {};
  const box = $('users');
  box.innerHTML = '';
  Object.entries(lastUsers).forEach(([id, name]) => {
    const d = document.createElement('div');
    d.dir = 'auto';
    let s = '🟢 ' + name;
    if (id === myId) s += ' ' + t('you');
    if (currentMedia && currentMedia.streamerId === id) s += ' 📡';
    d.textContent = s;
    box.appendChild(d);
  });
  $('count').textContent = Object.keys(lastUsers).length;
  Object.keys(peers).forEach((id) => { if (!lastUsers[id]) closePeer(id); });
}

$('copyBtn').onclick = () => {
  const link = location.origin + '/?room=' + encodeURIComponent(roomCode);
  const done = () => { $('copyBtn').textContent = t('copied'); setTimeout(() => ($('copyBtn').textContent = t('btn_copy')), 2000); };
  if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, () => prompt(t('prompt_link'), link));
  else prompt(t('prompt_link'), link);
};
function sendChat() {
  const v = $('chatInput').value.trim();
  if (!v) return;
  send('chat', { text: v });
  $('chatInput').value = '';
}
$('sendBtn').onclick = sendChat;
$('chatInput').onkeydown = (e) => { if (e.key === 'Enter') sendChat(); };

/* ==================== پلیر ==================== */
function resetPlayer() {
  Object.keys(peers).forEach(closePeer);
  pendingReq.clear();
  clearInterval(tickTimer);
  clearInterval(reqTimer);
  capStream = null; isStreamer = false; mode = null; currentMedia = null; gotTrack = false;
  video.onloadedmetadata = null;
  video.pause();
  video.srcObject = null;
  video.removeAttribute('src');
  video.load();
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
  $('musicIcon').classList.add('hidden');
  $('tapPlay').classList.add('hidden');
  $('placeholder').classList.remove('hidden');
  setNotice('');
  updateUI(0, 0, true);
  refreshButtons();
}
function setSource(src, isBlob) {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = isBlob ? src : null;
  video.srcObject = null;
  video.src = src;
  $('placeholder').classList.add('hidden');
}
video.onerror = () => {
  if (video.getAttribute('src')) setNotice('n_open_fail');
};
video.addEventListener('playing', () => $('tapPlay').classList.add('hidden'));

function showTap() {
  if (mode && (video.getAttribute('src') || video.srcObject)) $('tapPlay').classList.remove('hidden');
}
function playSafe() {
  const p = video.play();
  if (p && p.catch) p.catch(showTap);
}
function applyLocal(action, time) {
  if (!video.getAttribute('src') && !video.srcObject) return;
  if (action === 'play') {
    if (time != null && Math.abs(video.currentTime - time) > 0.7) video.currentTime = time;
    playSafe();
  } else if (action === 'pause') {
    video.pause();
    if (time != null) video.currentTime = time;
  } else if (action === 'seek') {
    video.currentTime = time;
  }
}
function doAction(action, time) {
  if (!mode) return;
  if (mode === 'sync' && !video.getAttribute('src')) return;
  lastLocalAct = Date.now();
  if (!viewerMode()) applyLocal(action, time);
  send('control', { action, time });
}

['timeupdate', 'play', 'pause', 'seeked', 'loadedmetadata'].forEach((ev) => {
  video.addEventListener(ev, () => {
    if (viewerMode() || dragging) return;
    updateUI(video.currentTime, video.duration, video.paused);
  });
});
['play', 'pause', 'seeked'].forEach((ev) => {
  video.addEventListener(ev, () => { if (isStreamer) sendTick(); });
});
['playing', 'loadeddata'].forEach((ev) => {
  video.addEventListener(ev, () => { if (isStreamer) setTimeout(serveRequests, 300); });
});
function sendTick() {
  send('tick', { time: video.currentTime, duration: video.duration, paused: video.paused });
}

handlers.tick = (d) => {
  if (!viewerMode()) return;
  viewerTime = d.time;
  viewerPaused = d.paused;
  if (!dragging) updateUI(d.time, d.duration, d.paused);
};
handlers.control = (d) => {
  if (mode === 'sync' || isStreamer) applyLocal(d.action, d.time);
};
handlers.state = (s) => {
  if (mode !== 'sync' || !video.getAttribute('src')) return;
  if (Date.now() - lastLocalAct < 2000) return;
  if (isFinite(video.duration) && s.time >= video.duration - 0.5) { forceNext = false; return; }
  const th = forceNext ? 0.3 : 1.5;
  forceNext = false;
  const drift = Math.abs(video.currentTime - s.time);
  if (s.paused) {
    if (!video.paused) video.pause();
    if (drift > 0.5) video.currentTime = s.time;
  } else {
    if (drift > th) video.currentTime = s.time;
    if (video.paused) playSafe();
  }
};

// هر ۵ ثانیه زمان را با اتاق مقایسه می‌کنیم
setInterval(() => {
  if (mode === 'sync' && video.getAttribute('src') && ws && ws.readyState === 1) send('get-state');
}, 5000);

/* ---------- کنترل‌ها ---------- */
$('playBtn').onclick = () => {
  if (!mode) return;
  const paused = viewerMode() ? viewerPaused : video.paused;
  const tm = viewerMode() ? viewerTime : video.currentTime;
  doAction(paused ? 'play' : 'pause', tm);
};
video.onclick = () => $('playBtn').click();
function skip(d) {
  if (!mode) return;
  const tm = (viewerMode() ? viewerTime : video.currentTime) + d;
  doAction('seek', Math.max(0, tm));
}
$('backBtn').onclick = () => skip(-10);
$('fwdBtn').onclick = () => skip(10);
seek.addEventListener('input', () => { dragging = true; });
seek.addEventListener('change', () => { dragging = false; if (mode) doAction('seek', Number(seek.value)); });
$('vol').oninput = () => { video.volume = Number($('vol').value); };
$('bitrateSel').onchange = () => { bitrate = Number($('bitrateSel').value); };
$('fsBtn').onclick = () => {
  const s = $('stage');
  if (document.fullscreenElement) document.exitFullscreen();
  else if (s.requestFullscreen) s.requestFullscreen();
  else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
};
$('tapPlay').onclick = () => {
  video.muted = false;
  const done = () => {
    $('tapPlay').classList.add('hidden');
    if (mode === 'sync') { forceNext = true; send('get-state'); }
  };
  const p = video.play();
  if (p && p.then) p.then(done).catch(() => {}); else done();
};
$('syncBtn').onclick = () => { lastLocalAct = 0; forceNext = true; send('get-state'); };
$('retryBtn').onclick = () => { setNotice('st_connecting'); startRequestLoop(); };

/* ---------- انتخاب منبع ---------- */
$('btnSync').onclick = () => { pickPurpose = 'sync-new'; $('fileInput').click(); };
$('btnStream').onclick = () => { pickPurpose = 'stream-new'; $('fileInput').click(); };
$('followBtn').onclick = () => { pickPurpose = 'sync-follow'; $('fileInput').click(); };
$('btnUrl').onclick = () => {
  const url = prompt(t('prompt_url'));
  if (url) startUrl(url.trim());
};
$('fileInput').onchange = () => {
  const f = $('fileInput').files[0];
  $('fileInput').value = '';
  if (f) handleFile(f, pickPurpose);
};

function handleFile(f, purpose) {
  const stream = purpose === 'stream-new';
  if (stream && !(video.captureStream || video.mozCaptureStream)) return alert(t('alert_stream'));
  if (purpose !== 'sync-follow') resetPlayer();
  setSource(URL.createObjectURL(f), true);

  video.onloadedmetadata = () => {
    $('musicIcon').classList.toggle('hidden', video.videoWidth > 0);

    if (purpose === 'sync-follow') {
      if (currentMedia && currentMedia.duration && Math.abs(currentMedia.duration - video.duration) > 2) addMsg(t('warn_dur'));
      setNotice('n_file_ready', { file: f.name });
      refreshButtons();
      forceNext = true;
      send('get-state');
      return;
    }

    const media = { mode: stream ? 'stream' : 'sync', kind: 'file', name: f.name, duration: video.duration };
    mode = media.mode;
    currentMedia = { ...media, byName: me.name };

    if (stream) {
      isStreamer = true;
      currentMedia.streamerId = myId;
      startCapture();
      tickTimer = setInterval(() => { sendTick(); serveRequests(); }, 2000);
      setNotice('n_stream_me');
      setTimeout(() => send('set-media', media), 500);
    } else {
      setNotice('n_sync_picked', { file: f.name });
      send('set-media', media);
    }
    updateUI(0, video.duration, true);
    refreshButtons();
  };
  refreshButtons();
}

function startUrl(url) {
  if (!/^https?:\/\//i.test(url)) return alert(t('alert_http'));
  resetPlayer();
  mode = 'sync';
  setSource(url, false);
  video.onloadedmetadata = () => {
    $('musicIcon').classList.toggle('hidden', video.videoWidth > 0);
    const media = {
      mode: 'sync', kind: 'url', url,
      name: url.split('?')[0].split('/').pop() || 'link',
      duration: video.duration
    };
    currentMedia = { ...media, byName: me.name };
    send('set-media', media);
    updateUI(0, video.duration, true);
    refreshButtons();
  };
  refreshButtons();
}

function handleMedia(m) {
  resetPlayer();
  if (!m) return;
  mode = m.mode;
  currentMedia = m;
  if (m.mode === 'stream') {
    setNotice('n_stream_wait', { name: m.byName, file: m.name });
    startRequestLoop();
  } else if (m.kind === 'url') {
    setNotice('n_url', { name: m.byName, file: m.name });
    setSource(m.url, false);
    video.onloadedmetadata = () => {
      $('musicIcon').classList.toggle('hidden', video.videoWidth > 0);
      updateUI(0, video.duration, true);
      forceNext = true;
      send('get-state');
    };
  } else {
    setNotice('n_pick_same', { name: m.byName, file: m.name });
  }
  refreshButtons();
  renderUsers(lastUsers);
}

/* ==================== پخش زنده (WebRTC) ==================== */
function closePeer(id) {
  if (peers[id]) { try { peers[id].pc.close(); } catch (e) {} delete peers[id]; }
}
function makePeer(id) {
  const pc = new RTCPeerConnection({ iceServers });
  const p = { pc, queue: [], remote: false };
  pc.onicecandidate = (e) => {
    if (e.candidate) send('signal', { to: id, data: { candidate: e.candidate } });
  };
  peers[id] = p;
  return p;
}
async function flush(p) {
  p.remote = true;
  for (const c of p.queue) await p.pc.addIceCandidate(c).catch(() => {});
  p.queue = [];
}

/* --- سمت بیننده --- */
function requestStream() {
  if (!viewerMode() || !currentMedia) return;
  send('signal', { to: currentMedia.streamerId, data: { request: true } });
}
function startRequestLoop() {
  clearInterval(reqTimer);
  reqTries = 0; gotTrack = false;
  requestStream();
  reqTimer = setInterval(() => {
    if (gotTrack || !viewerMode() || ++reqTries > 4) { clearInterval(reqTimer); return; }
    requestStream();
  }, 15000);
}
function playViewer() {
  video.muted = false;
  const p = video.play();
  if (p && p.then) p.then(() => $('tapPlay').classList.add('hidden')).catch(() => $('tapPlay').classList.remove('hidden'));
}

/* --- سمت پخش‌کننده --- */
function startCapture() {
  const fn = video.captureStream || video.mozCaptureStream;
  capStream = fn.call(video);
  capStream.addEventListener('addtrack', () => setTimeout(serveRequests, 200));
}
function serveRequests() {
  if (!isStreamer || !capStream || !capStream.getTracks().length) return;
  for (const id of [...pendingReq]) {
    pendingReq.delete(id);
    offerTo(id).catch((e) => console.error(e));
  }
}
async function offerTo(id) {
  closePeer(id);
  const p = makePeer(id);
  capStream.getTracks().forEach((tr) => p.pc.addTrack(tr, capStream));
  await p.pc.setLocalDescription(await p.pc.createOffer());
  send('signal', { to: id, data: { sdp: p.pc.localDescription } });
}
function applyBitrate(p) {
  if (!(bitrate > 0)) return;
  p.pc.getSenders().forEach((s) => {
    if (s.track && s.track.kind === 'video') {
      const prm = s.getParameters();
      if (!prm.encodings || !prm.encodings.length) prm.encodings = [{}];
      prm.encodings[0].maxBitrate = bitrate;
      s.setParameters(prm).catch(() => {});
    }
  });
}

handlers.signal = async ({ from, data }) => {
  try {
    if (data.request) {
      if (!isStreamer || !capStream) return;
      pendingReq.add(from);
      serveRequests();
    } else if (data.sdp) {
      if (data.sdp.type === 'offer') {
        if (!viewerMode()) return;
        closePeer(from);
        const p = makePeer(from);
        p.pc.ontrack = (e) => {
          gotTrack = true;
          clearInterval(reqTimer);
          video.srcObject = e.streams[0];
          $('placeholder').classList.add('hidden');
          $('musicIcon').classList.toggle('hidden', e.streams[0].getVideoTracks().length > 0);
          playViewer();
          setNotice('n_stream_watch', { name: currentMedia ? currentMedia.byName : '' });
        };
        p.pc.onconnectionstatechange = () => {
          const s = p.pc.connectionState;
          if (s === 'connecting') setNotice('st_connecting');
          else if (s === 'connected') setNotice('n_stream_watch', { name: currentMedia ? currentMedia.byName : '' });
          else if (s === 'failed') setNotice('st_failed');
        };
        await p.pc.setRemoteDescription(data.sdp);
        await flush(p);
        await p.pc.setLocalDescription(await p.pc.createAnswer());
        send('signal', { to: from, data: { sdp: p.pc.localDescription } });
      } else if (peers[from]) {
        await peers[from].pc.setRemoteDescription(data.sdp);
        await flush(peers[from]);
        applyBitrate(peers[from]);
      }
    } else if (data.candidate) {
      const p = peers[from];
      if (!p) return;
      if (p.remote) await p.pc.addIceCandidate(data.candidate).catch(() => {});
      else p.queue.push(data.candidate);
    }
  } catch (err) {
    console.error(err);
  }
};

/* ==================== شروع ==================== */
applyLang();
updateUI(0, 0, true);
(async function boot() {
  try { contactText = (await (await fetch('/api/config')).json()).contact || ''; } catch (e) {}
  if (token) {
    const d = await api('me');
    if (d.profile) { me = d.profile; return afterAuth(); }
    token = '';
    localStorage.removeItem('sen-token');
  }
  showView('authView');
})();
