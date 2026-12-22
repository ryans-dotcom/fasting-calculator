const { app, BrowserWindow, ipcMain, Menu } = require('electron'), path = require('path');
const appId = require('./package.json').steamAppId; // 0 until Steam gives you one
let board = null, pump = null, steam = null;

function connect() { // returns false when Steam wants to relaunch us itself
  if (!appId) return true;
  try {
    steam = require('steamworks-ffi-node').default.getInstance();
    steam.setSdkPath(path.join(app.isPackaged ? process.resourcesPath : __dirname, 'steamworks_sdk'));
    if (app.isPackaged && steam.restartAppIfNecessary(appId)) return false;
    if (steam.init({ appId })) { board = require('./scores.js')(steam); pump = setInterval(() => steam.runCallbacks(), 100); }
  } catch (e) { console.error('Steam is not available:', e.message); board = null; }
  return true;
}
ipcMain.handle('steam:ready', () => !!board);
ipcMain.handle('steam:top', (_, id) => { if (!board) throw new Error('offline'); return board.top(id); });
ipcMain.handle('steam:post', (_, id, v) => (board ? board.post(id, v).catch(() => false) : false));

if (!connect()) app.quit();
else app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({ width: 1280, height: 800, minWidth: 640, minHeight: 480, fullscreen: app.isPackaged, backgroundColor: '#17848a', title: 'Foldfall',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, devTools: !app.isPackaged } });
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', e => e.preventDefault());
  w.webContents.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && (k.key === 'F11' || (k.alt && k.key === 'Enter'))) { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); } });
  w.loadFile(path.join(__dirname, 'app/index.html'));
});
app.on('window-all-closed', () => app.quit());
app.on('will-quit', () => { clearInterval(pump); if (board) steam.shutdown(); });
