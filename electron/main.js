const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });

  win.setContentProtection(true);
  win.loadFile(path.join(__dirname, "../www/index.html"));
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
