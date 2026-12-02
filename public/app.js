const socket = io();
const $ = (id) => document.getElementById(id);
const video = $('video');
const seek = $('seek');

let roomCode = '', myName = '';
let mode = null;          // 'sync' | 'stream' | null
let isStreamer = false;
let currentMedia = null;
let capStream = null;
let peers = {};
let tickTimer = null;
let objectUrl = null;
let pickPurpose = null;
let dragging = false;
let viewerTime = 0, viewerPaused = true;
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
  if (who) {
    const b = document.createElement('b');
    b.textContent = who + ': ';
    d.appendChild(b);
  }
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
  if (isFinite(duration) && duration > 0) {
    seek.max = duration;
    seek.value = time;
  } else {
    seek.value = 0;
  }
  $('timeLabel').textContent = fmt(time) + ' / ' + fmt(duration);
}

function renderUsers(users) {
  const box = $('users');
  box.innerHTML = '';
  Object.entries(users).forEach(([id, name]) => {
    const d = document.createElement('div');
    let t = '🟢 ' + name;
    if (id === socket.id) t += ' (تو)';
    if (currentMedia && currentMedia.streamerId === id) t += ' 📡';
    d.textContent = t;
    box.appendChild(d);
  });
  $('count').textContent = Object.keys(users).length;
  Object.keys(peers).forEach((id) => { if (!users[id]) closePeer(id); });
}

/* ---------- ورود ---------- */
const params = new URLSearchParams(location.search);
$('roomInput').value = params.get('room') || '';
$('nameInput').value = localStorage.getItem('sen-name') || '';

$('joinBtn').onclick = () => {
  const name = $('nameInput').value.trim();
  if (!name) return alert('اسمت را بنویس');
  const room = ($('roomInput').value.trim() || Math.random().toString(36).slice(2, 7)).toLowerCase();
  localStorage.setItem('sen-name', name);
  myName = name;
  roomCode = room;
  socket.emit('join', { room, name });
};

socket.on('connect', () => {
  if (roomCode) socket.emit('join', { room: roomCode, name: myName });
});

socket.on('joined', (d) => {
  $('login').classList.add('hidden');
  $('main').classList.remove('hidden');
  $('roomLabel').textContent = 'اتاق: ' + roomCode;
  history.replaceState(null, '', '?room=' + encodeURIComponent(roomCode));
  if (d.media) handleMedia(d.media);
  renderUsers(d.users);
});

socket.on('users', renderUsers);
socket.on('log', ({ text, toast: tt }) => { addMsg(text); if (tt) toast(text); });
socket.on('chat', ({ name, text }) => addMsg(text, name));

$('copyBtn').onclick = () => {
  const done = () => { $('copyBtn').textContent = 'کپی شد ✅'; setTimeout(() => $('copyBtn').textContent = '📋 کپی لینک دعوت', 2000); };
  if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => prompt('لینک:', location.href));
  else prompt('لینک:', location.href);
};

function sendChat() {
  const v = $('chatInput').value.trim();
  if (!v) return;
  socket.emit('chat', v);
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
  socket.emit('control', { action, time });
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
  socket.emit('tick', { time: video.currentTime, duration: video.duration, paused: video.paused });
}

socket.on('tick', (t) => {
  if (!viewerMode()) return;
  viewerTime = t.time;
  viewerPaused = t.paused;
  if (!dragging) updateUI(t.time, t.duration, t.paused);
});

socket.on('control', ({ action, time }) => {
  if (mode === 'sync' || isStreamer) applyLocal(action, time);
});

socket.on('state', (s) => {
  if (mode !== 'sync' || !video.getAttribute('src')) return;
  video.currentTime = s.time;
  if (s.paused) video.pause(); else video.play().catch(() => {});
});

/* ---------- دکمه‌های کنترل ---------- */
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
seek.addEventListener('change', () => {
  dragging = false;
  if (mode) doAction('seek', Number(seek.value));
});

$('vol').oninput = () => { video.volume = Number($('vol').value); };
$('bitrateSel').onchange = () => { bitrate = Number($('bitrateSel').value); };

$('fsBtn').onclick = () => {
  const s = $('stage');
  if (document.fullscreenElement) document.exitFullscreen();
  else if (s.requestFullscreen) s.requestFullscreen();
  else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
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
      socket.emit('get-state');
      return;
    }

    const media = { mode: stream ? 'stream' : 'sync', kind: 'file', name: f.name, duration: video.duration };
    mode = media.mode;
    currentMedia = { ...media, byName: myName };

    if (stream) {
      isStreamer = true;
      currentMedia.streamerId = socket.id;
      capStream = (video.captureStream || video.mozCaptureStream).call(video);
      tickTimer = setInterval(sendTick, 1000);
      setNotice('📡 داری پخش زنده می‌کنی. دکمه Play را بزن و این صفحه را نبند.');
      setTimeout(() => socket.emit('set-media', media), 500);
    } else {
      setNotice(`✅ «${f.name}» انتخاب شد. به بقیه گفته شد همان فایل را انتخاب کنند.`);
      socket.emit('set-media', media);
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
    currentMedia = { ...media, byName: myName };
    socket.emit('set-media', media);
    updateUI(0, video.duration, true);
  };
}

function handleMedia(m) {
  resetPlayer();
  if (!m) return;
  mode = m.mode;
  currentMedia = m;
  if (m.mode === 'stream') {
    setNotice(`📡 ${m.byName} در حال پخش زنده «${m.name}» است... (اگر تصویر نیامد، منتظر بمان یا دکمه Play را بزن)`);
    socket.emit('signal', { to: m.streamerId, data: { request: true } });
  } else if (m.kind === 'url') {
    setNotice(`🔗 ${m.byName} یک لینک گذاشت: ${m.name}`);
    setSource(m.url, false);
    video.onloadedmetadata = () => {
      $('musicIcon').classList.toggle('hidden', video.videoWidth > 0);
      updateUI(0, video.duration, true);
      socket.emit('get-state');
    };
  } else {
    setNotice(`📁 ${m.byName} فایل «${m.name}» را انتخاب کرد. همان فایل را از دستگاه خودت انتخاب کن 👇`);
    $('followBtn').classList.remove('hidden');
  }
}
socket.on('media', handleMedia);

/* ---------- پخش زنده (WebRTC) ---------- */
function closePeer(id) {
  if (peers[id]) { try { peers[id].pc.close(); } catch (e) {} delete peers[id]; }
}

function makePeer(id) {
  const pc = new RTCPeerConnection({
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ]
  });
  const p = { pc, queue: [], remote: false };
  pc.onicecandidate = (e) => {
    if (e.candidate) socket.emit('signal', { to: id, data: { candidate: e.candidate } });
  };
  peers[id] = p;
  return p;
}

async function flush(p) {
  p.remote = true;
  for (const c of p.queue) await p.pc.addIceCandidate(c).catch(() => {});
  p.queue = [];
}

socket.on('signal', async ({ from, data }) => {
  try {
    if (data.request) {
      if (!isStreamer || !capStream) return;
      closePeer(from);
      const p = makePeer(from);
      capStream.getTracks().forEach((t) => p.pc.addTrack(t, capStream));
      await p.pc.setLocalDescription(await p.pc.createOffer());
      socket.emit('signal', { to: from, data: { sdp: p.pc.localDescription } });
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
          video.play().catch(() => {});
          setNotice(`📡 در حال دیدن پخش زنده ${currentMedia ? currentMedia.byName : ''}`);
        };
        await p.pc.setRemoteDescription(data.sdp);
        await flush(p);
        await p.pc.setLocalDescription(await p.pc.createAnswer());
        socket.emit('signal', { to: from, data: { sdp: p.pc.localDescription } });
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
});

updateUI(0, 0, true);
