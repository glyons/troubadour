import express from 'express'
import cors from 'cors'
import axios from 'axios'
import * as cheerio from 'cheerio'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Helper function to extract title and artist from Ultimate-Guitar URL
function extractFromUrl(url) {
  try {
    const urlParts = url.split('/').filter(p => p)
    // URL format: tabs.ultimate-guitar.com/tab/artist/song-name-chords-id
    const songIndex = urlParts.length - 2 // song name is second to last
    if (songIndex > 0) {
      const songPart = urlParts[songIndex]
      const artistPart = urlParts[songIndex - 1]
      
      // song-name-chords-id -> extract song name
      const songMatch = songPart.match(/^(.*?)(?:-chords|-tabs|-ukulele)?-\d+$/)
      const songTitle = songMatch ? songMatch[1].replace(/-/g, ' ') : songPart.replace(/-/g, ' ')
      const artist = artistPart.replace(/-/g, ' ')
      
      return { songTitle, artist }
    }
  } catch (e) {
    console.error('Error extracting from URL:', e)
  }
  return { songTitle: '', artist: '' }
}

// Helper function to extract content from various HTML structures
function extractContent($) {
  let content = ''
  
  // Try multiple extraction strategies
  
  // Strategy 1: Look for pre tags with chords
  const preElements = $('pre')
  if (preElements.length > 0) {
    preElements.each((i, elem) => {
      const text = $(elem).text().trim()
      if (text.length > 50 && text.includes('[')) {
        content = text
        return false
      }
    })
  }
  
  // Strategy 2: Look for divs with chord/tab content classes
  if (!content) {
    const contentDivs = $('div[class*="chord"], div[class*="tab"], div[class*="content"], article')
    contentDivs.each((i, elem) => {
      const text = $(elem).text().trim()
      // Check if it has substantial chord content
      const chordCount = (text.match(/\[[A-G][b#]?[^]]*\]/g) || []).length
      if (chordCount > 5 && text.length > 100) {
        content = text
        return false
      }
    })
  }
  
  // Strategy 3: Search entire page text for continuous chord patterns
  if (!content) {
    const bodyText = $.text()
    const lines = bodyText.split('\n')
    
    let contentLines = []
    let inChordSection = false
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      
      // Detect if line has chords
      const hasChords = /\[[A-G][b#]?[^]]*\]/.test(line)
      
      if (hasChords) {
        inChordSection = true
      }
      
      // Collect lines with chords or lines that follow chord lines (lyrics)
      if (inChordSection && line.length > 0 && i < lines.length - 1) {
        contentLines.push(line)
        
        // Stop if we hit a large gap (end of song)
        if (line.length === 0 && contentLines.length > 20) {
          inChordSection = false
          break
        }
      }
    }
    
    if (contentLines.length > 10) {
      content = contentLines.join('\n')
    }
  }
  
  // Strategy 4: Look for code blocks
  if (!content) {
    const codeElements = $('code')
    codeElements.each((i, elem) => {
      const text = $(elem).text().trim()
      if (text.includes('[') && text.length > 50) {
        content = text
        return false
      }
    })
  }
  
  return content
}

// Endpoint to parse Ultimate-Guitar URL
app.post('/api/parse-ultimate-guitar', async (req, res) => {
  try {
    const { url } = req.body
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' })
    }
    
    // Validate it's an Ultimate-Guitar URL
    if (!url.includes('ultimate-guitar.com') && !url.includes('tabs.ultimate-guitar.com')) {
      return res.status(400).json({ error: 'URL must be from ultimate-guitar.com' })
    }
    
    // Extract title and artist from URL
    const { songTitle: extractedTitle, artist: extractedArtist } = extractFromUrl(url)
    
    console.log(`Parsing URL: ${url}`)
    console.log(`Extracted from URL - Title: "${extractedTitle}", Artist: "${extractedArtist}"`)
    
    // Fetch the page
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      timeout: 15000
    })
    
    const $ = cheerio.load(response.data)
    
    // Extract capo information
    let capoInfo = 'No Capo'
    const pageText = $.text()
    
    // Look for capo in various patterns
    const capoPatterns = [
      /capo\s+on\s+fret\s+(\d+)/i,
      /capo\s+(\d+)/i,
      /capo\s+(?:fret\s+)?([ivxlcdm\d]+)/i,
      /no\s+capo/i,
      /fretted\s+on\s+(\d+)/i
    ]
    
    for (const pattern of capoPatterns) {
      const match = pageText.match(pattern)
      if (match) {
        capoInfo = match[0].trim()
        break
      }
    }
    
    console.log(`Extracted Capo: "${capoInfo}"`)
    
    // Extract song content using multiple strategies
    let content = extractContent($)
    
    if (content) {
      console.log(`Successfully extracted ${content.split('\n').length} lines of content`)
    } else {
      console.log('Could not extract content - returning placeholder')
      content = '[Capo Info: ' + capoInfo + ']\n\nUnable to automatically extract the song content.\n\nPlease copy and paste the chord lyrics from the webpage below:\n\n'
    }
    
    res.json({
      success: true,
      data: {
        title: extractedTitle || 'New Song',
        artist: extractedArtist || 'Unknown Artist',
        capo_info: capoInfo,
        content: content,
        youtube_url: ''
      }
    })
    
  } catch (error) {
    console.error('Error parsing URL:', error.message)
    
    if (error.code === 'ECONNABORTED' || error.response?.status === 408) {
      return res.status(408).json({ 
        error: 'Request timeout. The server took too long to respond. Try again or enter the song manually.' 
      })
    }
    
    if (error.response?.status === 429) {
      return res.status(429).json({ 
        error: 'Rate limited. Ultimate-Guitar is blocking requests. Please try again later or enter manually.' 
      })
    }
    
    res.status(500).json({ 
      error: 'Failed to parse the URL. Please ensure the URL is correct and try again. You can always enter song details manually.',
      details: error.message 
    })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Start server
app.listen(PORT, () => {
  console.log(`🎸 Guitar Songbook Server running on http://localhost:${PORT}`)
  console.log(`📝 Available endpoints:`)
  console.log(`   POST /api/parse-ultimate-guitar`)
  console.log(`   GET  /api/health`)
})
