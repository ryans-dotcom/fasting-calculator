const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('foldfallSteam', {
  ready: () => ipcRenderer.invoke('steam:ready'),
  top: id => ipcRenderer.invoke('steam:top', id),
  post: (id, value) => ipcRenderer.invoke('steam:post', id, value),
});
