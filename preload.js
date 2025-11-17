import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // File operations
  saveFile: (filePath, data) => ipcRenderer.invoke('save-file', filePath, data),
  exportFile: (filePath, data, format) => ipcRenderer.invoke('export-file', filePath, data, format),
  showSaveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options),
  showOpenDialog: (options) => ipcRenderer.invoke('show-open-dialog', options),
  showExportDialog: (format) => ipcRenderer.invoke('show-export-dialog', format),
  readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),

  // Menu events
  onMenuNewFile: (callback) => ipcRenderer.on('menu-new-file', callback),
  onMenuSaveFile: (callback) => ipcRenderer.on('menu-save-file', callback),
  onFileOpened: (callback) => ipcRenderer.on('file-opened', callback),
  onMenuExport: (callback) => ipcRenderer.on('menu-export', callback),

  // Remove listeners
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel)
});

