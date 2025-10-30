const { app, BrowserWindow, screen, session } = require('electron');
const path = require('path');

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  const mainWindow = new BrowserWindow({
    width: width,
    height: height,

    icon: path.join(__dirname, 'icons/free-icon-padlock-1371160.png'),
    
    x: 0,
    y: 0,
    
    show: false, 
    frame: true,
    titleBarStyle: 'default',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      scrollBounce: false,
      webSecurity: false,
      frame: true,
      titleBarStyle: 'default',
      webSecurity: false
    }
    
  });
  mainWindow.setMenuBarVisibility(false);
  mainWindow.webContents.openDevTools()
  mainWindow.setAutoHideMenuBar(true);
  mainWindow.loadURL(
    process.env.NODE_ENV === 'development' 
      ? 'http://localhost:3000' 
      : `file://${path.join(__dirname, 'client/build/index.html')}`
  );
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.maximize();
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }
}
app.whenReady().then(createWindow);