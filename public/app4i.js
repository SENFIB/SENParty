/* empty */
// (() => {
// 'use strict';
// const SEN = window.SEN;
// if (!SEN || SEN.share) return;
// SEN.share = { v: 1 };
// const $ = SEN.$, st = SEN.st, LS = SEN.LS;

// /* ───────── متن‌ها ───────── */
// const TX = {
//   fa: {
//     sh_src_t: 'پخش فیلم از دستگاه من',
//     sh_src_d: 'فیلم روی دستگاه تو می‌ماند و بقیه بدون دانلود تماشا می‌کنند',
//     sh_title: 'در حال پخش از دستگاه تو',
//     sh_q: 'کیفیت', sh_qa: 'خودکار', sh_ql: 'کم', sh_qm: 'متوسط', sh_qh: 'بالا', sh_qx: 'حداکثر',
//     sh_up: 'آپلود تو (Mbps)', sh_stop: 'توقف',
//     sh_viewers: '{n} بیننده',
//     sh_nosupport: 'این مرورگر نمی‌تواند فیلم را برای دیگران پخش کند. از Chrome، Edge یا برنامه‌ی ویندوز استفاده کن. آیفون فقط می‌تواند تماشا کند.',
//     sh_badfile: 'این فایل در این دستگاه باز نشد؛ فرمت یا کدک آن پشتیبانی نمی‌شود.',
//     sh_ready: 'پخش آماده است؛ بقیه به‌زودی وصل می‌شوند',
//     sh_conn: 'در حال اتصال به پخش...',
//     sh_off: 'فرستنده در دسترس نیست یا اتصال برقرار نشد',
//     sh_retry: 'تلاش دوباره',
//     sh_tap: '▶ تماشا',
//     sh_tapmsg: 'برای شروع تماشا و پخش صدا بزن',
//     sh_stopped: 'فرستنده پخش را متوقف کرد',
//   },
//   en: {
//     sh_src_t: 'Play a movie from my device',
//     sh_src_d: 'The movie stays on your device; others watch without downloading',
//     sh_title: 'Streaming from your device',
//     sh_q: 'Quality', sh_qa: 'Auto', sh_ql: 'Low', sh_qm: 'Medium', sh_qh: 'High', sh_qx: 'Max',
//     sh_up: 'Your upload (Mbps)', sh_stop: 'Stop',
//     sh_viewers: '{n} watching',
//     sh_nosupport: 'This browser cannot stream a movie to others. Use Chrome, Edge or the Windows app. iPhone can only watch.',
//     sh_badfile: 'This file could not be opened on this device; its format or codec is not supported.',
//     sh_ready: 'Streaming is ready; others will connect shortly',
//     sh_conn: 'Connecting to the stream...',
//     sh_off: 'The sender is unavailable or the connection failed',
//     sh_retry: 'Try again',
//     sh_tap: '▶ Watch',
//     sh_tapmsg: 'Tap to start watching with sound',
//     sh_stopped: 'The sender stopped the stream',
//   },
//   ar: {
//     sh_src_t: 'تشغيل فيلم من جهازي',
//     sh_src_d: 'يبقى الفيلم على جهازك ويشاهده الآخرون دون تنزيل',
//     sh_title: 'البث من جهازك',
//     sh_q: 'الجودة', sh_qa: 'تلقائي', sh_ql: 'منخفضة', sh_qm: 'متوسطة', sh_qh: 'عالية', sh_qx: 'الأقصى',
//     sh_up: 'سرعة الرفع (Mbps)', sh_stop: 'إيقاف',
//     sh_viewers: '{n} يشاهدون',
//     sh_nosupport: 'هذا المتصفح لا يستطيع بث الفيلم للآخرين. استخدم Chrome أو Edge أو تطبيق ويندوز. الآيفون يمكنه المشاهدة فقط.',
//     sh_badfile: 'تعذر فتح هذا الملف على هذا الجهاز؛ الصيغة أو الترميز غير مدعوم.',
//     sh_ready: 'البث جاهز؛ سيتصل الآخرون قريباً',
//     sh_conn: 'جارٍ الاتصال بالبث...',
//     sh_off: 'المرسل غير متاح أو فشل الاتصال',
//     sh_retry: 'حاول مرة أخرى',
//     sh_tap: '▶ مشاهدة',
//     sh_tapmsg: 'اضغط لبدء المشاهدة مع الصوت',
//     sh_stopped: 'أوقف المرسل البث',
//   },
// };
// SEN.addI18n(TX);
// /* نام و توضیح دکمه در فهرست منبع‌ها: خودِ متن هم کلید است تا با هر روش نمایشی کار کند */
// {
//   const al = {};
//   for (const l in TX) { al[l] = {}; ['sh_src_t', 'sh_src_d'].forEach((k) => { al[l][TX[l][k]] = TX[l][k]; }); }
//   SEN.addI18n(al);
// }
// const H = (k) => { const f = function () { return SEN.t(k); }; f.toString = f; f.valueOf = f; return f; };

// /* ───────── ظاهر ───────── */
// {
//   const s = document.createElement('style');
//   s.textContent =
//     '#senShare{margin:8px 0;padding:10px 12px;border-radius:14px;background:var(--card,rgba(255,255,255,.06));border:1px solid var(--line,rgba(255,255,255,.12));color:var(--text,#fff);font-size:13px;display:flex;flex-direction:column;gap:8px}' +
//     '#senShare[hidden]{display:none}' +
//     '#senShare .ssh-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
//     '#senShare b{color:var(--gold,#e6c15a);white-space:nowrap}' +
//     '#senShare .ssh-n{margin-inline-start:auto;opacity:.85;white-space:nowrap}' +
//     '#senShare button{white-space:nowrap;border:1px solid var(--line,rgba(255,255,255,.18));background:var(--card2,rgba(255,255,255,.08));color:inherit;border-radius:10px;padding:6px 12px;cursor:pointer;font:inherit}' +
//     '#senShare .ssh-pp{min-width:42px}' +
//     '#senShare .ssh-sk{flex:1;min-width:90px;accent-color:var(--gold,#e6c15a)}' +
//     '#senShare .ssh-tm{white-space:nowrap;opacity:.85;font-variant-numeric:tabular-nums}' +
//     '#senShare label{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}' +
//     '#senShare select,#senShare input[type=number]{background:var(--card2,rgba(255,255,255,.08));color:inherit;border:1px solid var(--line,rgba(255,255,255,.18));border-radius:8px;padding:5px 8px;font:inherit}' +
//     '#senShare .ssh-up{width:72px;direction:ltr}' +
//     '#senLv{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;pointer-events:none}' +
//     '#senLv[hidden]{display:none}' +
//     '#senLv .lv-b{background:rgba(0,0,0,.62);color:#fff;padding:12px 18px;border-radius:14px;text-align:center;max-width:80%}' +
//     '#senLv .lv-go{pointer-events:auto;margin-top:10px;border:0;border-radius:10px;padding:8px 16px;background:linear-gradient(135deg,#f3d37a,#c9a24a);color:#1b1405;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}' +
//     '#senLv .lv-go[hidden]{display:none}';
//   document.head.appendChild(s);
// }

// /* ───────── ابزارها ───────── */
// const vidEl = () => $('#vid');
// const sig = (to, data) => SEN.send({ t: 'sig', to, data });
// const rnd = () => Math.random().toString(36).slice(2, 10);
// const me = () => st.me && st.me.id;
// let iceCache = null;
// async function getIce() {
//   if (iceCache && Date.now() - iceCache.t < 300000) return iceCache.l;
//   let l = null;
//   try { const r = await SEN.api('ice'); l = r && r.iceServers; } catch {}
//   if (!l || !l.length) l = [{ urls: 'stun:stun.l.google.com:19302' }];
//   iceCache = { t: Date.now(), l };
//   return l;
// }
// const iceNow = () => (iceCache && iceCache.l) || [{ urls: 'stun:stun.l.google.com:19302' }];
// let lastG = 0, quietUntil = 0;
// ['pointerdown', 'touchstart', 'keydown', 'mousedown'].forEach((e) => window.addEventListener(e, () => { lastG = Date.now(); }, true));
// const gest = () => Date.now() - lastG < 1500;
// const quiet = () => { quietUntil = Date.now() + 500; };
// const fm = (s) => {
//   s = Number.isFinite(+s) ? Math.max(0, Math.floor(+s)) : 0;
//   const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
//   return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
// };
// async function isLocal(pc) {
//   try {
//     const rs = await pc.getStats(); const m = {};
//     rs.forEach((r) => { m[r.id] = r; });
//     let pair = null;
//     rs.forEach((r) => { if (r.type === 'transport' && r.selectedCandidatePairId) pair = m[r.selectedCandidatePairId]; });
//     if (!pair) rs.forEach((r) => { if (r.type === 'candidate-pair' && (r.selected || (r.nominated && r.state === 'succeeded'))) pair = r; });
//     if (!pair) return false;
//     const a = m[pair.localCandidateId], b = m[pair.remoteCandidateId];
//     return !!(a && b && a.candidateType === 'host' && b.candidateType === 'host');
//   } catch { return false; }
// }

// /* ───────── پیام روی تصویر (برای بیننده) ───────── */
// function ov() {
//   let e = $('#senLv'); if (e) return e;
//   const w = $('#stageWrap'); if (!w) return null;
//   e = document.createElement('div'); e.id = 'senLv'; e.hidden = true;
//   e.innerHTML = '<div class="lv-b"><div class="lv-t"></div><button type="button" class="lv-go" hidden></button></div>';
//   w.appendChild(e);
//   e.querySelector('.lv-go').onclick = () => { if (e._go) e._go(); };
//   return e;
// }
// function showMsg(k, bk, go) {
//   const e = ov(); if (!e) return;
//   e.querySelector('.lv-t').textContent = SEN.t(k);
//   const b = e.querySelector('.lv-go');
//   b.hidden = !bk; if (bk) b.textContent = SEN.t(bk);
//   e._go = go || null; e.hidden = false;
// }
// function hideMsg() { const e = $('#senLv'); if (e) e.hidden = true; }

// /* ───────── فرستنده ───────── */
// let share = null, pend = null, view = null;

// function panel() {
//   let p = $('#senShare'); if (p) return p;
//   p = document.createElement('div'); p.id = 'senShare'; p.hidden = true;
//   const nb = $('#nowBar'), sw = $('#stageWrap');
//   if (nb && nb.parentNode) nb.parentNode.insertBefore(p, nb);
//   else if (sw) sw.insertAdjacentElement('afterend', p);
//   else document.body.appendChild(p);
//   p.addEventListener('click', (e) => {
//     const b = e.target.closest('button[data-a]'); if (!b || !share) return;
//     if (b.dataset.a === 'pp') { const v = share.v; if (v.paused) v.play().catch(() => {}); else v.pause(); }
//     else if (b.dataset.a === 'stop') stopShare(true);
//   });
//   p.addEventListener('input', (e) => {
//     if (e.target.classList.contains('ssh-sk')) {
//       e.target.__d = 1;
//       const t = p.querySelector('.ssh-tm');
//       if (t && share) t.textContent = fm(e.target.value) + ' / ' + fm(share.v.duration);
//     }
//   });
//   p.addEventListener('change', (e) => {
//     const t = e.target; if (!share) return;
//     if (t.classList.contains('ssh-sk')) { try { share.v.currentTime = +t.value; } catch {} t.__d = 0; }
//     else if (t.classList.contains('ssh-q')) { share.q = t.value; LS.set('sen-shq', t.value); tune(true); }
//     else if (t.classList.contains('ssh-up')) {
//       const x = Math.min(100, Math.max(0.2, parseFloat(t.value) || 0.77));
//       share.up = x; LS.set('sen-up', String(x)); tune(true);
//     }
//   });
//   return p;
// }
// function paint() {
//   const p = panel(), t = SEN.t;
//   p.innerHTML =
//     '<div class="ssh-r"><b>🎬 ' + t('sh_title') + '</b><span class="ssh-n"></span></div>' +
//     '<div class="ssh-r"><button type="button" class="ssh-pp" data-a="pp">⏸</button><input type="range" class="ssh-sk" min="0" max="1" step="0.1" value="0"><span class="ssh-tm" dir="ltr">0:00</span></div>' +
//     '<div class="ssh-r"><label>' + t('sh_q') + ' <select class="ssh-q">' +
//     '<option value="auto">' + t('sh_qa') + '</option><option value="low">' + t('sh_ql') + '</option><option value="mid">' + t('sh_qm') + '</option><option value="high">' + t('sh_qh') + '</option><option value="max">' + t('sh_qx') + '</option>' +
//     '</select></label><label>' + t('sh_up') + ' <input type="number" class="ssh-up" min="0.2" max="100" step="0.1"></label>' +
//     '<button type="button" class="ssh-st" data-a="stop">⏹ ' + t('sh_stop') + '</button></div>';
// }
// function updPanel() {
//   const p = $('#senShare'); if (!p) return;
//   if (!share) { p.hidden = true; return; }
//   p.hidden = false;
//   const v = share.v, q = (s) => p.querySelector(s);
//   const pp = q('.ssh-pp'); if (pp) pp.textContent = v.paused ? '▶' : '⏸';
//   const d = Number.isFinite(v.duration) ? v.duration : 0;
//   const sk = q('.ssh-sk');
//   if (sk) { sk.max = d || 1; if (!sk.__d) sk.value = v.currentTime || 0; sk.disabled = !d; }
//   const tm = q('.ssh-tm'); if (tm && !(sk && sk.__d)) tm.textContent = fm(v.currentTime) + ' / ' + fm(d);
//   const n = [...share.peers.values()].filter((x) => x.pc.connectionState === 'connected').length;
//   const nn = q('.ssh-n'); if (nn) nn.textContent = '👥 ' + SEN.t('sh_viewers', { n }) + (share.info ? ' · ' + share.info : '');
//   const sel = q('.ssh-q'); if (sel && sel.value !== share.q) sel.value = share.q;
//   const up = q('.ssh-up'); if (up && document.activeElement !== up && +up.value !== share.up) up.value = share.up;
// }

// function pick() {
//   if (!st.ws || st.ws.readyState !== 1) return;
//   if (!window.RTCPeerConnection || !(HTMLMediaElement.prototype.captureStream || HTMLMediaElement.prototype.mozCaptureStream)) {
//     SEN.toast(SEN.t('sh_nosupport'), 6000); return;
//   }
//   const lb = document.createElement('label'); lb.style.display = 'none';
//   const inp = document.createElement('input'); inp.type = 'file';
//   inp.accept = 'video/*,audio/*,.mkv,.mp4,.m4v,.webm,.mov,.avi,.mp3,.m4a,.flac,.ogg,.wav';
//   lb.appendChild(inp); document.body.appendChild(lb);
//   inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; lb.remove(); if (f) prepare(f); });
//   inp.addEventListener('cancel', () => lb.remove());
//   lb.click();
// }
// function destroySrc(o) {
//   if (!o || !o.v) return;
//   try { o.v.pause(); } catch {}
//   try { o.v.removeAttribute('src'); o.v.load(); } catch {}
//   try { o.v.remove(); } catch {}
//   try { URL.revokeObjectURL(o.url); } catch {}
//   const g = o.v.__g; if (g && g.ctx) { try { g.ctx.close(); } catch {} }
// }
// function dropPend() { if (pend && !pend.reuse) destroySrc(pend); pend = null; }
// async function prepare(f) {
//   dropPend();
//   const v = document.createElement('video');
//   v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
//   v.style.cssText = 'position:fixed;right:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';
//   const url = URL.createObjectURL(f); v.src = url;
//   document.body.appendChild(v);
//   const ok = await new Promise((r) => { v.onloadedmetadata = () => r(true); v.onerror = () => r(false); setTimeout(() => r(false), 15000); });
//   if (!ok) { destroySrc({ v, url }); SEN.toast(SEN.t('sh_badfile'), 6000); return; }
//   const type = v.videoWidth > 0 ? 'video' : 'audio';
//   pend = { f, v, url, type, name: f.name.slice(0, 160), ts: Date.now() };
//   const dur = Number.isFinite(v.duration) ? Math.round(v.duration) : 0;
//   if (!SEN.send({ t: 'media', media: { mode: 'live', type, name: pend.name, dur, q: 'auto' } })) dropPend();
// }
// function reannounce() {
//   const s = share; if (!s) return;
//   pend = { f: s.f, v: s.v, url: s.url, type: s.type, name: s.name, ts: Date.now(), reuse: s };
//   SEN.send({ t: 'media', media: { mode: 'live', type: s.type, name: s.name, dur: Number.isFinite(s.v.duration) ? Math.round(s.v.duration) : 0, q: 'auto' } });
// }
// function clearVid(ms) { const vd = vidEl(); if (vd && ms && vd.srcObject === ms) vd.srcObject = null; }
// function teardown(s, keepSrc) {
//   clearInterval(s.iv);
//   s.peers.forEach((p) => { clearTimeout(p.dt); try { p.pc.close(); } catch {} });
//   s.peers.clear();
//   clearVid(s.stream);
//   if (share === s) share = null;
//   if (!keepSrc) destroySrc(s);
//   updPanel();
// }
// function stopShare(notify) {
//   const s = share; if (!s) return;
//   if (notify) s.peers.forEach((p, id) => sig(id, { k: 'bye', mid: s.mid }));
//   teardown(s, false);
// }
// function bind(v) {
//   if (v.__b) return; v.__b = 1;
//   ['timeupdate', 'play', 'pause', 'ended', 'durationchange'].forEach((e) => v.addEventListener(e, updPanel));
// }
// async function startShare(media) {
//   const p = pend; pend = null; if (!p) return;
//   if (share) teardown(share, !!p.reuse);
//   const v = p.v;
//   let g = v.__g;
//   if (!g) {
//     try {
//       const AC = window.AudioContext || window.webkitAudioContext;
//       const ctx = new AC();
//       const node = ctx.createMediaElementSource(v);
//       const dest = ctx.createMediaStreamDestination();
//       node.connect(dest);
//       g = v.__g = { ctx, dest };
//     } catch { g = v.__g = { ctx: null, dest: null }; }
//   }
//   if (g.ctx) { try { await g.ctx.resume(); } catch {} }
//   if (!p.reuse) { try { await v.play(); } catch {} }
//   const cs = (v.captureStream || v.mozCaptureStream).call(v);
//   if (p.type === 'video' && !cs.getVideoTracks().length) {
//     await new Promise((r) => { cs.addEventListener('addtrack', () => r(), { once: true }); setTimeout(r, 3000); });
//   }
//   const tr = [...cs.getVideoTracks()];
//   if (g.dest) tr.push(...g.dest.stream.getAudioTracks()); else tr.push(...cs.getAudioTracks());
//   if (!tr.length) { destroySrc(p); SEN.toast(SEN.t('sh_badfile'), 6000); return; }
//   tr.forEach((t) => { if (t.kind === 'video') { try { t.contentHint = 'motion'; } catch {} } });
//   const stream = new MediaStream(tr);
//   const old = p.reuse;
//   const s = share = {
//     mid: media.id, v, f: p.f, url: p.url, type: p.type, name: p.name, stream, peers: new Map(), info: '',
//     q: old ? old.q : LS.get('sen-shq', 'auto'),
//     up: old ? old.up : (parseFloat(LS.get('sen-up', '0.77')) || 0.77),
//   };
//   s.iv = setInterval(() => tune(), 5000);
//   bind(v);
//   const vd = vidEl();
//   if (vd) { vd.srcObject = stream; vd.muted = false; quiet(); vd.play().catch(() => {}); }
//   getIce();
//   paint(); updPanel();
//   if (!old) SEN.toast(SEN.t('sh_ready'));
// }

// /* اتصال به هر بیننده */
// function closePeer(id, only) {
//   const s = share; if (!s) return;
//   const p = s.peers.get(id); if (!p || (only && only !== p)) return;
//   clearTimeout(p.dt);
//   try { p.pc.close(); } catch {}
//   s.peers.delete(id);
//   updPanel();
// }
// async function addPeer(id) {
//   const s = share; if (!s) return;
//   closePeer(id);
//   const l = await getIce(); if (share !== s) return;
//   const pc = new RTCPeerConnection({ iceServers: l, bundlePolicy: 'max-bundle' });
//   const p = { id, pc, sid: rnd(), q: [], local: null, qk: '', dt: 0 };
//   s.peers.set(id, p);
//   s.stream.getTracks().forEach((t) => pc.addTrack(t, s.stream));
//   pc.onicecandidate = (e) => { if (e.candidate) sig(id, { k: 'ice', mid: s.mid, sid: p.sid, c: e.candidate.toJSON() }); };
//   pc.onconnectionstatechange = () => {
//     if (s.peers.get(id) !== p) return;
//     const c = pc.connectionState;
//     if (c === 'connected') { clearTimeout(p.dt); setTimeout(() => tune(), 800); updPanel(); }
//     else if (c === 'failed' || c === 'closed') closePeer(id, p);
//     else if (c === 'disconnected') {
//       clearTimeout(p.dt);
//       p.dt = setTimeout(() => { if (s.peers.get(id) === p && pc.connectionState !== 'connected') closePeer(id, p); }, 10000);
//     }
//   };
//   try {
//     const o = await pc.createOffer();
//     await pc.setLocalDescription(o);
//     sig(id, { k: 'offer', mid: s.mid, sid: p.sid, d: { type: 'offer', sdp: pc.localDescription.sdp } });
//   } catch { closePeer(id, p); }
// }
// /* کیفیت خودکار بر پایه‌ی آپلود؛ شبکه‌ی محلی = کیفیت بالا */
// const HT = (k) => (k < 200 ? 240 : k < 450 ? 360 : k < 900 ? 480 : k < 2200 ? 720 : 1080);
// const QK = { low: 350, mid: 1200, high: 3500, max: 9000 };
// async function tune(force) {
//   const s = share; if (!s) return;
//   const ps = [...s.peers.values()];
//   for (const p of ps) { if (p.local === null && p.pc.connectionState === 'connected') p.local = await isLocal(p.pc); }
//   if (share !== s) return;
//   const rem = ps.filter((p) => p.local !== true).length || 1;
//   const budget = Math.max(150, s.up * 1000 * 0.8);
//   const srcH = s.v.videoHeight || 0;
//   const infos = [];
//   for (const p of ps) {
//     let k;
//     if (s.q !== 'auto') k = QK[s.q] || 1200;
//     else if (p.local) k = 10000;
//     else k = Math.max(120, Math.floor(budget / rem) - 64);
//     const h = HT(k), sc = srcH ? Math.max(1, +(srcH / h).toFixed(2)) : 1, fps = k < 900 ? 24 : 30;
//     infos.push(p.local ? 'LAN' : h + 'p');
//     const key = k + '|' + sc + '|' + fps;
//     if (!force && p.qk === key) continue;
//     p.qk = key;
//     for (const sd of p.pc.getSenders()) {
//       if (!sd.track) continue;
//       try {
//         const pr = sd.getParameters();
//         if (!pr.encodings || !pr.encodings.length) pr.encodings = [{}];
//         const e = pr.encodings[0];
//         if (sd.track.kind === 'video') { e.maxBitrate = k * 1000; e.scaleResolutionDownBy = sc; e.maxFramerate = fps; }
//         else e.maxBitrate = (p.local ? 128 : 64) * 1000;
//         await sd.setParameters(pr);
//       } catch {}
//     }
//   }
//   s.info = [...new Set(infos)].join(' / ');
//   updPanel();
// }

// /* ───────── بیننده ───────── */
// function wantLoop(v) {
//   if (view !== v || v.dead) return;
//   if (v.pc && v.pc.connectionState === 'connected') return;
//   if (v.tries >= 8) { showMsg('sh_off', 'sh_retry', () => { if (view === v) restartView(v); }); return; }
//   v.tries++;
//   if (!v.pc || ['failed', 'closed', 'disconnected'].includes(v.pc.connectionState)) sig(v.owner, { k: 'want', mid: v.mid });
//   v.wt = setTimeout(() => wantLoop(v), 7000);
// }
// function restartView(v) {
//   if (view !== v || v.dead) return;
//   clearTimeout(v.wt); clearTimeout(v.dt);
//   if (v.pc) { try { v.pc.close(); } catch {} v.pc = null; }
//   v.on = false; v.tries = 0;
//   showMsg('sh_conn');
//   v.wt = setTimeout(() => wantLoop(v), 800);
// }
// function startView(media) {
//   detachView();
//   const v = view = { mid: media.id, owner: media.owner, tries: 0, q: [], pc: null, ms: null, on: false, dead: false, sid: '' };
//   getIce();
//   showMsg('sh_conn');
//   wantLoop(v);
// }
// function detachView() {
//   const v = view; if (!v) return;
//   view = null;
//   clearTimeout(v.wt); clearTimeout(v.dt); clearInterval(v.wd);
//   if (v.pc) { try { v.pc.close(); } catch {} }
//   if (!v.dead) sig(v.owner, { k: 'leave', mid: v.mid });
//   clearVid(v.ms);
//   hideMsg();
// }
// function attach(v, ms) {
//   const vd = vidEl(); if (!vd || view !== v) return;
//   v.ms = ms; v.on = true;
//   if (vd.srcObject !== ms) vd.srcObject = ms;
//   vd.muted = false;
//   const go = () => {
//     quiet();
//     const pr = vd.play();
//     if (pr && pr.then) pr.then(() => { if (view === v) hideMsg(); }).catch(() => {
//       if (view === v) showMsg('sh_tapmsg', 'sh_tap', () => { quiet(); vd.play().then(hideMsg).catch(() => {}); });
//     });
//   };
//   go();
//   if (!v.wd) {
//     let n = 0;
//     v.wd = setInterval(() => {
//       if (view !== v || ++n > 8) { clearInterval(v.wd); return; }
//       if (vd.paused && !gest()) go();
//     }, 2000);
//   }
// }
// function onOffer(from, d) {
//   const v = view;
//   if (!v || v.dead || d.mid !== v.mid || from !== v.owner) return;
//   clearTimeout(v.wt); clearTimeout(v.dt);
//   if (v.pc) { try { v.pc.close(); } catch {} }
//   v.sid = d.sid; v.q = []; v.ms = null;
//   const pc = new RTCPeerConnection({ iceServers: iceNow(), bundlePolicy: 'max-bundle' });
//   v.pc = pc;
//   pc.onicecandidate = (e) => { if (e.candidate) sig(from, { k: 'ice', mid: v.mid, sid: d.sid, c: e.candidate.toJSON() }); };
//   pc.ontrack = (e) => {
//     let ms = e.streams && e.streams[0];
//     if (!ms) { v.ms2 = v.ms2 || new MediaStream(); v.ms2.addTrack(e.track); ms = v.ms2; }
//     attach(v, ms);
//   };
//   pc.onconnectionstatechange = () => {
//     if (view !== v || v.pc !== pc) return;
//     const c = pc.connectionState;
//     if (c === 'connected') { clearTimeout(v.dt); v.tries = 0; }
//     else if (c === 'failed' || c === 'closed') restartView(v);
//     else if (c === 'disconnected') {
//       clearTimeout(v.dt);
//       v.dt = setTimeout(() => { if (view === v && v.pc === pc && pc.connectionState !== 'connected') restartView(v); }, 8000);
//     }
//   };
//   pc.setRemoteDescription(d.d)
//     .then(() => { const q = v.q; v.q = []; q.forEach((c) => pc.addIceCandidate(c).catch(() => {})); return pc.createAnswer(); })
//     .then((a) => pc.setLocalDescription(a))
//     .then(() => sig(from, { k: 'answer', mid: v.mid, sid: d.sid, d: { type: 'answer', sdp: pc.localDescription.sdp } }))
//     .catch(() => {});
// }

// /* ───────── پیام‌های سیگنال ───────── */
// SEN.on('ws:sig', (m) => {
//   const d = m.data; if (!d || typeof d !== 'object') return;
//   switch (d.k) {
//     case 'want': if (share && d.mid === share.mid) addPeer(m.from); break;
//     case 'leave': if (share && d.mid === share.mid) closePeer(m.from); break;
//     case 'answer': {
//       if (!share || d.mid !== share.mid) break;
//       const p = share.peers.get(m.from);
//       if (p && p.sid === d.sid && p.pc.signalingState === 'have-local-offer') {
//         p.pc.setRemoteDescription(d.d).then(() => { const q = p.q; p.q = []; q.forEach((c) => p.pc.addIceCandidate(c).catch(() => {})); }).catch(() => {});
//       }
//       break;
//     }
//     case 'offer': onOffer(m.from, d); break;
//     case 'ice': {
//       if (!d.c) break;
//       if (share && d.mid === share.mid) {
//         const p = share.peers.get(m.from);
//         if (p && p.sid === d.sid) { if (p.pc.remoteDescription) p.pc.addIceCandidate(d.c).catch(() => {}); else p.q.push(d.c); }
//       } else if (view && !view.dead && d.mid === view.mid && m.from === view.owner && d.sid === view.sid) {
//         if (view.pc && view.pc.remoteDescription) view.pc.addIceCandidate(d.c).catch(() => {}); else view.q.push(d.c);
//       }
//       break;
//     }
//     case 'bye': {
//       const v = view;
//       if (v && !v.dead && d.mid === v.mid && m.from === v.owner) {
//         v.dead = true;
//         clearTimeout(v.wt); clearTimeout(v.dt); clearInterval(v.wd);
//         if (v.pc) { try { v.pc.close(); } catch {} }
//         clearVid(v.ms); v.on = false;
//         showMsg('sh_stopped');
//       }
//       break;
//     }
//   }
// });

// /* ───────── تغییر منبع در اتاق ───────── */
// function onMedia(media) {
//   if (!media || media.mode !== 'live') {
//     if (share) stopShare(false);
//     detachView();
//     return;
//   }
//   if (share && share.mid === media.id) return;
//   if (view && view.mid === media.id) return;
//   if (pend && media.owner === me() && media.name === pend.name && Date.now() - pend.ts < 600000) { startShare(media); return; }
//   if (share) stopShare(false);
//   if (media.owner === me()) return;
//   if (!media.owner) return;
//   startView(media);
// }
// /* این‌ها باید پیش از پخش‌کننده‌ی اصلی اجرا شوند تا تصویر زنده درست جابه‌جا شود */
// const first = (t, f) => { (SEN.ev[t] = SEN.ev[t] || []).unshift(f); };
// first('ws:media', (m) => onMedia(m.media));
// first('ws:state', (m) => onMedia(m.media));
// first('ws:init', (m, re) => { onMedia(m.media); if (re && share) reannounce(); });
// SEN.on('ws:play', () => { if (share) { try { share.v.play().catch(() => {}); } catch {} } });
// SEN.on('ws:pause', () => { if (share) { try { share.v.pause(); } catch {} } });
// SEN.on('ws:log', () => {
//   const ids = new Set((st.members || []).map((x) => x.id));
//   if (share) [...share.peers.keys()].forEach((id) => { if (!ids.has(id)) closePeer(id); });
//   if (view && !view.dead && view.owner && !ids.has(view.owner)) showMsg('sh_off', 'sh_retry', () => { if (view) restartView(view); });
// });
// SEN.on('room:leave', () => { if (share) teardown(share, false); detachView(); dropPend(); });
// SEN.on('lang', () => { if (share) { paint(); updPanel(); } });

// /* دکمه‌ی توقف/پخش روی خودِ تصویر: برای فرستنده منبع را کنترل می‌کند، برای بیننده به بقیه خبر می‌دهد */
// const mineOrTheirs = (vd) => {
//   if (!vd || vd.id !== 'vid') return null;
//   if (share && vd.srcObject === share.stream) return 'mine';
//   if (view && view.on && vd.srcObject === view.ms) return 'theirs';
//   return null;
// };
// document.addEventListener('pause', (e) => {
//   const vd = e.target, w = mineOrTheirs(vd); if (!w || Date.now() < quietUntil) return;
//   if (gest()) { if (w === 'mine') { try { share.v.pause(); } catch {} } else SEN.send({ t: 'pause', pos: 0 }); }
//   else setTimeout(() => { if (vd.paused && vd.srcObject && (w === 'theirs' || (share && !share.v.paused))) { quiet(); vd.play().catch(() => {}); } }, 80);
// }, true);
// document.addEventListener('play', (e) => {
//   const vd = e.target, w = mineOrTheirs(vd); if (!w || Date.now() < quietUntil || !gest()) return;
//   if (w === 'mine') { try { share.v.play().catch(() => {}); } catch {} } else SEN.send({ t: 'play', pos: 0 });
// }, true);

// /* ───────── ثبت دکمه در فهرست منبع‌ها ───────── */
// const entry = { id: 'share', icon: '🎬', t: H('sh_src_t'), d: H('sh_src_d'), run: () => pick() };
// let rt = 0;
// const reg = () => {
//   if (Array.isArray(SEN.sources)) { if (!SEN.sources.some((s) => s && s.id === 'share')) SEN.sources.push(entry); }
//   else if (rt++ < 100) setTimeout(reg, 200);
// };
// reg();
// SEN.on('room:enter', reg);
// SEN.on('ws:init', reg);
// })();
