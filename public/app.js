const $ = (id) => document.getElementById(id);
const video = $('video');
const seek = $('seek');

/* ---------- تم ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('sen-theme', t);
  $('themeBtn').textContent = t === 'dark' ? '☀️' : '🌙';
}
setTheme(localStorage.getItem('sen-theme') || 'dark');
$('themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- وضعیت کلی ---------- */
let token = localStorage.getItem('sen-token') || '';
let me = null;
let iceServers = [{ urls: 'stun:stun.l.google.com:19302' }];
let ws = null, pingTimer = null, shouldReconnect = false, joinedOnce = false;
let roomCode = '', myId = '';
let mode = null, isStreamer = false, currentMedia = null;
let capStream = null, peers = {}, tickTimer = null, objectUrl = null;
let pickPurpose = null, dragging = false, viewerTime = 0, viewerPaused = true;
let bitrate = Number($('bitrateSel').value);
const viewerMode = () => mode === 'stream' && !isStreamer;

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
  if (who) { const b = document.createElement('b'); b.textContent = who + ': '; d.appendChild(b); }
  d.appendChild(document.createTextNode(text));
  $('log').appendChild(d);
  $('log').scrollTop = $('log').scrollHeight;
}
let toastTimer;
function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}
const setNotice = (t) => { $('notice').textContent = t; };
function updateUI(time, duration, paused) {
  $('playBtn').textContent = paused ? '▶️' : '⏸';
  if (isFinite(duration) && duration > 0) { seek.max = duration; seek.value = time; } else seek.value = 0;
  $('timeLabel').textContent = fmt(time) + ' / ' + fmt(duration);
}
const daysLeft = () => Math.max(0, Math.ceil((me.expires - Date.now()) / 86400000));
const isActive = () => me && me.expires > Date.now();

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
    return { error: 'ارتباط با سرور برقرار نشد' };
  }
}

/* ---------- ورود و ثبت‌نام ---------- */
let authMode = 'login';
function setAuthMode(m) {
  authMode = m;
  $('tabLogin').classList.toggle('on', m === 'login');
  $('tabReg').classList.toggle('on', m === 'register');
  $('fName').classList.toggle('hidden', m !== 'register');
  $('authBtn').textContent = m === 'login' ? 'ورود' : 'ساخت حساب';
  $('authErr').textContent = '';
}
$('tabLogin').onclick = () => setAuthMode('login');
$('tabReg').onclick = () => setAuthMode('register');

$('authBtn').onclick = async () => {
  $('authErr').textContent = '';
  const d = await api(authMode, {
    username: $('fUser').value, password: $('fPass').value, name: $('fName').value
  });
  if (d.error) return ($('authErr').textContent = d.error);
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

let contactText = '';
function showSub() {
  $('subStatus').textContent = me.expires ? 'اشتراک تو تمام شده' : 'اشتراک فعال نیست';
  $('contactBox').textContent = contactText;
  $('subErr').textContent = '';
  showView('subView');
}
$('redeemBtn').onclick = async () => {
  const d = await api('redeem', { code: $('codeInput').value });
  if (d.error) return ($('subErr').textContent = d.error);
  me = d.profile;
  $('codeInput').value = '';
  afterAuth();
};

function showLobby() {
  $('hello').textContent = 'سلام ' + me.name + ' 👋';
  $('daysBadge').textContent = `⏳ ${daysLeft()} روز اشتراک باقی مانده`;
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
  if (ws) { try { ws.close(); } catch (e) {} ws = null; }
  clearInterval(pingTimer);
  resetPlayer();
  $('log').innerHTML = '';
  history.replaceState(null, '', location.pathname);
  if (!silent && me) showLobby();
}
$('leaveBtn').onclick = () => leaveRoom(false);

/* ---------- ارتباط با سرور ---------- */
const handlers = {};
function send(t, data) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify({ t, ...(data || {}) }));
}
function connect() {
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  const sock = new WebSocket(`${proto}://${location.host}/ws?room=${encodeURIComponent(roomCode)}&token=${encodeURIComponent(token)}`);
  ws = sock;
  sock.onopen = () => {
    clearInterval(pingTimer);
    pingTimer = setInterval(() => { if (sock.readyState === 1) sock.send('ping'); }, 25000);
  };
  sock.onmessage = (e) => {
    if (e.data === 'pong') return;
    let m; try { m = JSON.parse(e.data); } catch (err) { return; }
    if (handlers[m.t]) handlers[m.t](m);
  };
  sock.onclose = () => {
    if (sock !== ws) return;
    clearInterval(pingTimer);
    if (!shouldReconnect) return;
    if (!joinedOnce) {
      shouldReconnect = false;
      $('lobbyErr').textContent = 'اتصال برقرار نشد. اینترنت یا اشتراکت را بررسی کن.';
      if (me) showLobby();
      return;
    }
    setTimeout(() => { if (shouldReconnect) connect(); }, 2000);
  };
}

const sameMedia = (a, b) => a && b && a.name === b.name && a.byName === b.byName && a.mode === b.mode && a.kind === b.kind;

handlers.joined = (d) => {
  myId = d.id;
  const reconnect = joinedOnce;
  joinedOnce = true;
  showView('roomView');
  $('roomLabel').textContent = 'اتاق: ' + roomCode;
  history.replaceState(null, '', '?room=' + encodeURIComponent(roomCode));
  if (d.media) { if (!(reconnect && sameMedia(d.media, currentMedia))) handleMedia(d.media); }
  else if (currentMedia) resetPlayer();
  renderUsers(d.users);
};
handlers.users = (d) => renderUsers(d.users);
handlers.log = (d) => { addMsg(d.text); if (d.toast) toast(d.text); };
handlers.chat = (d) => addMsg(d.text, d.name);
handlers.media = (d) => handleMedia(d.media);

function renderUsers(users) {
  const box = $('users');
  box.innerHTML = '';
  Object.entries(users).forEach(([id, name]) => {
    const d = document.createElement('div');
    let t = '🟢 ' + name;
    if (id === myId) t += ' (تو)';
    if (currentMedia && currentMedia.streamerId === id) t += ' 📡';
    d.textContent = t;
    box.appendChild(d);
  });
  $('count').textContent = Object.keys(users).length;
  Object.keys(peers).forEach((id) => { if (!users[id]) closePeer(id); });
}

$('copyBtn').onclick = () => {
  const link = location.origin + '/?room=' + encodeURIComponent(roomCode);
  const done = () => { $('copyBtn').textContent = 'کپی شد ✅'; setTimeout(() => ($('copyBtn').textContent = '📋 کپی لینک دعوت'), 2000); };
  if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, () => prompt('لینک:', link));
  else prompt('لینک:', link);
};
function sendChat() {
  const v = $('chatInput').value.trim();
  if (!v) return;
  send('chat', { text: v });
  $('chatInput').value = '';
}
$('sendBtn').onclick = sendChat;
$('chatInput').onkeydown = (e) => { if (e.key === 'Enter') sendChat(); };

/* ---------- پلیر ---------- */
function resetPlayer() {
  Object.keys(peers).forEach(closePeer);
  clearInterval(tickTimer);
  capStream = null; isStreamer = false; mode = null; currentMedia = null;
  video.onloadedmetadata = null;
  video.pause();
  video.srcObject = null;
  video.removeAttribute('src');
  video.load();
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
  $('musicIcon').classList.add('hidden');
  $('tapPlay').classList.add('hidden');
  $('placeholder').classList.remove('hidden');
  $('followBtn').classList.add('hidden');
  setNotice('');
  updateUI(0, 0, true);
}
function setSource(src, isBlob) {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = isBlob ? src : null;
  video.srcObject = null;
  video.src = src;
  $('placeholder').classList.add('hidden');
}
video.onerror = () => {
  if (video.getAttribute('src')) setNotice('⚠️ این فایل یا لینک در این مرورگر باز نشد');
};

function applyLocal(action, time) {
  if (action === 'play') {
    if (time != null && Math.abs(video.currentTime - time) > 0.7) video.currentTime = time;
    video.play().catch(() => {});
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
function sendTick() {
  send('tick', { time: video.currentTime, duration: video.duration, paused: video.paused });
}

handlers.tick = (t) => {
  if (!viewerMode()) return;
  viewerTime = t.time;
  viewerPaused = t.paused;
  if (!dragging) updateUI(t.time, t.duration, t.paused);
};
handlers.control = (d) => {
  if (mode === 'sync' || isStreamer) applyLocal(d.action, d.time);
};
handlers.state = (s) => {
  if (mode !== 'sync' || !video.getAttribute('src')) return;
  video.currentTime = s.time;
  if (s.paused) video.pause(); else video.play().catch(() => {});
};

/* ---------- کنترل‌ها ---------- */
$('playBtn').onclick = () => {
  if (!mode) return;
  const paused = viewerMode() ? viewerPaused : video.paused;
  const t = viewerMode() ? viewerTime : video.currentTime;
  doAction(paused ? 'play' : 'pause', t);
};
video.onclick = () => $('playBtn').click();
function skip(d) {
  if (!mode) return;
  const t = (viewerMode() ? viewerTime : video.currentTime) + d;
  doAction('seek', Math.max(0, t));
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
  video.play().catch(() => {});
  $('tapPlay').classList.add('hidden');
};

/* ---------- انتخاب منبع ---------- */
$('btnSync').onclick = () => { pickPurpose = 'sync-new'; $('fileInput').click(); };
$('btnStream').onclick = () => { pickPurpose = 'stream-new'; $('fileInput').click(); };
$('followBtn').onclick = () => { pickPurpose = 'sync-follow'; $('fileInput').click(); };
$('btnUrl').onclick = () => {
  const url = prompt('لینک مستقیم فیلم یا آهنگ را بچسبان:');
  if (url) startUrl(url.trim());
};
$('fileInput').onchange = () => {
  const f = $('fileInput').files[0];
  $('fileInput').value = '';
  if (f) handleFile(f, pickPurpose);
};

function handleFile(f, purpose) {
  const stream = purpose === 'stream-new';
  if (stream && !(video.captureStream || video.mozCaptureStream)) {
    return alert('این مرورگر پخش زنده را پشتیبانی نمی‌کند. از Chrome یا Edge استفاده کن.');
  }
  if (purpose !== 'sync-follow') resetPlayer();
  setSource(URL.createObjectURL(f), true);

  video.onloadedmetadata = () => {
    $('musicIcon').classList.toggle('hidden', video.videoWidth > 0);

    if (purpose === 'sync-follow') {
      if (currentMedia && currentMedia.duration && Math.abs(currentMedia.duration - video.duration) > 2) {
        addMsg('⚠️ طول فایل تو با فایل بقیه فرق دارد. ممکن است نسخه‌اش فرق داشته باشد و زمان‌ها جابه‌جا شود.');
      }
      $('followBtn').classList.add('hidden');
      setNotice(`✅ فایل «${f.name}» آماده است`);
      send('get-state');
      return;
    }

    const media = { mode: stream ? 'stream' : 'sync', kind: 'file', name: f.name, duration: video.duration };
    mode = media.mode;
    currentMedia = { ...media, byName: me.name };

    if (stream) {
      isStreamer = true;
      currentMedia.streamerId = myId;
      tickTimer = setInterval(sendTick, 2000);
      setNotice('📡 داری پخش زنده می‌کنی. دکمه Play را بزن و این صفحه را نبند.');
      setTimeout(() => send('set-media', media), 500);
    } else {
      setNotice(`✅ «${f.name}» انتخاب شد. به بقیه گفته شد همان فایل را انتخاب کنند.`);
      send('set-media', media);
    }
    updateUI(0, video.duration, true);
  };
}

function startUrl(url) {
  if (!/^https?:\/\//i.test(url)) return alert('لینک باید با http یا https شروع شود');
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
  };
}

function handleMedia(m) {
  resetPlayer();
  if (!m) return;
  mode = m.mode;
  currentMedia = m;
  if (m.mode === 'stream') {
    setNotice(`📡 ${m.byName} در حال پخش زنده «${m.name}» است... (اگر تصویر نیامد، منتظر بمان)`);
    send('signal', { to: m.streamerId, data: { request: true } });
  } else if (m.kind === 'url') {
    setNotice(`🔗 ${m.byName} یک لینک گذاشت: ${m.name}`);
    setSource(m.url, false);
    video.onloadedmetadata = () => {
      $('musicIcon').classList.toggle('hidden', video.videoWidth > 0);
      updateUI(0, video.duration, true);
      send('get-state');
    };
  } else {
    setNotice(`📁 ${m.byName} فایل «${m.name}» را انتخاب کرد. همان فایل را از دستگاه خودت انتخاب کن 👇`);
    $('followBtn').classList.remove('hidden');
  }
}

/* ---------- پخش زنده (WebRTC) ---------- */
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
async function getCapture() {
  if (!capStream) capStream = (video.captureStream || video.mozCaptureStream).call(video);
  if (!capStream.getTracks().length) {
    await new Promise((res) => {
      capStream.addEventListener('addtrack', () => res(), { once: true });
      setTimeout(res, 4000);
    });
  }
  return capStream.getTracks().length ? capStream : null;
}
function playViewer() {
  video.muted = false;
  video.play().then(() => $('tapPlay').classList.add('hidden')).catch(() => {
    $('tapPlay').classList.remove('hidden');
  });
}

handlers.signal = async ({ from, data }) => {
  try {
    if (data.request) {
      if (!isStreamer) return;
      const cs = await getCapture();
      if (!cs) return;
      closePeer(from);
      const p = makePeer(from);
      cs.getTracks().forEach((t) => p.pc.addTrack(t, cs));
      await p.pc.setLocalDescription(await p.pc.createOffer());
      send('signal', { to: from, data: { sdp: p.pc.localDescription } });
      if (bitrate > 0) {
        p.pc.getSenders().forEach((s) => {
          if (s.track && s.track.kind === 'video') {
            const prm = s.getParameters();
            if (!prm.encodings || !prm.encodings.length) prm.encodings = [{}];
            prm.encodings[0].maxBitrate = bitrate;
            s.setParameters(prm).catch(() => {});
          }
        });
      }
    } else if (data.sdp) {
      if (data.sdp.type === 'offer') {
        closePeer(from);
        const p = makePeer(from);
        p.pc.ontrack = (e) => {
          video.srcObject = e.streams[0];
          $('placeholder').classList.add('hidden');
          $('musicIcon').classList.toggle('hidden', e.streams[0].getVideoTracks().length > 0);
          playViewer();
          setNotice(`📡 در حال دیدن پخش زنده ${currentMedia ? currentMedia.byName : ''}`);
        };
        await p.pc.setRemoteDescription(data.sdp);
        await flush(p);
        await p.pc.setLocalDescription(await p.pc.createAnswer());
        send('signal', { to: from, data: { sdp: p.pc.localDescription } });
      } else if (peers[from]) {
        await peers[from].pc.setRemoteDescription(data.sdp);
        await flush(peers[from]);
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

/* ---------- شروع ---------- */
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
