# Mobile App Build Guide

Build Jim's Guitar Songbook as a native iOS or Android app using Capacitor.

## Quick Start (< 5 minutes)

### Prerequisites

Choose your platform:

**For iOS:**
- Mac with Xcode (macOS required)
- Apple Developer Account

**For Android:**
- Windows, Mac, or Linux
- Android Studio
- Android SDK API 21+

**For Both:**
- Node.js 16+
- npm 7+

### One-Command Setup

**Windows PowerShell:**
```powershell
cd c:\AVL\GIT2\Troubadour\app
.\..\..\build-mobile-setup.ps1
```

**Mac/Linux:**
```bash
cd ~/Troubadour/app
bash ../build-mobile-setup.ps1
```

This automatically:
- ✅ Installs npm packages
- ✅ Builds web version
- ✅ Initializes Capacitor
- ✅ Creates iOS and Android projects
- ✅ Syncs all files

### Open in IDE

```bash
# Open iOS in Xcode
npm run cap:open:ios

# Open Android in Android Studio
npm run cap:open:android
```

Then build and run from the IDE!

---

## Commands Reference

| Task | Command | Time |
|------|---------|------|
| **Initialize** | `build-mobile-setup.ps1` | 5 min |
| **Update web** | `npm run build` | 30 sec |
| **Build + Sync** | `npm run build:mobile` | 1 min |
| **Sync only** | `npm run cap:sync` | 5 sec |
| **Open iOS** | `npm run cap:open:ios` | instant |
| **Open Android** | `npm run cap:open:android` | instant |
| **View changes** | `npm run dev` | instant |

---

## Development Workflow

### Step 1: Make Code Changes

Edit files in `app/src/`:
- Components
- Styles
- Utils

### Step 2: Test in Browser

```bash
cd app
npm run dev
```

Opens at `http://localhost:5173` with hot reload.

### Step 3: Build for Mobile

```bash
cd app
npm run build:mobile
```

This:
1. Builds optimized web version
2. Syncs to iOS and Android projects
3. Ready for mobile IDEs

### Step 4: Open in IDE

**iOS (Xcode):**
```bash
npm run cap:open:ios
```

**Android (Android Studio):**
```bash
npm run cap:open:android
```

### Step 5: Build and Run

**In Xcode:**
1. Select target device/simulator  
2. Click Play button
3. App builds and runs

**In Android Studio:**
1. Select device/emulator
2. Click Run button
3. App builds and installs

### Step 6: Test on Device

Connect your phone and run from the IDE:

**iOS:** Connect via USB, select device in Xcode
**Android:** Enable USB debugging, select device in Android Studio

---

## Folder Structure

```
Troubadour/
├── app/
│   ├── src/                ← Your React code (edit here!)
│   ├── dist/               ← Built web app
│   ├── capacitor.config.json   ← Capacitor config
│   ├── ios/                ← (Auto-created) Xcode project
│   ├── android/            ← (Auto-created) Android project
│   └── package.json
├── build-mobile-setup.ps1  ← Run this once
└── docs/
    └── MOBILE_BUILD.md     ← This file
```

---

## Configuration

### App Name and ID

Edit `app/capacitor.config.json`:

```json
{
  "appName": "Jim's Guitar Songbook",
  "appId": "com.example.jimssongsbook",
  "version": "1.0.0"
}
```

### Permissions

**iOS** (Edit `app/ios/App/App/Info.plist`):
```xml
<key>NSMicrophoneUsageDescription</key>
<string>App needs microphone permission</string>
```

**Android** (Edit `app/android/app/src/main/AndroidManifest.xml`):
```xml
<uses-permission android:name="android.permission.INTERNET" />
```

---

## Building for App Stores

### iOS App Store

1. **Get certificates:**
   - Apple Developer Account
   - Request distribution certificate

2. **In Xcode:**
   - Select "Any iOS Device (arm64)"
   - Product → Archive
   - Organizer → Distribute App
   - Follow App Store Connect flow

3. **Submit:**
   - Fill out metadata
   - Upload to App Store for review

See [Apple Developer Docs](https://developer.apple.com/app-store-connect/)

### Google Play Store

1. **Get signing key:**
   ```bash
   # Generate signing key
   keytool -genkey -v -keystore release.keystore \
     -keyalg RSA -keysize 2048 -validity 10000 \
     -alias release
   ```

2. **In Android Studio:**
   - Build → Generate Signed Bundle/APK
   - Select your keystore
   - Release build type
   - Finish

3. **Submit:**
   - Go to Google Play Console
   - Create new app listing
   - Upload signed bundle
   - Fill metadata and submit

See [Google Play Docs](https://developer.android.com/guide/publishing)

---

## Common Tasks

### Update App After Code Changes

**Quick update (web changes only):**
```bash
npm run cap:sync
```

**Full build (always safe):**
```bash
npm run build:mobile
```

### Update App Icon

1. Replace `app/public/icon.png` (512x512 px)
2. Run `npm run cap:sync`
3. Icons auto-update in iOS/Android projects

### Update Splash Screen

1. Replace `app/public/splash.png` (2732x2732 px)
2. Run `npm run cap:sync`
3. Splash auto-updates

### Clear Cache

```bash
# iOS
rm -rf app/ios/

# Android  
rm -rf app/android/

# Then rebuild
npm run build:mobile
```

---

## Troubleshooting

### "Xcode not found" (macOS)

```bash
# Install Xcode command line tools
xcode-select --install
```

### "Android Studio not found" (Windows/Mac)

1. Install from [developer.android.com](https://developer.android.com/studio)
2. Add to PATH
3. Restart terminal

### Build Fails with "React not defined"

Check `app/src/main.jsx` has:
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
```

### App Crashes on Launch

1. Check browser console in dev mode: `npm run dev`
2. Fix any JavaScript errors
3. Rebuild and sync: `npm run build:mobile`

### Slow Build Time

First build: 3-5 minutes (downloads SDKs)
Subsequent: 30-60 seconds

To speed up:
- Close other apps
- Increase Node memory: `export NODE_OPTIONS=--max-old-space-size=4096`
- Use SSD drive

### Device Not Recognized

**iOS:**
- Restart Xcode
- Reconnect device
- Trust the computer on device

**Android:**
- Enable USB Debugging: Settings → Developer Options → USB Debugging
- Restart adb: `adb kill-server && adb start-server`

---

## Architecture

### How Capacitor Works

Your React app runs on native platforms:

```
React App (app/src/)
    ↓
Web Build (app/dist/)
    ↓
Capacitor Bridge
    ↓  
Native Code (iOS/Android)
```

**Benefits:**
- Write once, run everywhere
- Use web technologies
- Access native APIs
- Deploy to app stores

### Native Plugins

Capacitor provides plugins for:
- Camera
- Geolocation
- Storage
- Notifications
- And many more

### Offline Support

Your app works offline:
- ✅ Built-in service worker
- ✅ Cached assets
- ✅ localStorage persists
- ✅ No internet needed

---

## Performance Tips

1. **Minimize JavaScript:**
   ```bash
   npm run build  # Production build
   ```

2. **Use lazy loading:**
   ```javascript
   const MyComponent = lazy(() => import('./MyComponent'))
   ```

3. **Cache assets:**
   Already configured in Capacitor

4. **Optimize images:**
   Use webp or compressed PNG

---

## Next Steps

- **Just want web?** → [QUICK_START.md](QUICK_START.md)
- **Deploying web?** → [GITHUB_DEPLOYMENT.md](GITHUB_DEPLOYMENT.md)
- **Managing code?** → [../DEVELOPER_GUIDE.md](../DEVELOPER_GUIDE.md)
- **Need help?** → [../CONTRIBUTING.md](../CONTRIBUTING.md)

---

**Ready to build your app!** 📱

