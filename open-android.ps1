#!/usr/bin/env pwsh
<#
.SYNOPSIS
Open Android project in Android Studio

.DESCRIPTION
Opens the Capacitor Android build in Android Studio for compilation and deployment.

.EXAMPLE
.\open-android.ps1
#>

Set-Location app

if (-not (Test-Path "android")) {
    Write-Host "Android project not found. Run build-mobile-setup.ps1 first." -ForegroundColor Red
    exit 1
}

Write-Host "Opening Android project in Android Studio..." -ForegroundColor Cyan
& npm run cap:open:android

Write-Host ""
Write-Host "Tips for Android Studio:" -ForegroundColor Yellow
Write-Host "1. Wait for Gradle sync to complete" -ForegroundColor White
Write-Host "2. Select 'app' as the module to run" -ForegroundColor White
Write-Host "3. Connect an Android device or use an emulator" -ForegroundColor White
Write-Host "4. Click Run (Shift+F10) to build and install" -ForegroundColor White
Write-Host ""
