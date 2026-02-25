# GitHub Deployment Guide

Complete guide to publish your app on GitHub with automatic deployment to GitHub Pages.

## Overview

Your app is production-ready with:
- ✅ Zero compilation errors
- ✅ Optimized build (221 KB JS, 65 KB gzipped)
- ✅ Automatic deployment pipeline configured
- ✅ GitHub Pages ready (completely free)

**Timeline:** ~5-10 minutes total

---

## Prerequisites

- Git installed ([git-scm.com](https://git-scm.com))
- GitHub account (free at [github.com](https://github.com))
- Your code ready in `c:\AVL\GIT2\Troubadour\`

---

## Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Configure:
   - **Repository name:** `Troubadour`
   - **Description:** "Responsive guitar songbook app with chord diagrams, offline support, and automatic deployment"
   - **Visibility:** Public (required for free GitHub Pages)
   - **Do NOT initialize** with README, license, or gitignore (already have these)
3. Click **Create repository**

GitHub will show you commands to run. Copy them for Step 3.

---

## Step 2: Verify Local Git Setup

Your repository already has:
- ✅ `.gitignore` - Excludes large files (node_modules, .venv, dist)
- ✅ `.github/workflows/deploy.yml` - Automatic GitHub Pages deployment
- ✅ `LICENSE` - MIT open source license
- ✅ All documentation consolidated

---

## Step 3: Push Code to GitHub

In PowerShell at `C:\AVL\GIT2\Troubadour`:

```powershell
# Initialize and commit (if not already done)
git init
git add .
git commit -m "Initial commit: Jim's Guitar Songbook with Boite A Chansons import support"

# Add remote (use the URL from your GitHub repo)
git remote add origin https://github.com/YOUR_USERNAME/Troubadour.git
git branch -M main
git push -u origin main
```

**What this does:**
- Commits all files to git history
- Connects your local repo to GitHub
- Pushes code to `main` branch

**Expected output:**
```
Enumerating objects: 200, done.
Counting objects: 100% (200/200), done.
...
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

---

## Step 4: Configure GitHub Pages

**In Your GitHub Repository:**

1. Go to **Settings** (gear icon, top right)
2. Left sidebar → **Pages**
3. Under "Build and deployment":
   - **Source:** "Deploy from a branch"
   - **Branch:** Select `gh-pages` folder
   - **Folder:** Select `/ (root)`
4. Click **Save**

---

## Step 5: Watch Automatic Deployment

GitHub Actions automatically builds and deploys your app!

**Monitor the deployment:**

1. Go to **Actions** tab in your repository
2. Watch "Deploy to GitHub Pages" workflow
3. Green checkmark ✅ = success (takes 1-2 minutes)

**Workflow steps:**
```
trigger: You push code
    ↓
GitHub Actions starts
    ↓
npm install (download dependencies)
    ↓
npm run build (create optimized app/dist/)
    ↓
Deploy to gh-pages branch
    ↓
GitHub Pages serves your app
    ↓
Live! ✅
```

---

## Step 6: Visit Your Live Demo

Your app is now live at:

```
https://YOUR_USERNAME.github.io/Troubadour/
```

**Examples:**
- `https://jimsmith.github.io/Troubadour/`
- `https://guitarfan.github.io/Troubadour/`

**Bookmark this URL!**

---

## Ongoing Development

After initial deployment, updates are automatic:

```powershell
# Make code changes
# ... edit files in app/src/ ...

# Commit and push
git add .
git commit -m "Feature: Add new songs"
git push origin main

# ✨ Automatically deploys within 1-2 minutes!
```

Every push to `main` triggers a new build and deployment.

---

## Project Structure for GitHub

```
Troubadour/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← Auto-deployment pipeline
├── .gitignore                  ← Ignore large files
├── LICENSE                     ← MIT License
├── README.md                   ← Main documentation (stays in root)
├── CONTRIBUTING.md             ← Contributor guide (stays in root)
├── DEVELOPER_GUIDE.md          ← For developers (stays in root)
├── GETTING_STARTED.md          ← Setup guide (stays in root)
│
├── docs/                       ← Documentation hub
│   ├── README.md               ← Docs index
│   ├── QUICK_START.md          ← 5-min quick start
│   ├── SONG_MANAGEMENT.md      ← Import/manage songs
│   ├── GITHUB_DEPLOYMENT.md    ← This file
│   ├── MOBILE_BUILD.md         ← iOS/Android
│   └── *.md                    ← Other guides
│
├── app/                        ← React application
│   ├── src/
│   ├── dist/                   ← Production build (ready to deploy)
│   ├── package.json
│   └── vite.config.js
│
├── scripts/                    ← Helper scripts
└── server/                     ← Backend (optional)
```

---

## How GitHub Pages Works

**Automatic deployment:**
```
Your code on GitHub
    ↓
.github/workflows/deploy.yml
    ↓
npm run build
    ↓
app/dist/ uploaded to gh-pages branch
    ↓
GitHub Pages serves the files
    ↓
https://YOUR_USERNAME.github.io/Troubadour/
```

**No manual steps needed** - push code, changes go live in 1-2 minutes!

---

## Troubleshooting

### Build Failed ❌

**In Actions tab, check the error:**

1. Click failed workflow
2. Expand "Build application" step
3. Common fixes:
   - Node.js version (requires 18+)
   - Missing dependencies
   - Syntax errors in code

**Solution:** Fix the error locally and push again

### Page Shows Blank ⚪

1. Check GitHub Pages settings → Branch should be `gh-pages`
2. Wait 2-3 minutes (GitHub caches)
3. Clear browser cache (Ctrl+Shift+Delete)
4. Verify URL matches: `https://USERNAME.github.io/Troubadour/`

### 404 Not Found

1. Verify repository is **Public**
2. Check GitHub Pages is enabled
3. Verify `gh-pages` branch exists
4. If not, push code again to trigger workflow

### Deployment Takes Too Long

- First build: 2-3 minutes (installs npm packages)
- Subsequent builds: 30-60 seconds (cached modules)
- Dependencies added: May be slower

---

## Alternative Hosting (Optional)

GitHub Pages is recommended, but here are alternatives:

### Netlify (Free Tier)
1. Sign up at [netlify.com](https://www.netlify.com)
2. "New site from Git" → Connect GitHub
3. Build: `npm run build` (in `app/` folder)
4. Deploy: `app/dist`
5. Automatic deployments to `your-site.netlify.app`

### Vercel (Free Tier)
1. Sign up at [vercel.com](https://vercel.com)
2. "New Project" → Import from GitHub
3. Vercel auto-detects Vite config
4. One-click deploy to `your-project.vercel.app`

**All three options:**
- 100% free for public projects
- Automatic deployments on push
- CDN-backed (fast worldwide)
- Built-in preview URLs for PRs

---

## Files and What They Do

### `.github/workflows/deploy.yml`
Automatically builds and deploys your app:
- Runs on every push to `main`
- Installs dependencies
- Builds production app
- Uploads to GitHub Pages

### `.gitignore`
Prevents uploading unnecessary files:
- `node_modules/` (3.2GB+) - rebuilt on deploy
- `app/dist/` - rebuilt on deploy
- `.env` - secrets
- `.venv/` - Python env

**Result:** Repository stays small (~2MB instead of 3.5GB)

### `LICENSE`
MIT License for open source:
- Anyone can use your code
- Must credit you
- No warranty

### Workflow Outputs

After first push:
```
✓ 1264 modules transformed
✓ dist/index.html: 0.62 kB (gzip: 0.33 kB)
✓ dist/assets/index-*.css: 30.73 kB (gzip: 5.61 kB)
✓ dist/assets/index-*.js: 221.27 kB (gzip: 64.66 kB)
✓ Built in 2.20s
✓ Deployed to https://YOUR_USERNAME.github.io/Troubadour/
```

---

## Next Steps

After deployment:

1. **Share the URL** - Post on social media, forums, etc.
2. **Get feedback** - Open GitHub Issues for feature requests
3. **Continue developing:**
   ```powershell
   git pull origin main
   npm run dev
   # Make changes locally
   git push origin main
   # Auto-deploys! ✨
   ```
4. **Add more documentation** - Screenshots, videos, tutorials
5. **Expand features** - Contribute improvements

---

## Quick Reference

| Task | Command |
|------|---------|
| Push code | `git push origin main` |
| Check deployment | Visit Actions tab |
| See errors | Click failed workflow in Actions |
| Update locally | `git pull origin main` |
| View app | `https://YOUR_USERNAME.github.io/Troubadour/` |

---

## Support Resources

- [GitHub Docs](https://docs.github.com)
- [GitHub Pages Guide](https://pages.github.com)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)

---

**Congratulations! 🎉 Your app is now live and automatically deployed!**

Every push to `main` updates your live demo within 1-2 minutes.

