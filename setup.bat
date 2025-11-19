@echo off
REM AI Background Removal - Setup Script for Windows
REM This script sets up the development environment

echo ========================================
echo AI Background Removal - Setup
echo ========================================
echo.

REM Check Node.js installation
echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK
node --version
echo.

REM Check npm installation
echo [2/4] Checking npm installation...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)
echo npm: OK
npm --version
echo.

REM Install dependencies
echo [3/4] Installing dependencies...
echo This may take a few minutes...
echo.
npm install
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies!
    echo.
    echo Trying with alternative Electron mirror...
    npm config set electron_mirror https://npmmirror.com/mirrors/electron/
    npm install
    if %errorlevel% neq 0 (
        echo ERROR: Installation failed!
        pause
        exit /b 1
    )
)
echo Dependencies installed successfully!
echo.

REM Complete
echo [4/4] Setup complete!
echo.
echo ========================================
echo You can now run:
echo.
echo   npm run dev     - Start development server
echo   npm run build   - Build production version
echo   npm run package - Create Windows installer
echo.
echo See docs/QUICKSTART.md for more information.
echo ========================================
echo.
pause
