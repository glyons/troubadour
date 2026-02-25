@echo off
REM Local server to test the built app

echo.
echo ========================================
echo Jim's Guitar Songbook - Local Server
echo ========================================
echo.

if not exist "app\dist" (
    echo ERROR: Built app not found. 
    echo Please run build.bat first to build the app.
    pause
    exit /b 1
)

echo To serve the app locally, you need Python or Node.js
echo.

echo Checking for Python...
python --version >nul 2>&1
if !errorlevel! equ 0 (
    echo Found Python. Starting server...
    echo.
    echo Open your browser to: http://localhost:8000
    echo.
    cd app\dist
    python -m http.server 8000
    exit /b 0
)

echo Checking for Node.js...
npx --version >nul 2>&1
if !errorlevel! equ 0 (
    echo Found Node.js. Installing http-server...
    npx http-server app\dist -p 8000
    exit /b 0
)

echo.
echo ERROR: Neither Python nor Node.js found.
echo Please install one of these to run a local server.
echo.
pause
exit /b 1
