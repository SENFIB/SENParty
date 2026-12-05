(() => {
'use strict';
if (window.__senS) return; window.__senS = 1;
const SEN = window.SEN; if (!SEN) return;
const $ = (s) => document.querySelector(s);
SEN.addI18n({
  fa: { 'sc.btn': '🖥️ صفحه', 'sc.stop': '⏹ توقف', 'sc.view': '👁 صفحه', 'sc.you': 'صفحهٔ تو برای بقیه نمایش داده می‌شود', 'sc.by': '{name} صفحهٔ خود را نمایش می‌دهد', 'sc.busy': 'الان کس دیگری صفحه‌اش را نمایش می‌دهد', 'sc.nosup': 'این دستگاه نمایش صفحه را پشتیبانی نمی‌کند. با کامپیوتر (Chrome یا Edge) امتحان کن.', 'sc.local': 'نمایش صفحه فقط در حالت آنلاین کار می‌کند', 'sc.ended': 'نمایش صفحه تمام شد', 'sc.tap': 'برای شنیدن صدا روی تصویر بزن', 'sc.wait': 'در حال اتصال...' },
  en: { 'sc.btn': '🖥️ Screen', 'sc.stop': '⏹ Stop', 'sc.view': '👁 Screen', 'sc.you': 'Your screen is being shown to everyone', 'sc.by': '{name} is sharing their screen', 'sc.busy': 'Someone else is sharing their screen right now', 'sc.nosup': 'This device cannot share its screen. Try a computer (Chrome or Edge).', 'sc.local': 'Screen sharing works only online', 'sc.ended': 'Screen sharing ended', 'sc.tap': 'Tap the picture to hear the sound', 'sc.wait': 'Connecting...' },
  ar: { 'sc.btn': '🖥️ الشاشة', 'sc.stop': '⏹ إيقاف', 'sc.view': '👁 الشاشة', 'sc.you': 'شاشتك تُعرض للجميع الآن', 'sc.by': '{name} يعرض شاشته', 'sc.busy': 'شخص آخر يعرض شاشته الآن', 'sc.nosup': 'هذا الجهاز لا يدعم مشاركة الشاشة. جرّب الكمبيوتر (Chrome أو Edge).', 'sc.local': 'مشاركة الشاشة تعمل عبر الإنترنت فقط', 'sc.ended': 'انتهت مشاركة الشاشة', 'sc.tap': 'اضغط على الصورة لسماع الصوت', 'sc.wait': 'جارٍ الاتصال...' },
});
let myId = '', sharerId = '', sharerName = '', stream = null;
const pcs = {};
let vpc = null, vq = [];
let iceC = null, iceT = 0;
const sig = (to, d) => SEN.send({ t: 'ssig', to, d });
async function ice() {
  if (iceC && Date.now() - iceT < 300000) return iceC;
  let l = [{ urls: 'stun:stun.l.google.com:19302' }];
  try { const r = await SEN.api('ice'); if (r && r.iceServers && r.iceServers.length) l = r.iceServers; } catch {}
  iceC = l; iceT = Date.now();
  return l;
}
/* ───── ظاهر ───── */
const css = document.createElement('style');
css.textContent =
  '#scrView{position:absolute;inset:0;z-index:60;background:#000;display:flex;flex-direction:column}' +
  '#scrView video{flex:1;min-height:0;width:100%;object-fit:contain;background:#000}' +
  '#scrView .sv-b{display:flex;align-items:center;gap:8px;padding:6px 10px;background:rgba(0,0,0,.7);color:#fff;font-size:13px}' +
  '#scrView .sv-b button{border:0;border-radius:8px;padding:4px 10px;cursor:pointer;background:rgba(255,255,255,.18);color:#fff;font:inherit}' +
  '#cScr.red{background:rgba(255,70,70,.25)}' +
  '#cScrFloat{position:fixed;left:10px;bottom:10px;z-index:80;padding:8px 12px;border-radius:12px;border:0;cursor:pointer;font:inherit}';
document.head.appendChild(css);
function view() {
  let ov = $('#scrView'); if (ov) return ov;
  const host = $('#stage') || $('#stageWrap') || document.body;
  if (host !== document.body && getComputedStyle(host).position === 'static') host.style.position = 'relative';
  ov = document.createElement('div'); ov.id = 'scrView';
  ov.innerHTML = '<div class="sv-b"><span class="sv-l" dir="auto"></span><span style="flex:1"></span><button type="button" class="sv-f">⛶</button><button type="button" class="sv-x">✕</button></div><video autoplay playsinline></video>';
  host.appendChild(ov);
  const v = ov.querySelector('video');
  v.onclick = () => { v.muted = false; v.play().catch(() => {}); };
  ov.querySelector('.sv-x').onclick = () => { ov.style.display = 'none'; upd(); };
  ov.querySelector('.sv-f').onclick = () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    const fn = ov.requestFullscreen || ov.webkitRequestFullscreen;
    if (fn) { try { fn.call(ov); } catch {} }
  };
  return ov;
}
function label() {
  const ov = $('#scrView'); if (!ov) return;
  ov.querySelector('.sv-l').textContent = SEN.t('sc.by', { name: sharerName });
}
function removeView() {
  const ov = $('#scrView'); if (!ov) return;
  try { if (document.fullscreenElement === ov) document.exitFullscreen(); } catch {}
  const v = ov.querySelector('video'); if (v) v.srcObject = null;
  ov.remove();
}
function playV(v) {
  v.play().catch(() => { v.muted = true; v.play().catch(() => {}); SEN.toast(SEN.t('sc.tap')); });
}
/* دکمه */
const btn = document.createElement('button');
btn.type = 'button'; btn.id = 'cScr'; btn.className = 'cb';
function mount() {
  const bar = $('#callBar');
  if (bar) {
    const sep = bar.querySelector('.csep');
    if (sep) bar.insertBefore(btn, sep); else bar.appendChild(btn);
  } else {
    btn.id = 'cScrFloat'; btn.style.display = 'none';
    document.body.appendChild(btn);
  }
}
function upd() {
  btn.classList.remove('on', 'red');
  if (stream) { btn.textContent = SEN.t('sc.stop'); btn.classList.add('on', 'red'); }
  else if (sharerId && sharerId !== myId) {
    btn.textContent = SEN.t('sc.view');
    const ov = $('#scrView');
    if (ov && ov.style.display !== 'none') btn.classList.add('on');
  } else btn.textContent = SEN.t('sc.btn');
  if (btn.id === 'cScrFloat') btn.style.display = SEN.st.room ? '' : 'none';
}
btn.onclick = () => {
  if (stream) { stop(); return; }
  if (sharerId && sharerId !== myId) {
    const ov = view();
    ov.style.display = ov.style.display === 'none' ? 'flex' : 'none';
    label(); upd();
    return;
  }
  start();
};
/* ───── نمایش‌دهنده ───── */
function tune() {
  const n = Object.keys(pcs).length;
  const br = n <= 1 ? 2500e3 : n <= 2 ? 1500e3 : n <= 4 ? 800e3 : 400e3;
  Object.values(pcs).forEach((pc) => {
    pc.getSenders().forEach((s) => {
      if (!s.track || s.track.kind !== 'video') return;
      try {
        const p = s.getParameters();
        if (!p.encodings || !p.encodings.length) p.encodings = [{}];
        p.encodings[0].maxBitrate = br;
        s.setParameters(p).catch(() => {});
      } catch {}
    });
  });
}
function closeP(id) {
  const pc = pcs[id]; if (!pc) return;
  delete pcs[id];
  try { pc.close(); } catch {}
}
function addIce(pc, c) {
  if (!pc) return;
  if (pc.remoteDescription) pc.addIceCandidate(c).catch(() => {});
  else (pc._q = pc._q || []).push(c);
}
function flush(pc) {
  const q = pc._q || []; pc._q = [];
  q.forEach((c) => pc.addIceCandidate(c).catch(() => {}));
}
async function serve(id) {
  if (!stream) return;
  closeP(id);
  const pc = new RTCPeerConnection({ iceServers: await ice() });
  pcs[id] = pc;
  stream.getTracks().forEach((t) => pc.addTrack(t, stream));
  pc.onicecandidate = (e) => { if (e.candidate) sig(id, { k: 'ice', c: e.candidate }); };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') { if (pcs[id] === pc) closeP(id); } };
  const off = await pc.createOffer();
  await pc.setLocalDescription(off);
  sig(id, { k: 'offer', sdp: pc.localDescription });
}
async function start() {
  if (SEN.isLocal()) { SEN.toast(SEN.t('sc.local')); return; }
  if (!SEN.st.room) return;
  if (sharerId && sharerId !== myId) { SEN.toast(SEN.t('sc.busy')); return; }
  if (!SEN.premium()) { SEN.needPrem('host'); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { SEN.toast(SEN.t('sc.nosup'), 5000); return; }
  let s;
  try { s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 24, max: 30 } }, audio: true }); }
  catch (e) { if (!e || e.name !== 'NotAllowedError') SEN.toast(SEN.t('sc.nosup'), 5000); return; }
  stream = s;
  const vt = s.getVideoTracks()[0];
  if (vt) vt.onended = () => stop();
  upd();
  SEN.send({ t: 'scr-start' });
}
function stopLocal() {
  Object.keys(pcs).forEach(closeP);
  if (stream) { try { stream.getTracks().forEach((t) => t.stop()); } catch {} stream = null; }
  upd();
}
function stop() {
  SEN.send({ t: 'scr-stop' });
  stopLocal();
}
/* ───── بیننده ───── */
function closeV() {
  if (vpc) { try { vpc.close(); } catch {} vpc = null; }
  vq = [];
}
async function onOffer(from, sdp) {
  closeV();
  const pc = new RTCPeerConnection({ iceServers: await ice() });
  vpc = pc;
  pc.onicecandidate = (e) => { if (e.candidate) sig(from, { k: 'ice', c: e.candidate }); };
  pc.ontrack = (e) => {
    const ov = view();
    const v = ov.querySelector('video');
    if (e.streams[0] && v.srcObject !== e.streams[0]) v.srcObject = e.streams[0];
    playV(v);
  };
  await pc.setRemoteDescription(sdp);
  const q = vq; vq = [];
  q.forEach((c) => pc.addIceCandidate(c).catch(() => {}));
  const ans = await pc.createAnswer();
  await pc.setLocalDescription(ans);
  sig(from, { k: 'answer', sdp: pc.localDescription });
}
/* ───── پیام‌های سرور ───── */
SEN.on('ws:init', (m) => {
  myId = (m.you && m.you.id) || '';
  if (stream) SEN.send({ t: 'scr-start' });
});
SEN.on('ws:scr', (m) => {
  if (stream && m.id !== myId) return;
  closeV();
  if (!m.id) {
    const was = sharerId && sharerId !== myId;
    sharerId = ''; sharerName = '';
    removeView(); upd();
    if (was) SEN.toast(SEN.t('sc.ended'));
    return;
  }
  sharerId = m.id; sharerName = m.name || '';
  if (m.id === myId) { SEN.toast(SEN.t('sc.you'), 4000); upd(); return; }
  const ov = view(); ov.style.display = 'flex';
  label(); upd();
  SEN.toast(SEN.t('sc.by', { name: sharerName }));
  sig(m.id, { k: 'want' });
});
SEN.on('ws:scr-no', () => { stopLocal(); SEN.toast(SEN.t('sc.busy')); });
SEN.on('ws:prem', () => { if (stream && sharerId !== myId) stopLocal(); });
SEN.on('ws:ssig', (m) => {
  const d = m.d || {};
  if (stream) {
    if (d.k === 'want') serve(m.from).catch(() => {});
    else if (d.k === 'answer') {
      const pc = pcs[m.from]; if (!pc) return;
      pc.setRemoteDescription(d.sdp).then(() => { flush(pc); tune(); }).catch(() => {});
    } else if (d.k === 'ice') addIce(pcs[m.from], d.c);
    return;
  }
  if (m.from !== sharerId) return;
  if (d.k === 'offer') onOffer(m.from, d.sdp).catch(() => {});
  else if (d.k === 'ice') {
    if (vpc && vpc.remoteDescription) vpc.addIceCandidate(d.c).catch(() => {});
    else vq.push(d.c);
  }
});
SEN.on('ws:log', (m) => {
  if (!stream || !m.members) return;
  const ids = new Set(m.members.map((x) => x.id));
  Object.keys(pcs).forEach((id) => { if (!ids.has(id)) closeP(id); });
  tune();
});
SEN.on('room:leave', () => { stopLocal(); closeV(); sharerId = ''; sharerName = ''; removeView(); upd(); });
SEN.on('room:enter', () => { upd(); });
SEN.on('lang', upd);
mount(); upd();
})();
