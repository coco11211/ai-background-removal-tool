# Build Instructions

## Prerequisites

Before building, ensure you have:

- **Node.js** 18.x or later
- **npm** 9.x or later
- **Windows 11** (for building Windows installers)
- **Git** for version control
- **Internet connection** for initial dependency download

## Initial Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-background-removal-tool.git
cd ai-background-removal-tool
```

### 2. Install Dependencies

```bash
npm install
```

**Note**: The first install will download Electron binaries (~100MB). If you encounter network issues:

```bash
# Use a different Electron mirror
npm install --electron-mirror=https://npmmirror.com/mirrors/electron/

# Or use Electron cache
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm install
```

## Development Build

### Start Development Server

```bash
npm run dev
```

This will:
1. Start webpack dev server on port 3000
2. Compile TypeScript main process
3. Launch Electron with hot reload

The app will open automatically with DevTools enabled.

### Development Features

- **Hot Reload**: Changes to React components reload automatically
- **DevTools**: Press `Ctrl+Shift+I` to open Chrome DevTools
- **Source Maps**: Full debugging support
- **Fast Compilation**: Incremental TypeScript compilation

## Production Build

### Full Build Process

```bash
# 1. Build both main and renderer
npm run build

# 2. Test the build
npm start

# 3. Package for Windows
npm run package
```

### Build Output

```
release/
├── win-unpacked/                              # Unpacked application
│   └── AI Background Removal.exe              # Executable
├── AI-Background-Removal-Setup-1.0.0.exe     # NSIS Installer
└── AI-Background-Removal-Portable-1.0.0.exe  # Portable version
```

## Build Targets

### Windows Installer (NSIS)

```bash
npm run package
```

Creates a full installer with:
- Desktop shortcut
- Start Menu entry
- Uninstaller
- File associations
- Auto-update support

### Portable Executable

```bash
npm run package
```

The portable version:
- No installation required
- Runs from any location
- Perfect for USB drives
- Settings stored locally

### Directory Build (Testing)

```bash
npm run package:dir
```

Creates unpacked application in `release/win-unpacked/` without installer. Useful for:
- Quick testing
- Debugging packaging issues
- CI/CD pipelines

## Code Signing (Production)

For official releases, code signing is required:

### 1. Obtain Certificate

Get a code signing certificate from:
- DigiCert
- Sectigo
- GlobalSign
- Other trusted CA

### 2. Configure Signing

Create `.env` file:

```env
CSC_LINK=C:\path\to\certificate.pfx
CSC_KEY_PASSWORD=your_password_here
```

Or set environment variables:

```bash
set CSC_LINK=C:\path\to\certificate.pfx
set CSC_KEY_PASSWORD=your_password

npm run dist
```

### 3. Verify Signature

After building:

```powershell
# Check signature
Get-AuthenticodeSignature "release\*.exe"
```

## Troubleshooting

### Issue: Electron fails to download

**Solution 1**: Use mirror
```bash
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm install
```

**Solution 2**: Manual download
```bash
# Download Electron separately
npm install electron --force

# Then install other dependencies
npm install --ignore-scripts
```

### Issue: Build fails with TypeScript errors

**Solution**: Clean and rebuild
```bash
# Remove build artifacts
rm -rf dist node_modules package-lock.json

# Reinstall
npm install

# Rebuild
npm run build
```

### Issue: NSIS installer fails to create

**Solution**: Install NSIS (Windows only)
```bash
# Using Chocolatey
choco install nsis

# Or download from https://nsis.sourceforge.io/
```

### Issue: Large bundle size

**Solution**: Analyze and optimize
```bash
# Analyze bundle
npm run build:renderer -- --analyze

# Optimize images in assets/
# Remove unused dependencies
```

### Issue: GPU acceleration not working

**Solution**: Check WebGL support
```javascript
// In DevTools console
const gl = document.createElement('canvas').getContext('webgl');
console.log(gl ? 'WebGL supported' : 'WebGL not supported');
```

## CI/CD Integration

### GitHub Actions

The project includes `.github/workflows/build.yml` for automated builds:

- **On Push**: Builds and tests
- **On Tag**: Creates release with installers
- **On PR**: Validates build

### Manual Release

```bash
# 1. Update version
npm version patch|minor|major

# 2. Build
npm run dist

# 3. Test installer
# Install and run the exe

# 4. Create release
git push --tags

# 5. Upload to GitHub releases
# Use the artifacts from release/ folder
```

## Performance Optimization

### Production Optimizations

The build process automatically:
- Minifies JavaScript
- Removes source maps
- Tree-shakes unused code
- Compresses assets
- Optimizes images

### Bundle Analysis

```bash
# Analyze webpack bundle
npm run build:renderer -- --analyze

# Opens interactive bundle analyzer
```

### Size Optimization Tips

1. **Remove DevDependencies**
   ```json
   "files": ["dist/**/*", "assets/**/*"]
   ```

2. **Exclude unnecessary files**
   ```json
   "build": {
     "files": ["!**/*.map", "!**/node_modules/**"]
   }
   ```

3. **Use asar archive**
   ```json
   "build": {
     "asar": true
   }
   ```

## Testing the Build

### Smoke Testing

After building, test these features:

- [ ] App launches without errors
- [ ] Can select and load images
- [ ] Background removal works
- [ ] Can save processed images
- [ ] Settings persist
- [ ] System tray works
- [ ] Auto-update check works (requires server)

### Installation Testing

- [ ] Installer runs without admin rights
- [ ] Desktop shortcut created
- [ ] Start Menu entry created
- [ ] File associations work
- [ ] Uninstaller works correctly

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | Environment (development/production) | No |
| `CSC_LINK` | Code signing certificate path | Production only |
| `CSC_KEY_PASSWORD` | Certificate password | Production only |
| `GH_TOKEN` | GitHub token for auto-update | Production only |

## Build Platforms

### Current Support
- ✅ Windows 11 (x64, ARM64)

### Future Support (Planned)
- 🔄 Windows 10
- 🔄 macOS (Apple Silicon, Intel)
- 🔄 Linux (AppImage, deb, rpm)

## Resources

- [Electron Builder Docs](https://www.electron.build/)
- [Webpack Configuration](https://webpack.js.org/configuration/)
- [TypeScript Compiler Options](https://www.typescriptlang.org/tsconfig)
- [NSIS Documentation](https://nsis.sourceforge.io/Docs/)

## Support

For build issues:
1. Check this documentation
2. Search [GitHub Issues](../../issues)
3. Open a new issue with build logs

---

Happy building! 🚀
