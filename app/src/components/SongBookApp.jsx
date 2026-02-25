import React, { useState, useEffect, useMemo } from 'react'
import { Search, Heart, Music, Moon, Sun, Menu, X, Download, Printer, List, Settings } from 'lucide-react'
import SongSearchView from './views/SongSearchView'
import SongBrowseView from './views/SongBrowseView'
import FavoritesView from './views/FavoritesView'
import PerformanceMode from './views/PerformanceMode'
import SongDetailView from './views/SongDetailView'
import SongManagementView from './views/SongManagementView'

export default function SongBookApp({ songs, onAddSong, onUpdateSong, onDeleteSong }) {
  const [view, setView] = useState('search') // search, browse, favorites, performance, detail, manage
  const [previousView, setPreviousView] = useState('search') // track where we came from
  const [selectedSong, setSelectedSong] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('A')

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Save favorites
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (song) => {
    setFavorites(prev => {
      const exists = prev.find(s => s.title === song.title)
      if (exists) {
        return prev.filter(s => s.title !== song.title)
      } else {
        return [...prev, song]
      }
    })
  }

  const isFavorited = (song) => {
    return favorites.some(s => s.title === song.title)
  }

  const handleSelectSong = (song) => {
    setSelectedSong(song)
    setPreviousView(view)
    setView('detail')
  }

  const handleBackFromDetail = () => {
    setSelectedSong(null)
    setView(previousView)
  }

  const handleReorderSongs = (reorderedSongs) => {
    setFavorites(reorderedSongs)
    localStorage.setItem('favorites', JSON.stringify(reorderedSongs))
  }

  const handleArtistClick = (artistName) => {
    setSearchTerm(artistName)
    setView('browse')
  }

  const handleExportPlaylist = () => {
    const csv = favorites
      .map(s => `"${s.title}"`)
      .join('\n')
    const header = '"Song Title"\n'
    const blob = new Blob([header + csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `guitar-playlist-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handlePrintPlaylist = () => {
    window.print()
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors">
        {/* Header */}
        {!(view === 'detail' && previousView === 'performance') && (
        <header className="bg-gradient-to-r from-red-600 to-red-700 dark:from-red-900 dark:to-red-800 text-white sticky top-0 z-50 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Music className="w-6 h-6" />
                <h1 className="text-2xl font-bold">Troubadour</h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 hover:bg-red-700 dark:hover:bg-red-800 rounded-lg transition-colors"
                  title={darkMode ? 'Light mode' : 'Dark mode'}
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                {view !== 'detail' && (
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden p-2 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                )}
              </div>
            </div>

            {/* Navigation - Hidden in detail view only */}
            {view !== 'detail' && (
              <nav className={`${menuOpen ? 'block' : 'hidden'} md:block`}>
                <div className="flex flex-col md:flex-row gap-2 md:gap-4">
                  <button
                    onClick={() => {
                      setView('search')
                      setMenuOpen(false)
                    }}
                    className={`px-3 py-2 rounded transition-colors ${view === 'search'
                      ? 'bg-white text-red-600 font-bold'
                      : 'hover:bg-red-700'
                      }`}
                  >
                    <Search className="w-4 h-4 inline mr-2" />
                    Search
                  </button>
                  <button
                    onClick={() => {
                      setView('browse')
                      setMenuOpen(false)
                    }}
                    className={`px-3 py-2 rounded transition-colors ${view === 'browse'
                      ? 'bg-white text-red-600 font-bold'
                      : 'hover:bg-red-700'
                      }`}
                  >
                    <List className="w-4 h-4 inline mr-2" />
                    Browse
                  </button>
                  <button
                    onClick={() => {
                      setView('favorites')
                      setMenuOpen(false)
                    }}
                    className={`px-3 py-2 rounded transition-colors ${view === 'favorites'
                      ? 'bg-white text-red-600 font-bold'
                      : 'hover:bg-red-700'
                      }`}
                  >
                    <Heart className="w-4 h-4 inline mr-2" />
                    Favorites ({favorites.length})
                  </button>
                  <button
                    onClick={() => {
                      setView('performance')
                      setMenuOpen(false)
                    }}
                    className={`px-3 py-2 rounded transition-colors ${view === 'performance'
                      ? 'bg-white text-red-600 font-bold'
                      : 'hover:bg-red-700'
                      }`}
                  >
                    <Music className="w-4 h-4 inline mr-2" />
                    Performance
                  </button>
                  <button
                    onClick={() => {
                      setView('manage')
                      setMenuOpen(false)
                    }}
                    className={`px-3 py-2 rounded transition-colors ${view === 'manage'
                      ? 'bg-white text-red-600 font-bold'
                      : 'hover:bg-red-700'
                      }`}
                  >
                    <Settings className="w-4 h-4 inline mr-2" />
                    Manage Songs
                  </button>
                </div>
              </nav>
            )}
          </div>
        </header>
        )}

        {/* Action Bar */}
        {view === 'favorites' && favorites.length > 0 && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800 px-4 py-3 flex gap-2 flex-wrap justify-center">
            <button
              onClick={handleExportPlaylist}
              className="btn-primary flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={handlePrintPlaylist}
              className="btn-primary flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print Playlist
            </button>
          </div>
        )}

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-6">
          {view === 'search' && (
            <SongSearchView
              songs={songs}
              isFavorited={isFavorited}
              onToggleFavorite={toggleFavorite}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onSelectSong={handleSelectSong}
            />
          )}

          {view === 'browse' && (
            <SongBrowseView
              songs={songs}
              isFavorited={isFavorited}
              onToggleFavorite={toggleFavorite}
              selectedLetter={selectedLetter}
              setSelectedLetter={setSelectedLetter}
              onSelectSong={handleSelectSong}
            />
          )}

          {view === 'favorites' && (
            <FavoritesView
              songs={favorites}
              onToggleFavorite={toggleFavorite}
              onSelectSong={handleSelectSong}
            />
          )}

          {view === 'performance' && (
            <PerformanceMode
              songs={favorites}
              onSelectSong={handleSelectSong}
              onReorderSongs={handleReorderSongs}
            />
          )}

          {view === 'manage' && (
            <SongManagementView
              songs={songs}
              onSongAdded={onAddSong}
              onSongDeleted={onDeleteSong}
              onSongUpdated={onUpdateSong}
              onSelectSong={handleSelectSong}
            />
          )}

          {view === 'detail' && selectedSong && (
            <SongDetailView
              song={selectedSong}
              isFavorited={isFavorited(selectedSong)}
              onToggleFavorite={toggleFavorite}
              onBack={handleBackFromDetail}
              previousView={previousView}
              onArtistClick={handleArtistClick}
              songs={songs}
              onSelectSong={handleSelectSong}
            />
          )}
        </main>
      </div>
    </div>
  )
}
