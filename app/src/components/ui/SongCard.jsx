import React from 'react'
import { Heart } from 'lucide-react'

export default function SongCard({ song, isFavorited, onToggleFavorite, onSelect }) {
  return (
    <div 
      className="card flex items-start justify-between gap-4 group hover:translate-y-[-2px] transition-all cursor-pointer"
      onClick={() => onSelect && onSelect(song)}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 break-words transition-colors">
          {song.title}
        </h3>
        {song.artist && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {song.artist}
          </p>
        )}
      </div>
      
      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorite(song)
        }}
        className={`flex-shrink-0 p-2 rounded-lg transition-colors ${
          isFavorited
            ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20'
        }`}
        title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart 
          className={`w-5 h-5 transition-all ${isFavorited ? 'fill-current' : ''}`}
        />
      </button>
    </div>
  )
}
