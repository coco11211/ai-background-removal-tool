# Quick Start Guide

Get up and running with AI Background Removal in minutes!

## For Users

### Installation

1. **Download** the installer
   - Go to [Releases](../../releases)
   - Download `AI-Background-Removal-Setup-1.0.0.exe`

2. **Install**
   - Run the installer
   - Follow the wizard
   - Launch from Start Menu

3. **First Run**
   - App will load AI model (takes ~10 seconds)
   - Grant permissions if prompted

### Basic Usage

1. **Add Images**
   - Drag & drop images into the window
   - OR click "Select Files"

2. **Process**
   - Click on an image to preview
   - Choose background type
   - Click "Process Image"

3. **Save**
   - After processing, click "Save Image"
   - Choose location
   - Done! ✨

### Tips

- 💡 Use "Process All" for batch processing
- 💡 Transparent PNG works best for graphics
- 💡 White/Black backgrounds for prints
- 💡 Check system tray icon for quick access

## For Developers

### Setup (5 minutes)

```bash
# Clone
git clone https://github.com/yourusername/ai-background-removal-tool.git
cd ai-background-removal-tool

# Install
npm install

# Run
npm run dev
```

### Project Tour

```
src/
├── main/              # Electron main process
│   ├── main.ts        # App entry, window management
│   └── preload.ts     # IPC bridge
│
└── renderer/          # React app
    ├── App.tsx        # Main component
    ├── components/    # UI components
    └── styles.css     # Fluent Design styles
```

### Making Changes

1. **Edit** files in `src/`
2. **Save** - hot reload kicks in
3. **Test** in the Electron window
4. **Build** with `npm run build`

### Common Tasks

**Add a feature:**
```bash
# 1. Create component
src/renderer/components/MyFeature.tsx

# 2. Import in App.tsx
import MyFeature from './components/MyFeature';

# 3. Test
npm run dev
```

**Modify UI:**
```css
/* Edit src/renderer/styles.css */
.my-class {
  /* Use CSS variables */
  color: var(--accent-color);
  border-radius: var(--radius-md);
}
```

**Add IPC handler:**
```typescript
// In src/main/main.ts
ipcMain.handle('my-action', async () => {
  // Your code
});

// In src/main/preload.ts
contextBridge.exposeInMainWorld('electronAPI', {
  myAction: () => ipcRenderer.invoke('my-action')
});

// In src/renderer/App.tsx
const result = await window.electronAPI.myAction();
```

## Next Steps

### For Users
- 📖 Read [README](../README.md) for full features
- ❓ Check [FAQ](#faq) for common questions
- 🐛 Report issues on [GitHub](../../issues)

### For Developers
- 🏗️ See [ARCHITECTURE](ARCHITECTURE.md) for design
- 🔨 Read [BUILD](BUILD.md) for packaging
- 🤝 Check [CONTRIBUTING](../CONTRIBUTING.md) to help

## FAQ

**Q: Why is the first load slow?**
A: The AI model downloads on first run. It's cached after that.

**Q: Does it work offline?**
A: Yes! Only initial model download needs internet.

**Q: What image formats are supported?**
A: JPG, PNG, WEBP, BMP

**Q: Can I process videos?**
A: Not yet, but it's on the roadmap!

**Q: Is my data private?**
A: Yes! Everything processes locally. No cloud, no tracking.

**Q: How do I update?**
A: Auto-updates are enabled by default. Or download from releases.

**Q: Can I use this commercially?**
A: Yes! It's MIT licensed. See [LICENSE](../LICENSE).

## Getting Help

- 📚 [Documentation](../README.md)
- 💬 [Discussions](../../discussions)
- 🐛 [Issues](../../issues)
- 📧 support@example.com

---

**Happy background removing! 🎨✨**
