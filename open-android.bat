@echo off
REM Open Android project in Android Studio
REM Run from root directory

cd app

if not exist "android" (
    echo Android project not found. Run build-mobile-setup.bat first.
    exit /b 1
)

echo Opening Android project in Android Studio...
call npm run cap:open:android

echo.
echo Tips for Android Studio:
echo 1. Wait for Gradle sync to complete
echo 2. Select 'app' as the module to run
echo 3. Connect an Android device or use an emulator
echo 4. Click Run (Shift+F10) to build and install
echo.
