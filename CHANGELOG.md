# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-11-19

### Added
- Initial release
- AI-powered background removal using TensorFlow.js and MediaPipe
- Modern Windows 11 Fluent Design UI
- Batch processing support
- Drag and drop file upload
- Multiple background options (transparent, white, black)
- System tray integration
- Auto-update functionality
- Support for JPG, PNG, WEBP, and BMP formats
- Real-time preview of original and processed images
- Hardware-accelerated processing with WebGL
- Comprehensive error handling and logging
- Production-ready Windows installer
- Portable executable option
- File association support
- Desktop and Start Menu shortcuts

### Technical Details
- Built with Electron 28
- React 18 for UI
- TypeScript for type safety
- Webpack 5 for bundling
- Electron Builder for packaging
- MediaPipe SelfieSegmentation model
- Local processing for privacy

### Known Issues
- First-time model loading requires internet connection
- Processing very large images (>4K) may be slow on older hardware
- GPU acceleration requires WebGL-compatible graphics drivers

---

## Future Releases

See [Roadmap](README.md#-roadmap) for planned features.
