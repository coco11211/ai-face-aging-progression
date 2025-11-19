import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  selectImage: () => ipcRenderer.invoke('select-image'),
  saveImage: (imageData: string, suggestedName: string) =>
    ipcRenderer.invoke('save-image', imageData, suggestedName),
  getBackendUrl: () => ipcRenderer.invoke('get-backend-url'),
  getAppVersion: () => ipcRenderer.invoke('get-app-version')
});

// Type definitions for TypeScript
export interface ElectronAPI {
  selectImage: () => Promise<{ path: string; data: string } | null>;
  saveImage: (imageData: string, suggestedName: string) => Promise<string | null>;
  getBackendUrl: () => Promise<string>;
  getAppVersion: () => Promise<string>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
