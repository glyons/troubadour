import React, { useState } from 'react'
import { List, GripVertical } from 'lucide-react'

export default function PerformanceMode({ songs, onSelectSong, onReorderSongs }) {
  const [draggedIndex, setDraggedIndex] = useState(null)
  const [dragOverIndex, setDragOverIndex] = useState(null)
  const [localSongs, setLocalSongs] = useState(songs)

  const handleDragStart = (e, index) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    setDragOverIndex(index)
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDragLeave = () => {
    setDragOverIndex(null)
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null)
      setDragOverIndex(null)
      return
    }

    // Reorder songs
    const newSongs = [...localSongs]
    const draggedSong = newSongs[draggedIndex]
    newSongs.splice(draggedIndex, 1)
    newSongs.splice(dropIndex, 0, draggedSong)

    setLocalSongs(newSongs)
    setDraggedIndex(null)
    setDragOverIndex(null)

    // Update parent
    if (onReorderSongs) {
      onReorderSongs(newSongs)
    }
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  if (localSongs.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 dark:text-gray-400">
        <p className="text-2xl font-bold">No favorites yet</p>
        <p className="mt-2">Mark songs as favorites to build your setlist</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sticky top-20 z-40 bg-white dark:bg-gray-900 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-2">
          <List className="w-6 h-6 text-red-600 dark:text-red-400" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Performance Setlist
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          {localSongs.length} song{localSongs.length !== 1 ? 's' : ''} in your setlist - drag to reorder or click to view
        </p>
      </div>

      {/* Songs List */}
      <div className="space-y-2">
        {localSongs.map((song, idx) => (
          <div
            key={`${song.title}-${idx}`}
            draggable
            onDragStart={(e) => handleDragStart(e, idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, idx)}
            onDragEnd={handleDragEnd}
            className={`flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg border-2 transition-all group cursor-move
              ${draggedIndex === idx 
                ? 'opacity-50 border-red-400 dark:border-red-400' 
                : dragOverIndex === idx 
                ? 'border-red-500 dark:border-red-500 bg-red-50 dark:bg-red-900/10' 
                : 'border-gray-200 dark:border-gray-700 hover:border-red-400 dark:hover:border-red-400'
              }
              ${dragOverIndex === idx ? 'shadow-lg' : 'hover:shadow-md'}
            `}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {/* Drag Handle */}
              <div className="flex-shrink-0 text-gray-400 dark:text-gray-600 group-hover:text-red-600 dark:group-hover:text-red-400">
                <GripVertical className="w-5 h-5" />
              </div>
              
              {/* Song Number */}
              <span className="text-lg font-bold text-red-600 dark:text-red-400 group-hover:text-red-700 dark:group-hover:text-red-300 min-w-[2rem]">
                {idx + 1}.
              </span>
              
              {/* Song Title */}
              <div className="min-w-0 flex-1">
                <button
                  onClick={() => onSelectSong(song)}
                  className="w-full text-left font-semibold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 break-words transition-colors hover:underline"
                >
                  {song.title}
                </button>
                {song.artist && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {song.artist}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
