import React, { useState, useEffect } from 'react'
import './index.css'
import SongBookApp from './components/SongBookApp'
import { loadSongs, saveSongs, addSong, updateSong, deleteSong } from './utils/songUtils'

export default function App() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Try to load songs from localStorage first, then from songs.json
    const loadInitialSongs = async () => {
      try {
        // First, fetch the default songs from songs.json
        const response = await fetch('/songs.json')
        const defaultSongs = await response.json()
        
        // Load from localStorage or use defaults
        const storedSongs = loadSongs(defaultSongs)
        setSongs(storedSongs)
        setLoading(false)
      } catch (err) {
        console.error('Error loading songs:', err)
        // Try to load from localStorage anyway
        const storedSongs = loadSongs([])
        if (storedSongs.length > 0) {
          setSongs(storedSongs)
        } else {
          setError('Failed to load songs. Please try again.')
        }
        setLoading(false)
      }
    }

    loadInitialSongs()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-700 dark:text-gray-300">Loading Jim's Songbook...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center text-red-600 dark:text-red-400">
          <p className="text-xl font-bold mb-2">Error</p>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  // Song management handlers
  const handleAddSong = (newSong) => {
    const updatedSongs = addSong(songs, newSong)
    setSongs(updatedSongs)
  }

  const handleUpdateSong = (index, updatedSong) => {
    const newSongs = updateSong(songs, index, updatedSong)
    setSongs(newSongs)
  }

  const handleDeleteSong = (index) => {
    const newSongs = deleteSong(songs, index)
    setSongs(newSongs)
  }

  return (
    <SongBookApp 
      songs={songs} 
      onAddSong={handleAddSong}
      onUpdateSong={handleUpdateSong}
      onDeleteSong={handleDeleteSong}
    />
  )
}
