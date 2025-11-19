# Architecture Documentation

## Overview

AI Face Aging Progression is a desktop application built with a multi-process architecture:

```
┌─────────────────────────────────────────────────────┐
│                   Windows 11                        │
│  ┌───────────────────────────────────────────────┐ │
│  │           Electron Application                 │ │
│  │  ┌─────────────┐         ┌─────────────────┐  │ │
│  │  │    Main     │   IPC   │    Renderer     │  │ │
│  │  │   Process   │◄───────►│    Process      │  │ │
│  │  │  (Node.js)  │         │   (React UI)    │  │ │
│  │  └──────┬──────┘         └─────────────────┘  │ │
│  │         │                                      │ │
│  │         │ HTTP (localhost:8000)                │ │
│  │         ▼                                      │ │
│  │  ┌─────────────┐                              │ │
│  │  │   Python    │                              │ │
│  │  │   Backend   │                              │ │
│  │  │  (FastAPI)  │                              │ │
│  │  └─────────────┘                              │ │
│  └───────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

## Components

### 1. Main Process (Electron)
**Location**: `src/main/main.ts`

**Responsibilities**:
- Application lifecycle management
- Window creation and management
- Python backend process management
- Native OS integration (file dialogs, system tray)
- IPC communication with renderer
- Security enforcement

**Key Features**:
- Spawns and monitors Python backend
- Handles file system operations
- Manages application menus
- Coordinates shutdown sequence

### 2. Renderer Process (React)
**Location**: `src/renderer/`

**Responsibilities**:
- User interface rendering
- User interaction handling
- State management
- API communication with backend
- Image preview and display

**Key Components**:
- `App.tsx`: Main application logic
- `Header.tsx`: Application header with status
- `ImageUploader.tsx`: File selection
- `ImagePreview.tsx`: Before/after display
- `AgeSlider.tsx`: Age selection control
- `ProcessingButton.tsx`: Processing trigger

### 3. Preload Script
**Location**: `src/main/preload.ts`

**Responsibilities**:
- Exposes safe APIs to renderer
- Bridges main and renderer processes
- Enforces security boundaries

**Exposed APIs**:
- `selectImage()`: Open file dialog
- `saveImage()`: Save processed image
- `getBackendUrl()`: Get backend endpoint
- `getAppVersion()`: Get app version

### 4. Python Backend
**Location**: `python-backend/main.py`

**Responsibilities**:
- Image processing algorithms
- Face aging transformation
- REST API endpoints
- Health monitoring

**Endpoints**:
- `GET /health`: Health check
- `POST /process`: Process image for aging

## Data Flow

### Image Processing Flow

```
User selects image
       │
       ▼
Renderer: File dialog (via IPC)
       │
       ▼
Main: Returns file path + base64 data
       │
       ▼
Renderer: Display preview
       │
User adjusts age slider
       │
User clicks "Generate"
       │
       ▼
Renderer: POST to backend
       │
       ▼
Python: Process image
       │
       ▼
Python: Return base64 result
       │
       ▼
Renderer: Display result
       │
User clicks "Save"
       │
       ▼
Renderer: Save dialog (via IPC)
       │
       ▼
Main: Write file to disk
```

## Security Architecture

### Electron Security
1. **Context Isolation**: Enabled
2. **Node Integration**: Disabled in renderer
3. **Remote Module**: Disabled
4. **Preload Script**: Minimal API surface
5. **CSP**: Content Security Policy enforced

### IPC Security
- All IPC handlers validate input
- No direct file system access from renderer
- Sandboxed renderer process

### Backend Security
- Local-only binding (127.0.0.1)
- No external network access
- Input validation on all endpoints
- CORS restricted to localhost

## Build Architecture

### Development
```
webpack-dev-server ──► Renderer (Hot reload)

webpack --watch ──────► Main process

python main.py ───────► Backend server
```

### Production
```
webpack (production) ──► Bundled renderer

webpack (production) ──► Bundled main

electron-builder ─────► Windows installer
```

## Technology Stack

### Frontend Stack
- **Electron 28**: Application framework
- **React 18**: UI library
- **TypeScript 5**: Type safety
- **Webpack 5**: Module bundling
- **Axios**: HTTP client

### Backend Stack
- **Python 3.11**: Runtime
- **FastAPI**: Web framework
- **Uvicorn**: ASGI server
- **Pillow**: Image processing
- **NumPy**: Numerical operations
- **SciPy**: Scientific algorithms

### Build Stack
- **Electron Builder**: Packaging
- **NSIS**: Windows installer
- **ts-loader**: TypeScript compilation
- **Webpack Dev Server**: Development

## Performance Considerations

### Frontend
- React component memoization
- Lazy loading of components
- Efficient state updates
- Debounced slider updates

### Backend
- Async/await for I/O operations
- Efficient numpy operations
- Image size optimization
- Memory cleanup after processing

### IPC
- Minimal data transfer
- Base64 encoding for images
- Async IPC handlers
- No blocking operations

## Error Handling

### Frontend
- Try-catch blocks around API calls
- User-friendly error messages
- Fallback UI states
- Console logging for debugging

### Backend
- FastAPI exception handlers
- Structured error responses
- Request validation
- Comprehensive logging

### Main Process
- Uncaught exception handlers
- Unhandled rejection handlers
- Process monitoring
- Graceful shutdown

## Logging

### Electron
- `electron-log` for all processes
- Log files in user data directory
- Separate log levels for dev/prod

### Python
- Standard logging module
- INFO level for production
- DEBUG level for development
- Structured log messages

## Future Architecture Improvements

1. **Worker Threads**: Move heavy processing to workers
2. **GPU Acceleration**: CUDA/OpenCL support
3. **Model Loading**: Lazy load AI models
4. **Caching**: Cache processed images
5. **Queue System**: Background processing queue
6. **Plugins**: Plugin architecture for models
7. **Cloud Sync**: Optional cloud storage
8. **Multi-window**: Support multiple windows

## Deployment Architecture

```
Source Code
    │
    ├─► npm install
    ├─► pip install
    │
    ├─► webpack build
    │
    ├─► electron-builder
    │
    └─► Artifacts
         ├─► NSIS Installer (.exe)
         ├─► Portable App (.exe)
         └─► ZIP Archive (.zip)
```

## Testing Strategy

### Unit Tests
- React component tests
- Python function tests
- IPC handler tests

### Integration Tests
- Main ↔ Renderer communication
- Renderer ↔ Backend API
- End-to-end workflows

### E2E Tests
- Full application flow
- User scenarios
- Edge cases

## Monitoring

### Application Metrics
- Startup time
- Processing time
- Memory usage
- Error rates

### User Analytics (Optional)
- Feature usage
- Error tracking
- Performance metrics
- Crash reporting
