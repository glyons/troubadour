@echo off
REM Open iOS project in Xcode
REM Run from root directory

cd app

if not exist "ios" (
    echo iOS project not found. Run build-mobile-setup.bat first.
    exit /b 1
)

echo Opening iOS project in Xcode...
call npm run cap:open:ios

echo.
echo Tips for Xcode:
echo 1. Select 'Jim's Guitar Songbook' as the target
echo 2. Select your provisioning profile for signing
echo 3. Connect an iOS device or use the simulator
echo 4. Press Cmd+R or Product ^> Run to build and install
echo.
