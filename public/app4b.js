(() => {
'use strict';
const SEN = window.SEN; if (!SEN) return;
const { $, $$, st } = SEN;
/* ───────── متن‌ها ───────── */
SEN.addI18n({
  fa: {
    welcome: 'وارد اتاق «{room}» شدی', j_join: '{name} وارد اتاق شد', j_leave: '{name} از اتاق رفت',
    a_play: '{name} {what} را پخش کرد', a_pause: '{name} {what} را متوقف کرد', a_seek: '{name} {what} را به {time} برد',
    m_pick: '{name} «{title}» را انتخاب کرد', m_live: '{name} پخش زنده را شروع کرد',
    what_video: 'فیلم', what_audio: 'آهنگ', you: 'تو', offline: 'به اتاق وصل نیستی',
    j_kick: '{name} توسط {by} از اتاق اخراج شد', j_dep: '{name} توسط {by} معاون اتاق شد',
    j_undep: '{by} معاونت {name} را برداشت', j_unban: '{by} اجازهٔ ورود دوباره به {name} داد',
    'ro.admin': 'ادمین', 'ro.dep': 'معاون', 'ro.mkdep': '🛡 معاون', 'ro.undep': '✕ معاونت', 'ro.kick': '🚪 اخراج',
    'ro.kickAsk': '«{name}» از اتاق اخراج شود؟ دیگر نمی‌تواند وارد شود، مگر اینکه درخواست بدهد و پذیرفته شود.',
  },
  en: {
    welcome: 'You joined room "{room}"', j_join: '{name} joined the room', j_leave: '{name} left the room',
    a_play: '{name} played {what}', a_pause: '{name} paused {what}', a_seek: '{name} jumped to {time}',
    m_pick: '{name} picked "{title}"', m_live: '{name} started a live stream',
    what_video: 'the movie', what_audio: 'the song', you: 'you', offline: 'Not connected to the room',
    j_kick: '{name} was kicked out by {by}', j_dep: '{name} became room deputy by {by}',
    j_undep: '{by} removed {name} as deputy', j_unban: '{by} allowed {name} back in',
    'ro.admin': 'Admin', 'ro.dep': 'Deputy', 'ro.mkdep': '🛡 Deputy', 'ro.undep': '✕ Deputy', 'ro.kick': '🚪 Kick',
    'ro.kickAsk': 'Kick “{name}” out of the room? They cannot come back unless they request access and are accepted.',
  },
  ar: {
    welcome: 'دخلت الغرفة «{room}»', j_join: '{name} دخل الغرفة', j_leave: '{name} غادر الغرفة',
    a_play: '{name} شغّل {what}', a_pause: '{name} أوقف {what} مؤقتاً', a_seek: '{name} انتقل إلى {time}',
    m_pick: '{name} اختار «{title}»', m_live: '{name} بدأ بثاً مباشراً',
    what_video: 'الفيلم', what_audio: 'الأغنية', you: 'أنت', offline: 'غير متصل بالغرفة',
    j_kick: 'تم طرد {name} بواسطة {by}', j_dep: 'أصبح {name} نائب المشرف بواسطة {by}',
    j_undep: 'أزال {by} {name} من منصب النائب', j_unban: 'سمح {by} لـ {name} بالدخول مجدداً',
    'ro.admin': 'مشرف', 'ro.dep': 'نائب', 'ro.mkdep': '🛡 نائب', 'ro.undep': '✕ النيابة', 'ro.kick': '🚪 طرد',
    'ro.kickAsk': 'طرد «{name}» من الغرفة؟ لن يستطيع العودة إلا إذا طلب الدخول وتم قبوله.',
  },
});
/* ───────── اعداد و زمان ───────── */
const DIG = { fa: '۰۱۲۳۴۵۶۷۸۹', ar: '٠١٢٣٤٥٦٧٨٩' };
const num = (s) => { const d = DIG[st.lang]; return d ? String(s).replace(/\d/g, (x) => d[x]) : String(s); };
const p2 = (n) => String(n).padStart(2, '0');
const fmt = (sec) => {
  sec = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return num(h ? `${h}:${p2(m)}:${p2(s)}` : `${m}:${p2(s)}`);
};
SEN.num = num; SEN.fmtTime = fmt;
/* ───────── تب‌ها ───────── */
// فیلم و موزیک دو تب جدا هستند؛ هر دو از یک پنل استفاده می‌کنند ولی هر کدام فقط نوع خودش را نشان می‌دهد
const PANELS = { chat: 'pChat', movie: 'pLib', music: 'pLib', lib: 'pLib', lyric: 'pLyric', vote: 'pVote' };
let tab = 'chat', unread = 0;
const msgs = $('#msgs');
const atBottom = () => msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 80;
const toBottom = () => { msgs.scrollTop = msgs.scrollHeight; };
function setUnread(n) {
  unread = n;
  const u = $('#unread');
  u.hidden = !n; u.textContent = n > 99 ? '99+' : num(n);
}
SEN.showTab = (name) => {
  if (!PANELS[name]) return;
  tab = name;
  const target = PANELS[name];
  $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  Object.keys(PANELS).forEach((k) => { const el = $('#' + PANELS[k]); if (el) el.classList.toggle('on', PANELS[k] === target); });
  if (name === 'chat') { setUnread(0); requestAnimationFrame(toBottom); }
  SEN.emit('tab', name);
};
$('#tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-tab]');
  if (b) SEN.showTab(b.dataset.tab);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && tab === 'chat') setUnread(0); });
/* ───────── پیام‌های سیستمی ───────── */
let last = null;      // آخرین پیام گفتگو: { name, ts }
let lastSeek = null;  // آخرین پیام جلو/عقب: { el, name, ts }
function renderSys(el) {
  const p = JSON.parse(el.dataset.p || '{}');
  if (p.wk) p.what = SEN.t(p.wk);
  if (p.sec !== undefined) p.time = fmt(p.sec);
  el.textContent = SEN.t(el.dataset.k, p);
}
function trim() { while (msgs.children.length > 300) msgs.firstChild.remove(); }
function sys(k, p) {
  const stick = atBottom();
  const el = document.createElement('div');
  el.className = 'sys';
  el.dataset.k = k; el.dataset.p = JSON.stringify(p || {});
  renderSys(el);
  msgs.appendChild(el);
  last = null; trim();
  if (stick) toBottom();
  return el;
}
SEN.sys = sys;
SEN.on('lang', () => { $$('.sys', msgs).forEach(renderSys); if (unread) setUnread(unread); });
/* ───────── پیام‌های گفتگو ───────── */
const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();
function addChat(m) {
  const mine = same(m.name, st.user && st.user.name);
  const stick = atBottom() || mine;
  const ts = m.ts || Date.now();
  const cont = !!(last && same(last.name, m.name) && ts - last.ts < 120000);
  const el = document.createElement('div');
  el.className = 'msg' + (mine ? ' me' : '') + (cont ? ' cont' : '');
  if (!mine && !cont) {
    const nm = document.createElement('span');
    nm.className = 'nm'; nm.textContent = m.name;
    el.appendChild(nm);
  }
  const tx = document.createElement('div');
  tx.dir = 'auto'; tx.textContent = m.text;
  el.appendChild(tx);
  msgs.appendChild(el);
  last = { name: m.name, ts };
  lastSeek = null;
  trim();
  if (stick) toBottom();
  if (!mine && (tab !== 'chat' || document.hidden)) setUnread(unread + 1);
}
SEN.on('ws:chat', addChat);
$('#chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const inp = $('#chatIn');
  const text = inp.value.trim();
  if (!text) return;
  if (!SEN.send({ t: 'chat', text })) { SEN.toast(SEN.t('offline')); return; }
  inp.value = '';
});
/* ───────── رویدادهای اتاق ───────── */
let cur = null; // رسانه‌ی فعلی
const wk = () => (cur && cur.type === 'audio' ? 'what_audio' : 'what_video');
SEN.on('room:enter', () => { msgs.textContent = ''; last = null; lastSeek = null; cur = null; setUnread(0); SEN.showTab('chat'); });
SEN.on('room:leave', () => { msgs.textContent = ''; last = null; lastSeek = null; cur = null; setUnread(0); });
SEN.on('ws:init', (m, re) => {
  cur = m.media || null;
  if (!re) sys('welcome', { room: st.room });
  renderMembers();
});
SEN.on('ws:log', (m) => {
  if (m.k === 'join') sys('j_join', { name: m.name });
  else if (m.k === 'leave') sys('j_leave', { name: m.name });
  else if (m.k === 'kick') sys('j_kick', { name: m.name, by: m.by });
  else if (m.k === 'dep') sys('j_dep', { name: m.name, by: m.by });
  else if (m.k === 'undep') sys('j_undep', { name: m.name, by: m.by });
  else if (m.k === 'unban') sys('j_unban', { name: m.name, by: m.by });
  renderMembers();
});
SEN.on('ws:media', (m) => {
  cur = m.media || null;
  if (!cur) return;
  if (cur.mode === 'live') sys('m_live', { name: m.by });
  else sys('m_pick', { name: m.by, title: cur.name });
  lastSeek = null;
});
SEN.on('ws:state', (m) => { if (m.media) cur = m.media; });
SEN.on('ws:play', (m) => { if (m.by) { sys('a_play', { name: m.by, wk: wk() }); lastSeek = null; } });
SEN.on('ws:pause', (m) => { if (m.by) { sys('a_pause', { name: m.by, wk: wk() }); lastSeek = null; } });
SEN.on('ws:seek', (m) => {
  if (!m.by) return;
  const now = Date.now();
  // اگر همان شخص پشت‌سرهم جلو و عقب می‌کند، فقط یک پیام نگه می‌داریم
  if (lastSeek && lastSeek.el.isConnected && lastSeek.el === msgs.lastElementChild && same(lastSeek.name, m.by) && now - lastSeek.ts < 5000) {
    lastSeek.el.dataset.p = JSON.stringify({ name: m.by, wk: wk(), sec: m.pos });
    renderSys(lastSeek.el);
    lastSeek.ts = now;
    return;
  }
  const el = sys('a_seek', { name: m.by, wk: wk(), sec: m.pos });
  lastSeek = { el, name: m.by, ts: now };
});
/* ───────── اعضا و نقش‌ها ───────── */
function uniqueMembers() {
  const seen = new Set(), out = [];
  for (const x of st.members || []) {
    const k = String(x.name).toLowerCase();
    if (!seen.has(k)) { seen.add(k); out.push(x); }
  }
  return out;
}
function mkBtn(act, textKey, name) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'mbtn' + (act === 'kick' ? ' danger' : '');
  b.dataset.act = act; b.dataset.n = name;
  b.textContent = SEN.t(textKey);
  return b;
}
function renderMembers() {
  const list = uniqueMembers();
  $('#mcount').textContent = num(list.length);
  const box = $('#memList');
  box.textContent = '';
  const meName = st.user && st.user.name;
  const ri = SEN.roomInfo ? SEN.roomInfo() : {};
  const ownerK = String(ri.owner || '').toLowerCase(), depK = String(ri.dep || '').toLowerCase();
  const amAdm = !!(SEN.isAdmin && SEN.isAdmin()), amDep = !!(SEN.isDeputy && SEN.isDeputy());
  list.forEach((x) => {
    const k = String(x.name).toLowerCase();
    const mine = same(x.name, meName);
    const row = document.createElement('div'); row.className = 'mem';
    const av = document.createElement('i'); av.textContent = Array.from(x.name)[0] || '?';
    const nm = document.createElement('span'); nm.textContent = x.name;
    row.append(av, nm);
    if (ownerK && k === ownerK) {
      const r = document.createElement('small'); r.className = 'mrole'; r.textContent = '👑 ' + SEN.t('ro.admin');
      row.appendChild(r);
    } else if (depK && k === depK) {
      const r = document.createElement('small'); r.className = 'mrole'; r.textContent = '🛡 ' + SEN.t('ro.dep');
      row.appendChild(r);
    }
    if (mine) {
      const y = document.createElement('small'); y.className = 'muted'; y.textContent = '(' + SEN.t('you') + ')';
      row.appendChild(y);
    }
    if (!mine && k !== ownerK && (amAdm || (amDep && k !== depK))) {
      const act = document.createElement('span'); act.className = 'mact';
      if (amAdm) act.appendChild(k === depK ? mkBtn('undep', 'ro.undep', x.name) : mkBtn('dep', 'ro.mkdep', x.name));
      act.appendChild(mkBtn('kick', 'ro.kick', x.name));
      row.appendChild(act);
    }
    box.appendChild(row);
  });
}
SEN.renderMembers = renderMembers;
$('#memList').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const name = b.dataset.n, act = b.dataset.act;
  if (act === 'kick') {
    if (window.confirm(SEN.t('ro.kickAsk', { name }))) SEN.send({ t: 'kick', name });
  } else if (act === 'dep') SEN.send({ t: 'dep', name });
  else if (act === 'undep') SEN.send({ t: 'dep', name: '' });
});
SEN.on('lang', renderMembers);
$('#membersBtn').onclick = () => { renderMembers(); SEN.openModal('mMembers'); };
const sty = document.createElement('style');
sty.textContent =
'#memList .mem{flex-wrap:wrap}' +
'#memList .mrole{color:var(--gold,#d4a437);font-weight:700;font-size:11px}' +
'#memList .mact{display:flex;gap:6px;margin-inline-start:auto;flex-wrap:wrap}' +
'#memList .mbtn{padding:5px 10px;border-radius:9px;border:1px solid var(--line,#ffffff22);background:var(--card2,#1f1f29);color:var(--text,#fff);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}' +
'#memList .mbtn.danger{color:#e5534b;border-color:#e5534b}';
document.head.appendChild(sty);
})();
