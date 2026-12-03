const { app, BrowserWindow, dialog, clipboard, Menu, ipcMain } = require('electron');
const os = require('os');
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { spawn } = require('child_process');
const { startLocal } = require('./localserver');
const SITE_URL = 'https://senparty.efmfib-1373.workers.dev';
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');
/* انتخاب صدای دوبلهٔ داخل فایل فیلم */
app.commandLine.appendSwitch('enable-blink-features', 'AudioVideoTracks');
let win = null;
let local = null;

/* ───────── ffmpeg برای جداکردن دوبله از داخل فیلم ───────── */
let FF = null;
try { FF = require('ffmpeg-static'); } catch (e) { FF = null; }
if (FF) {
  FF = String(FF).replace('app.asar' + path.sep, 'app.asar.unpacked' + path.sep);
  if (!fs.existsSync(FF)) FF = null;
}
const dubDir = () => path.join(app.getPath('userData'), 'dubs');
let job = null;
let dubSrv = null;
let dubPort = 0;

function ffInput(src) {
  if (src && typeof src.path === 'string' && src.path) {
    try { if (!fs.statSync(src.path).isFile()) return null; } catch (e) { return null; }
    return ['-i', src.path];
  }
  if (src && typeof src.url === 'string' && /^https?:\/\//i.test(src.url)) {
    return ['-protocol_whitelist', 'http,https,tcp,tls,crypto', '-i', src.url];
  }
  return null;
}
function dubKey(src, idx) {
  let base;
  if (src.path) {
    const st = fs.statSync(src.path);
    base = 'p|' + src.path + '|' + st.size + '|' + Math.floor(st.mtimeMs);
  } else base = 'u|' + src.url;
  return crypto.createHash('sha1').update('v1|' + base + '|' + idx).digest('hex').slice(0, 16);
}
function parseProbe(err) {
  if (err.indexOf('Input #0') < 0) return null;
  const out = [];
  let cur = null;
  let ai = 0;
  const lines = err.split(/\r?\n/);
  for (const L of lines) {
    const m = /^\s*Stream #0:(\d+)(?:\[0x[0-9a-fA-F]+\])?(?:\(([^)]*)\))?: (\w+): ([^,\s(]+)(.*)$/.exec(L);
    if (m) {
      if (m[3] === 'Audio') {
        const rest = m[5] || '';
        const c = /,\s*(mono|stereo|[0-9](?:\.[0-9])?)(?:\([^)]*\))?\s*(?:,|$)/.exec(rest);
        cur = { i: ai++, codec: m[4], lang: m[2] || '', ch: c ? c[1] : '', title: '' };
        out.push(cur);
      } else cur = null;
      continue;
    }
    if (cur) {
      const t = /^\s{4,}title\s*:\s*(.+)$/i.exec(L);
      if (t && !cur.title) cur.title = t[1].trim();
    }
  }
  return out;
}
function runProbe(src) {
  return new Promise((res) => {
    const input = ffInput(src);
    if (!input) return res(null);
    let err = '';
    let p;
    try { p = spawn(FF, ['-hide_banner', '-nostdin'].concat(input), { windowsHide: true }); } catch (e) { return res(null); }
    const to = setTimeout(() => { try { p.kill(); } catch (e) {} }, 60000);
    p.stderr.on('data', (d) => { err += d.toString(); if (err.length > 200000) err = err.slice(-200000); });
    p.on('error', () => { clearTimeout(to); res(null); });
    p.on('close', () => { clearTimeout(to); res(parseProbe(err)); });
  });
}
function pruneDubs() {
  try {
    const dir = dubDir();
    const l = fs.readdirSync(dir).filter((n) => /\.m4a$/.test(n)).map((n) => {
      const s = fs.statSync(path.join(dir, n));
      return { f: path.join(dir, n), size: s.size, t: s.mtimeMs };
    }).sort((a, b) => b.t - a.t);
    let tot = 0;
    l.forEach((x, i) => { tot += x.size; if (i > 0 && tot > 6e9) { try { fs.unlinkSync(x.f); } catch (e) {} } });
  } catch (e) {}
}
function startDubSrv() {
  if (dubSrv) return Promise.resolve();
  return new Promise((res) => {
    const s = http.createServer((req, rs) => {
      const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Private-Network': 'true', 'Access-Control-Allow-Headers': 'Range', 'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges' };
      if (req.method === 'OPTIONS') { rs.writeHead(204, cors); rs.end(); return; }
      const m = /^\/([a-f0-9]{16})\.m4a$/.exec((req.url || '').split('?')[0]);
      if (!m) { rs.writeHead(404, cors); rs.end(); return; }
      const f = path.join(dubDir(), m[1] + '.m4a');
      fs.stat(f, (er, st) => {
        if (er || !st.isFile()) { rs.writeHead(404, cors); rs.end(); return; }
        let a = 0;
        let b = st.size - 1;
        let code = 200;
        const r = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
        if (r) {
          if (r[1] !== '') { a = +r[1]; if (r[2] !== '') b = Math.min(b, +r[2]); }
          else if (r[2] !== '') a = Math.max(0, st.size - +r[2]);
          if (a > b || a >= st.size) { rs.writeHead(416, Object.assign({ 'Content-Range': 'bytes */' + st.size }, cors)); rs.end(); return; }
          code = 206;
        }
        const h = Object.assign({ 'Content-Type': 'audio/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, 'Cache-Control': 'no-store' }, cors);
        if (code === 206) h['Content-Range'] = 'bytes ' + a + '-' + b + '/' + st.size;
        rs.writeHead(code, h);
        if (req.method === 'HEAD') { rs.end(); return; }
        fs.createReadStream(f, { start: a, end: b }).pipe(rs);
      });
    });
    s.on('error', () => res());
    s.listen(0, '127.0.0.1', () => { dubSrv = s; dubPort = s.address().port; res(); });
  });
}

const cfgFile = () => path.join(app.getPath('userData'), 'mode.json');
const loadMode = () => { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')).mode === 'local' ? 'local' : 'online'; } catch { return 'online'; } };
const saveMode = (m) => { try { fs.writeFileSync(cfgFile(), JSON.stringify({ mode: m })); } catch {} };
const lanIPs = () => {
  const out = [];
  const n = os.networkInterfaces();
  for (const k in n) for (const i of n[k] || []) if (i.family === 'IPv4' && !i.internal) out.push(i.address);
  return out;
};
const addrList = () => (local ? lanIPs().map((ip) => 'http://' + ip + ':' + local.port) : []);
function startL() {
  return startLocal({
    dir: path.join(app.getPath('userData'), 'local'), port: 8787,
    siteDir: path.join(__dirname, 'site'),
    fontDir: path.join(__dirname, 'node_modules', 'vazirmatn'),
  });
}
async function showAddr() {
  if (!local) return;
  const list = addrList();
  if (!list.length) {
    await dialog.showMessageBox(win, {
      type: 'warning', title: 'SENParty', message: 'به هیچ شبکه‌ای وصل نیستی',
      detail: 'لپ‌تاپ را به وای‌فای وصل کن، یا هات‌اسپات ویندوز را روشن کن (تنظیمات ← شبکه و اینترنت ← هات‌اسپات سیار).',
    });
    return;
  }
  clipboard.writeText(list[0]);
  await dialog.showMessageBox(win, {
    type: 'info', title: 'SENParty', message: 'این آدرس را به دوستانت بده',
    detail: list.join('\n') + '\n\n(اولین آدرس کپی شد.)\nدوستانت باید به همین وای‌فای یا هات‌اسپات وصل باشند و این آدرس را در مرورگر باز کنند.\nاگر ویندوز درباره‌ی فایروال پرسید، «اجازه بده» (Allow) را بزن، هم برای Private و هم برای Public.',
  });
}
async function showDiag() {
  if (!local) return;
  const s = local.stat();
  await dialog.showMessageBox(win, {
    type: 'info', title: 'SENParty', message: 'گزارش تشخیص',
    detail:
      'فایل‌های سایت داخل برنامه: ' + (s.siteOk ? 'هست ✅' : 'نیست ❌') + '\n' +
      'فونت وزیر داخل برنامه: ' + (s.fontOk ? 'هست ✅' : 'نیست (فونت معمولی می‌آید)') + '\n' +
      'جداکنندهٔ دوبله (ffmpeg): ' + (FF ? 'هست ✅' : 'نیست ❌') + '\n' +
      'پورت: ' + local.port + '\n' +
      'تعداد اتاق‌ها: ' + s.rooms + '\n' +
      'تعداد وصل‌شده‌ها: ' + s.clients + '\n' +
      'آدرس‌ها:\n' + (addrList().join('\n') || 'هیچ شبکه‌ای وصل نیست'),
  });
}
async function showFF() {
  await dialog.showMessageBox(win, {
    type: 'info', title: 'SENParty', message: 'گزارش جداکنندهٔ دوبله',
    detail: 'ffmpeg: ' + (FF ? 'هست ✅\n' + FF : 'نیست ❌') + '\nپوشهٔ ذخیرهٔ دوبله‌ها:\n' + dubDir(),
  });
}
function buildMenu() {
  const base = [
    { label: '🔄 تازه‌سازی', role: 'reload' },
    { label: '♻️ تازه‌سازی کامل', role: 'forcereload' },
    { label: '⛶ تمام‌صفحه', role: 'togglefullscreen' },
    { label: '🎧 وضعیت دوبله', click: showFF },
  ];
  if (local) base.unshift({ label: '📶 آدرس شبکه محلی', click: showAddr }, { label: '🔧 تشخیص', click: showDiag });
  Menu.setApplicationMenu(Menu.buildFromTemplate(base));
}
function makeWindow(url) {
  const opts = {
    width: 1250, height: 820, title: 'SENParty',
    autoHideMenuBar: true, backgroundColor: '#07080d',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false },
  };
  const ic = path.join(__dirname, 'icon.png');
  if (fs.existsSync(ic)) opts.icon = ic;
  win = new BrowserWindow(opts);
  win.webContents.on('did-fail-load', (e, code, desc, u, isMain) => {
    if (isMain) dialog.showErrorBox('SENParty', 'صفحه باز نشد: ' + desc + ' (' + code + ')\n' + u);
  });
  win.loadURL(url);
}
const okSender = (e) => {
  try { const u = e.sender.getURL(); return u.startsWith(SITE_URL) || u.startsWith('http://localhost:'); } catch { return false; }
};
ipcMain.on('sen:info', (e) => {
  e.returnValue = okSender(e) ? { mode: local ? 'local' : 'online', port: local ? local.port : 0, addrs: addrList() } : { mode: 'online', port: 0, addrs: [] };
});
ipcMain.on('sen:copy', (e, t) => { if (okSender(e)) clipboard.writeText(String(t).slice(0, 300)); });
ipcMain.on('sen:dubok', (e) => { e.returnValue = !!(okSender(e) && FF); });
ipcMain.handle('sen:dubprobe', async (e, src) => {
  if (!okSender(e)) return { err: 'denied' };
  if (!FF) return { err: 'noffmpeg' };
  try {
    const list = await runProbe(src);
    if (!list) return { err: 'src' };
    list.forEach((s) => {
      try {
        s.cached = fs.existsSync(path.join(dubDir(), dubKey(src, s.i) + '.m4a'));
      } catch (x) { s.cached = false; }
    });
    return { ok: 1, streams: list };
  } catch (x) { return { err: String((x && x.message) || x) }; }
});
ipcMain.handle('sen:dubmake', async (e, src, idx, dur) => {
  if (!okSender(e)) return { err: 'denied' };
  if (!FF) return { err: 'noffmpeg' };
  if (job) return { err: 'busy' };
  idx = Math.max(0, Math.floor(+idx || 0));
  dur = +dur > 0 ? +dur : 0;
  const input = ffInput(src);
  if (!input) return { err: 'src' };
  let k;
  try { k = dubKey(src, idx); } catch (x) { return { err: 'src' }; }
  try { fs.mkdirSync(dubDir(), { recursive: true }); } catch (x) {}
  const out = path.join(dubDir(), k + '.m4a');
  await startDubSrv();
  if (!dubPort) return { err: 'server' };
  const url = 'http://127.0.0.1:' + dubPort + '/' + k + '.m4a';
  if (fs.existsSync(out)) {
    try { const n = new Date(); fs.utimesSync(out, n, n); } catch (x) {}
    return { ok: 1, url, cached: 1 };
  }
  const part = out + '.part';
  const args = ['-hide_banner', '-nostdin', '-y'].concat(input, ['-map', '0:a:' + idx, '-vn', '-sn', '-dn', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-f', 'mp4', '-movflags', '+faststart', part]);
  return new Promise((res) => {
    let p;
    try { p = spawn(FF, args, { windowsHide: true }); } catch (x) { return res({ err: 'spawn' }); }
    job = { p, cancel: false };
    let tail = '';
    p.stderr.on('data', (d) => {
      const s = d.toString();
      tail = (tail + s).slice(-2000);
      const re = /time=(\d+):(\d+):(\d+(?:\.\d+)?)/g;
      let x;
      let l = null;
      while ((x = re.exec(s))) l = x;
      if (l && dur > 0) {
        const t = (+l[1]) * 3600 + (+l[2]) * 60 + (+l[3]);
        try { e.sender.send('sen:dubp', { pct: Math.min(99, Math.floor(t / dur * 100)) }); } catch (y) {}
      }
    });
    p.on('error', (er) => { job = null; res({ err: 'spawn', detail: er.message }); });
    p.on('close', (code) => {
      const c = job && job.cancel;
      job = null;
      if (c) { try { fs.unlinkSync(part); } catch (y) {} return res({ err: 'cancel' }); }
      if (code === 0 && fs.existsSync(part)) {
        try { fs.renameSync(part, out); } catch (y) { return res({ err: 'rename' }); }
        pruneDubs();
        return res({ ok: 1, url });
      }
      try { fs.unlinkSync(part); } catch (y) {}
      res({ err: 'ffmpeg', detail: tail.slice(-300) });
    });
  });
});
ipcMain.on('sen:dubcancel', (e) => {
  if (!okSender(e) || !job) return;
  job.cancel = true;
  try { job.p.kill(); } catch (x) {}
});
ipcMain.handle('sen:mode', async (e, m) => {
  if (!okSender(e)) return { err: 'denied' };
  try {
    if (m === 'local') {
      if (!local) local = await startL();
      saveMode('local'); buildMenu();
      win.loadURL('http://localhost:' + local.port);
    } else {
      saveMode('online');
      if (local) { try { local.close(); } catch {} local = null; }
      buildMenu();
      win.loadURL(SITE_URL);
    }
    return { ok: 1 };
  } catch (x) { return { err: String((x && x.message) || x) }; }
});
app.whenReady().then(async () => {
  if (loadMode() === 'local') {
    try { local = await startL(); }
    catch (e) { dialog.showErrorBox('SENParty', 'راه‌اندازی شبکه محلی ناموفق بود: ' + e.message); local = null; saveMode('online'); }
  }
  buildMenu();
  makeWindow(local ? 'http://localhost:' + local.port : SITE_URL);
});
app.on('window-all-closed', () => {
  if (job) { job.cancel = true; try { job.p.kill(); } catch (e) {} }
  if (dubSrv) { try { dubSrv.close(); } catch (e) {} }
  if (local) { try { local.close(); } catch {} }
  app.quit();
});
