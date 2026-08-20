const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktopCompany", {
  getState: () => ipcRenderer.invoke("company:get-state"),
  setIgnoreMouse: (ignore) => ipcRenderer.send("company:ignore-mouse", ignore),
  close: () => ipcRenderer.send("company:close")
});
