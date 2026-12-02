(() => {
'use strict';
const SEN = window.SEN; if (!SEN || !SEN.player) return;
const { $, $$, LS } = SEN;
const P = SEN.player, video = P.video, wrap = $('#stageWrap');
video.controls = false;

SEN.addI18n({
  fa: { sc_sad: 'غمگین', sc_happy: 'شاد', sc_calm: 'آرام', sc_energy: 'پرانرژی', sc_random: 'رندوم' },
  en: { sc_sad: 'Sad', sc_happy: 'Happy', sc_calm: 'Calm', sc_energy: 'Energetic', sc_random: 'Random' },
  ar: { sc_sad: 'حزين', sc_happy: 'سعيد', sc_calm: 'هادئ', sc_energy: 'حماسي', sc_random: 'عشوائي' },
});

const SV = (b) => '<svg viewBox="0 0 24 24">' + b + '</svg>';
const STK = ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const IC = {
  play: SV('<path d="M8 5v14l11-7z"/>'),
  pause: SV('<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'),
  back: SV('<path d="M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16.2" font-size="7" text-anchor="middle" font-weight="700" fill="currentColor">10</text>'),
  fwd: SV('<path d="M12 5V2l5 4-5 4V7a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8z"/><text x="12" y="16.2" font-size="7" text-anchor="middle" font-weight="700" fill="currentColor">10</text>'),
  fs: SV('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"' + STK + '/>'),
  fsx: SV('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"' + STK + '/>'),
  vol: SV('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"' + STK + '/>'),
  mute: SV('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"' + STK + '/>'),
};

SEN.addCss(`
#stageWrap.amode #stage{position:absolute!important;left:0;top:0;width:1px!important;height:1px!important;min-height:0!important;max-height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;border:0!important;margin:0!important;aspect-ratio:auto!important}
#music{position:relative;overflow:hidden;border-radius:22px;border:1px solid var(--line);box-shadow:var(--shadow);min-height:clamp(380px,64dvh,620px);display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px calc(16px + env(safe-area-inset-bottom));color:#fff;direction:ltr;isolation:isolate;--a:#d4af37;--b1:#1a1405;--b2:#3a2a08;--b3:#0b0b0f}
#music[hidden]{display:none}
#music .mbg{position:absolute;inset:0;z-index:-2;background:linear-gradient(160deg,var(--b1),var(--b2) 55%,var(--b3))}
#music.sc-sad{--a:#8fb4ff;--b1:#0e1a3a;--b2:#1c2f63;--b3:#070b1a}
#music.sc-happy{--a:#fff1a8;--b1:#ff8a3d;--b2:#ff4f81;--b3:#7a2cff}
#music.sc-calm{--a:#9ff0d0;--b1:#0c3b3a;--b2:#1b7566;--b3:#07222b}
#music.sc-energy{--a:#ff9ad5;--b1:#2a0a3d;--b2:#a3125f;--b3:#ff3d3d}
#music:fullscreen{border-radius:0;width:100%;height:100%}
#music:-webkit-full-screen{border-radius:0;width:100%;height:100%}
#music.fs{position:fixed;inset:0;z-index:150;border-radius:0;min-height:0}
.mfx{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.mfx .drop{position:absolute;top:-80px;width:2px;height:56px;border-radius:2px;background:linear-gradient(transparent,#bcd3ffaa);display:none;animation:sen-fall linear infinite}
.mfx .bub{position:absolute;bottom:-70px;border-radius:50%;display:none;background:radial-gradient(circle at 30% 30%,#ffffffaa,#ffffff22);animation:sen-rise linear infinite}
#music.sc-sad .drop{display:block}
#music.sc-happy .bub,#music.sc-energy .bub{display:block}
#music.sc-calm .bub{display:block;opacity:.45}
#music:not(.playing) .drop,#music:not(.playing) .bub{animation-play-state:paused}
@keyframes sen-fall{to{transform:translateY(115vh)}}
@keyframes sen-rise{to{transform:translateY(-115vh)}}
.mtop{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px}
.mscenes{display:flex;gap:6px;flex-wrap:wrap}
.sb{border:1px solid #ffffff33;background:#0005;color:#fff;border-radius:999px;padding:6px 12px;font-size:12px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:inherit}
.sb.on{background:var(--a);color:#111;border-color:transparent;font-weight:700}
.mb{width:46px;height:46px;border-radius:50%;border:1px solid #ffffff33;background:#0006;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0;flex:none;transition:transform .15s}
.mb:active{transform:scale(.88)}
.mb svg{width:24px;height:24px}
.mb.big{width:72px;height:72px;border:0;color:#1a1405;background:linear-gradient(135deg,#f3d46b,#b8902a);box-shadow:0 8px 30px #0008}
.mb.big svg{width:34px;height:34px}
#music.needtap .mb.big{animation:sen-pulse 1.1s ease-in-out infinite}
@keyframes sen-pulse{50%{transform:scale(1.14)}}
.mart{flex:1;display:grid;place-items:center;width:100%;min-height:0}
.disc2{width:min(56vw,250px,34dvh);aspect-ratio:1;border-radius:50%;position:relative;display:grid;place-items:center;background:radial-gradient(circle,var(--b3) 0 14%,transparent 15%),repeating-radial-gradient(circle,#0000 0 6px,#ffffff14 7px),conic-gradient(var(--a),#000000aa,var(--a),#000000aa,var(--a));box-shadow:0 20px 60px #000a,0 0 70px #ffffff22;animation:sen-spin2 8s linear infinite;animation-play-state:paused}
.disc2::after{content:"♪";color:var(--a);font-size:clamp(18px,5vw,30px);position:absolute}
#music.playing .disc2{animation-play-state:running}
#music.sc-sad .disc2{animation-duration:12s}
#music.sc-happy .disc2{animation-duration:5s}
#music.sc-energy .disc2{animation-duration:3.4s}
@keyframes sen-spin2{to{transform:rotate(360deg)}}
.mtext{text-align:center;max-width:94%}
.mtitle{font-weight:800;font-size:clamp(17px,4.6vw,23px);overflow-wrap:anywhere;line-height:1.5}
.msub{opacity:.85;font-size:13px;min-height:18px}
.mbars{display:flex;align-items:flex-end;justify-content:center;gap:4px;height:42px;width:min(420px,90%)}
.mbars i{flex:1;max-width:10px;border-radius:4px 4px 0 0;background:linear-gradient(var(--a),#ffffff66);height:15%;animation:sen-eq 1s ease-in-out infinite alternate;animation-play-state:paused}
#music.playing .mbars i{animation-play-state:running}
@keyframes sen-eq{from{height:10%}to{height:100%}}
.mprog{display:flex;align-items:center;gap:10px;width:min(560px,100%)}
.mctl{display:flex;align-items:center;justify-content:center;gap:clamp(12px,4.5vw,28px)}
#music .rng{-webkit-appearance:none;appearance:none;height:24px;background:transparent;margin:0;cursor:pointer;--p:0%;flex:1;min-width:0;touch-action:pan-y}
#music .rng::-webkit-slider-runnable-track{height:5px;border-radius:5px;background:linear-gradient(90deg,var(--a) var(--p),#ffffff40 var(--p))}
#music .rng::-moz-range-track{height:5px;border-radius:5px;background:#ffffff40}
#music .rng::-moz-range-progress{height:5px;border-radius:5px;background:var(--a)}
#music .rng::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-5.5px;border-radius:50%;background:#fff;border:3px solid var(--a)}
#music .rng::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid var(--a)}
#music .rng.vol{flex:none;width:90px}
@media (pointer:coarse){#music .rng.vol{display:none}}
@media (max-width:900px){
  body.sticky #stageWrap.amode{position:static}
  body.sticky #stageWrap.amode ~ #side{height:70dvh}
  #music{border-radius:0;border-inline:0}
}
`);

/* ───────── ساخت پلیر موزیک ───────── */
const mus = document.createElement('div');
mus.id = 'music'; mus.hidden = true;
mus.innerHTML =
  '<div class="mbg"></div><div class="mfx" id="mfx"></div>'
  + '<div class="mtop"><div class="mscenes" id="mScenes"></div><button class="mb" id="mFs" aria-label="fullscreen" style="width:40px;height:40px">' + IC.fs + '</button></div>'
  + '<div class="mart"><div class="disc2"></div></div>'
  + '<div class="mtext"><div class="mtitle" id="mTitle" dir="auto"></div><div class="msub" id="mSub" dir="auto"></div></div>'
  + '<div class="mbars" id="mBars"></div>'
  + '<div class="mprog"><span class="tm" id="mCur">0:00</span><input type="range" class="rng" id="mBar" min="0" max="1000" step="1" value="0"><span class="tm" id="mDur"></span></div>'
  + '<div class="mctl"><button class="mb" id="mMute" aria-label="mute">' + IC.vol + '</button><button class="mb" id="mBack" aria-label="-10">' + IC.back + '</button><button class="mb big" id="mPlay" aria-label="play">' + IC.play + '</button><button class="mb" id="mFwd" aria-label="+10">' + IC.fwd + '</button><input type="range" class="rng vol" id="mVol" min="0" max="100" value="100"></div>';
wrap.insertBefore(mus, $('#nowBar'));

const fx = $('#mfx');
for (let i = 0; i < 34; i++) { const d = document.createElement('i'); d.className = 'drop'; d.style.cssText = `left:${Math.random() * 100}%;animation-duration:${(0.7 + Math.random() * 0.8).toFixed(2)}s;animation-delay:${(-Math.random() * 2).toFixed(2)}s;opacity:${(0.3 + Math.random() * 0.6).toFixed(2)}`; fx.appendChild(d); }
for (let i = 0; i < 16; i++) { const b = document.createElement('i'); const s = 14 + Math.random() * 46; b.className = 'bub'; b.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${(7 + Math.random() * 9).toFixed(1)}s;animation-delay:${(-Math.random() * 10).toFixed(1)}s`; fx.appendChild(b); }
const bars = $('#mBars');
for (let i = 0; i < 28; i++) { const b = document.createElement('i'); b.style.cssText = `animation-duration:${(0.45 + Math.random() * 0.9).toFixed(2)}s;animation-delay:${(-Math.random()).toFixed(2)}s`; bars.appendChild(b); }

/* ───────── صحنه‌ها ───────── */
const SC = ['sad', 'happy', 'calm', 'energy'];
const SCN = [['sad', '🌙'], ['happy', '☀️'], ['calm', '🍃'], ['energy', '🔥'], ['random', '🎲']];
let pref = LS.get('sen-scene', 'random');
if (pref !== 'random' && !SC.includes(pref)) pref = 'random';
const scBox = $('#mScenes');
SCN.forEach(([k]) => {
  const b = document.createElement('button'); b.className = 'sb'; b.dataset.sc = k;
  b.onclick = () => { pref = k; LS.set('sen-scene', k); pickScene(); };
  scBox.appendChild(b);
});
function labels() { $$('.sb', mus).forEach((b) => { b.textContent = SCN.find((x) => x[0] === b.dataset.sc)[1] + ' ' + SEN.t('sc_' + b.dataset.sc); }); }
function pickScene() {
  const shown = pref === 'random' ? SC[Math.floor(Math.random() * SC.length)] : pref;
  SC.forEach((s) => mus.classList.toggle('sc-' + s, s === shown));
  $$('.sb', mus).forEach((b) => b.classList.toggle('on', b.dataset.sc === pref));
}
SEN.on('lang', labels); labels(); pickScene();

/* ───────── کنترل‌ها ───────── */
const mBar = $('#mBar'), mCur = $('#mCur'), mDur = $('#mDur'), mPlay = $('#mPlay'), mMute = $('#mMute'), mVol = $('#mVol'), mFs = $('#mFs');
const fmt = (s) => SEN.fmtTime(s);
const setP = (el) => el.style.setProperty('--p', (el.value / (+el.max)) * 100 + '%');
let dragging = false;

function togglePlay() {
  const tap = $('#tapOv');
  if (tap && !tap.hidden) { $('#tapBtn').click(); return; }
  if (video.paused) { const p = video.play(); if (p && p.catch) p.catch(() => {}); } else video.pause();
}
function skip(d) {
  const dur = isFinite(video.duration) ? video.duration : 1e9;
  video.currentTime = Math.max(0, Math.min(dur, video.currentTime + d));
}
mPlay.onclick = togglePlay;
$('#mBack').onclick = () => skip(-10);
$('#mFwd').onclick = () => skip(10);
mMute.onclick = () => { video.muted = !video.muted; };
mVol.addEventListener('input', () => { video.volume = mVol.value / 100; video.muted = false; setP(mVol); });
mBar.addEventListener('pointerdown', () => { dragging = true; });
mBar.addEventListener('input', () => { dragging = true; setP(mBar); const d = video.duration; if (isFinite(d)) mCur.textContent = fmt(mBar.value / 1000 * d); });
mBar.addEventListener('change', () => { const d = video.duration; if (isFinite(d) && d > 0) video.currentTime = mBar.value / 1000 * d; dragging = false; });
['pointerup', 'pointercancel'].forEach((e) => mBar.addEventListener(e, () => setTimeout(() => { dragging = false; }, 80)));

/* ───────── فول‌اسکرین موزیک ───────── */
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const inMFs = () => fsEl() === mus || mus.classList.contains('fs');
function place() {
  const tt = $('#toasts');
  const host = inMFs() ? mus : (fsEl() || $('#stage').classList.contains('fs')) ? null : document.body;
  if (host && tt.parentNode !== host) host.appendChild(tt);
  mFs.innerHTML = inMFs() ? IC.fsx : IC.fs;
}
async function enterMFs() {
  let ok = false;
  const rq = mus.requestFullscreen || mus.webkitRequestFullscreen;
  if (rq) { try { const r = rq.call(mus); if (r && r.then) await r; ok = true; } catch {} }
  if (!ok) { mus.classList.add('fs'); document.body.classList.add('fsLock'); }
  place();
}
function exitMFs() {
  if (fsEl() === mus) { const ex = document.exitFullscreen || document.webkitExitFullscreen; try { const r = ex.call(document); if (r && r.catch) r.catch(() => {}); } catch {} }
  if (mus.classList.contains('fs')) { mus.classList.remove('fs'); document.body.classList.remove('fsLock'); }
  setTimeout(place, 50);
}
mFs.onclick = () => (inMFs() ? exitMFs() : enterMFs());
document.addEventListener('fullscreenchange', () => setTimeout(place, 30));
document.addEventListener('webkitfullscreenchange', () => setTimeout(place, 30));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mus.classList.contains('fs')) exitMFs(); });
SEN.on('room:leave', exitMFs);

/* ───────── کنترل از صفحه قفل گوشی ───────── */
const cleanName = (n) => String(n || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/_+/g, ' ').trim();
function meta(m) {
  if (!('mediaSession' in navigator) || !window.MediaMetadata || !m) return;
  try { navigator.mediaSession.metadata = new MediaMetadata({ title: cleanName(m.name), artist: m.by || 'SENParty', album: 'SENParty' }); } catch {}
}
if ('mediaSession' in navigator) {
  const h = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch {} };
  h('play', () => { if (video.paused) togglePlay(); });
  h('pause', () => { if (!video.paused) video.pause(); });
  h('seekbackward', () => skip(-10));
  h('seekforward', () => skip(10));
  h('seekto', (d) => { if (d && isFinite(d.seekTime)) video.currentTime = d.seekTime; });
}

/* ───────── به‌روزرسانی ───────── */
let lastId = '', lastAid = '', lastPaused = null, lastMuted = null;
function refresh() {
  const m = P.media, a = P.mode === 'play' && !!m && m.type === 'audio';
  if (mus.hidden === a) mus.hidden = !a;
  wrap.classList.toggle('amode', a);

  const fe = fsEl();
  if (a && fe && fe === $('#stage') && SEN.ctl) SEN.ctl.exitFs();
  if (!a && inMFs()) exitMFs();

  if (m && m.id !== lastId) { lastId = m.id; meta(m); } else if (!m) lastId = '';
  if (!a) { lastAid = ''; mus.classList.remove('playing', 'needtap'); return; }

  if (m.id !== lastAid) { lastAid = m.id; pickScene(); $('#mTitle').textContent = cleanName(m.name) || m.name; }
  const tap = $('#tapOv'), needTap = !!(tap && !tap.hidden);
  mus.classList.toggle('needtap', needTap);
  $('#mSub').textContent = needTap ? SEN.t('tap_play') : (m.by || '');
  mus.classList.toggle('playing', !video.paused && !needTap);

  if (lastPaused !== video.paused) { lastPaused = video.paused; mPlay.innerHTML = video.paused ? IC.play : IC.pause; }
  if (lastMuted !== video.muted) { lastMuted = video.muted; mMute.innerHTML = video.muted ? IC.mute : IC.vol; }
  const d = video.duration, t = video.currentTime || 0;
  if (!dragging) {
    mBar.value = isFinite(d) && d > 0 ? Math.round(t / d * 1000) : 0;
    setP(mBar); mCur.textContent = fmt(t);
  }
  mDur.textContent = isFinite(d) && d > 0 ? fmt(d) : '';
}
setInterval(refresh, 300);
['play', 'pause', 'playing', 'loadedmetadata', 'durationchange', 'volumechange', 'emptied'].forEach((e) => video.addEventListener(e, refresh));
SEN.on('player:media', () => setTimeout(refresh, 30));
setP(mVol); refresh();

/* ───────── بارگذاری فایل‌های بخش‌های بعدی (اگر ساخته شده باشند) ───────── */
['/app4h.js', '/app4i.js', '/app4j.js', '/app4k.js', '/app4l.js', '/app4m.js'].forEach((src) => {
  const s = document.createElement('script');
  s.src = src + '?v=4'; s.async = false;
  document.head.appendChild(s);
});
})();
