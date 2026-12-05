const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('senApp', {
  info: () => ipcRenderer.sendSync('sen:info'),
  setMode: (m) => ipcRenderer.invoke('sen:mode', m),
  copy: (t) => ipcRenderer.send('sen:copy', String(t)),
  path: (f) => { try { return (webUtils && webUtils.getPathForFile(f)) || ''; } catch (e) { return ''; } },
  devId: () => ipcRenderer.invoke('sen:devid'),
  dubOk: () => ipcRenderer.sendSync('sen:dubok'),
  dubProbe: (s) => ipcRenderer.invoke('sen:dubprobe', s),
  dubOpen: (s, i) => ipcRenderer.invoke('sen:dubopen', s, i),
});
