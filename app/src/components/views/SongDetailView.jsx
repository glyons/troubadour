import React, { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Heart, Download, Copy, Check, GitBranch, ZoomIn, ZoomOut, Youtube, Printer, Play, Pause, Maximize2, Minimize2, FileText, ChevronDown, ChevronUp } from 'lucide-react'
import ChordsPanel from './ChordsPanel'
import ChordDisplay from '../ui/ChordDisplay'

// Component to render content with colored chords
function ContentWithColoredChords({ content }) {
  const parts = []
  let lastIndex = 0
  
  // Find all chord patterns like [D], [G], [Am], etc.
  const chordRegex = /\[([A-G][b#]?(?:m|maj|min|dim|aug)?(?:\d+)?(?:\/[A-G][b#]?)?)\]/g
  
  let match
  while ((match = chordRegex.exec(content)) !== null) {
    // Add text before chord
    if (match.index > lastIndex) {
      parts.push({
        type: 'text',
        content: content.substring(lastIndex, match.index)
      })
    }
    
    // Add chord in red
    parts.push({
      type: 'chord',
      content: match[1]
    })
    
    lastIndex = match.index + match[0].length
  }
  
  // Add remaining text
  if (lastIndex < content.length) {
    parts.push({
      type: 'text',
      content: content.substring(lastIndex)
    })
  }
  
  return (
    <>
      {parts.map((part, idx) => 
        part.type === 'chord' ? (
          <span key={idx} className="text-red-600 dark:text-red-400 font-semibold">[{part.content}]</span>
        ) : (
          <span key={idx}>{part.content}</span>
        )
      )}
    </>
  )
}

export default function SongDetailView({ song, isFavorited, onToggleFavorite, onBack, previousView, onArtistClick, songs = [], onSelectSong }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('songDetailFontSize')
    return saved ? parseInt(saved) : 16
  }) // Regular song view
  const [fontSizeFullscreen, setFontSizeFullscreen] = useState(() => {
    const saved = localStorage.getItem('songDetailFontSizeFullscreen')
    return saved ? parseInt(saved) : 16
  }) // Fullscreen mode
  const [fontSizePerformance, setFontSizePerformance] = useState(() => {
    const saved = localStorage.getItem('songDetailFontSizePerformance')
    return saved ? parseInt(saved) : 16
  }) // Performance mode
  const [instrument, setInstrument] = useState('guitar')
  const [showYouTubeModal, setShowYouTubeModal] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [autoScrollSpeed, setAutoScrollSpeed] = useState(0) // 0 = no scroll, higher = faster
  const [isAutoScrolling, setIsAutoScrolling] = useState(false)
  const [showRightPanel, setShowRightPanel] = useState(true) // Collapsible right panel state
  const contentRef = useRef(null)
  const autoScrollIntervalRef = useRef(null)

  useEffect(() => {
    // Load song content from the songs.json data
    if (song.content) {
      setContent(song.content)
    }
    setLoading(false)
  }, [song])

  // Persist font sizes to localStorage
  useEffect(() => {
    localStorage.setItem('songDetailFontSize', fontSize.toString())
  }, [fontSize])

  useEffect(() => {
    localStorage.setItem('songDetailFontSizeFullscreen', fontSizeFullscreen.toString())
  }, [fontSizeFullscreen])

  useEffect(() => {
    localStorage.setItem('songDetailFontSizePerformance', fontSizePerformance.toString())
  }, [fontSizePerformance])

  // Handle Escape key to exit fullscreen, 'f' key to toggle fullscreen
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && fullscreen) {
        setFullscreen(false)
      } else if ((e.key === 'f' || e.key === 'F') && previousView !== 'performance') {
        setFullscreen(!fullscreen)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [fullscreen, previousView])

  // Handle auto-scroll
  useEffect(() => {
    if (autoScrollSpeed > 0 && isAutoScrolling && contentRef.current) {
      // Clear previous interval
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current)
      }

      // Set up new interval (lower speed = slower scroll, higher speed = faster scroll)
      autoScrollIntervalRef.current = setInterval(() => {
        contentRef.current.scrollTop += autoScrollSpeed
      }, 100)

      setIsAutoScrolling(true)
    } else if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current)
      autoScrollIntervalRef.current = null
      setIsAutoScrolling(false)
    }

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current)
      }
    }
  }, [autoScrollSpeed, isAutoScrolling])

  const extractYouTubeId = (url) => {
    if (!url) return null
    const urlObj = new URL(url)
    return urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop()
  }

  const handleYouTubeClick = (e) => {
    e.preventDefault()
    setShowYouTubeModal(true)
  }

  const handleExport = () => {
    const text = `${song.title}\n\n${content || 'No content available'}`
    const blob = new Blob([text], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${song.title}.txt`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=800,height=600')
    const chordsPanel = document.querySelector('[data-chords-panel]')
    let chordsContent = ''
    
    if (chordsPanel) {
      // Clone the chords panel and remove the instrument selector buttons
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = chordsPanel.innerHTML
      const buttonContainer = tempDiv.querySelector('div:first-child')
      if (buttonContainer && buttonContainer.className.includes('flex gap-2')) {
        buttonContainer.remove()
      }
      
      chordsContent = `
        <div style="page-break-after: always; margin-bottom: 40px;">
          <h2 style="font-size: 18px; margin-bottom: 20px;">Chords (${instrument})</h2>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
            ${tempDiv.innerHTML}
          </div>
        </div>
      `
    }
    
    printWindow.document.write(`
      <html>
        <head>
          <title>${song.title}</title>
          <style>
            body {
              font-family: monospace;
              padding: 20px;
              line-height: 1.6;
              color: #000;
            }
            h1 {
              font-size: 24px;
              margin-bottom: 10px;
            }
            .artist {
              font-size: 14px;
              color: #666;
              margin-bottom: 20px;
            }
            .capo {
              background: #e3f2fd;
              padding: 10px;
              border-left: 4px solid #2196f3;
              margin-bottom: 20px;
              font-weight: bold;
            }
            .content {
              white-space: pre-wrap;
              word-wrap: break-word;
              font-size: 12px;
            }
            .chords-section {
              page-break-before: always;
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #ccc;
            }
            svg {
              max-width: 60px !important;
              max-height: 80px !important;
              width: 60px !important;
              height: 80px !important;
            }
            @media print {
              body { margin: 0; padding: 10px; font-size: 11px; }
              h1 { page-break-after: avoid; }
              .content { page-break-inside: avoid; }
            }
          </style>
        </head>
        <body>
          <h1>${song.title}</h1>
          ${song.artist ? `<p class="artist">Artist: ${song.artist}</p>` : ''}
          ${song.capo_info ? `<div class="capo">${song.capo_info}</div>` : ''}
          <div class="content">${content || 'No content available'}</div>
          ${chordsContent ? `<div class="chords-section">${chordsContent}</div>` : ''}
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const increaseFontSize = () => {
    setFontSize(Math.min(fontSize + 2, 32))
  }

  const decreaseFontSize = () => {
    setFontSize(Math.max(fontSize - 2, 10))
  }

  const increaseFontSizeFullscreen = () => {
    setFontSizeFullscreen(Math.min(fontSizeFullscreen + 2, 32))
  }

  const decreaseFontSizeFullscreen = () => {
    setFontSizeFullscreen(Math.max(fontSizeFullscreen - 2, 10))
  }

  const increaseFontSizePerformance = () => {
    setFontSizePerformance(Math.min(fontSizePerformance + 2, 32))
  }

  const decreaseFontSizePerformance = () => {
    setFontSizePerformance(Math.max(fontSizePerformance - 2, 10))
  }

  // Get other songs by the same artist
  const otherSongsByArtist = songs.filter(s => 
    s.artist === song.artist && s.title !== song.title
  ).sort((a, b) => a.title.localeCompare(b.title))

  // Determine back button text based on where we came from
  const getBackButtonText = () => {
    switch(previousView) {
      case 'performance':
        return 'Back to Performance Page'
      case 'favorites':
        return 'Back to Favorites'
      case 'browse':
        return 'Back to Browse'
      case 'search':
      default:
        return 'Back to Search'
    }
  }

  // Fullscreen View - Use performance mode layout
  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900 flex flex-col overflow-hidden">
        {/* Performance Mode Style Header */}
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-2 py-1">
          <div className="flex items-center justify-between">
            {/* Left: Back Button */}
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors text-sm flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            
            {/* Center: Capo Info */}
            {song.capo_info && (
              <div className="flex-1 flex justify-center">
                <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded whitespace-nowrap">
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {song.capo_info}
                  </p>
                </div>
              </div>
            )}
            
            {/* Right: Font Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={decreaseFontSizeFullscreen}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Decrease font size"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={increaseFontSizeFullscreen}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Increase font size"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Song Content - Full Size */}
        <div ref={contentRef} className="flex-1 overflow-y-auto overflow-x-auto px-6 py-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading song...</p>
            </div>
          ) : content ? (
            <ChordDisplay 
              content={content} 
              isHtml={song?.isHtmlFormat}
              fontSize={fontSizeFullscreen}
            />
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-gray-700 dark:text-gray-300">
                No content available for this song
              </p>
            </div>
          )}
        </div>

        {/* Footer - Auto-scroll controls centered at bottom */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-1 flex items-center justify-center gap-2 text-xs">
          <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={autoScrollSpeed}
            onChange={(e) => {
              const newSpeed = parseFloat(e.target.value)
              setAutoScrollSpeed(newSpeed)
              if (newSpeed > 0) {
                setIsAutoScrolling(true)
              }
            }}
            className="w-40 h-2 bg-gray-300 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
            title="Adjust auto-scroll speed"
          />
          <span className="text-gray-600 dark:text-gray-400 min-w-fit">
            {autoScrollSpeed === 0 ? 'Off' : `${(autoScrollSpeed / 5).toFixed(1)}x`}
          </span>
          {autoScrollSpeed > 0 && (
            <button
              onClick={() => setIsAutoScrolling(!isAutoScrolling)}
              className={`p-2 rounded transition-colors ${
                isAutoScrolling
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-gray-600'
              }`}
              title={isAutoScrolling ? 'Pause scroll' : 'Resume scroll'}
            >
              {isAutoScrolling ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={previousView === 'performance' ? 'fixed inset-0 z-40 bg-white dark:bg-gray-900 flex flex-col overflow-hidden' : 'space-y-6'}>
      {/* Performance Mode Minimal Header */}
      {previousView === 'performance' && (
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-2 py-1">
          <div className="flex items-center justify-between">
            {/* Left: Back Button */}
            <button
              onClick={onBack}
              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors flex-shrink-0 p-1"
              title="Go back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            
            {/* Center: Capo Info */}
            {song.capo_info && (
              <div className="flex-1 flex justify-center">
                <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded whitespace-nowrap">
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {song.capo_info}
                  </p>
                </div>
              </div>
            )}
            
            {/* Right: Font Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={decreaseFontSizePerformance}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Decrease font size"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={increaseFontSizePerformance}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Increase font size"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {previousView !== 'performance' && (
        <div className="sticky top-20 z-40 bg-white dark:bg-gray-900 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={onBack}
                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors flex-shrink-0 p-1"
                title="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {song.title}
              </h1>
            </div>
            
            {/* Artist Info - Make it clickable */}
            {song.artist && (
              <div className="text-sm mb-2">
                <button
                  onClick={() => onArtistClick && onArtistClick(song.artist)}
                  className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:underline transition-colors font-medium"
                  title="Search for this artist"
                >
                  {song.artist}
                </button>
              </div>
            )}
          </div>
          
          <div className="flex-shrink-0 flex items-center gap-2">
            {/* YouTube Link */}
            {song.youtube_url && (
              <button
                onClick={handleYouTubeClick}
                className="p-2 rounded-lg bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 transition-colors flex items-center justify-center relative group"
                title="Watch on YouTube"
              >
                <Play className="w-5 h-5 text-white fill-white" />
              </button>
            )}
            
            {/* Font Size Controls as Icons */}
            <button
              onClick={decreaseFontSize}
              className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Decrease font size"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              onClick={increaseFontSize}
              className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Increase font size"
            >
              <ZoomIn className="w-5 h-5" />
            </button>

            {/* Fullscreen Button */}
            <button
              onClick={() => setFullscreen(!fullscreen)}
              className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {fullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
            
            {/* Favorite Button */}
            <button
              onClick={() => onToggleFavorite(song)}
              className={`flex-shrink-0 p-3 rounded-lg transition-colors ${
                isFavorited
                  ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20'
              }`}
              title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart 
                className={`w-6 h-6 ${isFavorited ? 'fill-current' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>
      )}

      {/* Content - Two Column Layout (or full width in performance mode) */}
      <div ref={previousView === 'performance' ? contentRef : null} className={previousView === 'performance' ? 'flex-1 overflow-y-auto overflow-x-auto px-6 py-6' : 'flex gap-6'}>
        {/* Left Column: Song Content */}
        <div className={previousView === 'performance' ? 'w-full' : showRightPanel ? 'flex-1 max-w-3xl' : 'flex-1'}>
          {/* Auto-Scroll Slider - Only shown in fullscreen mode */}
          {false && (
          <div className="mb-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0" />
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={autoScrollSpeed}
              onChange={(e) => {
                const newSpeed = parseFloat(e.target.value)
                setAutoScrollSpeed(newSpeed)
                if (newSpeed > 0) {
                  setIsAutoScrolling(true)
                }
              }}
              className="flex-1 h-2 bg-gray-300 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
              title="Adjust auto-scroll speed"
            />
            <span className="text-sm text-gray-600 dark:text-gray-400 min-w-fit">
              {autoScrollSpeed === 0 ? 'Off' : `${(autoScrollSpeed / 5).toFixed(1)}x`}
            </span>
            {autoScrollSpeed > 0 && (
              <button
                onClick={() => setIsAutoScrolling(!isAutoScrolling)}
                className={`p-2 rounded transition-colors ${
                  isAutoScrolling
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-gray-600'
                }`}
                title={isAutoScrolling ? 'Pause scroll' : 'Resume scroll'}
              >
                {isAutoScrolling ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
            )}
          </div>
          )}
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading song...</p>
            </div>
          ) : content ? previousView === 'performance' ? (
            <ChordDisplay 
              content={content} 
              isHtml={song?.isHtmlFormat}
              fontSize={fontSizePerformance}
            />
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg overflow-y-auto overflow-x-auto cursor-pointer max-h-full min-h-96" onClick={() => setFullscreen(true)} title="Click to fullscreen">
              <ChordDisplay 
                content={content} 
                isHtml={song?.isHtmlFormat}
                fontSize={fontSize}
              />
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-gray-700 dark:text-gray-300">
                No content available for this song
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Chords Panel & Other Songs - Collapsible */}
        {previousView !== 'performance' && content && (
          <div className={`flex-shrink-0 transition-all ${showRightPanel ? 'w-64' : 'w-0'}`}>
            <div className="sticky top-20 space-y-6">
              {/* Collapse/Expand Button */}
              <button
                onClick={() => setShowRightPanel(!showRightPanel)}
                className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center"
                title={showRightPanel ? 'Hide panels' : 'Show panels'}
              >
                {showRightPanel ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              {showRightPanel && (
                <>
                  {/* Chords Panel */}
                  <div data-chords-panel>
                    <ChordsPanel songContent={content} isHtmlFormat={song?.isHtmlFormat} onInstrumentChange={setInstrument} />
                  </div>

                  {/* Other Songs by Artist */}
                  {otherSongsByArtist.length > 0 && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-sm">
                        Other Songs by {song.artist}
                      </h3>
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {otherSongsByArtist.map(s => (
                          <button
                            key={s.title}
                            onClick={() => onSelectSong && onSelectSong(s)}
                            className="w-full text-left px-3 py-2 rounded bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors text-xs font-medium truncate"
                            title={s.title}
                          >
                            {s.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Writer Info - Moved here */}
                  {song.writer && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Writer: <span className="font-medium text-gray-700 dark:text-gray-300">{song.writer}</span>
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons Below Content */}
      {previousView !== 'performance' && (
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={handleCopy}
          className="btn-primary flex items-center gap-2 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
          title="Copy content to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy
            </>
          )}
        </button>
        <button
          onClick={handlePrint}
          className="btn-primary flex items-center gap-2"
          title={`Print with ${instrument} chords`}
        >
          <Printer className="w-4 h-4" />
          Print
        </button>
        <button
          onClick={handleExport}
          className="btn-primary flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>
      )}

      {/* YouTube Modal Overlay */}
      {showYouTubeModal && song.youtube_url && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-4xl w-full max-h-96">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{song.title}</h3>
              <button
                onClick={() => setShowYouTubeModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                title="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Video Container */}
            <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${extractYouTubeId(song.youtube_url)}`}
                title={song.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Footer - Auto-scroll controls for performance mode - Always at bottom */}
      {previousView === 'performance' && (
        <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-1 flex items-center justify-center gap-2 text-xs">
          <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={autoScrollSpeed}
            onChange={(e) => {
              const newSpeed = parseFloat(e.target.value)
              setAutoScrollSpeed(newSpeed)
              if (newSpeed > 0) {
                setIsAutoScrolling(true)
              }
            }}
            className="w-40 h-2 bg-gray-300 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
            title="Adjust auto-scroll speed"
          />
          <span className="text-gray-600 dark:text-gray-400 min-w-fit">
            {autoScrollSpeed === 0 ? 'Off' : `${(autoScrollSpeed / 5).toFixed(1)}x`}
          </span>
          {autoScrollSpeed > 0 && (
            <button
              onClick={() => setIsAutoScrolling(!isAutoScrolling)}
              className={`p-2 rounded transition-colors ${
                isAutoScrolling
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-gray-600'
              }`}
              title={isAutoScrolling ? 'Pause scroll' : 'Resume scroll'}
            >
              {isAutoScrolling ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

