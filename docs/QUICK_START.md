# Quick Start - 5 Minutes

Get your guitar songbook app up and running in minutes, or deploy online for free.

## Option A: Use Locally (Fastest)

### Step 1: Open the App
```
Double-click: app/dist/index.html
```

That's it! The app opens in your browser.

**Features available immediately:**
- ✅ Search/browse 2,220+ songs
- ✅ Mark favorites  
- ✅ Performance mode
- ✅ Dark mode
- ✅ Works offline

### Step 2: Try the Features
- **🔍 Search**: Type a song name
- **🔤 Browse**: Click A-Z to filter
- **❤️ Favorites**: Click heart icon to save
- **🎤 Performance**: Full-screen performing mode
- **🌙 Dark Mode**: Toggle button (top right)

### Step 3: Add to Phone/Tablet (Optional)
- **iPad**: Open in Safari → Share → Add to Home Screen
- **Android**: Open in Chrome → Menu → Install App
- **Windows**: Pin app from Edge/Chrome

**Done!** 🎉

---

## Option B: Import Songs from Boite À Chansons

If you want to add more songs from [Boite À Chansons](https://www.boiteachansons.net):

### Step 1: Start Dev Server
```bash
cd app
npm install          # First time only
npm run dev          # Then opens at http://localhost:5173
```

### Step 2: Import a Song
1. Go to [boiteachansons.net](https://www.boiteachansons.net)
2. Find and copy the song URL
3. In app: **Menu** → **Song Management** → **Add New Song**
4. Paste URL → **Parse**
5. Review → **Save**

**Chords extracted automatically!** ✨

### Step 3: Export Your Songs
1. **Menu** → **Song Management**
2. **Export Imports** (blue button)
3. Download `user-songs.json`
4. Share or backup

---

## Option C: Deploy Online (Free)

### GitHub Pages (Recommended)

1. Go to [github.com/new](https://github.com/new)
2. Create repository: `Troubadour`
3. In PowerShell:
```powershell
cd c:\AVL\GIT2\Troubadour
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/Troubadour.git
git branch -M main
git push -u origin main
```

4. In GitHub: Settings → Pages → Source: GitHub Actions → Save

**Live in 2 minutes!** 🚀

Your app will be at: `https://YOUR_USERNAME.github.io/Troubadour/`

See [docs/GITHUB_DEPLOYMENT.md](docs/GITHUB_DEPLOYMENT.md) for detailed guide.

### Netlify (Super Easy)

1. Sign up at [netlify.com](https://www.netlify.com) (connect GitHub)
2. "New site from Git" → Select repo
3. Build: `npm run build` (in `app/` folder)
4. Publish: `app/dist`
5. Deploy!

Your app will be at: `https://your-site.netlify.app`

### Vercel (Also Easy)

1. Sign up at [vercel.com](https://vercel.com)
2. "New Project" → Import repo
3. One-click deploy!

Your app will be at: `https://your-project.vercel.app`

---

## What's Already Done

✅ 2,220+ songs extracted from PDF
✅ Production-ready app built
✅ GitHub deployment workflow configured
✅ Boite À Chansons import support
✅ HTML chord format support
✅ Offline-first with localStorage
✅ Mobile responsive
✅ Dark mode

---

## Useful Commands

```bash
cd app

npm run dev           # Start dev server (http://localhost:5173)
npm run build         # Build production app (app/dist/)
npm run preview       # Preview production build
npm run lint          # Check code quality
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| App won't open | Make sure you double-clicked `app/dist/index.html` |
| Can't import songs | Verify Boite À Chansons URL and run dev server |
| Songs not saving | Enable browser storage, don't use private mode |
| Deploy failed | Check Actions tab for error details |

---

## Next Steps

- **Want full docs?** → [README.md](../README.md)
- **Setting up dev?** → [GETTING_STARTED.md](../GETTING_STARTED.md)
- **Managing songs?** → [docs/SONG_MANAGEMENT.md](SONG_MANAGEMENT.md)
- **Deploying?** → [docs/GITHUB_DEPLOYMENT.md](GITHUB_DEPLOYMENT.md)

---

**Choose an option above and get started!** 🎸

