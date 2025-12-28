const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  onSendItem: (item) => ipcRenderer.send("item:add", item),
  onClearItem: (callback) => ipcRenderer.on("item:clear", callback),
  onAddItem: (callback) => ipcRenderer.on("item:add", callback),
});
