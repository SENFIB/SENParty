const { app, BrowserWindow, dialog, clipboard, Menu, ipcMain } = require('electron');
const os = require('os');
const fs = require('fs');
const path = require('path');
const { startLocal } = require('./localserver');
const SITE_URL = 'https://senparty.efmfib-1373.workers.dev';
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');
/* انتخاب صدای دوبلهٔ داخل فایل فیلم */
app.commandLine.appendSwitch('enable-blink-features', 'AudioVideoTracks');
let win = null;
let local = null;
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
      'پورت: ' + local.port + '\n' +
      'تعداد اتاق‌ها: ' + s.rooms + '\n' +
      'تعداد وصل‌شده‌ها: ' + s.clients + '\n' +
      'آدرس‌ها:\n' + (addrList().join('\n') || 'هیچ شبکه‌ای وصل نیست'),
  });
}
function buildMenu() {
  const base = [
    { label: '🔄 تازه‌سازی', role: 'reload' },
    { label: '⛶ تمام‌صفحه', role: 'togglefullscreen' },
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
  if (local) { try { local.close(); } catch {} }
  app.quit();
});
