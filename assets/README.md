# Assets Directory

This directory contains application assets for the Windows build.

## Icon Files Needed

For a complete Windows build, you need to generate the following icon files from `icon.svg`:

1. **icon.png** (512x512) - Used for macOS and Linux builds
2. **icon.ico** - Windows icon file with multiple sizes (16x16, 32x32, 48x48, 64x64, 128x128, 256x256)

### Generating Icons

You can use online tools or command-line utilities:

**Using ImageMagick:**
```bash
# Convert SVG to PNG
convert -background none icon.svg -resize 512x512 icon.png

# Create ICO from PNG
convert icon.png -define icon:auto-resize=256,128,64,48,32,16 icon.ico
```

**Using online tools:**
- https://www.icoconverter.com/
- https://convertio.co/svg-ico/
- https://cloudconvert.com/svg-to-ico

For development and testing, the build process will work without these files, but will display a default Electron icon.
