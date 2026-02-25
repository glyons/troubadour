import React, { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Upload, AlertCircle, CheckCircle, Loader, Eye, Edit } from 'lucide-react'
import { parseUltimateGuitarUrl, addUserImport, loadUserImports, saveUserImports } from '../../utils/songUtils'
import ChordDisplay from '../ui/ChordDisplay'

export default function AddSongView({ onBack, onSongAdded, editingSong = null, editingIndex = null }) {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    content: '',
    capo_info: '',
    youtube_url: '',
    writer: '',
    isHtmlFormat: false,
    isUserImport: false
  })
  
  const [importUrl, setImportUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [importing, setImporting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showImportSection, setShowImportSection] = useState(false)
  const [importedData, setImportedData] = useState(null)
  const [showContentPreview, setShowContentPreview] = useState(false)
  const contentRef = useRef(null)

  // Initialize form with editing data
  useEffect(() => {
    if (editingSong) {
      setFormData({
        title: editingSong.title || '',
        artist: editingSong.artist || '',
        content: editingSong.content || '',
        capo_info: editingSong.capo_info || '',
        youtube_url: editingSong.youtube_url || '',
        writer: editingSong.writer || '',
        isHtmlFormat: editingSong.isHtmlFormat || false,
        isUserImport: editingSong.isUserImport || false
      })
    }
  }, [editingSong])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleImportFromUrl = async (e) => {
    e.preventDefault()
    
    if (!importUrl.trim()) {
      setError('Please enter a URL')
      return
    }

    setImporting(true)
    setError('')
    setSuccess('')
    
    try {
      const data = await parseUltimateGuitarUrl(importUrl)
      
      // Store the imported data to show what was extracted
      setImportedData({
        title: data.title,
        artist: data.artist,
        capo_info: data.capo_info,
        contentLength: (data.content || '').split('\n').length
      })
      
      // Update form with all imported data
      setFormData(prev => ({
        ...prev,
        title: data.title || prev.title,
        artist: data.artist || prev.artist,
        capo_info: data.capo_info || prev.capo_info,
        content: data.content || prev.content,
        youtube_url: data.youtube_url || prev.youtube_url,
        isHtmlFormat: data.isHtmlFormat || false,
        isUserImport: true
      }))
      
      setSuccess('✅ Song data imported successfully! The content has been loaded below. Please review and adjust as needed before saving.')
      setImportUrl('')
      
      // Scroll to content area after a brief delay to let DOM update
      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
          contentRef.current.focus()
        }
      }, 300)
    } catch (err) {
      setError(err.message || 'Failed to import from Ultimate-Guitar. You can enter the details manually instead.')
      setImportedData(null)
    } finally {
      setImporting(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.title.trim()) {
      setError('Title is required')
      return
    }
    
    if (!formData.content.trim()) {
      setError('Song content is required')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Simulate submission delay for better UX
      setTimeout(() => {
        // If this is a user import, also save it to userImports storage
        if (formData.isUserImport && !editingIndex) {
          const userImports = loadUserImports()
          saveUserImports([...userImports, formData])
        }
        
        onSongAdded(formData, editingIndex)
        setLoading(false)
        setSuccess(editingSong ? 'Song updated successfully!' : 'Song added successfully!')
        setTimeout(() => {
          onBack()
        }, 1000)
      }, 500)
    } catch (err) {
      setError(err.message || 'Failed to save song')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          title="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {editingSong ? 'Edit Song' : 'Add New Song'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {editingSong ? 'Update song details' : 'Add a new song to your songbook'}
          </p>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-800 dark:text-red-300">Error</p>
            <p className="text-red-700 dark:text-red-400 text-sm">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-green-700 dark:text-green-400">{success}</p>
            {importedData && (
              <div className="text-green-600 dark:text-green-500 text-sm mt-2 space-y-1">
                <p>📝 Title: <strong>{importedData.title}</strong></p>
                <p>🎤 Artist: <strong>{importedData.artist || '(Enter below)'}</strong></p>
                <p>🎸 Capo: <strong>{importedData.capo_info}</strong></p>
                <p>📄 Content: <strong>{importedData.contentLength} lines</strong></p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Import Section */}
      {!editingSong && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <button
            type="button"
            onClick={() => setShowImportSection(!showImportSection)}
            className="w-full flex items-center justify-between font-semibold text-blue-900 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-3 rounded transition-colors"
          >
            <span className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Import from Boite A Chansons
            </span>
            <span>{showImportSection ? '−' : '+'}</span>
          </button>

          {showImportSection && (
            <form onSubmit={handleImportFromUrl} className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Boite A Chansons URL
                </label>
                <input
                  type="url"
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  placeholder="https://www.boiteachansons.net/en/partitions/u2/in-god-s-country"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Paste the URL of the chord partition you want to import. The form will auto-fill with title, artist, capo, and song content.
                </p>
              </div>
              <button
                type="submit"
                disabled={importing || importUrl.trim() === ''}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                {importing && <Loader className="w-4 h-4 animate-spin" />}
                {importing ? 'Importing & Parsing Content...' : 'Import Song Data'}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Sunday Girl"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>

          {/* Artist */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Artist
            </label>
            <input
              type="text"
              name="artist"
              value={formData.artist}
              onChange={handleInputChange}
              placeholder="e.g., Blondie"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {/* Capo Info */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Capo Info
            </label>
            <input
              type="text"
              name="capo_info"
              value={formData.capo_info}
              onChange={handleInputChange}
              placeholder="e.g., No Capo or Capo 2"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {/* Writer */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Writer/Composer
            </label>
            <input
              type="text"
              name="writer"
              value={formData.writer}
              onChange={handleInputChange}
              placeholder="e.g., George Tipton"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {/* YouTube URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              YouTube URL
            </label>
            <input
              type="url"
              name="youtube_url"
              value={formData.youtube_url}
              onChange={handleInputChange}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Song Content */}
        <div ref={contentRef}>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Song Content (with chords) * {formData.content && `(${formData.content.split('\n').length} lines)`}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowContentPreview(false)}
                className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-medium transition-colors ${
                  !showContentPreview
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                <Edit className="w-3 h-3" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => setShowContentPreview(true)}
                className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-medium transition-colors ${
                  showContentPreview
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                <Eye className="w-3 h-3" />
                Preview
              </button>
            </div>
          </div>

          {!showContentPreview ? (
            <>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                placeholder="Paste song content with chord notations like [G], [D], [Am], etc.&#10;&#10;Example:&#10;[G] Have you ever [D] wanted something&#10;[G] So bad you can't [D] sleep at [G] night"
                rows={formData.content ? Math.max(15, formData.content.split('\n').length + 2) : 15}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono text-sm"
                required
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Use format like [G], [D], [Am7] for chords or paste HTML content from Boite A Chansons. This field auto-expands with content.
              </p>
            </>
          ) : (
            <div className="border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 p-6 min-h-96 overflow-auto">
              {formData.content ? (
                <>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Preview</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Format: {formData.isHtmlFormat ? 'HTML' : 'Text [chord]'}</p>
                  </div>
                  <ChordDisplay 
                    content={formData.content} 
                    isHtml={formData.isHtmlFormat}
                    fontSize={14}
                  />
                </>
              ) : (
                <div className="flex items-center justify-center h-64 text-gray-400 dark:text-gray-600">
                  <p>No content to preview. Add song content in the Edit tab.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {loading && <Loader className="w-4 h-4 animate-spin" />}
            {loading ? 'Saving...' : editingSong ? 'Update Song' : 'Add Song'}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
