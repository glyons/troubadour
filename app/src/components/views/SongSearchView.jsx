import React, { useMemo, useState } from 'react'
import { Search, Heart, Music, ChevronDown, ChevronRight } from 'lucide-react'
import SongCard from '../ui/SongCard'

export default function SongSearchView({ songs, isFavorited, onToggleFavorite, searchTerm, setSearchTerm, onSelectSong }) {
  const [expandedArtist, setExpandedArtist] = useState(null)

  const { songMatches, artistMatches } = useMemo(() => {
    if (!searchTerm.trim()) return { songMatches: [], artistMatches: [] }
    
    const term = searchTerm.toLowerCase()
    
    // Find songs where title matches
    const titleMatches = songs.filter(song => 
      song.title.toLowerCase().includes(term)
    )
    
    // Find artists that match and collect their songs
    const artistMap = new Map()
    songs.forEach(song => {
      if (song.artist) {
        const artistMatch = song.artist.match(/^([^w]+?)(?:\s*writer:|,|$)/)
        if (artistMatch) {
          let artistName = artistMatch[1].trim()
          if (artistName.toLowerCase().includes(term)) {
            // Normalize to lowercase key for deduplication
            const normalizedKey = artistName.toLowerCase()
            if (!artistMap.has(normalizedKey)) {
              // Store with normalized key, but keep original casing for display
              artistMap.set(normalizedKey, { displayName: artistName, songs: [] })
            } else {
              // Update display name to title case version if needed
              const stored = artistMap.get(normalizedKey)
              stored.displayName = artistName
            }
            artistMap.get(normalizedKey).songs.push(song)
          }
        }
      }
    })
    
    // Convert artist map to array, excluding songs already in title matches
    const titleSet = new Set(titleMatches.map(s => s.title))
    const artists = Array.from(artistMap.entries())
      .map(([key, data]) => {
        const filteredSongs = data.songs.filter(s => !titleSet.has(s.title))
        return {
          name: data.displayName,
          songs: filteredSongs,
          count: filteredSongs.length
        }
      })
      .filter(a => a.count > 0)
      .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
    
    return {
      songMatches: titleMatches.slice(0, 100),
      artistMatches: artists
    }
  }, [songs, searchTerm])

  const totalResults = songMatches.length + artistMatches.reduce((sum, a) => sum + a.count, 0)

  return (
    <div className="space-y-6">
      <div className="sticky top-20 z-40 bg-white dark:bg-gray-900 py-4">
        <div className="relative">
          <Search className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search songs or artists... (e.g., 'Amazing Grace', 'Beatles')"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-12 text-lg"
            autoFocus
          />
        </div>
        {searchTerm && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Found {totalResults} result{totalResults !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {!searchTerm && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg">Start typing to search for songs or artists...</p>
        </div>
      )}

      {searchTerm && totalResults === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg">No results found for "{searchTerm}"</p>
          <p className="text-sm mt-2">Try different keywords</p>
        </div>
      )}

      {/* Song Matches */}
      {songMatches.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Songs ({songMatches.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {songMatches.map((song, idx) => (
              <SongCard
                key={`${song.title}-${idx}`}
                song={song}
                isFavorited={isFavorited(song)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectSong}
              />
            ))}
          </div>
        </div>
      )}

      {/* Artist Matches */}
      {artistMatches.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Artists ({artistMatches.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {artistMatches.map(({ name, songs: artistSongs, count }) => (
              <div key={name} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                {/* Artist Header */}
                <button
                  onClick={() => setExpandedArtist(expandedArtist === name ? null : name)}
                  className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <Music className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate text-sm">
                        {name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {count} song{count !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  {expandedArtist === name ? (
                    <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-600 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-600 flex-shrink-0" />
                  )}
                </button>

                {/* Song List - Collapsible */}
                {expandedArtist === name && (
                  <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 max-h-64 overflow-y-auto">
                    <div className="p-2 space-y-1">
                      {artistSongs.map(song => (
                        <button
                          key={song.title}
                          onClick={() => onSelectSong(song)}
                          className="w-full text-left px-2 py-1 rounded bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors text-xs"
                        >
                          <span className="truncate">{song.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
