@echo off
REM Build Troubadour for iOS and Android using Capacitor
REM Run from the root directory

cd app

echo.
echo ========================================
echo Troubadour Mobile Build Setup
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Build the web app
echo Building web app...
call npm run build
if errorlevel 1 (
    echo Build failed!
    exit /b 1
)
echo Web build complete!
echo.

REM Check if Capacitor is initialized
if not exist "android" (
    echo Initializing Capacitor for Android...
    call npm run cap:add:android
    echo.
)

if not exist "ios" (
    echo Initializing Capacitor for iOS...
    call npm run cap:add:ios
    echo.
)

REM Sync Capacitor
echo Syncing with native projects...
call npm run cap:sync
echo.

echo ========================================
echo Build Setup Complete!
echo ========================================
echo.
echo Next steps:
echo.
echo For Android:
echo   npm run cap:open:android
echo   Then build in Android Studio
echo.
echo For iOS:
echo   npm run cap:open:ios
echo   Then build in Xcode
echo.
