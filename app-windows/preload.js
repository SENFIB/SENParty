const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('senApp', {
  info: () => ipcRenderer.sendSync('sen:info'),
  setMode: (m) => ipcRenderer.invoke('sen:mode', m),
  copy: (t) => ipcRenderer.send('sen:copy', String(t)),
});
