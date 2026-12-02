(() => {
'use strict';
const SEN = window.SEN; if (!SEN || !SEN.player) return;
const { $, st } = SEN;
const P = SEN.player, video = P.video, stage = $('#stage');
video.controls = false;

SEN.addI18n({
  fa: { sw_unlock: 'برای باز کردن قفل بکش' },
  en: { sw_unlock: 'Swipe to unlock' },
  ar: { sw_unlock: 'اسحب لفتح القفل' },
});

/* ───────── آیکن‌ها ───────── */
const SV = (b) => '<svg viewBox="0 0 24 24">' + b + '</svg>';
const STK = ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const IC = {
  play: SV('<path d="M8 5v14l11-7z"/>'),
  pause: SV('<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'),
  back: SV('<path d="M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16.2" font-size="7" text-anchor="middle" font-weight="700" fill="currentColor">10</text>'),
  fwd: SV('<path d="M12 5V2l5 4-5 4V7a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8z"/><text x="12" y="16.2" font-size="7" text-anchor="middle" font-weight="700" fill="currentColor">10</text>'),
  fs: SV('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"' + STK + '/>'),
  fsx: SV('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"' + STK + '/>'),
  lock: SV('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"' + STK + '/>'),
  vol: SV('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"' + STK + '/>'),
  mute: SV('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"' + STK + '/>'),
};

/* ───────── ظاهر ───────── */
SEN.addCss(`
.ctl{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;color:#fff;direction:ltr;transition:opacity .25s;user-select:none;-webkit-user-select:none}
.ctl.hide{opacity:0;pointer-events:none}
.ctl[hidden]{display:none}
.ctop{display:none;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) calc(14px + env(safe-area-inset-right)) 30px calc(14px + env(safe-area-inset-left));background:linear-gradient(#000b,transparent)}
#stage.infs .ctop{display:flex}
.ttl{flex:1;min-width:0;font-weight:700;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}
.cmid{flex:1;display:flex;align-items:center;justify-content:center;gap:clamp(18px,7vw,54px)}
.cbot{margin-top:auto;display:flex;align-items:center;gap:8px;padding:28px calc(14px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left));background:linear-gradient(transparent,#000c)}
.cb{width:46px;height:46px;border-radius:50%;border:1px solid #ffffff2e;background:#0007;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0;transition:transform .15s,background .15s;flex:none}
.cb:hover{background:#000a}
.cb:active{transform:scale(.88)}
.cb svg{width:24px;height:24px}
.cb.big{width:68px;height:68px;border:0;color:#1a1405;background:linear-gradient(135deg,#f3d46b,#b8902a);box-shadow:0 8px 30px #d4af3766}
.cb.big:hover{background:linear-gradient(135deg,#f6dc7a,#c79d2e)}
.cb.big svg{width:32px;height:32px}
.cbot .cb{width:38px;height:38px;border:0;background:none}
.tm{font-size:12px;font-variant-numeric:tabular-nums;min-width:40px;text-align:center;opacity:.95}
#cBar{flex:1;min-width:0;-webkit-appearance:none;appearance:none;height:26px;background:transparent;margin:0;cursor:pointer;--p:0%;touch-action:none}
#cBar::-webkit-slider-runnable-track{height:5px;border-radius:5px;background:linear-gradient(90deg,#f3d46b var(--p),#ffffff40 var(--p))}
#cBar::-moz-range-track{height:5px;border-radius:5px;background:#ffffff40}
#cBar::-moz-range-progress{height:5px;border-radius:5px;background:#f3d46b}
#cBar::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-5.5px;border-radius:50%;background:#fff;border:3px solid #d4af37;box-shadow:0 2px 8px #0008}
#cBar::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #d4af37}
.ctl.live .cmid,.ctl.live #cBar,.ctl.live .tm{display:none}
.ctl.live .cbot{justify-content:flex-end}
.ctl.aud .cmid{flex:0 0 auto;margin-top:auto;padding:4px 0 2px}
.ctl.aud .cbot{margin-top:0;padding-top:6px;background:none}
.ctl.aud .cb.big{width:58px;height:58px}
.ctl.aud #cLock,.ctl.aud .ctop{display:none!important}
#stage.isaud:not(.infs){aspect-ratio:auto;height:min(380px,58dvh)}
#stage.isaud #audioCard{inset:0 0 124px 0}
#stage.isaud #audioCard .disc{width:min(32%,140px)}
#stage video.aud{opacity:0;pointer-events:none;height:2px!important}
#stage.infs{width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;border-radius:0!important;border:0!important;margin:0!important;background:#000}
#stage.fs{position:fixed;inset:0;z-index:150}
body.fsLock{overflow:hidden}
body.fsLock #hdr{display:none}
#stage.nocur{cursor:none}
#lockLayer{position:absolute;inset:0;z-index:7;display:grid;place-items:center}
#lockLayer[hidden]{display:none}
.lockPill{width:min(270px,78%);height:58px;border-radius:30px;background:#000b;border:1px solid #d4af3777;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);direction:ltr;position:relative;display:flex;align-items:center;padding:4px;opacity:0;transform:scale(.92);transition:opacity .25s,transform .25s;pointer-events:none;box-shadow:0 10px 40px #000a}
.lockPill.show{opacity:1;transform:none;pointer-events:auto}
.lockPill .hint{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:13px;opacity:.85;padding-inline-start:52px;pointer-events:none}
.lockKnob{width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#f3d46b,#b8902a);color:#1a1405;display:grid;place-items:center;touch-action:none;position:relative;z-index:1;cursor:grab;box-shadow:0 4px 16px #d4af3766}
.lockKnob svg{width:24px;height:24px}
@media (max-width:900px){
  body.sticky #side{height:max(260px,calc(100dvh - var(--hh) - env(safe-area-inset-top) - var(--stageh,56.25vw) - 60px))}
}
`);

/* ───────── ساخت کنترل‌ها ───────── */
const ctl = document.createElement('div');
ctl.className = 'ctl'; ctl.hidden = true;
ctl.innerHTML =
  '<div class="ctop"><button class="cb" id="cExit" aria-label="exit">' + IC.fsx + '</button><span class="ttl" id="cTitle" dir="auto"></span><button class="cb" id="cLock" aria-label="lock">' + IC.lock + '</button></div>'
  + '<div class="cmid"><button class="cb" id="cBack" aria-label="-10">' + IC.back + '</button><button class="cb big" id="cPlay" aria-label="play">' + IC.play + '</button><button class="cb" id="cFwd" aria-label="+10">' + IC.fwd + '</button></div>'
  + '<div class="cbot"><span class="tm" id="cCur">0:00</span><input type="range" id="cBar" min="0" max="1000" step="1" value="0"><span class="tm" id="cDur"></span><button class="cb" id="cMute" aria-label="mute">' + IC.vol + '</button><button class="cb" id="cFs" aria-label="fullscreen">' + IC.fs + '</button></div>';
stage.appendChild(ctl);

const lockLayer = document.createElement('div');
lockLayer.id = 'lockLayer'; lockLayer.hidden = true;
lockLayer.innerHTML = '<div class="lockPill" id="lockPill"><span class="hint" id="lockHint"></span><div class="lockKnob" id="lockKnob">' + IC.lock + '</div></div>';
stage.appendChild(lockLayer);

const cPlay = $('#cPlay'), cBar = $('#cBar'), cCur = $('#cCur'), cDur = $('#cDur'), cMute = $('#cMute'), cFs = $('#cFs');
const fmt = (s) => (SEN.fmtTime ? SEN.fmtTime(s) : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'));

/* ───────── نمایش و محو شدن ───────── */
let visible = true, hideT = 0, dragging = false, locked = false;
const isAud = () => stage.classList.contains('isaud');
const active = () => P.mode === 'play' || P.mode === 'live';
function canHide() { return active() && !isAud() && !dragging && !locked && (!video.paused || P.mode === 'live'); }
function hideCtl() { if (!canHide()) return; visible = false; ctl.classList.add('hide'); if (isFs()) stage.classList.add('nocur'); }
function schedule() { clearTimeout(hideT); if (canHide()) hideT = setTimeout(hideCtl, 3500); }
function showCtl() { visible = true; ctl.classList.remove('hide'); stage.classList.remove('nocur'); schedule(); }

stage.addEventListener('click', (e) => {
  if (!active() || locked) return;
  if (e.target.closest('.cb,input,.ov,#lockLayer')) { showCtl(); return; }
  if (visible && !ctl.classList.contains('hide')) { if (isAud()) return; visible = false; ctl.classList.add('hide'); clearTimeout(hideT); }
  else showCtl();
});
stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && active() && !locked) showCtl(); });

/* ───────── پلی، جلو، عقب ───────── */
function togglePlay() {
  if (P.mode !== 'play') return;
  if (video.paused) { const p = video.play(); if (p && p.catch) p.catch(() => {}); } else video.pause();
}
function skip(d) {
  if (P.mode !== 'play') return;
  const dur = isFinite(video.duration) ? video.duration : 1e9;
  video.currentTime = Math.max(0, Math.min(dur, video.currentTime + d));
  showCtl();
}
cPlay.onclick = togglePlay;
$('#cBack').onclick = () => skip(-10);
$('#cFwd').onclick = () => skip(10);
cMute.onclick = () => { video.muted = !video.muted; icons(true); showCtl(); };

/* ───────── نوار پیشرفت ───────── */
const setP = () => cBar.style.setProperty('--p', cBar.value / 10 + '%');
cBar.addEventListener('pointerdown', () => { dragging = true; clearTimeout(hideT); });
cBar.addEventListener('input', () => {
  dragging = true; setP();
  const d = video.duration; if (isFinite(d)) cCur.textContent = fmt(cBar.value / 1000 * d);
});
cBar.addEventListener('change', () => {
  const d = video.duration;
  if (isFinite(d) && d > 0 && P.mode === 'play') video.currentTime = cBar.value / 1000 * d;
  dragging = false; schedule();
});
['pointerup', 'pointercancel'].forEach((ev) => cBar.addEventListener(ev, () => setTimeout(() => { dragging = false; schedule(); }, 80)));

function upd() {
  const d = video.duration, t = video.currentTime || 0;
  if (!dragging) {
    if (isFinite(d) && d > 0) { cBar.value = Math.round(t / d * 1000); } else cBar.value = 0;
    setP(); cCur.textContent = fmt(t);
  }
  cDur.textContent = isFinite(d) && d > 0 ? fmt(d) : '';
}
let lastPaused = null, lastMuted = null;
function icons(force) {
  if (force || lastPaused !== video.paused) { lastPaused = video.paused; cPlay.innerHTML = video.paused ? IC.play : IC.pause; }
  if (force || lastMuted !== video.muted) { lastMuted = video.muted; cMute.innerHTML = video.muted ? IC.mute : IC.vol; }
}
function refresh() {
  const m = P.mode, med = P.media;
  const on = m === 'play' || m === 'live';
  ctl.hidden = !on;
  const aud = on && m === 'play' && !!med && med.type === 'audio';
  stage.classList.toggle('isaud', aud);
  ctl.classList.toggle('aud', aud);
  ctl.classList.toggle('live', m === 'live');
  const ttl = med ? med.name : '';
  if ($('#cTitle').textContent !== ttl) $('#cTitle').textContent = ttl;
  if (!on && locked) unlock(true);
  if (aud && ctl.classList.contains('hide')) showCtl();
  icons(); upd();
}
setInterval(refresh, 400);
['play', 'pause', 'playing', 'loadedmetadata', 'durationchange', 'emptied', 'ended', 'seeked', 'volumechange'].forEach((e) => video.addEventListener(e, () => { icons(); upd(); }));
video.addEventListener('pause', showCtl);
video.addEventListener('playing', schedule);
video.addEventListener('timeupdate', () => { if (!dragging) upd(); });
SEN.on('player:media', () => { setTimeout(refresh, 50); showCtl(); });

/* ───────── فول‌اسکرین ───────── */
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const isFs = () => !!fsEl() || stage.classList.contains('fs');
async function enterFs() {
  let ok = false;
  const rq = stage.requestFullscreen || stage.webkitRequestFullscreen;
  if (rq) { try { const r = rq.call(stage); if (r && r.then) await r; ok = true; } catch {} }
  if (!ok) { stage.classList.add('fs'); document.body.classList.add('fsLock'); }
  onFsChange();
  const med = P.media;
  if (!(med && med.type === 'audio')) { try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch {} }
}
function exitFs() {
  if (fsEl()) { const ex = document.exitFullscreen || document.webkitExitFullscreen; try { const r = ex.call(document); if (r && r.catch) r.catch(() => {}); } catch {} }
  if (stage.classList.contains('fs')) { stage.classList.remove('fs'); document.body.classList.remove('fsLock'); }
  onFsChange();
}
function onFsChange() {
  const f = isFs();
  stage.classList.toggle('infs', f);
  cFs.innerHTML = f ? IC.fsx : IC.fs;
  const host = f ? stage : document.body, tt = $('#toasts');
  if (tt.parentNode !== host) host.appendChild(tt);
  if (!f) {
    if (locked) unlock(true);
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch {}
    document.body.classList.remove('fsLock');
  }
  showCtl();
}
const toggleFs = () => (isFs() ? exitFs() : enterFs());
cFs.onclick = toggleFs;
$('#cExit').onclick = exitFs;
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);
SEN.on('room:leave', exitFs);

/* پیام‌ها و گفتگو داخل فول‌اسکرین به شکل اعلان */
new MutationObserver((list) => {
  if (!isFs()) return;
  for (const r of list) for (const n of r.addedNodes) {
    if (!n.classList) continue;
    if (n.classList.contains('sys')) SEN.toast(n.textContent, 2600);
    else if (n.classList.contains('msg') && !n.classList.contains('me')) {
      const nm = n.querySelector('.nm'), tx = n.lastElementChild;
      SEN.toast((nm ? nm.textContent + ': ' : '') + (tx ? tx.textContent : ''), 3500);
    }
  }
}).observe($('#msgs'), { childList: true });

/* ───────── قفل ───────── */
const pill = $('#lockPill'), knob = $('#lockKnob');
let pillT = 0, dragK = false, sx = 0, dx = 0, mx = 1;
function hintText() { $('#lockHint').textContent = '›››  ' + SEN.t('sw_unlock'); }
function showPill() { hintText(); pill.classList.add('show'); clearTimeout(pillT); pillT = setTimeout(() => { if (!dragK) pill.classList.remove('show'); }, 2800); }
function lock() {
  if (!isFs()) return;
  locked = true; clearTimeout(hideT);
  ctl.classList.add('hide'); visible = false;
  lockLayer.hidden = false; knob.style.transform = '';
  showPill();
}
function unlock(silent) {
  locked = false; dragK = false; clearTimeout(pillT);
  pill.classList.remove('show'); lockLayer.hidden = true; knob.style.transform = '';
  if (!silent) showCtl();
}
$('#cLock').onclick = lock;
lockLayer.addEventListener('click', (e) => { if (!e.target.closest('#lockPill') || !pill.classList.contains('show')) showPill(); });
knob.addEventListener('pointerdown', (e) => {
  dragK = true; sx = e.clientX; dx = 0;
  mx = Math.max(1, pill.clientWidth - knob.offsetWidth - 10);
  try { knob.setPointerCapture(e.pointerId); } catch {}
  clearTimeout(pillT); e.stopPropagation();
});
knob.addEventListener('pointermove', (e) => {
  if (!dragK) return;
  dx = Math.max(0, Math.min(mx, e.clientX - sx));
  knob.style.transform = 'translateX(' + dx + 'px)';
});
const endDrag = () => {
  if (!dragK) return;
  dragK = false;
  if (dx >= mx * 0.85) unlock();
  else { knob.style.transform = ''; dx = 0; showPill(); }
};
knob.addEventListener('pointerup', endDrag);
knob.addEventListener('pointercancel', endDrag);
SEN.on('lang', hintText);

/* ───────── صفحه خاموش نشود ───────── */
let wl = null;
async function wake(on) {
  try {
    if (on && !wl && navigator.wakeLock) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
    else if (!on && wl) { await wl.release(); wl = null; }
  } catch {}
}
video.addEventListener('playing', () => wake(true));
['pause', 'ended', 'emptied'].forEach((e) => video.addEventListener(e, () => wake(false)));
document.addEventListener('visibilitychange', () => { if (!document.hidden && !video.paused) wake(true); });

/* ───────── کیبورد ───────── */
document.addEventListener('keydown', (e) => {
  if (locked || P.mode !== 'play') return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const k = e.key;
  if ((k === ' ' || k === 'k') && e.target.tagName !== 'BUTTON') { e.preventDefault(); togglePlay(); showCtl(); }
  else if (k === 'ArrowRight') skip(5);
  else if (k === 'ArrowLeft') skip(-5);
  else if (k === 'f') toggleFs();
  else if (k === 'm') { video.muted = !video.muted; icons(true); }
  else if (k === 'Escape' && stage.classList.contains('fs')) exitFs();
});

/* ارتفاع پلیر برای حالت «پلیر بالا بماند» */
if (window.ResizeObserver) new ResizeObserver(() => { if (!isFs()) document.documentElement.style.setProperty('--stageh', stage.offsetHeight + 'px'); }).observe(stage);

/* برای فایل‌های بعدی */
SEN.stage = stage;
SEN.ctl = { show: showCtl, isFs, enterFs, exitFs, lock, unlock };
refresh(); icons(true);
})();
