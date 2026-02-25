#!/usr/bin/env pwsh
<#
.SYNOPSIS
# Build Troubadour for iOS and Android

.DESCRIPTION
This script builds the web app and sets up Capacitor for native iOS and Android builds.

.EXAMPLE
.\build-mobile-setup.ps1
#>

Set-Location app

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Troubadour Mobile Build Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    & npm install
    Write-Host ""
}

# Build the web app
Write-Host "Building web app..." -ForegroundColor Yellow
& npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}
Write-Host "Web build complete!" -ForegroundColor Green
Write-Host ""

# Check if Capacitor is initialized
if (-not (Test-Path "android")) {
    Write-Host "Initializing Capacitor for Android..." -ForegroundColor Yellow
    & npm run cap:add:android
    Write-Host ""
}

if (-not (Test-Path "ios")) {
    Write-Host "Initializing Capacitor for iOS..." -ForegroundColor Yellow
    & npm run cap:add:ios
    Write-Host ""
}

# Sync Capacitor
Write-Host "Syncing with native projects..." -ForegroundColor Yellow
& npm run cap:sync
Write-Host ""

Write-Host "========================================" -ForegroundColor Green
Write-Host "Build Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "For Android:" -ForegroundColor Yellow
Write-Host "  npm run cap:open:android" -ForegroundColor White
Write-Host "  Then build in Android Studio" -ForegroundColor White
Write-Host ""
Write-Host "For iOS:" -ForegroundColor Yellow
Write-Host "  npm run cap:open:ios" -ForegroundColor White
Write-Host "  Then build in Xcode" -ForegroundColor White
Write-Host ""
