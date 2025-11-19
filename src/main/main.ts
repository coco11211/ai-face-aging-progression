import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { spawn, ChildProcess } from 'child_process';
import log from 'electron-log';

let mainWindow: BrowserWindow | null = null;
let pythonProcess: ChildProcess | null = null;
const isDev = process.env.NODE_ENV === 'development';

// Configure logging
log.transports.file.level = 'info';
log.transports.console.level = 'debug';

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#f0f0f0',
    titleBarStyle: 'default',
    icon: path.join(__dirname, '../resources/icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    show: false
  });

  // Load the app
  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Start Python backend server
function startPythonBackend(): void {
  const pythonPath = isDev
    ? path.join(__dirname, '../../python-backend/main.py')
    : path.join(process.resourcesPath, 'python-backend/main.py');

  const pythonExecutable = isDev ? 'python' : 'python';

  if (!fs.existsSync(pythonPath)) {
    log.error(`Python backend not found at: ${pythonPath}`);
    return;
  }

  log.info(`Starting Python backend from: ${pythonPath}`);

  pythonProcess = spawn(pythonExecutable, [pythonPath], {
    cwd: path.dirname(pythonPath),
    env: { ...process.env, PYTHONUNBUFFERED: '1' }
  });

  pythonProcess.stdout?.on('data', (data) => {
    log.info(`Python: ${data.toString().trim()}`);
  });

  pythonProcess.stderr?.on('data', (data) => {
    log.error(`Python Error: ${data.toString().trim()}`);
  });

  pythonProcess.on('close', (code) => {
    log.info(`Python process exited with code ${code}`);
  });

  pythonProcess.on('error', (err) => {
    log.error(`Failed to start Python process: ${err.message}`);
  });
}

// Stop Python backend server
function stopPythonBackend(): void {
  if (pythonProcess) {
    pythonProcess.kill();
    pythonProcess = null;
  }
}

// IPC Handlers
ipcMain.handle('select-image', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openFile'],
    filters: [
      { name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'bmp', 'gif'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    const imageData = fs.readFileSync(filePath);
    return {
      path: filePath,
      data: `data:image/${path.extname(filePath).slice(1)};base64,${imageData.toString('base64')}`
    };
  }

  return null;
});

ipcMain.handle('save-image', async (_event, imageData: string, suggestedName: string) => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    defaultPath: suggestedName,
    filters: [
      { name: 'PNG Image', extensions: ['png'] },
      { name: 'JPEG Image', extensions: ['jpg', 'jpeg'] }
    ]
  });

  if (!result.canceled && result.filePath) {
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    fs.writeFileSync(result.filePath, buffer);
    return result.filePath;
  }

  return null;
});

ipcMain.handle('get-backend-url', () => {
  return 'http://localhost:8000';
});

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

// App lifecycle
app.whenReady().then(() => {
  createWindow();
  startPythonBackend();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  stopPythonBackend();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopPythonBackend();
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  log.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (error) => {
  log.error('Unhandled Rejection:', error);
});
