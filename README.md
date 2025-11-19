# 🎨 AI Background Removal - Windows 11 Edition

A professional, production-ready desktop application for removing backgrounds from images using AI-powered segmentation. Built specifically for Windows 11 with modern Fluent Design principles.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%2011-0078D4.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- **AI-Powered Background Removal**: Uses TensorFlow.js with MediaPipe SelfieSegmentation for accurate, real-time background removal
- **Windows 11 Native Design**: Modern Fluent Design UI with acrylic effects, rounded corners, and smooth animations
- **Batch Processing**: Process multiple images at once with queue management
- **Flexible Output Options**: Export with transparent background, white background, or black background
- **Drag & Drop Support**: Intuitive file handling with drag-and-drop or file picker
- **System Tray Integration**: Minimize to tray for quick access
- **Auto-Updates**: Built-in update mechanism to keep the app current
- **High Performance**: Hardware-accelerated processing using WebGL
- **No Internet Required**: All processing happens locally on your machine
- **Privacy Focused**: Your images never leave your computer

## 📋 Requirements

- **Operating System**: Windows 11 (22H2 or later recommended)
- **RAM**: Minimum 4GB, 8GB recommended
- **GPU**: Any GPU with WebGL support
- **Storage**: 500MB free space
- **Internet**: Only required for initial download and updates

## 🚀 Installation

### Option 1: Installer (Recommended)

1. Download the latest `AI-Background-Removal-Setup-1.0.0.exe` from the [Releases](../../releases) page
2. Run the installer
3. Follow the installation wizard
4. Launch the app from Start Menu or Desktop shortcut

### Option 2: Portable Version

1. Download `AI-Background-Removal-Portable-1.0.0.exe`
2. Run the executable directly - no installation required
3. Perfect for USB drives or temporary usage

## 🎯 Usage

### Quick Start

1. **Launch the Application**
   - Open from Start Menu or Desktop shortcut
   - The app will load the AI model on first launch (takes a few seconds)

2. **Add Images**
   - Drag and drop image files onto the window
   - Or click "Select Files" to browse
   - Supports: JPG, PNG, WEBP, BMP formats

3. **Process Images**
   - Click on any image in the sidebar to preview
   - Choose background type (Transparent/White/Black)
   - Click "Process Image" for single image
   - Or "Process All" to batch process all images

4. **Save Results**
   - After processing, click "Save Image"
   - Choose your destination folder
   - Images are saved as PNG with transparency support

### Advanced Features

#### Batch Processing
- Add multiple images to the queue
- Click "Process All" to process them sequentially
- Monitor progress in the sidebar with status badges

#### Background Options
- **Transparent**: PNG with alpha channel (default)
- **White**: Solid white background
- **Black**: Solid black background

#### System Tray
- Click the X button to minimize to system tray
- Right-click tray icon for quick actions
- Double-click tray icon to restore window

## 🛠️ Development

### Prerequisites

- Node.js 18.x or later
- npm 9.x or later
- Git

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-background-removal-tool.git
cd ai-background-removal-tool

# Install dependencies
npm install

# Run in development mode
npm run dev
```

### Project Structure

```
ai-background-removal-tool/
├── src/
│   ├── main/           # Electron main process
│   │   ├── main.ts     # Main entry point
│   │   └── preload.ts  # Preload script (IPC bridge)
│   └── renderer/       # React renderer process
│       ├── components/ # React components
│       ├── App.tsx     # Main app component
│       ├── index.tsx   # Renderer entry point
│       └── styles.css  # Global styles
├── assets/             # Application assets (icons, etc.)
├── dist/               # Compiled output
├── release/            # Built installers
└── package.json        # Project configuration
```

### Build Commands

```bash
# Development mode with hot reload
npm run dev

# Build renderer (React app)
npm run build:renderer

# Build main process (Electron)
npm run build:main

# Build everything
npm run build

# Package for Windows (creates installer)
npm run package

# Create distribution packages
npm run dist
```

### Technology Stack

- **Framework**: Electron 28.x
- **UI Library**: React 18.x
- **Language**: TypeScript 5.x
- **AI Model**: TensorFlow.js + MediaPipe SelfieSegmentation
- **Build Tool**: Webpack 5.x
- **Packager**: Electron Builder 24.x

## 🏗️ Building for Production

### Create Windows Installer

```bash
# Build and package the application
npm run package

# Output will be in the release/ directory:
# - AI-Background-Removal-Setup-1.0.0.exe (Installer)
# - AI-Background-Removal-Portable-1.0.0.exe (Portable)
```

### Code Signing (Optional)

For production releases, code signing is recommended:

1. Obtain a code signing certificate
2. Configure in `package.json`:

```json
{
  "build": {
    "win": {
      "certificateFile": "path/to/cert.pfx",
      "certificatePassword": "your-password"
    }
  }
}
```

3. Build with: `npm run dist`

## 📝 Configuration

### User Settings

Settings are stored in:
```
C:\Users\{YourUsername}\AppData\Roaming\ai-background-removal\config.json
```

### Logs

Application logs are stored in:
```
C:\Users\{YourUsername}\AppData\Roaming\ai-background-removal\logs\
```

## 🔧 Troubleshooting

### App won't start
- Ensure Windows 11 is up to date
- Check if antivirus is blocking the app
- Try running as administrator

### Model fails to load
- Check internet connection (first time only)
- Clear app data and restart
- Ensure WebGL is enabled in your system

### Processing is slow
- Close other GPU-intensive applications
- Ensure your GPU drivers are up to date
- Try processing smaller images first

### Images not saving
- Check write permissions in target folder
- Ensure sufficient disk space
- Try a different save location

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- TensorFlow.js team for the amazing ML framework
- MediaPipe for the SelfieSegmentation model
- Electron team for the desktop framework
- All contributors and users

## 📧 Support

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@example.com

## 🗺️ Roadmap

- [ ] Support for more AI models (U2-Net, MODNet)
- [ ] Batch export with custom naming
- [ ] Background replacement with custom images
- [ ] Edge refinement tools
- [ ] Keyboard shortcuts
- [ ] Multi-language support
- [ ] Cloud sync for settings
- [ ] Plugin system for extensions

---

**Made with ❤️ for Windows 11**

*Star ⭐ this repository if you find it useful!*
