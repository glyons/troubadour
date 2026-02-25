import React, { useState } from 'react'
import { Heart, ArrowUp, ArrowDown } from 'lucide-react'
import SongCard from '../ui/SongCard'

export default function FavoritesView({ songs, onToggleFavorite, onSelectSong }) {
  const [sortBy, setSortBy] = useState('title') // title or page

  const sortedSongs = React.useMemo(() => {
    const sorted = [...songs]
    if (sortBy === 'title') {
      sorted.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      sorted.sort((a, b) => a.page - b.page)
    }
    return sorted
  }, [songs, sortBy])

  if (songs.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 dark:text-gray-400">
        <Heart className="w-16 h-16 mx-auto mb-4 opacity-50" />
        <p className="text-2xl font-bold">No Favorites Yet</p>
        <p className="mt-2 text-lg">
          Mark songs as favorites to build your playlist
        </p>
        <div className="mt-4 text-sm text-gray-600 dark:text-gray-500">
          Use the ♥ button on any song to add it to your favorites
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="sticky top-20 z-40 bg-white dark:bg-gray-900 py-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Your Favorites
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {songs.length} song{songs.length !== 1 ? 's' : ''} in your playlist
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSortBy('title')}
            className={`px-4 py-2 rounded transition-colors flex items-center gap-2 ${
              sortBy === 'title'
                ? 'bg-red-600 dark:bg-red-700 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
            Title
          </button>
          <button
            onClick={() => setSortBy('page')}
            className={`px-4 py-2 rounded transition-colors flex items-center gap-2 ${
              sortBy === 'page'
                ? 'bg-red-600 dark:bg-red-700 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
            Page
          </button>
        </div>
      </div>

      {/* Songs List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedSongs.map((song, idx) => (
          <SongCard
            key={`${song.title}-${idx}`}
            song={song}
            isFavorited={true}
            onToggleFavorite={onToggleFavorite}
            onSelect={onSelectSong}
          />
        ))}
      </div>
    </div>
  )
}
