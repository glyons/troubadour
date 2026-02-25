# Troubadour - Songbook App

Massive songbook application for playing songs on Guitar, Ukulele or Piano. 


## Features

✨ **Live Search** - Quickly find songs by title
🔤 **Browse by Letter** - Browse all songs alphabetically or by number
❤️ **Mark Favorites** - Build your personal playlist
🎵 **Performance Mode** - Large text display for on-stage use with keyboard navigation
📋 **Playlist Management** - Export favorites to CSV, print playlists
🌓 **Light/Dark Mode** - Comfortable viewing in any lighting condition
📱 **Responsive Design** - Works on desktop, tablet (iPad), and mobile (Android)

## Quick Start

### Building from PDF

If you've updated the PDF file, rebuild the app:

```bash
build.bat
```

This script will:
1. Extract all songs from the PDF
2. Install npm dependencies (if needed)
3. Build the production app

### Development

```bash
cd app
npm install        # First time only
npm run dev         # Start development server
```

Visit `http://localhost:3000` in your browser.

### Production Build

```bash
cd app
npm run build
```

The built app will be in `app/dist/`

## Usage

### Search
- Use the Search tab to find songs by title
- Type any part of a song name to filter results

### Browse
- Use the Browse tab to browse songs by letter
- Click letter buttons at the top to filter

### Favorites
- Click the heart icon on any song to add to favorites
- Sort favorites by title or page number
- Export as CSV or print your playlist

### Performance Mode
- Switch to Performance mode with your favorite songs
- Use arrow buttons or keyboard (← →) to navigate between songs
- Adjust text size with A- A A+ buttons
- F11 for fullscreen mode in your browser

## Storage

All favorites and settings are saved locally in your browser using localStorage.
- Data is stored on your device, not in the cloud
- Clearing browser data will clear favorites
- Works offline after the first load

## File Structure

```
Troubadour/
├── build.bat                    # Build script (Windows)
├── scripts/
│   └── extract_songs.py         # PDF extraction script
├── app/
│   ├── public/
│   │   └── songs.json           # Extracted songs data
│   ├── src/
│   │   ├── App.jsx              # Main app component
│   │   ├── index.css            # Global styles
│   │   ├── main.jsx             # React entry point
│   │   ├── components/
│   │   │   ├── SongBookApp.jsx   # Main container
│   │   │   ├── views/            # Page views
│   │   │   │   ├── SongSearchView.jsx
│   │   │   │   ├── SongBrowseView.jsx
│   │   │   │   ├── FavoritesView.jsx
│   │   │   │   └── PerformanceMode.jsx
│   │   │   └── ui/               # UI components
│   │   │       └── SongCard.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide Icons** - SVG icons
- **pdfplumber** - PDF text extraction

## Deployment

### Static Hosting (GitHub Pages, Netlify, Vercel, etc.)

1. Build the app: `npm run build` in the `app` directory
2. Deploy the contents of `app/dist/` to your hosting provider

### Local Network (e.g., at a performance venue)
1. Build the app: `npm run build`
2. Use a simple HTTP server to serve the `app/dist/` folder
3. Access from any device on the network

## Updating the Songbook

When you have a new PDF songbook:

1. Add the PDF to the project root
2. Run `build.bat` to extract songs and rebuild the app
3. Redeploy if hosted online

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (Safari on iOS, Chrome on Android)

## Android / iPad Installation

### As a Web App (Recommended)

1. Open the app in your browser
2. **iOS/iPad**: Tap Share → Add to Home Screen
3. **Android**: Menu → Install app (or "Add to Home Screen")

The app will then work like a native app!

## Tips

- Use Performance Mode on stage or in low-light conditions
- Favorite songs you perform regularly
- Export your playlist as CSV for backup
- Set up a shortcut on your device for quick access
- Use F11 (or swipe) for fullscreen on your device

## Keyboard Shortcuts

- **Arrow keys (← →)** - Navigate in Performance Mode
- **F11** - Fullscreen mode (browser-dependent)

## License

Created for Jim's Guitar Songbook

## Support

For issues or feature requests, document them and rebuild using `build.bat`
