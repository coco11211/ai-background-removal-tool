# Architecture Documentation

## Overview

AI Background Removal is built using the Electron framework with a clear separation between the main process (Node.js) and renderer process (React + TensorFlow.js).

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Electron App                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────┐         ┌────────────────────┐  │
│  │   Main Process   │ ←─IPC─→ │ Renderer Process  │  │
│  │   (Node.js)      │         │   (React + Web)   │  │
│  ├──────────────────┤         ├────────────────────┤  │
│  │                  │         │                    │  │
│  │ • Window Mgmt    │         │ • React UI        │  │
│  │ • File System    │         │ • TensorFlow.js   │  │
│  │ • Auto-updater   │         │ • Image Preview   │  │
│  │ • System Tray    │         │ • AI Processing   │  │
│  │ • Settings Store │         │ • User Input      │  │
│  │ • IPC Handlers   │         │                   │  │
│  └──────────────────┘         └────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Components

### Main Process (`src/main/`)

#### main.ts
- **Purpose**: Application entry point
- **Responsibilities**:
  - Create and manage browser windows
  - Handle application lifecycle
  - System tray integration
  - Auto-update management
  - IPC communication setup

Key functions:
- `createWindow()`: Creates the main application window
- `createTray()`: Sets up system tray
- IPC handlers for file operations and settings

#### preload.ts
- **Purpose**: Secure bridge between main and renderer
- **Responsibilities**:
  - Expose safe APIs to renderer via contextBridge
  - Validate IPC messages
  - Type-safe communication

Exposed APIs:
- `selectFile()`: Open file dialog
- `saveFile()`: Save processed image
- `getSetting()` / `setSetting()`: Settings management
- Update notification handlers

### Renderer Process (`src/renderer/`)

#### App.tsx
- **Purpose**: Main application component
- **State Management**:
  - File list management
  - Selected file tracking
  - Processing state
  - Background remover instance

Key features:
- File upload handling (drag & drop, file picker)
- Batch processing coordination
- UI state management

#### Components

**FileList.tsx**
- Displays uploaded files in sidebar
- Shows processing status
- Handles file selection

**DropZone.tsx**
- Drag and drop interface
- File picker trigger
- Visual feedback for drag operations

**BackgroundRemover.tsx**
- TensorFlow.js integration
- MediaPipe model loading
- Image segmentation
- Background replacement

## Data Flow

### Image Processing Flow

```
User Action
    ↓
Select/Drop Files
    ↓
Main Process (File System) → Read File
    ↓
Renderer (Convert to DataURL)
    ↓
Add to File List
    ↓
User Clicks "Process"
    ↓
BackgroundRemover.removeBackground()
    ↓
TensorFlow.js Segmentation
    ↓
Apply Mask & Background
    ↓
Update UI with Result
    ↓
User Clicks "Save"
    ↓
Main Process (Save to Disk)
```

### Settings Flow

```
User Changes Setting
    ↓
Renderer → IPC → Main Process
    ↓
electron-store (Persistent Storage)
    ↓
Main Process → IPC → Renderer
    ↓
UI Updates
```

## Technologies

### Core
- **Electron 28**: Desktop framework
- **React 18**: UI library
- **TypeScript 5**: Type safety
- **Webpack 5**: Module bundling

### AI/ML
- **TensorFlow.js 4**: ML framework
- **MediaPipe SelfieSegmentation**: Person segmentation model
- **WebGL Backend**: GPU acceleration

### Build Tools
- **Electron Builder**: Application packaging
- **ts-loader**: TypeScript compilation
- **webpack-dev-server**: Development server

### Utilities
- **electron-log**: Logging
- **electron-store**: Settings persistence
- **electron-updater**: Auto-update

## Security Model

### Context Isolation
- Renderer process is isolated from main process
- No direct Node.js access in renderer
- Communication only via secure IPC

### Content Security Policy
```
default-src 'self'
script-src 'self' 'unsafe-eval'  # Required for TensorFlow.js
style-src 'self' 'unsafe-inline' # Required for React
img-src 'self' data: blob:       # For image processing
```

### IPC Validation
- All IPC messages are validated
- Type-safe communication
- No arbitrary code execution

## Performance Optimizations

### GPU Acceleration
- WebGL backend for TensorFlow.js
- Hardware-accelerated image processing
- Efficient tensor operations

### Memory Management
- Tensor disposal after processing
- Canvas cleanup
- Lazy model loading

### Code Splitting
- Separate main and renderer bundles
- On-demand component loading
- Optimized webpack chunks

## Build Process

### Development
```
npm run dev
├── webpack-dev-server (renderer)
└── tsc watch (main)
```

### Production
```
npm run build
├── webpack production build (renderer)
├── tsc build (main)
└── electron-builder package
```

## File Structure

```
dist/
├── main.js              # Main process bundle
├── preload.js           # Preload script
└── renderer/
    ├── index.html       # HTML shell
    └── renderer.js      # React bundle

release/
├── win-unpacked/        # Unpacked Windows app
└── *.exe                # Windows installers
```

## Extension Points

### Adding New Features

1. **New IPC Handler**: Add in main.ts and preload.ts
2. **New UI Component**: Create in `src/renderer/components/`
3. **New AI Model**: Extend BackgroundRemover class
4. **New Settings**: Add to electron-store defaults

### Custom Builds

- Modify `package.json` build configuration
- Update `webpack.renderer.config.js` for custom bundling
- Add build scripts in `package.json`

## Testing Strategy

### Unit Tests (Planned)
- React components (Jest + React Testing Library)
- Business logic (Jest)
- Utility functions

### Integration Tests (Planned)
- IPC communication
- File operations
- Settings persistence

### E2E Tests (Planned)
- Complete user workflows
- Image processing pipeline
- UI interactions

## Monitoring & Logging

### Logs Location
```
Windows: %APPDATA%\ai-background-removal\logs\
```

### Log Levels
- `error`: Critical failures
- `warn`: Non-critical issues
- `info`: General information
- `debug`: Detailed debugging (dev only)

## Future Enhancements

See [Roadmap](../README.md#-roadmap) for planned features.

---

For questions about architecture, open a discussion on GitHub.
