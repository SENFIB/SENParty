const { app, BrowserWindow, dialog, clipboard, Menu } = require('electron');
const os = require('os');
const path = require('path');
const { startLocal, prefetch } = require('./localserver');

const SITE_URL = 'https://senparty.efmfib-1373.workers.dev';
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');

let win = null;
let local = null;

const lanIPs = () => {
  const out = [];
  const n = os.networkInterfaces();
  for (const k in n) for (const i of n[k] || []) if (i.family === 'IPv4' && !i.internal) out.push(i.address);
  return out;
};

async function showAddr() {
  if (!local) return;
  const list = lanIPs().map((ip) => 'http://' + ip + ':' + local.port);
  if (!list.length) {
    await dialog.showMessageBox(win, {
      type: 'warning', title: 'SENParty', message: 'به هیچ شبکه‌ای وصل نیستی',
      detail: 'لپ‌تاپ را به وای‌فای وصل کن، یا هات‌اسپات ویندوز را روشن کن (تنظیمات ← شبکه و اینترنت ← هات‌اسپات سیار). بعد از منوی بالا (کلید Alt) «آدرس شبکه محلی» را بزن.',
    });
    return;
  }
  clipboard.writeText(list[0]);
  await dialog.showMessageBox(win, {
    type: 'info', title: 'SENParty', message: 'این آدرس را به دوستانت بده',
    detail: list.join('\n') + '\n\n(اولین آدرس کپی شد.)\nدوستانت باید به همین وای‌فای یا هات‌اسپات وصل باشند و این آدرس را در مرورگر گوشی یا لپ‌تاپ باز کنند.\nاگر ویندوز درباره‌ی فایروال پرسید، «اجازه بده» (Allow) را بزن.\nبعد از آن هر نامی و هر رمزی بنویسند، نیازی به کد اشتراک نیست.',
  });
}

function makeWindow(url) {
  win = new BrowserWindow({
    width: 1250, height: 820, title: 'SENParty',
    autoHideMenuBar: true, backgroundColor: '#07080d',
  });
  win.loadURL(url);
}

app.whenReady().then(async () => {
  const dir = path.join(app.getPath('userData'), 'local');
  prefetch(SITE_URL, dir).catch(() => {});
  const r = await dialog.showMessageBox({
    type: 'question', title: 'SENParty', noLink: true,
    message: 'حالت اجرا را انتخاب کن',
    detail: 'آنلاین: مثل همیشه، با اینترنت.\nشبکه محلی: بدون اینترنت، فقط با وای‌فای یا هات‌اسپات. این دستگاه سرور اتاق می‌شود.',
    buttons: ['🌐 آنلاین (با اینترنت)', '📶 شبکه محلی (بدون اینترنت)'],
    defaultId: 0, cancelId: 0,
  });
  if (r.response === 1) {
    try { local = await startLocal({ dir, site: SITE_URL, port: 8787 }); }
    catch (e) { dialog.showErrorBox('SENParty', 'راه‌اندازی شبکه محلی ناموفق بود: ' + e.message); }
  }
  if (local) {
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: '📶 آدرس شبکه محلی', click: showAddr },
      { label: '🔄 تازه‌سازی', role: 'reload' },
      { label: '⛶ تمام‌صفحه', role: 'togglefullscreen' },
    ]));
    makeWindow('http://localhost:' + local.port);
    win.webContents.once('did-finish-load', showAddr);
  } else makeWindow(SITE_URL);
});

app.on('window-all-closed', () => {
  if (local) local.close();
  app.quit();
});
