import React, { useState, useMemo } from 'react'
import { Search, Music, ChevronDown, ChevronRight } from 'lucide-react'

export default function ArtistSearchView({ songs, onSelectSong }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('A')
  const [expandedArtist, setExpandedArtist] = useState(null)

  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('')

  // Extract unique artists from songs with song counts
  const artistsWithCounts = useMemo(() => {
    const artistMap = new Map()
    songs.forEach(song => {
      if (song.artist) {
        // Parse artist from format: "The Weavers writer:..." or just the artist name
        const artistMatch = song.artist.match(/^([^w]+?)(?:\s*writer:|,|$)/)
        if (artistMatch) {
          const artistName = artistMatch[1].trim()
          if (artistName.length > 1) {
            if (!artistMap.has(artistName)) {
              artistMap.set(artistName, [])
            }
            artistMap.get(artistName).push(song)
          }
        }
      }
    })
    
    // Convert to array and sort by artist name
    return Array.from(artistMap.entries())
      .map(([name, songList]) => ({ name, songs: songList, count: songList.length }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [songs])

  // Filter artists by search term and selected letter
  const filteredArtists = useMemo(() => {
    let filtered = artistsWithCounts
    
    // Filter by letter
    if (selectedLetter !== '#') {
      filtered = filtered.filter(artist => 
        artist.name.charAt(0).toUpperCase() === selectedLetter
      )
    } else {
      // # shows artists starting with non-alphabetic characters
      filtered = filtered.filter(artist => 
        !/^[A-Z]/i.test(artist.name.charAt(0))
      )
    }
    
    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(artist => artist.name.toLowerCase().includes(term))
    }
    
    return filtered
  }, [artistsWithCounts, selectedLetter, searchTerm])

  return (
    <div className="space-y-6">
      {/* Search Box */}
      <div>
        <div className="flex gap-2">
          <Search className="w-5 h-5 text-gray-400 dark:text-gray-600" />
          <input
            type="text"
            placeholder="Search artists..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
      </div>

      {/* Alphabet Filter */}
      <div className="flex flex-wrap gap-1 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
        {ALPHABET.map(letter => (
          <button
            key={letter}
            onClick={() => {
              setSelectedLetter(letter)
              setSearchTerm('')
            }}
            className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
              selectedLetter === letter
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Artists Grid - 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredArtists.map(({ name, songs, count }) => (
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
                  {songs.map(song => (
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

      {filteredArtists.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {searchTerm ? `No artists found matching "${searchTerm}"` : `No artists starting with "${selectedLetter}"`}
          </p>
        </div>
      )}

      <div className="text-center text-sm text-gray-500 dark:text-gray-400 py-4 border-t border-gray-200 dark:border-gray-700">
        {filteredArtists.length} of {artistsWithCounts.length} artists
      </div>
    </div>
  )
}
