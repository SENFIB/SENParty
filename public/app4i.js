(() => {
'use strict';
const SEN = window.SEN;
if (!SEN || SEN.share) return;
SEN.share = { v: 2, start: (f) => { if (!st.ws || st.ws.readyState !== 1) return; if (!window.RTCPeerConnection || !(HTMLMediaElement.prototype.captureStream || HTMLMediaElement.prototype.mozCaptureStream)) { SEN.toast(SEN.t('sh_nosupport'), 6000); return; } prepare(f); } };
const $ = SEN.$, st = SEN.st, LS = SEN.LS;
const SA = window.senApp || null;
/* ───────── متن‌ها ───────── */
const TX = {
  fa: {
    sh_src_t: 'پخش فیلم از دستگاه من',
    sh_src_d: 'فیلم روی دستگاه تو می‌ماند و بقیه بدون دانلود تماشا می‌کنند',
    sh_q: 'کیفیت', sh_qa: 'خودکار', sh_ql: 'کم', sh_qm: 'متوسط', sh_qh: 'بالا', sh_qx: 'حداکثر',
    sh_up: 'آپلود تو (Mbps)', sh_stop: 'توقف',
    sh_lsync: 'همگام‌سازی', sh_lq: 'کیفیت', sh_lstop: 'توقف',
    sh_resync: 'در حال اتصال دوباره...',
    sh_viewers: '{n} بیننده',
    sh_nosupport: 'این مرورگر نمی‌تواند فیلم را برای دیگران پخش کند. از Chrome، Edge یا برنامه‌ی ویندوز استفاده کن. آیفون فقط می‌تواند تماشا کند.',
    sh_badfile: 'این فایل در این دستگاه باز نشد؛ فرمت یا کدک آن پشتیبانی نمی‌شود.',
    sh_ready: 'پخش آماده است؛ بقیه به‌زودی وصل می‌شوند',
    sh_conn: 'در حال اتصال به پخش...',
    sh_off: 'فرستنده در دسترس نیست یا اتصال برقرار نشد',
    sh_retry: 'تلاش دوباره',
    sh_tap: '▶ تماشا',
    sh_tapmsg: 'برای شروع تماشا و پخش صدا بزن',
    sh_stopped: 'فرستنده پخش را متوقف کرد',
    sh_d_nopath: 'مسیر فایل این فیلم شناخته نشد؛ دوبله‌های داخل فیلم به بقیه نمی‌رسد. فیلم را دوباره با «پخش فیلم از دستگاه من» انتخاب کن.',
    sh_d_probe: 'خواندن صداهای داخل فیلم ممکن نشد ({e}). فقط صدای اصلی پخش می‌شود.',
    sh_d_open: 'باز کردن دوبله با ffmpeg ناموفق بود ({e})',
    sh_d_nt: 'دوبله به دستگاه تو نرسید (مسیر صدا ساخته نشد). «صدای اصلی فیلم» را انتخاب کن و دوباره امتحان کن.',
    sh_d_np: 'مسیر دوبله وصل شد ولی هنوز صدایی نرسیده است؛ فرستنده در حال آماده‌سازی است یا اینترنتش ضعیف است.',
    sh_d_tr: 'ساخت مسیر دوبله برای یکی از بیننده‌ها ممکن نشد.',
  },
  en: {
    sh_src_t: 'Play a movie from my device',
    sh_src_d: 'The movie stays on your device; others watch without downloading',
    sh_q: 'Quality', sh_qa: 'Auto', sh_ql: 'Low', sh_qm: 'Medium', sh_qh: 'High', sh_qx: 'Max',
    sh_up: 'Your upload (Mbps)', sh_stop: 'Stop',
    sh_lsync: 'Sync', sh_lq: 'Quality', sh_lstop: 'Stop',
    sh_resync: 'Reconnecting...',
    sh_viewers: '{n} watching',
    sh_nosupport: 'This browser cannot stream a movie to others. Use Chrome, Edge or the Windows app. iPhone can only watch.',
    sh_badfile: 'This file could not be opened on this device; its format or codec is not supported.',
    sh_ready: 'Streaming is ready; others will connect shortly',
    sh_conn: 'Connecting to the stream...',
    sh_off: 'The sender is unavailable or the connection failed',
    sh_retry: 'Try again',
    sh_tap: '▶ Watch',
    sh_tapmsg: 'Tap to start watching with sound',
    sh_stopped: 'The sender stopped the stream',
    sh_d_nopath: 'The path of this movie file is unknown; the dubs inside the movie will not reach the others. Pick the movie again with "Play a movie from my device".',
    sh_d_probe: 'Could not read the audio tracks inside the movie ({e}). Only the original audio will play.',
    sh_d_open: 'Opening the dub with ffmpeg failed ({e})',
    sh_d_nt: 'The dub did not reach your device (the audio track was not created). Choose "Original audio" and try again.',
    sh_d_np: 'The dub track is connected but no sound has arrived yet; the sender is preparing it or has a weak connection.',
    sh_d_tr: 'Could not create the dub track for one of the viewers.',
  },
  ar: {
    sh_src_t: 'تشغيل فيلم من جهازي',
    sh_src_d: 'يبقى الفيلم على جهازك ويشاهده الآخرون دون تنزيل',
    sh_q: 'الجودة', sh_qa: 'تلقائي', sh_ql: 'منخفضة', sh_qm: 'متوسطة', sh_qh: 'عالية', sh_qx: 'الأقصى',
    sh_up: 'سرعة الرفع (Mbps)', sh_stop: 'إيقاف',
    sh_lsync: 'مزامنة', sh_lq: 'الجودة', sh_lstop: 'إيقاف',
    sh_resync: 'جارٍ إعادة الاتصال...',
    sh_viewers: '{n} يشاهدون',
    sh_nosupport: 'هذا المتصفح لا يستطيع بث الفيلم للآخرين. استخدم Chrome أو Edge أو تطبيق ويندوز. الآيفون يمكنه المشاهدة فقط.',
    sh_badfile: 'تعذر فتح هذا الملف على هذا الجهاز؛ الصيغة أو الترميز غير مدعوم.',
    sh_ready: 'البث جاهز؛ سيتصل الآخرون قريباً',
    sh_conn: 'جارٍ الاتصال بالبث...',
    sh_off: 'المرسل غير متاح أو فشل الاتصال',
    sh_retry: 'حاول مرة أخرى',
    sh_tap: '▶ مشاهدة',
    sh_tapmsg: 'اضغط لبدء المشاهدة مع الصوت',
    sh_stopped: 'أوقف المرسل البث',
    sh_d_nopath: 'مسار ملف هذا الفيلم غير معروف؛ لن تصل الدبلجات داخل الفيلم إلى الآخرين. اختر الفيلم من جديد عبر «تشغيل فيلم من جهازي».',
    sh_d_probe: 'تعذرت قراءة المسارات الصوتية داخل الفيلم ({e}). سيُشغَّل الصوت الأصلي فقط.',
    sh_d_open: 'فشل فتح الدبلجة بواسطة ffmpeg ({e})',
    sh_d_nt: 'لم تصل الدبلجة إلى جهازك (لم يُنشأ مسار الصوت). اختر «الصوت الأصلي» وحاول مرة أخرى.',
    sh_d_np: 'مسار الدبلجة متصل لكن لم يصل أي صوت بعد؛ المرسل يجهّزه أو اتصاله ضعيف.',
    sh_d_tr: 'تعذر إنشاء مسار الدبلجة لأحد المشاهدين.',
  },
};
SEN.addI18n(TX);
{
  const al = {};
  for (const l in TX) { al[l] = {}; ['sh_src_t', 'sh_src_d'].forEach((k) => { al[l][TX[l][k]] = TX[l][k]; }); }
  SEN.addI18n(al);
}
const H = (k) => { const f = function () { return SEN.t(k); }; f.toString = f; f.valueOf = f; return f; };
/* ───────── ظاهر ───────── */
{
  const s = document.createElement('style');
  s.textContent =
    '#senLv{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;pointer-events:none}' +
    '#senLv[hidden]{display:none}' +
    '#senLv .lv-b{background:rgba(0,0,0,.62);color:#fff;padding:12px 18px;border-radius:14px;text-align:center;max-width:80%}' +
    '#senLv .lv-go{pointer-events:auto;margin-top:10px;border:0;border-radius:10px;padding:8px 16px;background:linear-gradient(135deg,#f3d37a,#c9a24a);color:#1b1405;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}' +
    '#senLv .lv-go[hidden]{display:none}';
  document.head.appendChild(s);
}
/* ───────── ابزارها ───────── */
const vidEl = () => $('#vid');
const sig = (to, data) => SEN.send({ t: 'sig', to, data });
const rnd = () => Math.random().toString(36).slice(2, 10);
const me = () => st.me && st.me.id;
let iceCache = null;
async function getIce() {
  if (iceCache && Date.now() - iceCache.t < 300000) return iceCache.l;
  let l = null;
  try { const r = await SEN.api('ice'); l = r && r.iceServers; } catch {}
  if (!l || !l.length) l = [{ urls: 'stun:stun.l.google.com:19302' }];
  iceCache = { t: Date.now(), l };
  return l;
}
const iceNow = () => (iceCache && iceCache.l) || [{ urls: 'stun:stun.l.google.com:19302' }];
let lastG = 0, quietUntil = 0;
['pointerdown', 'touchstart', 'keydown', 'mousedown'].forEach((e) => window.addEventListener(e, () => { lastG = Date.now(); }, true));
const gest = () => Date.now() - lastG < 1500;
const quiet = () => { quietUntil = Date.now() + 500; };
async function isLocal(pc) {
  try {
    const rs = await pc.getStats(); const m = {};
    rs.forEach((r) => { m[r.id] = r; });
    let pair = null;
    rs.forEach((r) => { if (r.type === 'transport' && r.selectedCandidatePairId) pair = m[r.selectedCandidatePairId]; });
    if (!pair) rs.forEach((r) => { if (r.type === 'candidate-pair' && (r.selected || (r.nominated && r.state === 'succeeded'))) pair = r; });
    if (!pair) return false;
    const a = m[pair.localCandidateId], b = m[pair.remoteCandidateId];
    return !!(a && b && a.candidateType === 'host' && b.candidateType === 'host');
  } catch { return false; }
}
/* ───────── پیام روی تصویر (برای بیننده) ───────── */
function ov() {
  let e = $('#senLv'); if (e) return e;
  const w = $('#stageWrap'); if (!w) return null;
  e = document.createElement('div'); e.id = 'senLv'; e.hidden = true;
  e.innerHTML = '<div class="lv-b"><div class="lv-t"></div><button type="button" class="lv-go" hidden></button></div>';
  w.appendChild(e);
  e.querySelector('.lv-go').onclick = () => { if (e._go) e._go(); };
  return e;
}
function showMsg(k, bk, go) {
  const e = ov(); if (!e) return;
  e.querySelector('.lv-t').textContent = SEN.t(k);
  const b = e.querySelector('.lv-go');
  b.hidden = !bk; if (bk) b.textContent = SEN.t(bk);
  e._go = go || null; e.hidden = false;
}
function hideMsg() { const e = $('#senLv'); if (e) e.hidden = true; }
/* ───────── فرستنده ───────── */
let share = null, pend = null, view = null;
function pick() {
  if (!st.ws || st.ws.readyState !== 1) return;
  if (!window.RTCPeerConnection || !(HTMLMediaElement.prototype.captureStream || HTMLMediaElement.prototype.mozCaptureStream)) {
    SEN.toast(SEN.t('sh_nosupport'), 6000); return;
  }
  const lb = document.createElement('label'); lb.style.display = 'none';
  const inp = document.createElement('input'); inp.type = 'file';
  inp.accept = 'video/*,audio/*,.mkv,.mp4,.m4v,.webm,.mov,.avi,.mp3,.m4a,.flac,.ogg,.wav';
  lb.appendChild(inp); document.body.appendChild(lb);
  inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; lb.remove(); if (f) prepare(f); });
  inp.addEventListener('cancel', () => lb.remove());
  lb.click();
}
function destroySrc(o) {
  if (!o || !o.v) return;
  try { o.v.pause(); } catch {}
  try { o.v.removeAttribute('src'); o.v.load(); } catch {}
  try { o.v.remove(); } catch {}
  try { URL.revokeObjectURL(o.url); } catch {}
  const g = o.v.__g; if (g && g.ctx) { try { g.ctx.close(); } catch {} }
}
function dropPend() { if (pend && !pend.reuse) destroySrc(pend); pend = null; }
/* لیست صداهای داخل فیلم (فقط وقتی فرستنده برنامهٔ ویندوز دارد) */
async function probeDubs(f) {
  const none = { path: '', list: [] };
  try {
    if (!SA || !SA.dubOk || !SA.dubOk()) return none;
    let p = '';
    try { p = f.path || ''; } catch {}
    if (!p && SA.path) { try { p = SA.path(f) || ''; } catch {} }
    if (!p) return { path: '', list: [], err: 'nopath' };
    const r = await Promise.race([SA.dubProbe({ path: p }), new Promise((x) => setTimeout(() => x(null), 8000))]);
    if (!r) return { path: p, list: [], err: 'timeout' };
    if (!r.ok) return { path: p, list: [], err: r.err || 'x' };
    if (!r.streams || !r.streams.length) return { path: p, list: [] };
    return { path: p, list: r.streams.slice(0, 6) };
  } catch { return { path: '', list: [], err: 'x' }; }
}
async function prepare(f) {
  dropPend();
  const pp = probeDubs(f);
  const v = document.createElement('video');
  v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
  v.style.cssText = 'position:fixed;right:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';
  const url = URL.createObjectURL(f); v.src = url;
  document.body.appendChild(v);
  const ok = await new Promise((r) => { v.onloadedmetadata = () => r(true); v.onerror = () => r(false); setTimeout(() => r(false), 15000); });
  if (!ok) { destroySrc({ v, url }); SEN.toast(SEN.t('sh_badfile'), 6000); return; }
  const dd = await pp;
  if (dd.err === 'nopath') SEN.toast(SEN.t('sh_d_nopath'), 9000);
  else if (dd.err) SEN.toast(SEN.t('sh_d_probe', { e: dd.err }), 9000);
  const type = v.videoWidth > 0 ? 'video' : 'audio';
  pend = { f, v, url, type, name: f.name.slice(0, 160), ts: Date.now(), path: dd.path, dubs: dd.list };
  const dur = Number.isFinite(v.duration) ? Math.round(v.duration) : 0;
  if (!SEN.send({ t: 'media', media: { mode: 'live', type, name: pend.name, dur, q: 'auto' } })) dropPend();
}
function reannounce() {
  const s = share; if (!s) return;
  pend = { f: s.f, v: s.v, url: s.url, type: s.type, name: s.name, ts: Date.now(), reuse: s, path: s.path, dubs: s.dubs };
  SEN.send({ t: 'media', media: { mode: 'live', type: s.type, name: s.name, dur: Number.isFinite(s.v.duration) ? Math.round(s.v.duration) : 0, q: 'auto' } });
}
function clearVid(ms) { const vd = vidEl(); if (vd && ms && vd.srcObject === ms) vd.srcObject = null; }
function teardown(s, keepSrc) {
  clearInterval(s.iv); clearInterval(s.iv2); clearInterval(s.iv3);
  (s.dubs || []).forEach((d) => dubStop(d));
  s.peers.forEach((p) => { clearTimeout(p.dt); try { p.pc.close(); } catch {} });
  s.peers.clear();
  clearVid(s.stream);
  if (share === s) share = null;
  if (!keepSrc) destroySrc(s);
}
function stopShare(notify) {
  const s = share; if (!s) return;
  if (notify) s.peers.forEach((p, id) => sig(id, { k: 'bye', mid: s.mid }));
  teardown(s, false);
}
/* وضعیت پخش را فرستنده برای همه می‌فرستد تا نوار زمان همه درست باشد */
function pushSt(one) {
  const s = share; if (!s) return;
  const v = s.v;
  const msg = JSON.stringify({
    k: 'st', paused: !!v.paused,
    t: +(v.currentTime || 0).toFixed(2),
    d: Number.isFinite(v.duration) ? +v.duration.toFixed(2) : 0,
  });
  const f = (p) => { if (p.dc && p.dc.readyState === 'open') { try { p.dc.send(msg); } catch {} } };
  if (one) f(one); else s.peers.forEach(f);
}
/* دستور هر کسی (پخش، توقف، جلو/عقب) روی فایل فرستنده اجرا می‌شود */
function doCtl(m) {
  const s = share; if (!s || !m) return;
  const v = s.v;
  try {
    if (m.a === 'play') v.play().catch(() => {});
    else if (m.a === 'pause') v.pause();
    else if (m.a === 'seek') {
      let t = Number(m.pos); if (!Number.isFinite(t)) return;
      t = Math.max(0, t);
      if (Number.isFinite(v.duration)) t = Math.min(t, Math.max(0, v.duration - 0.3));
      v.currentTime = t;
    }
  } catch {}
}
/* ───────── دوبلهٔ داخل فیلم برای بیننده‌ها (فقط وقتی فرستنده برنامهٔ ویندوز دارد) ───────── */
function dubNeed(s, d) { let n = 0; s.peers.forEach((p) => { if (p.dub === d.i) n++; }); return n; }
function dubStop(d) {
  const a = d.a; d.a = null;
  if (a) { try { a.pause(); a.removeAttribute('src'); a.load(); } catch {} }
  if (d.node) { try { d.node.disconnect(); } catch {} d.node = null; }
}
function dubGo(s, d) {
  const v = s.v, a = d.a; if (!a) return;
  const run = !v.paused && !v.seeking && !v.ended;
  const t = Math.max(0, (v.currentTime || 0) + (run ? d.lat : 0));
  d.t0 = t; d.rs = Date.now(); d.run0 = run; d.lm = 0;
  a.src = d.base + '?t=' + t.toFixed(2) + '&n=' + (++d.n);
  if (run) a.play().catch(() => {});
}
function dubFail(s, d, e) {
  d.fails = (d.fails || 0) + 1;
  d.next = Date.now() + 4000;
  SEN.toast(SEN.t('sh_d_open', { e: String(e || 'x') }), 7000);
}
function dubOpen(s, d) {
  if (!SA || !SA.dubOpen || d.opening || d.a) return;
  if ((d.fails || 0) >= 3 || Date.now() < (d.next || 0)) return;
  d.opening = 1;
  SA.dubOpen({ path: s.path }, d.i).then((r) => {
    d.opening = 0;
    if (share !== s || d.a || !dubNeed(s, d)) return;
    if (!r || !r.ok) { dubFail(s, d, r && r.err); return; }
    d.base = r.url;
    const a = new Audio(); a.crossOrigin = 'anonymous'; a.preload = 'auto';
    d.a = a;
    try { d.node = s.g.ctx.createMediaElementSource(a); d.node.connect(d.dest); } catch {}
    a.addEventListener('playing', () => {
      if (d.a !== a || !d.run0 || d.lm) return;
      d.lm = 1;
      const l = (Date.now() - d.rs) / 1000;
      d.lat = Math.min(2.5, Math.max(0.15, d.lat * 0.4 + l * 0.6));
    });
    a.addEventListener('error', () => {
      if (d.a !== a) return;
      dubStop(d);
      dubFail(s, d, 'audio');
    });
    dubGo(s, d);
  }).catch(() => { d.opening = 0; dubFail(s, d, 'x'); });
}
function dubSync(s) {
  if (!s || !s.dubs) return;
  s.dubs.forEach((d) => {
    const n = dubNeed(s, d);
    if (n && !d.a) dubOpen(s, d);
    else if (!n && d.a) dubStop(d);
  });
}
function dubTickS(s) {
  const v = s.v;
  const run = !v.paused && !v.seeking && !v.ended;
  dubSync(s);
  s.dubs.forEach((d) => {
    const a = d.a; if (!a) return;
    if (!run) { if (!a.paused) a.pause(); return; }
    if (a.paused && a.readyState >= 2) a.play().catch(() => {});
    const since = Date.now() - d.rs;
    const diff = (v.currentTime || 0) - (d.t0 + a.currentTime);
    if ((a.currentTime > 0.3 || since > 6000) && since > 2500 && Math.abs(diff) > 0.4) { dubGo(s, d); return; }
    a.playbackRate = 1 + ((a.currentTime > 0.3 && Math.abs(diff) > 0.06) ? Math.max(-0.06, Math.min(0.06, diff * 0.4)) : 0);
  });
}
function sendDubs(s, p) {
  if (!s.dubs.length || !p.dc || p.dc.readyState !== 'open') return;
  try {
    p.dc.send(JSON.stringify({
      k: 'dubs', main: s.stream.id,
      list: s.dubs.map((d) => ({ i: d.i, codec: d.codec, lang: d.lang, ch: d.ch, title: d.title, sid: d.dest.stream.id })),
    }));
  } catch {}
}
/* فعال یا غیرفعال بودن مسیر هر دوبله برای یک بیننده */
function encDubs(s, p) {
  s.dubs.forEach(async (d) => {
    const sd = p.dsd && p.dsd[d.i]; if (!sd) return;
    try {
      const pr = sd.getParameters();
      if (!pr.encodings || !pr.encodings.length) return;
      const on = d.i === p.dub;
      if (pr.encodings[0].active !== on) {
        pr.encodings[0].active = on;
        if (on) pr.encodings[0].maxBitrate = 56000;
        await sd.setParameters(pr);
      }
    } catch {}
  });
}
function setPeerDub(s, p, i) {
  i = Number.isInteger(i) ? i : -1;
  if (!s.dubs.some((d) => d.i === i)) i = -1;
  p.dub = i;
  if (i >= 0) { const d = s.dubs.find((x) => x.i === i); if (d) { d.fails = 0; d.next = 0; } }
  encDubs(s, p);
  dubSync(s);
  setTimeout(() => tune(), 400);
}
function bind(v) {
  if (v.__b) return; v.__b = 1;
  ['play', 'pause', 'seeked', 'durationchange', 'ended'].forEach((e) => v.addEventListener(e, () => pushSt()));
  v.addEventListener('seeked', () => {
    const s = share; if (!s || s.v !== v) return;
    s.dubs.forEach((d) => { if (d.a) dubGo(s, d); });
  });
}
async function startShare(media) {
  const p = pend; pend = null; if (!p) return;
  if (share) teardown(share, !!p.reuse);
  const v = p.v;
  let g = v.__g;
  if (!g) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const node = ctx.createMediaElementSource(v);
      const dest = ctx.createMediaStreamDestination();
      node.connect(dest);
      g = v.__g = { ctx, dest };
    } catch { g = v.__g = { ctx: null, dest: null }; }
  }
  if (g.ctx) { try { await g.ctx.resume(); } catch {} }
  if (!p.reuse) { try { await v.play(); } catch {} }
  const cs = (v.captureStream || v.mozCaptureStream).call(v);
  if (p.type === 'video' && !cs.getVideoTracks().length) {
    await new Promise((r) => { cs.addEventListener('addtrack', () => r(), { once: true }); setTimeout(r, 3000); });
  }
  const tr = [...cs.getVideoTracks()];
  if (g.dest) tr.push(...g.dest.stream.getAudioTracks()); else tr.push(...cs.getAudioTracks());
  if (!tr.length) { destroySrc(p); SEN.toast(SEN.t('sh_badfile'), 6000); return; }
  tr.forEach((t) => { if (t.kind === 'video') { try { t.contentHint = 'motion'; } catch {} } });
  const stream = new MediaStream(tr);
  const old = p.reuse;
  /* صداهای داخل فیلم: برای هر کدام یک مسیر صدای ساکت از قبل ساخته می‌شود و فقط وقتی کسی انتخابش کند فعال می‌شود */
  const dl = [];
  if (g.ctx && p.path && p.type === 'video' && p.dubs && p.dubs.length) {
    g.dn = g.dn || {};
    p.dubs.forEach((d) => {
      try {
        if (!g.dn[d.i]) g.dn[d.i] = g.ctx.createMediaStreamDestination();
        dl.push({ i: d.i, codec: d.codec || '', lang: d.lang || '', ch: d.ch || '', title: d.title || '', dest: g.dn[d.i], a: null, node: null, base: '', t0: 0, n: 0, rs: 0, lat: 0.7, run0: false, lm: 0, opening: 0, fails: 0, next: 0 });
      } catch {}
    });
  }
  const s = share = {
    mid: media.id, v, f: p.f, url: p.url, type: p.type, name: p.name, stream, peers: new Map(), info: '',
    path: p.path || '', dubs: dl, g,
    q: old ? old.q : LS.get('sen-shq', 'auto'),
    up: old ? old.up : (parseFloat(LS.get('sen-up', '0.77')) || 0.77),
  };
  s.iv = setInterval(() => tune(), 5000);
  s.iv2 = setInterval(() => pushSt(), 1000);
  s.iv3 = setInterval(() => dubTickS(s), 250);
  bind(v);
  const vd = vidEl();
  if (vd) { vd.srcObject = stream; vd.muted = false; quiet(); vd.play().catch(() => {}); }
  getIce();
  if (!old) SEN.toast(SEN.t('sh_ready'));
}
/* اتصال به هر بیننده */
function closePeer(id, only) {
  const s = share; if (!s) return;
  const p = s.peers.get(id); if (!p || (only && only !== p)) return;
  clearTimeout(p.dt);
  try { p.pc.close(); } catch {}
  s.peers.delete(id);
  dubSync(s);
}
async function addPeer(id) {
  const s = share; if (!s) return;
  closePeer(id);
  const l = await getIce(); if (share !== s) return;
  const pc = new RTCPeerConnection({ iceServers: l, bundlePolicy: 'max-bundle' });
  const p = { id, pc, sid: rnd(), q: [], local: null, qk: '', dt: 0, dc: null, dub: -1, dsd: {} };
  s.peers.set(id, p);
  try {
    const dc = pc.createDataChannel('c');
    p.dc = dc;
    dc.onopen = () => { pushSt(p); sendDubs(s, p); };
    dc.onmessage = (ev) => {
      if (share !== s) return;
      try {
        const m = JSON.parse(ev.data);
        if (!m) return;
        if (m.k === 'ctl') doCtl(m);
        else if (m.k === 'dub') setPeerDub(s, p, m.i);
      } catch {}
    };
  } catch {}
  s.stream.getTracks().forEach((t) => pc.addTrack(t, s.stream));
  s.dubs.forEach((d) => {
    const tk = d.dest.stream.getAudioTracks()[0];
    if (!tk) return;
    let x = null;
    try { x = pc.addTransceiver(tk, { direction: 'sendonly', streams: [d.dest.stream], sendEncodings: [{ active: false, maxBitrate: 56000 }] }); } catch {}
    if (!x) { try { x = pc.addTransceiver(tk, { direction: 'sendonly', streams: [d.dest.stream] }); } catch {} }
    if (x) p.dsd[d.i] = x.sender;
    else if (!s.warnTr) { s.warnTr = 1; SEN.toast(SEN.t('sh_d_tr'), 6000); }
  });
  pc.onicecandidate = (e) => { if (e.candidate) sig(id, { k: 'ice', mid: s.mid, sid: p.sid, c: e.candidate.toJSON() }); };
  pc.onconnectionstatechange = () => {
    if (s.peers.get(id) !== p) return;
    const c = pc.connectionState;
    if (c === 'connected') { clearTimeout(p.dt); encDubs(s, p); setTimeout(() => tune(), 800); }
    else if (c === 'failed' || c === 'closed') closePeer(id, p);
    else if (c === 'disconnected') {
      clearTimeout(p.dt);
      p.dt = setTimeout(() => { if (s.peers.get(id) === p && pc.connectionState !== 'connected') closePeer(id, p); }, 10000);
    }
  };
  try {
    const o = await pc.createOffer();
    await pc.setLocalDescription(o);
    sig(id, { k: 'offer', mid: s.mid, sid: p.sid, main: s.stream.id, d: { type: 'offer', sdp: pc.localDescription.sdp } });
  } catch { closePeer(id, p); }
}
/* کیفیت خودکار بر پایه‌ی آپلود؛ شبکه‌ی محلی = کیفیت بالا */
const HT = (k) => (k < 200 ? 240 : k < 450 ? 360 : k < 900 ? 480 : k < 2200 ? 720 : 1080);
const QK = { low: 350, mid: 1200, high: 3500, max: 9000 };
async function tune(force) {
  const s = share; if (!s) return;
  const ps = [...s.peers.values()];
  for (const p of ps) { if (p.local === null && p.pc.connectionState === 'connected') p.local = await isLocal(p.pc); }
  if (share !== s) return;
  const rem = ps.filter((p) => p.local !== true).length || 1;
  const budget = Math.max(150, s.up * 1000 * 0.8);
  const srcH = s.v.videoHeight || 0;
  const infos = [];
  for (const p of ps) {
    let k;
    const dubCost = p.dub >= 0 ? 60 : 0;
    if (s.q !== 'auto') k = QK[s.q] || 1200;
    else if (p.local) k = 10000;
    else k = Math.max(120, Math.floor(budget / rem) - 64 - dubCost);
    const h = HT(k), sc = srcH ? Math.max(1, +(srcH / h).toFixed(2)) : 1, fps = k < 900 ? 24 : 30;
    infos.push(p.local ? 'LAN' : h + 'p');
    const key = k + '|' + sc + '|' + fps;
    if (!force && p.qk === key) continue;
    p.qk = key;
    for (const sd of p.pc.getSenders()) {
      if (!sd.track) continue;
      if (Object.values(p.dsd || {}).indexOf(sd) >= 0) continue;
      try {
        const pr = sd.getParameters();
        if (!pr.encodings || !pr.encodings.length) pr.encodings = [{}];
        const e = pr.encodings[0];
        if (sd.track.kind === 'video') { e.maxBitrate = k * 1000; e.scaleResolutionDownBy = sc; e.maxFramerate = fps; }
        else e.maxBitrate = (p.local ? 128 : 64) * 1000;
        await sd.setParameters(pr);
      } catch {}
    }
  }
  s.info = [...new Set(infos)].join(' / ');
}
/* ───────── بیننده ───────── */
function wantLoop(v) {
  if (view !== v || v.dead) return;
  if (v.pc && v.pc.connectionState === 'connected') return;
  if (v.tries >= 8) { showMsg('sh_off', 'sh_retry', () => { if (view === v) restartView(v); }); return; }
  v.tries++;
  if (!v.pc || ['failed', 'closed', 'disconnected'].includes(v.pc.connectionState)) sig(v.owner, { k: 'want', mid: v.mid });
  v.wt = setTimeout(() => wantLoop(v), 7000);
}
function restartView(v) {
  if (view !== v || v.dead) return;
  clearTimeout(v.wt); clearTimeout(v.dt);
  if (v.pc) { try { v.pc.close(); } catch {} v.pc = null; }
  v.dc = null;
  v.on = false; v.tries = 0;
  showMsg('sh_conn');
  v.wt = setTimeout(() => wantLoop(v), 800);
}
function startView(media) {
  detachView();
  const v = view = { mid: media.id, owner: media.owner, media, tries: 0, q: [], pc: null, dc: null, st: null, ms: null, on: false, dead: false, sid: '', main: '', dubList: [], dubMs: {}, dubSel: -1, da: null, dck: 0 };
  getIce();
  showMsg('sh_conn');
  wantLoop(v);
}
function detachView() {
  const v = view; if (!v) return;
  view = null;
  clearTimeout(v.wt); clearTimeout(v.dt); clearTimeout(v.dck); clearInterval(v.wd);
  if (v.da) { try { v.da.pause(); v.da.srcObject = null; } catch {} }
  if (v.pc) { try { v.pc.close(); } catch {} }
  if (!v.dead) sig(v.owner, { k: 'leave', mid: v.mid });
  clearVid(v.ms);
  hideMsg();
}
function attach(v, ms) {
  const vd = vidEl(); if (!vd || view !== v) return;
  v.ms = ms; v.on = true;
  if (vd.srcObject !== ms) vd.srcObject = ms;
  vd.muted = false;
  const go = () => {
    quiet();
    const pr = vd.play();
    if (pr && pr.then) pr.then(() => { if (view === v) hideMsg(); }).catch(() => {
      if (view === v) showMsg('sh_tapmsg', 'sh_tap', () => { quiet(); vd.play().then(hideMsg).catch(() => {}); });
    });
  };
  go();
  if (!v.wd) {
    let n = 0;
    v.wd = setInterval(() => {
      if (view !== v || ++n > 8) { clearInterval(v.wd); return; }
      if (vd.paused && !gest()) go();
    }, 2000);
  }
}
function sendDub(v, i) {
  if (v.dc && v.dc.readyState === 'open') { try { v.dc.send(JSON.stringify({ k: 'dub', i })); } catch {} }
}
function bindDub(v) {
  if (!v.da || v.dubSel < 0) return;
  const x = (v.dubList || []).find((d) => d.i === v.dubSel); if (!x) return;
  const ms = v.dubMs && v.dubMs[x.sid]; if (!ms) return;
  if (v.da.srcObject !== ms) v.da.srcObject = ms;
  v.da.play().catch(() => {});
}
/* هفت ثانیه پس از انتخاب دوبله بررسی می‌شود صدا رسیده یا نه و در صورت خرابی پیام می‌دهد */
function dubCheck(v, i) {
  clearTimeout(v.dck);
  if (i < 0) return;
  v.dck = setTimeout(async () => {
    if (view !== v || v.dead || v.dubSel !== i) return;
    const x = (v.dubList || []).find((d) => d.i === i); if (!x) return;
    const ms = v.dubMs && v.dubMs[x.sid];
    if (!ms) { SEN.toast(SEN.t('sh_d_nt'), 9000); return; }
    let n = 0;
    try {
      for (const r of v.pc.getReceivers()) {
        if (r.track && ms.getTracks().indexOf(r.track) >= 0) {
          const rs = await r.getStats();
          rs.forEach((e) => { if (e.type === 'inbound-rtp') n += e.packetsReceived || 0; });
        }
      }
    } catch {}
    if (!n) SEN.toast(SEN.t('sh_d_np'), 9000);
  }, 7000);
}
function onOffer(from, d) {
  const v = view;
  if (!v || v.dead || d.mid !== v.mid || from !== v.owner) return;
  clearTimeout(v.wt); clearTimeout(v.dt);
  if (v.pc) { try { v.pc.close(); } catch {} }
  v.sid = d.sid; v.q = []; v.ms = null; v.dc = null;
  v.main = d.main || ''; v.dubMs = {};
  const pc = new RTCPeerConnection({ iceServers: iceNow(), bundlePolicy: 'max-bundle' });
  v.pc = pc;
  pc.onicecandidate = (e) => { if (e.candidate) sig(from, { k: 'ice', mid: v.mid, sid: d.sid, c: e.candidate.toJSON() }); };
  pc.ondatachannel = (e) => {
    if (view !== v || v.pc !== pc) return;
    const ch = e.channel; v.dc = ch;
    ch.onmessage = (ev) => {
      if (view !== v) return;
      try {
        const m = JSON.parse(ev.data);
        if (!m) return;
        if (m.k === 'st') v.st = { paused: !!m.paused, t: +m.t || 0, d: +m.d || 0, at: Date.now() };
        else if (m.k === 'dubs') {
          v.dubList = Array.isArray(m.list) ? m.list : [];
          if (m.main) v.main = m.main;
          if (v.dubSel >= 0) { sendDub(v, v.dubSel); bindDub(v); dubCheck(v, v.dubSel); }
        }
      } catch {}
    };
  };
  pc.ontrack = (e) => {
    let ms = e.streams && e.streams[0];
    if (ms && v.main && ms.id !== v.main) { v.dubMs[ms.id] = ms; if (v.dubSel >= 0) bindDub(v); return; }
    if (!ms) { v.ms2 = v.ms2 || new MediaStream(); v.ms2.addTrack(e.track); ms = v.ms2; }
    attach(v, ms);
  };
  pc.onconnectionstatechange = () => {
    if (view !== v || v.pc !== pc) return;
    const c = pc.connectionState;
    if (c === 'connected') { clearTimeout(v.dt); v.tries = 0; }
    else if (c === 'failed' || c === 'closed') restartView(v);
    else if (c === 'disconnected') {
      clearTimeout(v.dt);
      v.dt = setTimeout(() => { if (view === v && v.pc === pc && pc.connectionState !== 'connected') restartView(v); }, 8000);
    }
  };
  pc.setRemoteDescription(d.d)
    .then(() => { const q = v.q; v.q = []; q.forEach((c) => pc.addIceCandidate(c).catch(() => {})); return pc.createAnswer(); })
    .then((a) => pc.setLocalDescription(a))
    .then(() => sig(from, { k: 'answer', mid: v.mid, sid: d.sid, d: { type: 'answer', sdp: pc.localDescription.sdp } }))
    .catch(() => {});
}
/* ───────── رابط برای نوار دکمه‌های پلیر (app4d) ───────── */
function liveState() {
  if (share) {
    const v = share.v;
    return { paused: !!v.paused, t: v.currentTime || 0, d: Number.isFinite(v.duration) ? v.duration : 0 };
  }
  const v = view; if (!v || !v.st) return null;
  const x = v.st; let t = x.t;
  if (!x.paused) t += (Date.now() - x.at) / 1000;
  if (x.d) t = Math.min(t, x.d);
  return { paused: x.paused, t, d: x.d };
}
function liveCtl(a, pos) {
  const m = { k: 'ctl', a, pos };
  if (share) { doCtl(m); return true; }
  const v = view; if (!v || v.dead) return false;
  const cs = liveState();
  if (v.st && cs) {
    if (a === 'play' || a === 'pause') v.st = { paused: a === 'pause', t: cs.t, d: v.st.d, at: Date.now() };
    else if (a === 'seek') v.st = { paused: v.st.paused, t: Number(pos) || 0, d: v.st.d, at: Date.now() };
  }
  if (v.dc && v.dc.readyState === 'open') { try { v.dc.send(JSON.stringify(m)); return true; } catch {} }
  sig(v.owner, { k: 'ctl', mid: v.mid, a, pos });
  return true;
}
SEN.live = {
  own: () => !!share,
  state: liveState,
  ctl: liveCtl,
  sync() {
    const v = view; if (!v) return false;
    if (v.dead) startView(v.media); else restartView(v);
    SEN.toast(SEN.t('sh_resync'));
    return true;
  },
  info() {
    const s = share; if (!s) return null;
    const n = [...s.peers.values()].filter((x) => x.pc.connectionState === 'connected').length;
    return { q: s.q, up: s.up, n, txt: s.info };
  },
  setQ(k) { if (!share) return; share.q = k; LS.set('sen-shq', k); tune(true); },
  setUp(x) {
    if (!share) return;
    x = Math.min(100, Math.max(0.2, +x || 0.77));
    share.up = x; LS.set('sen-up', String(x)); tune(true);
  },
  stop: () => stopShare(true),
  /* فهرست دوبله‌ها: برای بیننده، آنچه فرستنده اعلام کرده؛ برای خودِ فرستنده، صداهای داخل فایل خودش */
  dubs() {
    if (share) return (share.dubs || []).map((d) => ({ i: d.i, codec: d.codec, lang: d.lang, ch: d.ch, title: d.title }));
    const v = view; return (v && !v.dead && v.dubList) ? v.dubList : [];
  },
  /* مسیر فایل روی دستگاه فرستنده (فقط برای خودِ فرستنده؛ برای خواندن صدا با ffmpeg) */
  path() { return share ? (share.path || '') : ''; },
  /* انتخاب دوبله؛ عنصر صدا را برمی‌گرداند (یا null برای صدای اصلی) */
  pickDub(i) {
    const v = view; if (!v) return null;
    i = Number.isInteger(i) ? i : -1;
    v.dubSel = i;
    if (!v.da) { v.da = new Audio(); v.da.autoplay = true; }
    if (i < 0) { clearTimeout(v.dck); try { v.da.pause(); v.da.srcObject = null; } catch {} sendDub(v, -1); return null; }
    sendDub(v, i);
    bindDub(v);
    dubCheck(v, i);
    return v.da;
  },
};
/* ───────── پیام‌های سیگنال ───────── */
SEN.on('ws:sig', (m) => {
  const d = m.data; if (!d || typeof d !== 'object') return;
  switch (d.k) {
    case 'want': if (share && d.mid === share.mid) addPeer(m.from); break;
    case 'leave': if (share && d.mid === share.mid) closePeer(m.from); break;
    case 'ctl': if (share && d.mid === share.mid) doCtl(d); break;
    case 'answer': {
      if (!share || d.mid !== share.mid) break;
      const p = share.peers.get(m.from);
      if (p && p.sid === d.sid && p.pc.signalingState === 'have-local-offer') {
        p.pc.setRemoteDescription(d.d).then(() => { const q = p.q; p.q = []; q.forEach((c) => p.pc.addIceCandidate(c).catch(() => {})); }).catch(() => {});
      }
      break;
    }
    case 'offer': onOffer(m.from, d); break;
    case 'ice': {
      if (!d.c) break;
      if (share && d.mid === share.mid) {
        const p = share.peers.get(m.from);
        if (p && p.sid === d.sid) { if (p.pc.remoteDescription) p.pc.addIceCandidate(d.c).catch(() => {}); else p.q.push(d.c); }
      } else if (view && !view.dead && d.mid === view.mid && m.from === view.owner && d.sid === view.sid) {
        if (view.pc && view.pc.remoteDescription) view.pc.addIceCandidate(d.c).catch(() => {}); else view.q.push(d.c);
      }
      break;
    }
    case 'bye': {
      const v = view;
      if (v && !v.dead && d.mid === v.mid && m.from === v.owner) {
        v.dead = true;
        clearTimeout(v.wt); clearTimeout(v.dt); clearTimeout(v.dck); clearInterval(v.wd);
        if (v.pc) { try { v.pc.close(); } catch {} }
        clearVid(v.ms); v.on = false;
        showMsg('sh_stopped');
      }
      break;
    }
  }
});
/* ───────── تغییر منبع در اتاق ───────── */
function onMedia(media) {
  if (!media || media.mode !== 'live') {
    if (share) stopShare(false);
    detachView();
    return;
  }
  if (share && share.mid === media.id) return;
  if (view && view.mid === media.id) return;
  if (pend && media.owner === me() && media.name === pend.name && Date.now() - pend.ts < 600000) { startShare(media); return; }
  if (share) stopShare(false);
  if (media.owner === me()) return;
  if (!media.owner) return;
  startView(media);
}
/* این‌ها باید پیش از پخش‌کننده‌ی اصلی اجرا شوند تا تصویر زنده درست جابه‌جا شود */
const first = (t, f) => { (SEN.ev[t] = SEN.ev[t] || []).unshift(f); };
first('ws:media', (m) => onMedia(m.media));
first('ws:state', (m) => onMedia(m.media));
first('ws:init', (m, re) => { onMedia(m.media); if (re && share) reannounce(); });
SEN.on('ws:play', () => { if (share) { try { share.v.play().catch(() => {}); } catch {} } });
SEN.on('ws:pause', () => { if (share) { try { share.v.pause(); } catch {} } });
SEN.on('ws:seek', (m) => { if (share) doCtl({ a: 'seek', pos: m.pos }); });
SEN.on('ws:log', () => {
  const ids = new Set((st.members || []).map((x) => x.id));
  if (share) [...share.peers.keys()].forEach((id) => { if (!ids.has(id)) closePeer(id); });
  if (view && !view.dead && view.owner && !ids.has(view.owner)) showMsg('sh_off', 'sh_retry', () => { if (view) restartView(view); });
});
SEN.on('room:leave', () => { if (share) teardown(share, false); detachView(); dropPend(); });
/* اگر مرورگر خودش تصویر زنده را متوقف کرد (مثلاً پس‌زمینه رفتن)، دوباره پخش می‌شود */
document.addEventListener('pause', (e) => {
  const vd = e.target;
  if (!vd || vd.id !== 'vid' || !vd.srcObject || Date.now() < quietUntil) return;
  const mine = share && vd.srcObject === share.stream;
  const theirs = view && view.on && vd.srcObject === view.ms;
  if (!mine && !theirs) return;
  setTimeout(() => { if (vd.paused && vd.srcObject) { quiet(); vd.play().catch(() => {}); } }, 80);
}, true);
/* ───────── ثبت دکمه در فهرست منبع‌ها ───────── */
const entry = { id: 'share', icon: '🎬', t: H('sh_src_t'), d: H('sh_src_d'), run: () => pick() };
let rt = 0;
const reg = () => {
  if (Array.isArray(SEN.sources)) { if (!SEN.sources.some((s) => s && s.id === 'share')) SEN.sources.push(entry); }
  else if (rt++ < 100) setTimeout(reg, 200);
};
reg();
SEN.on('room:enter', reg);
SEN.on('ws:init', reg);
})();
