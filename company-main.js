const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("node:path");

let companyWindow;

function createCompanyWindow() {
  const display = screen.getPrimaryDisplay();
  const { x, y, width, height } = display.workArea;

  companyWindow = new BrowserWindow({
    x,
    y,
    width,
    height,
    transparent: true,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "company-preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  companyWindow.setAlwaysOnTop(true, "screen-saver");
  companyWindow.loadFile("company.html");
  companyWindow.webContents.on("did-finish-load", () => {
    companyWindow.setIgnoreMouseEvents(true, { forward: true });
  });
}

app.whenReady().then(() => {
  ipcMain.handle("company:get-state", () => ({
    demoMode: process.argv.includes("--demo")
  }));

  ipcMain.on("company:close", () => {
    if (companyWindow && !companyWindow.isDestroyed()) companyWindow.close();
  });

  ipcMain.on("company:ignore-mouse", (_event, ignore) => {
    if (companyWindow && !companyWindow.isDestroyed()) {
      companyWindow.setIgnoreMouseEvents(Boolean(ignore), { forward: true });
    }
  });

  createCompanyWindow();
});

app.on("window-all-closed", () => app.quit());
