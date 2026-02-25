# Song Management Guide

Complete guide to managing songs in Jim's Guitar Songbook.

## Overview

The app supports three ways to get songs:

1. **Browse built-in songs** (2,220+ extracted from PDF)
2. **Import from Boite À Chansons** (automatic extraction)
3. **Manual entry** (type songs yourself)

All songs are stored locally in your browser - no cloud, no account needed.

---

## Getting Started

### Start the Development Server

To import from Boite À Chansons or add/edit songs:

```bash
cd app
npm install        # First time only
npm run dev        # Starts at http://localhost:5173
```

Then open "Song Management" from the app menu.

---

## Adding Songs

### Option 1: Import from Boite À Chansons (Easiest)

Automatically extract title, artist, and chords from website:

1. Go to [boiteachansons.net](https://www.boiteachansons.net)
2. Search and open a song page
3. Copy the URL from your browser
4. In app: **Menu** → **Song Management** → **Add New Song**
5. Paste URL in import field
6. Click **Parse**
7. Review the extracted data:
   - Title, artist automatically extracted
   - Chords positioned above lyrics
   - HTML format automatically detected
8. Click **Save**

**Done!** Song is added with formatted chords. ✨

**Tips:**
- Chords are automatically extracted from HTML `data-a` and `data-aff` attributes
- Artist names are cleaned (removes website metadata)
- Works offline after first load

### Option 2: Manual Entry

Add a song by typing lyrics and chords yourself:

1. **Menu** → **Song Management** → **Add New Song**
2. Fill in:
   - **Title** (required)
   - **Artist** (optional)
   - **Content** (required - see format below)
3. In the content section, format chords in square brackets:
   ```
   [G] Have you ever [D] wanted [G] something
   So [D] bad you can't [G] sleep
   [C] And you can't [A] focus
   ```
4. Click **Save**

**Chord Format Examples:**
- Basic: `[G]`, `[D]`, `[Am]`, `[C]`
- Variations: `[C7]`, `[Dm7]`, `[Gm]`, `[B7sus4]`
- Chords can appear anywhere in the line

### Option 3: Edit Existing Song

Modify any song after importing:

1. **Menu** → **Song Management**
2. Find your song in the list
3. Click **Edit** (pencil icon)
4. Make changes:
   - Title, artist, content
   - Add/remove/fix chords
   - Adjust formatting
5. Click **Save**

---

## Managing Your Songs

### View All Songs

1. **Menu** → **Song Management**
2. Scroll through your songbook
3. Each song shows:
   - Title and artist
   - Preview of content
   - Edit and Delete buttons

### Search Songs

Use the search box to find songs by:
- Title
- Artist
- Words in the lyrics

Filters in real-time as you type.

### Delete Songs

1. **Menu** → **Song Management**
2. Find the song
3. Click **Delete** (trash icon)
4. Confirm deletion

Deleted songs are removed from your local storage.

### Export Your Songs

Save a backup of your imported songs:

1. **Menu** → **Song Management**
2. Click **Export Imports** (blue button)
3. File `user-songs.json` downloads
4. Save the file somewhere safe

**Use cases:**
- Backup your songbook
- Share songs with other musicians
- Transfer between devices

### Import Previously Exported Songs

Restore songs from a backup:

1. **Menu** → **Song Management**
2. Click **Import Imports** (purple button)
3. Select a `user-songs.json` file
4. All songs import with one click

---

## Understanding Song Storage

### Where Songs Are Stored

**Built-in songs:**
- Extracted from PDF
- Stored in `app/public/songs.json`
- ~2,220 songs available

**Imported songs (Boite À Chansons):**
- Stored in browser localStorage
- Key: `userImports`
- Survives browser restart
- Per-device storage

**Your favorites:**
- Stored in browser localStorage
- Key: `favorites`
- Automatically synced

### Data Persistence

All your data is stored **locally** on your device:

✅ Survives browser restart
✅ Works offline
✅ No cloud storage
✅ No telemetry
✅ 100% private

**Note:** Clearing browser data will delete your songs. Export backups regularly!

---

## Chord Format Reference

### Supported Formats

**Square Bracket Format:**
```
[G] Have you [D] ever wanted
```

**HTML Format (from Boite À Chansons):**
- Automatically detected
- Chords extracted from `data-a` and `data-aff` attributes
- Display cleaned and formatted

### Common Chords

**Major:** G, D, A, E, C, F, B  
**Minor:** Gm, Dm, Am, Em, Cm, Fm, Bm  
**Dominants:** G7, D7, A7, E7, C7, F7, B7  
**Extensions:** Gm7, Dmaj7, Am7, Gsus4, Cadd9

### Tips

- Chords must be in square brackets: `[Dm]` ✅ not `Dm` ✗
- One chord per bracket: `[Dm]` ✅ not `[D/m]` ✗
- Placement: chords can be anywhere on a line
- Format example:
  ```
  [C] This is a [F] line of lyrics
  With a [G] chord in the middle
  [F] And one at the start
  ```

---

## Common Tasks

### Add 10 New Songs Quickly

1. Open Boite À Chansons in another tab
2. For each song:
   - Copy URL
   - Switch to app
   - Paste URL → Parse → Save
   - Switch back and find next song
3. Takes ~2-3 minutes per song

### Share Your Songbook

1. Export: **Menu** → **Song Management** → **Export Imports**
2. Share the `user-songs.json` file
3. Others can import: **Menu** → **Song Management** → **Import Imports**

### Backup Regularly

1. Every week: Export your songs
2. Save to cloud (Google Drive, OneDrive, Dropbox)
3. Never lose your collection

### Migrate to Another Device

1. Export on first device
2. Send `user-songs.json` to second device
3. Import on second device
4. All songs appear instantly

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| **URL import hangs** | Check internet connection, wait 10 sec, try again |
| **"Cannot fetch URL"** | Verify URL is from boiteachansons.net |
| **Songs not saving** | Enable browser localStorage, don't use private browsing |
| **Can't find imported song** | Use search box, may need to scroll |
| **Chords look wrong** | Check bracket format: `[Chord]` not `[C/hord]` |
| **"Backend not available"** | This message shouldn't appear (backend not used) |

### Browser Storage Issues

If songs aren't persisting:

1. Check localStorage is enabled:
   - Chrome/Edge: Settings → Privacy → Clear browsing data → Uncheck "Cookies and other site data"
   - Firefox: Privacy → History → Custom Settings → Check "Cookies"
   
2. Don't use private/incognito mode (localStorage cleared on close)

3. Verify you have storage space on your device

---

## File Structure

```
Troubadour/
├── app/
│   ├── src/
│   │   ├── components/views/
│   │   │   ├── AddSongView.jsx           ← Add/edit songs
│   │   │   └── SongManagementView.jsx    ← Manage all songs
│   │   ├── utils/
│   │   │   ├── songUtils.js              ← Storage functions
│   │   │   └── chordUtils.js             ← Chord extraction
│   │   ├── App.jsx
│   │   └── index.css
│   ├── public/
│   │   └── songs.json                    ← Built-in 2,220 songs
│   └── package.json
└── docs/
    └── SONG_MANAGEMENT.md                ← This file
```

---

## Next Steps

- **Just want to browse?** → [QUICK_START.md](QUICK_START.md)
- **Want to deploy?** → [GITHUB_DEPLOYMENT.md](GITHUB_DEPLOYMENT.md)
- **Building an app?** → [MOBILE_BUILD.md](MOBILE_BUILD.md)
- **Customizing code?** → [../DEVELOPER_GUIDE.md](../DEVELOPER_GUIDE.md)

---

**Happy songwriting! 🎸**

