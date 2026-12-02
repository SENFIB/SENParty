(() => {
'use strict';
const SEN = window.SEN; if (!SEN || !SEN.player) return;
const { $, $$, LS, st } = SEN;
const P = SEN.player, video = P.video;
SEN.addI18n({
  fa: {
    rs_start: 'از ابتدا', rs_resume: 'ادامه از {time}', pt_resume: 'قبلاً تا {time} پیش رفته‌ایم. از کجا ادامه بدهیم؟',
    v_new: 'رأی‌گیری جدید', v_title: 'موضوع رأی‌گیری', v_opts: 'گزینه‌ها؛ هر خط یک گزینه. اگر خواستی بعد از علامت | یک جمله یا توضیح کوتاه بنویس. مثال: آواتار | فیلمی دربارهٔ یک سیاره',
    v_start: 'شروع رأی‌گیری',
    v_none: 'الان رأی‌گیری فعالی نیست', v_wait: '{n} از {m} نفر رأی داده‌اند', v_close: 'پایان و اعلام نتیجه',
    v_new_toast: '{name} یک رأی‌گیری ساخت', v_result: 'نتیجه: «{label}»', v_tie: 'رأی‌ها مساوی شد؛ دوباره رأی بدهید',
    v_min: 'حداقل ۲ گزینه لازم است', v_p1: '🎬 امشب چی ببینیم؟', v_p2: '🎵 چی گوش بدیم؟', v_cancel: 'انصراف',
    v_g_video: '🎬 رأی‌گیری فیلم', v_g_audio: '🎵 رأی‌گیری موزیک', v_hint: 'نوع رأی‌گیری را انتخاب کن:',
  },
  en: {
    rs_start: 'From the start', rs_resume: 'Continue from {time}', pt_resume: 'We got to {time} last time. Where should we continue?',
    v_new: 'New poll', v_title: 'Poll topic', v_opts: 'Options, one per line. Optionally add a short sentence after the | sign. Example: Avatar | A film about a planet',
    v_start: 'Start poll',
    v_none: 'No active polls right now', v_wait: '{n} of {m} voted', v_close: 'End and show result',
    v_new_toast: '{name} started a poll', v_result: 'Result: "{label}"', v_tie: "It's a tie; vote again",
    v_min: 'At least 2 options are needed', v_p1: '🎬 What should we watch tonight?', v_p2: '🎵 What should we listen to?', v_cancel: 'Cancel',
    v_g_video: '🎬 Movie polls', v_g_audio: '🎵 Music polls', v_hint: 'Choose the poll type:',
  },
  ar: {
    rs_start: 'من البداية', rs_resume: 'المتابعة من {time}', pt_resume: 'وصلنا سابقاً إلى {time}. من أين نتابع؟',
    v_new: 'تصويت جديد', v_title: 'موضوع التصويت', v_opts: 'الخيارات، كل سطر خيار. يمكنك كتابة جملة قصيرة بعد علامة |. مثال: أفاتار | فيلم عن كوكب',
    v_start: 'بدء التصويت',
    v_none: 'لا يوجد تصويت نشط الآن', v_wait: 'صوّت {n} من {m}', v_close: 'إنهاء وإعلان النتيجة',
    v_new_toast: '{name} بدأ تصويتاً', v_result: 'النتيجة: «{label}»', v_tie: 'تعادلت الأصوات؛ صوّتوا مرة أخرى',
    v_min: 'يلزم خياران على الأقل', v_p1: '🎬 ماذا نشاهد الليلة؟', v_p2: '🎵 ماذا نسمع؟', v_cancel: 'إلغاء',
    v_g_video: '🎬 تصويتات الأفلام', v_g_audio: '🎵 تصويتات الموسيقى', v_hint: 'اختر نوع التصويت:',
  },
});
SEN.addCss(`
textarea{width:100%;background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:12px;outline:none;font:inherit;color:inherit;resize:vertical;min-height:90px}
textarea:focus{border-color:var(--gold);box-shadow:0 0 0 3px #d4af3722}
.vwrap{padding:12px;display:flex;flex-direction:column;gap:12px}
#vForm{display:flex;flex-direction:column;gap:10px}
#vForm .chip.on{background:linear-gradient(135deg,var(--gold2),var(--gold));color:#1a1200;border-color:transparent}
.vg{margin:6px 2px 0;font-size:13px;font-weight:800;color:var(--gold2)}
.poll{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;background:var(--card2);border:1px solid var(--line)}
.ph{font-weight:800;font-size:15px;padding-inline-end:30px;line-height:1.6}
.po{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:11px 14px;cursor:pointer;text-align:start;font-weight:700}
.po i{position:absolute;inset-block:0;inset-inline-start:0;background:#d4af3733;transition:width .3s}
.po span,.po b{position:relative}
.po .pl{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.po .ps{font-weight:400;opacity:.7;font-size:12px;line-height:1.6}
.po.me{border-color:var(--gold)}
.pf{text-align:center}
#pollCard{position:fixed;z-index:140;inset-inline:0;margin-inline:auto;bottom:76px;width:min(430px,94vw);height:fit-content;border-radius:20px;padding:14px;background:var(--card);border:1px solid var(--gold3);box-shadow:0 14px 50px #000a;animation:pop .22s ease-out;transition:opacity .5s,transform .5s}
#pollCard .poll{background:transparent;border:0;padding:0}
#pollCard.out{opacity:0;transform:translateY(14px)}
#pollX{position:absolute;top:8px;inset-inline-end:8px;width:30px;height:30px;border-radius:10px}
`);
/* ───────── ابزارها ───────── */
const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();
const myName = () => (st.user && st.user.name) || '';
const polls = {};
const myVote = (p) => (p.votes || {})[myName().toLowerCase()];
const memberCount = () => new Set((st.members || []).map((x) => String(x.name).toLowerCase())).size;
const optLabel = (p, o) => (p.kind === 'resume' ? (o.k === 'start' ? SEN.t('rs_start') : SEN.t('rs_resume', { time: SEN.fmtTime(+o.label) })) : o.label);
const titleOf = (p) => {
  if (p.kind === 'resume') { const r = p.options.find((o) => o.k === 'resume'); return SEN.t('pt_resume', { time: SEN.fmtTime(r ? +r.label : 0) }); }
  return p.title || '🗳️';
};
/* نوع رأی‌گیری از شکلک ابتدای عنوان فهمیده می‌شود */
const ptype = (p) => {
  if (p.kind === 'resume') return P.media && P.media.type === 'audio' ? 'audio' : 'video';
  const t = String(p.title || '');
  return t.startsWith('🎵') ? 'audio' : 'video';
};
SEN.startPoll = (kind, title, options) => SEN.send({ t: 'poll-start', poll: { kind, title, options } });
/* ───────── حافظه‌ی ادامه ───────── */
const RK = 'sen-resume';
let R = {};
try { R = JSON.parse(LS.get(RK, '{}')) || {}; } catch { R = {}; }
const mkey = (m) => (m.mode === 'url' ? 'u:' + m.url : m.mode === 'file' ? 'f:' + m.key : null);
function saveR() {
  const keys = Object.keys(R);
  if (keys.length > 150) keys.sort((a, b) => R[a].ts - R[b].ts).slice(0, keys.length - 150).forEach((k) => delete R[k]);
  LS.set(RK, JSON.stringify(R));
}
function tick() {
  const m = P.media;
  if (!m || P.mode !== 'play' || video.paused || !isFinite(video.duration) || !video.duration) return;
  const k = mkey(m); if (!k) return;
  const t = video.currentTime, d = video.duration;
  if (d - t < 20) delete R[k];
  else if (t > 20) R[k] = { pos: Math.floor(t), dur: Math.floor(d), ts: Date.now() };
  saveR();
}
setInterval(tick, 5000);
window.addEventListener('pagehide', tick);
document.addEventListener('visibilitychange', () => { if (document.hidden) tick(); });
SEN.on('ws:media', (m) => {
  if (!m.media || m.media.mode === 'live' || !same(m.by, myName())) return;
  Object.values(polls).filter((p) => p.kind === 'resume').forEach((p) => SEN.send({ t: 'poll-end', id: p.id }));
  const k = mkey(m.media), r = k && R[k];
  if (!r || r.pos < 20) return;
  SEN.startPoll('resume', 'resume', [
    { k: 'start', label: '0', act: { type: 'seek', pos: 0 } },
    { k: 'resume', label: String(r.pos), act: { type: 'seek', pos: r.pos } },
  ]);
});
/* ───────── ساخت کارت رأی ───────── */
function pollEl(p, compact) {
  const el = document.createElement('div'); el.className = 'poll';
  const h = document.createElement('div'); h.className = 'ph'; h.textContent = titleOf(p); h.dir = 'auto';
  el.appendChild(h);
  const votes = p.votes || {}, tot = Object.keys(votes).length, mine = myVote(p), cnt = {};
  Object.values(votes).forEach((k) => { cnt[k] = (cnt[k] || 0) + 1; });
  p.options.forEach((o) => {
    const b = document.createElement('button'); b.className = 'po' + (mine === o.k ? ' me' : '');
    const bar = document.createElement('i'); bar.style.width = (tot ? (cnt[o.k] || 0) / tot * 100 : 0) + '%';
    const parts = String(optLabel(p, o)).split('|');
    const name = parts.shift().trim(), sentence = parts.join('|').trim();
    const l = document.createElement('span'); l.className = 'pl';
    const a = document.createElement('span'); a.className = 'pn'; a.textContent = name; a.dir = 'auto';
    l.appendChild(a);
    if (sentence) { const s = document.createElement('small'); s.className = 'ps'; s.textContent = sentence; s.dir = 'auto'; l.appendChild(s); }
    const n = document.createElement('b'); n.textContent = SEN.num(cnt[o.k] || 0);
    b.append(bar, l, n);
    b.onclick = () => SEN.send({ t: 'vote', id: p.id, k: o.k });
    el.appendChild(b);
  });
  const f = document.createElement('div'); f.className = 'pf muted small';
  f.textContent = SEN.t('v_wait', { n: SEN.num(tot), m: SEN.num(memberCount()) });
  el.appendChild(f);
  if (!compact && p.kind !== 'resume') {
    const c = document.createElement('button'); c.className = 'btn ghost sm'; c.textContent = SEN.t('v_close');
    c.onclick = () => SEN.send({ t: 'poll-end', id: p.id });
    el.appendChild(c);
  }
  return el;
}
/* ───────── کارت شناور ───────── */
const card = document.createElement('div');
card.id = 'pollCard'; card.hidden = true;
document.body.appendChild(card);
let floatId = null;
const dismissed = {};
function placeCard() {
  const host = document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('#stage.fs,#music.fs') || document.body;
  if (card.parentNode !== host) host.appendChild(card);
}
function renderFloat() {
  const p = polls[floatId];
  if (!p) { card.hidden = true; return; }
  card.textContent = '';
  card.appendChild(pollEl(p, true));
  const x = document.createElement('button'); x.id = 'pollX'; x.className = 'ib'; x.setAttribute('aria-label', 'close');
  x.innerHTML = '<svg class="s sm"><use href="#i-x"/></svg>';
  x.onclick = () => { dismissed[p.id] = true; card.hidden = true; };
  card.appendChild(x);
  card.classList.remove('out'); card.hidden = false; placeCard();
}
function showFloat(id) { floatId = id; delete dismissed[id]; renderFloat(); }
function hideFloat() {
  if (card.hidden) return;
  card.classList.add('out');
  setTimeout(() => { card.hidden = true; card.classList.remove('out'); }, 520);
}
document.addEventListener('fullscreenchange', () => setTimeout(placeCard, 30));
document.addEventListener('webkitfullscreenchange', () => setTimeout(placeCard, 30));
/* ───────── تب رأی‌گیری ───────── */
const pv = $('#pVote');
pv.textContent = '';
pv.innerHTML = '<div class="vwrap"><button class="btn wide" id="vNew"></button>'
  + '<div id="vForm" hidden><div class="muted small" id="vHint"></div><div class="chips"><button class="chip on" id="vP1" type="button"></button><button class="chip" id="vP2" type="button"></button></div>'
  + '<input id="vTitle" maxlength="110"><textarea id="vOpts"></textarea><div class="err" id="vErr"></div>'
  + '<button class="btn wide" id="vGo"></button><button class="btn ghost wide" id="vCancel" type="button"></button></div>'
  + '<div id="vList" style="display:flex;flex-direction:column;gap:12px"></div></div>';
let vType = 'video';
function vLabels() {
  $('#vNew').textContent = '🗳️ ' + SEN.t('v_new');
  $('#vTitle').placeholder = SEN.t('v_title');
  $('#vOpts').placeholder = SEN.t('v_opts');
  $('#vGo').textContent = SEN.t('v_start');
  $('#vCancel').textContent = SEN.t('v_cancel');
  $('#vHint').textContent = SEN.t('v_hint');
  $('#vP1').textContent = SEN.t('v_p1'); $('#vP2').textContent = SEN.t('v_p2');
}
function setType(t) {
  vType = t;
  $('#vP1').classList.toggle('on', t === 'video');
  $('#vP2').classList.toggle('on', t === 'audio');
}
function renderList() {
  const box = $('#vList'); box.textContent = '';
  const arr = Object.values(polls);
  if (!arr.length) { const p = document.createElement('p'); p.className = 'muted soon'; p.textContent = SEN.t('v_none'); box.appendChild(p); return; }
  [['video', 'v_g_video'], ['audio', 'v_g_audio']].forEach(([type, key]) => {
    const g = arr.filter((p) => ptype(p) === type);
    if (!g.length) return;
    const hd = document.createElement('div'); hd.className = 'vg'; hd.textContent = SEN.t(key);
    box.appendChild(hd);
    g.forEach((p) => box.appendChild(pollEl(p, false)));
  });
}
function renderAll() { renderList(); if (floatId && polls[floatId] && !card.hidden) renderFloat(); }
$('#vNew').onclick = () => { $('#vForm').hidden = !$('#vForm').hidden; $('#vErr').textContent = ''; };
$('#vCancel').onclick = () => { $('#vForm').hidden = true; };
$('#vP1').onclick = () => setType('video');
$('#vP2').onclick = () => setType('audio');
$('#vGo').onclick = () => {
  const emoji = vType === 'audio' ? '🎵 ' : '🎬 ';
  let title = $('#vTitle').value.trim().replace(/^[🎬🎵]\s*/u, '').slice(0, 110);
  if (!title) title = SEN.t(vType === 'audio' ? 'v_p2' : 'v_p1').replace(/^\S+\s/, '');
  title = emoji + title;
  const list = [...new Set($('#vOpts').value.split('\n').map((s) => s.trim()).filter(Boolean))].slice(0, 12);
  if (list.length < 2) { $('#vErr').textContent = SEN.t('v_min'); return; }
  const options = list.map((l, i) => ({ k: 'o' + i, label: l.slice(0, 100) }));
  if (!SEN.startPoll('tonight', title, options)) { SEN.toast(SEN.t('offline')); return; }
  $('#vTitle').value = ''; $('#vOpts').value = ''; $('#vForm').hidden = true;
};
SEN.on('lang', () => { vLabels(); renderAll(); });
vLabels(); renderList();
/* ───────── پیام‌های سرور ───────── */
const clear = () => { Object.keys(polls).forEach((k) => delete polls[k]); floatId = null; card.hidden = true; renderList(); };
SEN.on('room:enter', clear);
SEN.on('room:leave', clear);
SEN.on('ws:init', (m) => {
  Object.keys(polls).forEach((k) => delete polls[k]);
  (m.polls || []).forEach((p) => { polls[p.id] = p; });
  renderList();
  const r = Object.values(polls).find((p) => p.kind === 'resume' && !myVote(p));
  if (r) showFloat(r.id);
});
SEN.on('ws:poll', (m) => {
  const p = m.poll; if (!p) return;
  polls[p.id] = p;
  if (m.isNew) {
    if (p.kind === 'resume') showFloat(p.id);
    else if (!same(p.by, myName())) SEN.toast(SEN.t('v_new_toast', { name: p.by }), 3500);
  }
  renderAll();
});
SEN.on('ws:poll-tie', (m) => {
  if (!m.poll) return;
  polls[m.poll.id] = m.poll;
  SEN.toast(SEN.t('v_tie'), 3500);
  renderList(); showFloat(m.poll.id);
});
SEN.on('ws:poll-end', (m) => {
  delete polls[m.id];
  if (floatId === m.id) { hideFloat(); floatId = null; }
  if (m.k && m.kind !== 'resume') {
    const label = String(m.label || '').split('|')[0].trim();
    SEN.toast(SEN.t('v_result', { label }), 4500);
  }
  renderList();
});
})();
