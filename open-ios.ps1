#!/usr/bin/env pwsh
<#
.SYNOPSIS
Open iOS project in Xcode

.DESCRIPTION
Opens the Capacitor iOS build in Xcode for compilation and deployment.

.EXAMPLE
.\open-ios.ps1
#>

Set-Location app

if (-not (Test-Path "ios")) {
    Write-Host "iOS project not found. Run build-mobile-setup.ps1 first." -ForegroundColor Red
    exit 1
}

Write-Host "Opening iOS project in Xcode..." -ForegroundColor Cyan
& npm run cap:open:ios

Write-Host ""
Write-Host "Tips for Xcode:" -ForegroundColor Yellow
Write-Host "1. Select 'Jim's Guitar Songbook' as the target" -ForegroundColor White
Write-Host "2. Select your provisioning profile for signing" -ForegroundColor White
Write-Host "3. Connect an iOS device or use the simulator" -ForegroundColor White
Write-Host "4. Press Cmd+R or Product > Run to build and install" -ForegroundColor White
Write-Host ""
