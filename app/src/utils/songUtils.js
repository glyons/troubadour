// API configuration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Direct client-side parsing of Boite A Chansons URLs
export const parseUltimateGuitarUrl = async (url) => {
  try {
    // Validate Boite A Chansons URL
    if (!url.includes('boiteachansons.net')) {
      throw new Error('Please provide a valid Boite A Chansons URL')
    }

    // Array of CORS proxies to try
    const proxies = [
      'https://api.allorigins.win/raw?url=',
      'https://corsproxy.io/?',
      'https://www.whateverorigin.org/get?url='
    ]

    let html = null
    let lastError = null

    // Try each proxy until one works
    for (const proxyUrl of proxies) {
      try {
        const encodedUrl = encodeURIComponent(url)
        const fetchUrl = proxyUrl + encodedUrl
        
        const response = await fetch(fetchUrl, {
          method: 'GET',
          headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
          }
        })
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        html = await response.text()
        break // Success, exit loop
      } catch (err) {
        lastError = err
        continue // Try next proxy
      }
    }

    if (!html) {
      throw new Error('Failed to fetch the page. All proxy services are unavailable. Please check: 1) The URL is correct, 2) Your internet connection, 3) Try again in a moment.')
    }
    
    // Parse the HTML to extract song information
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    
    // Check if parsing failed or page is blank
    if (!doc || !doc.body || doc.body.textContent.trim().length === 0) {
      throw new Error('The page content could not be parsed. The URL might be invalid or the page structure has changed.')
    }
    
    // Initialize variables
    let title = ''
    let artist = ''
    let capo_info = ''
    let content = ''
    let youtube_url = ''
    let isHtmlFormat = false
    
    // Extract title and artist from <title> tag
    // Format: "song title - artist" or "song title - artist - chords | ..."
    const titleTag = doc.querySelector('title')
    if (titleTag) {
      const titleText = titleTag.textContent.trim()
      // Remove trailing metadata like "chords | Boite à Chansons"
      const cleanedTitle = titleText.split(' - chords')[0].split('|')[0].trim()
      
      // Split by first dash to separate title and artist
      const parts = cleanedTitle.split(' - ')
      if (parts.length >= 2) {
        title = parts[0].trim()
        artist = parts.slice(1).join(' - ').trim() // Handle artists with dashes
        
        // Clean up artist name - remove common metadata suffixes
        artist = artist
          .replace(/\s*-\s*Chords?\s*&\s*Tabs?\s*-\s*La\s+Bo[îi]te?\s*à?\s*chansons?\s*♫?\s*$/i, '')
          .replace(/\s*-\s*Boite?\s*à?\s*Chansons?\s*$/i, '')
          .replace(/\s*-\s*chords?\s*&\s*tabs?\s*$/i, '')
          .trim()
      } else {
        title = cleanedTitle
      }
    }
    
    // Fallback to H1 tag if title tag parsing fails
    if (!title) {
      const h1 = doc.querySelector('h1')
      if (h1) {
        const h1Text = h1.textContent.trim()
        // Format: "Song Title chords by Artist" or similar
        const parts = h1Text.split(' by ')
        if (parts.length >= 2) {
          title = parts[0].replace(' chords', '').trim()
          artist = parts[1].trim()
        } else if (h1Text.includes('chords')) {
          title = h1Text.split(' chords')[0].trim()
        } else {
          title = h1Text
        }
      }
    }
    
    // Extract song content from divPartition and preserve HTML
    const divPartition = doc.querySelector('#divPartition')
    if (divPartition) {
      // Check if it contains structured HTML with chords
      const hasChordElements = divPartition.querySelector('[class*="chord"], [class*="accord"], strong, span')
      
      if (hasChordElements) {
        // Preserve HTML structure for styled chord display
        content = divPartition.innerHTML
        isHtmlFormat = true
      } else {
        // Fall back to text extraction
        content = divPartition.textContent.trim()
        isHtmlFormat = false
      }
    }
    
    // If no content found, try alternative content extraction
    if (!content) {
      const contentDivs = doc.querySelectorAll('[class*="content"], [class*="tab"], [class*="lyrics"], pre')
      for (const div of contentDivs) {
        const text = div.textContent.trim()
        if (text.length > 100) {
          content = text
          isHtmlFormat = false
          break
        }
      }
    }
    
    if (!content) {
      throw new Error('Could not find song content in the page. The page structure might have changed or this URL might not contain a valid song partition.')
    }
    
    // Extract capo info from page content
    const capoMatch = html.match(/capo[:\s]+(\d+|no capo)/i)
    if (capoMatch) {
      capo_info = capoMatch[0]
    }
    
    // Extract YouTube URL if present
    const ytMatch = html.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s"<]+)/i)
    if (ytMatch) {
      youtube_url = `https://www.youtube.com/watch?v=${ytMatch[1]}`
    }
    
    // Clean up content - only clean text content, preserve HTML
    if (content && !isHtmlFormat) {
      content = content.split('\n').map(line => line.trim()).filter(line => line).join('\n')
    }
    
    return {
      title: title || 'Untitled Song',
      artist: artist || '',
      capo_info: capo_info || '',
      content: content || 'Please paste the song content here. Make sure chords are in [chord] format.',
      youtube_url: youtube_url || '',
      isHtmlFormat: isHtmlFormat
    }
  } catch (error) {
    console.error('Error parsing URL:', error)
    throw new Error(error.message || 'Failed to parse Boite A Chansons URL. Please enter the song details manually.')
  }
}

export const checkServerHealth = async () => {
  // No longer needed since we're using client-side parsing, but keeping for backward compatibility
  return true
}

// Load songs from localStorage with fallback to initial data
export const loadSongs = (initialSongs = []) => {
  try {
    const stored = localStorage.getItem('songs')
    return stored ? JSON.parse(stored) : initialSongs
  } catch (error) {
    console.error('Error loading songs from localStorage:', error)
    return initialSongs
  }
}

// Save songs to localStorage
export const saveSongs = (songs) => {
  try {
    localStorage.setItem('songs', JSON.stringify(songs))
    return true
  } catch (error) {
    console.error('Error saving songs to localStorage:', error)
    return false
  }
}

// Add a new song
export const addSong = (songs, newSong) => {
  const songWithDefaults = {
    title: newSong.title || 'Untitled',
    artist: newSong.artist || 'Unknown',
    content: newSong.content || '',
    capo_info: newSong.capo_info || '',
    youtube_url: newSong.youtube_url || '',
    page: newSong.page || songs.length + 1,
    writer: newSong.writer || '',
    isHtmlFormat: newSong.isHtmlFormat || false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  
  const updatedSongs = [...songs, songWithDefaults]
  saveSongs(updatedSongs)
  return updatedSongs
}

// Update an existing song
export const updateSong = (songs, index, updatedSong) => {
  const newSongs = [...songs]
  newSongs[index] = {
    ...newSongs[index],
    ...updatedSong,
    updated_at: new Date().toISOString()
  }
  saveSongs(newSongs)
  return newSongs
}

// Delete a song
export const deleteSong = (songs, index) => {
  const newSongs = songs.filter((_, i) => i !== index)
  saveSongs(newSongs)
  return newSongs
}

// Search songs
export const searchSongs = (songs, query) => {
  const lowerQuery = query.toLowerCase()
  return songs.filter(song => 
    song.title.toLowerCase().includes(lowerQuery) ||
    song.artist.toLowerCase().includes(lowerQuery) ||
    (song.writer && song.writer.toLowerCase().includes(lowerQuery))
  )
}

// User Imports Management
export const saveUserImports = (imports) => {
  try {
    localStorage.setItem('userImports', JSON.stringify(imports))
    return true
  } catch (error) {
    console.error('Error saving user imports:', error)
    return false
  }
}

export const loadUserImports = () => {
  try {
    const stored = localStorage.getItem('userImports')
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error loading user imports:', error)
    return []
  }
}

export const addUserImport = (userImports, newSong) => {
  const songWithDefaults = {
    ...newSong,
    isUserImport: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  
  const updatedImports = [...userImports, songWithDefaults]
  saveUserImports(updatedImports)
  return updatedImports
}

export const deleteUserImport = (userImports, index) => {
  const newImports = userImports.filter((_, i) => i !== index)
  saveUserImports(newImports)
  return newImports
}

export const updateUserImport = (userImports, index, updatedSong) => {
  const newImports = [...userImports]
  newImports[index] = {
    ...newImports[index],
    ...updatedSong,
    isUserImport: true,
    updated_at: new Date().toISOString()
  }
  saveUserImports(newImports)
  return newImports
}

export const exportUserImports = (userImports) => {
  const dataStr = JSON.stringify(userImports, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `guitar-songbook-imports-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  window.URL.revokeObjectURL(url)
}

export const importUserImportsFromFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        if (!Array.isArray(data)) {
          throw new Error('Invalid file format: expected an array of songs')
        }
        resolve(data)
      } catch (error) {
        reject(new Error(`Failed to parse file: ${error.message}`))
      }
    }
    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }
    reader.readAsText(file)
  })
}

