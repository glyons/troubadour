@echo off
REM Build script for Jim's Guitar Songbook
REM This script re-parses the PDF and rebuilds the web app

setlocal enabledelayedexpansion

echo.
echo ========================================
echo Troubadour - Build Script
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "Troubadour.pdf" (
    echo ERROR: PDF file not found. Please run this script from the Troubadour directory.
    pause
    exit /b 1
)

echo Step 1: Extracting songs from PDF...
python scripts\extract_songs.py
if !errorlevel! neq 0 (
    echo ERROR: Failed to extract songs from PDF
    pause
    exit /b 1
)

echo.
echo Step 2: Installing app dependencies...
cd app
if not exist "node_modules" (
    echo Installing npm packages...
    call npm install
    if !errorlevel! neq 0 (
        echo ERROR: Failed to install npm packages
        pause
        exit /b 1
    )
) else (
    echo npm packages already installed
)

echo.
echo Step 3: Building the app...
call npm run build
if !errorlevel! neq 0 (
    echo ERROR: Failed to build the app
    pause
    exit /b 1
)

cd ..

echo.
echo ========================================
echo Build Complete!
echo ========================================
echo.
echo Your app is ready in: app\dist\
echo.
echo To run locally:
echo   - Run: npm run dev  (in the app directory)
echo   - Visit: http://localhost:3000
echo.
echo To deploy:
echo   - Copy the contents of app\dist\ to your web server
echo.
pause
