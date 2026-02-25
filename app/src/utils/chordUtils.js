/**
 * Extract unique chords from song content
 * Handles both [chord] format and HTML format with data-a attributes
 * @param {string} content - The song content text
 * @param {boolean} isHtmlFormat - Whether the content is in HTML format
 * @returns {array} Array of unique chord names in order of appearance
 */
export function extractChordsFromContent(content, isHtmlFormat = false) {
  if (!content) return []
  
  const chords = []
  const seen = new Set()

  if (isHtmlFormat) {
    // Extract chords from HTML format with data-a/data-aff attributes
    try {
      const container = document.createElement('div')
      container.innerHTML = content
      
      // Find all span elements with data-a or data-aff attributes
      const chordSpans = container.querySelectorAll('span[data-a], span[data-aff]')
      
      chordSpans.forEach(span => {
        const chord = span.getAttribute('data-a') || span.getAttribute('data-aff')
        if (chord && !seen.has(chord)) {
          seen.add(chord)
          chords.push(chord)
        }
      })
    } catch (error) {
      console.error('Error extracting chords from HTML:', error)
    }
  } else {
    // Extract chords from [chord] text format
    const chordRegex = /\[([A-G][b#]?(?:m|maj|min|dim|aug)?(?:\d+)?(?:\/[A-G][b#]?)?)\]/g
    
    let match
    while ((match = chordRegex.exec(content)) !== null) {
      const chord = match[1]
      if (!seen.has(chord)) {
        seen.add(chord)
        chords.push(chord)
      }
    }
  }

  return chords
}

/**
 * Get all available chord diagrams
 * @returns {array} Array of available chord names
 */
export function getAvailableChords() {
  return [
    // Major
    'C', 'D', 'E', 'F', 'G', 'A', 'B',
    // Minor
    'Am', 'Bm', 'Cm', 'Dm', 'Em', 'Fm', 'Gm',
    // 7th
    'C7', 'D7', 'E7', 'G7', 'A7',
    // Minor 7
    'Am7', 'Em7', 'Dm7', 'Gm7',
    // Major 7
    'Cmaj7', 'Dmaj7', 'Emaj7', 'Gmaj7', 'Amaj7',
    // Sus
    'Csus2', 'Csus4', 'Dsus2', 'Dsus4', 'Esus2', 'Esus4', 'Gsus2', 'Gsus4', 'Asus2', 'Asus4',
    // Augmented & Diminished
    'Caug', 'Cdim', 'Edim', 'Gdim',
    // Others
    'Fmaj7', 'F#m', 'B7'
  ]
}
