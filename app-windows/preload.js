const { contextBridge, ipcRenderer, webUtils } = require('electron');
const cbs = [];
ipcRenderer.on('sen:dubp', (_e, d) => {
  cbs.forEach((f) => { try { f(d); } catch (e) {} });
});
contextBridge.exposeInMainWorld('senApp', {
  info: () => ipcRenderer.sendSync('sen:info'),
  setMode: (m) => ipcRenderer.invoke('sen:mode', m),
  copy: (t) => ipcRenderer.send('sen:copy', String(t)),
  path: (f) => { try { return (webUtils && webUtils.getPathForFile(f)) || ''; } catch (e) { return ''; } },
  dubOk: () => ipcRenderer.sendSync('sen:dubok'),
  dubProbe: (s) => ipcRenderer.invoke('sen:dubprobe', s),
  dubMake: (s, i, d) => ipcRenderer.invoke('sen:dubmake', s, i, d),
  dubCancel: () => ipcRenderer.send('sen:dubcancel'),
  dubOn: (f) => { if (typeof f === 'function') cbs.push(f); },
});
