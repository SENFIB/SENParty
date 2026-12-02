const { app, BrowserWindow } = require('electron');

const SITE_URL = 'https://senparty.efmfib-1373.workers.dev';

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const win = new BrowserWindow({
    width: 1250,
    height: 820,
    title: 'SENParty',
    autoHideMenuBar: true,
    backgroundColor: '#07080d'
  });
  win.loadURL(SITE_URL);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
