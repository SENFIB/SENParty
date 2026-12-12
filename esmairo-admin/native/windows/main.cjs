const { app, BrowserWindow, Menu, dialog, shell } = require('electron');
const path = require('node:path');
const { origin } = require('./config.json');
let win;

function https(raw) {
  try {
    const url = new URL(raw);
    if (url.protocol === 'https:' && !url.username && !url.password) return url;
  } catch { /* deny non-web navigation */ }
}
function launch() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    title: 'ESMAIRO Admin', icon: path.join(__dirname, 'icon.ico'),
    backgroundColor: '#0d0e12', width: 1300, height: 870, minWidth: 390, minHeight: 540,
    webPreferences: {
      contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true,
      devTools: false, webviewTag: false, allowRunningInsecureContent: false,
    },
  });
  const page = win.webContents;
  page.session.setPermissionRequestHandler((_, permission, done, details) => {
    done(permission === 'clipboard-sanitized-write' && https(details.requestingUrl)?.origin === origin);
  });
  page.on('will-navigate', (e, target) => { if (https(target)?.origin !== origin) e.preventDefault(); });
  page.on('will-redirect', (e, target, _inPlace, main) => {
    if (main && https(target)?.origin !== origin) e.preventDefault();
  });
  page.setWindowOpenHandler(({ url }) => {
    const link = https(url);
    if (link) shell.openExternal(link.href).catch(() => {});
    return { action: 'deny' };
  });
  async function load() {
    try { await win.loadURL(origin); }
    catch {
      if (win.isDestroyed()) return;
      const { response } = await dialog.showMessageBox(win, { type: 'warning', title: 'ESMAIRO Admin',
        message: 'اتصال برقرار نشد. اینترنت را بررسی کنید.', buttons: ['تلاش دوباره', 'خروج'] });
      if (response === 0) load(); else app.quit();
    }
  }
  load();
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (!win || win.isDestroyed()) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(launch);
  app.on('window-all-closed', () => app.quit());
}
