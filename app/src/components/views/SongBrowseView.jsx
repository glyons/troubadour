import React, { useMemo } from 'react'
import SongCard from '../ui/SongCard'
import { Music, ChevronDown, ChevronRight } from 'lucide-react'

export default function SongBrowseView({ songs, isFavorited, onToggleFavorite, selectedLetter, setSelectedLetter, onSelectSong }) {
  const [expandedArtist, setExpandedArtist] = React.useState(null)
  const alphabetLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('')

  const { songsByLetter, artistsData } = useMemo(() => {
    const grouped = {}
    songs.forEach(song => {
      const letter = song.title.charAt(0).toUpperCase()
      const key = alphabetLetters.includes(letter) ? letter : '#'
      if (!grouped[key]) grouped[key] = []
      grouped[key].push(song)
    })

    // Extract unique artists
    const artistMap = new Map()
    songs.forEach(song => {
      if (song.artist) {
        const artistMatch = song.artist.match(/^([^w]+?)(?:\s*writer:|,|$)/)
        if (artistMatch) {
          let artistName = artistMatch[1].trim()
          if (artistName.length > 1) {
            // Normalize to title case for deduplication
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

    const artists = Array.from(artistMap.entries())
      .map(([key, data]) => ({ name: data.displayName, songs: data.songs, count: data.songs.length }))
      .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))

    return {
      songsByLetter: grouped,
      artistsData: artists
    }
  }, [songs])

  // Filter artists by the selected letter
  const filteredArtists = useMemo(() => {
    if (selectedLetter === '#') {
      return artistsData.filter(artist => !/^[A-Z0-9]/i.test(artist.name.charAt(0)))
    } else {
      return artistsData.filter(artist => artist.name.charAt(0).toUpperCase() === selectedLetter)
    }
  }, [artistsData, selectedLetter])

  const songsList = songsByLetter[selectedLetter] || []

  return (
    <div className="space-y-6">
      {/* Letter Navigation */}
      <div className="sticky top-20 z-40 bg-white dark:bg-gray-900 py-4">
        <div className="flex flex-wrap gap-2 justify-center sticky-letter-nav">
          {alphabetLetters.map(letter => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              className={`px-3 py-2 rounded font-bold transition-colors ${
                selectedLetter === letter
                  ? 'bg-red-600 dark:bg-red-700 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {letter}
            </button>
          ))}
          {/* Other/# for songs starting with symbols */}
          <button
            onClick={() => setSelectedLetter('#')}
            className={`px-3 py-2 rounded font-bold transition-colors ${
              selectedLetter === '#'
                ? 'bg-red-600 dark:bg-red-700 text-white'
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            #
          </button>
        </div>
      </div>

      {/* Two Column Layout: Songs on left, Artists on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Songs */}
        <div className="lg:col-span-2">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Songs starting with: <span className="text-red-600 dark:text-red-400">{selectedLetter}</span>
            </h2>
            <p>{songsList.length} song{songsList.length !== 1 ? 's' : ''}</p>
          </div>

          {/* Songs Grid */}
          {songsList.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <p className="text-lg">No songs starting with "{selectedLetter}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {songsList.map((song, idx) => (
                <SongCard
                  key={`${song.title}-${idx}`}
                  song={song}
                  isFavorited={isFavorited(song)}
                  onToggleFavorite={onToggleFavorite}
                  onSelect={onSelectSong}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Artists */}
        <div className="lg:col-span-1">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Artists starting with: <span className="text-red-600 dark:text-red-400">{selectedLetter}</span>
            </h2>
            <p>{filteredArtists.length} artist{filteredArtists.length !== 1 ? 's' : ''}</p>
          </div>

          {/* Artists List */}
          <div className="space-y-2 mt-4">
            {filteredArtists.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                No artists found
              </p>
            ) : (
              filteredArtists.map(({ name, songs: artistSongs, count }) => (
                <div key={name} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Artist Header */}
                  <button
                    onClick={() => setExpandedArtist(expandedArtist === name ? null : name)}
                    className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Music className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate text-xs">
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
                    <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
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
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
