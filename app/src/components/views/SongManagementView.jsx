import React, { useState, useMemo } from 'react'
import { Plus, Edit2, Trash2, Search, Download, Upload, CheckCircle, AlertCircle } from 'lucide-react'
import AddSongView from './AddSongView'
import { exportUserImports, importUserImportsFromFile, loadUserImports, saveUserImports } from '../../utils/songUtils'

export default function SongManagementView({ songs, onSongAdded, onSongDeleted, onSongUpdated, onSelectSong }) {
  const [view, setView] = useState('list') // list or add
  const [searchTerm, setSearchTerm] = useState('')
  const [editingSong, setEditingSong] = useState(null)
  const [editingIndex, setEditingIndex] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [importError, setImportError] = useState('')
  const [importSuccess, setImportSuccess] = useState('')
  const fileInputRef = React.useRef(null)

  const filteredSongs = useMemo(() => {
    const searchLower = searchTerm.toLowerCase()
    return songs.filter(song => 
      song.title.toLowerCase().includes(searchLower) ||
      (song.artist && song.artist.toLowerCase().includes(searchLower)) ||
      (song.writer && song.writer.toLowerCase().includes(searchLower))
    )
  }, [songs, searchTerm])

  const handleAddClick = () => {
    setEditingSong(null)
    setEditingIndex(null)
    setView('add')
  }

  const handleEditClick = (song, index) => {
    setEditingSong(song)
    setEditingIndex(index)
    setView('add')
  }

  const handleDelete = (index) => {
    onSongDeleted(index)
    setDeleteConfirm(null)
  }

  const handleSongAdded = (songData, index) => {
    if (index !== null) {
      onSongUpdated(index, songData)
    } else {
      onSongAdded(songData)
    }
    setView('list')
    setEditingSong(null)
    setEditingIndex(null)
  }

  const handleBackFromAdd = () => {
    setView('list')
    setEditingSong(null)
    setEditingIndex(null)
  }

  const handleExportUserImports = () => {
    const userImports = loadUserImports()
    if (userImports.length === 0) {
      setImportError('No user imports to export')
      setTimeout(() => setImportError(''), 3000)
      return
    }
    exportUserImports(userImports)
    setImportSuccess('User imports exported successfully!')
    setTimeout(() => setImportSuccess(''), 3000)
  }

  const handleImportUserImports = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setImportError('')
      setImportSuccess('')
      const importedData = await importUserImportsFromFile(file)
      const userImports = loadUserImports()
      const updatedImports = [...userImports, ...importedData]
      saveUserImports(updatedImports)
      setImportSuccess(`Successfully imported ${importedData.length} song(s)!`)
      setTimeout(() => setImportSuccess(''), 3000)
    } catch (error) {
      setImportError(error.message || 'Failed to import file')
      setTimeout(() => setImportError(''), 5000)
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-6">
      {view === 'list' ? (
        <>
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Manage Songs
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {songs.length} song{songs.length !== 1 ? 's' : ''} in your songbook
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <button
                onClick={handleAddClick}
                className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add New Song
              </button>
              <button
                onClick={handleExportUserImports}
                className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                title="Export user-imported songs as JSON"
              >
                <Download className="w-5 h-5" />
                Export Imports
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                title="Import songs from a previously exported JSON file"
              >
                <Upload className="w-5 h-5" />
                Import Imports
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportUserImports}
                className="hidden"
              />
            </div>
          </div>

          {/* Status Messages */}
          {importSuccess && (
            <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-3 rounded-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              {importSuccess}
            </div>
          )}
          {importError && (
            <div className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {importError}
            </div>
          )}

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, artist, or writer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {/* Songs Table */}
          {filteredSongs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {searchTerm ? 'No songs found matching your search' : 'No songs in your songbook yet'}
              </p>
              {!searchTerm && (
                <button
                  onClick={handleAddClick}
                  className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Add Your First Song
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
              <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Title</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white hidden sm:table-cell">Artist</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Capo</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredSongs.map((song, displayIndex) => {
                    const actualIndex = songs.findIndex(s => s.title === song.title && s.artist === song.artist)
                    return (
                      <tr key={displayIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-4 py-3">
                          <div>
                            <button
                              onClick={() => onSelectSong(song)}
                              className="font-medium text-blue-600 dark:text-blue-400 hover:underline text-left"
                              title="View song"
                            >
                              {song.title}
                            </button>
                            <p className="text-sm text-gray-600 dark:text-gray-400 sm:hidden">
                              {song.artist || 'Unknown'}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell">
                          {song.artist || '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-2 py-1 rounded">
                            {song.capo_info || 'No Capo'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => handleEditClick(song, actualIndex)}
                              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                              title="Edit song"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(actualIndex)}
                              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                              title="Delete song"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <AddSongView
          onBack={handleBackFromAdd}
          onSongAdded={handleSongAdded}
          editingSong={editingSong}
          editingIndex={editingIndex}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-sm w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Delete Song?
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Are you sure you want to delete "{songs[deleteConfirm]?.title}"? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-900 dark:text-white rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
