import React, { useMemo } from 'react'

export default function ChordDisplay({ content, isHtml = false, fontSize = 16 }) {
  const renderHtmlWithChords = useMemo(() => {
    // Parse HTML and extract chords and lyrics with proper positioning
    const container = document.createElement('div')
    container.innerHTML = content
    
    // Find all line divs (pL, pLI, etc.) and extract content
    const lines = []
    
    // Get all divs that represent song lines
    const lineDivs = container.querySelectorAll('div[class*="pL"]')
    
    lineDivs.forEach((lineDiv) => {
      const className = lineDiv.getAttribute('class')
      // Skip empty divs (pLVV - vertical spacing divs)
      if (className && className.includes('pLVV')) return
      
      // Build a combined list with both text and chord positions
      const elements = []
      
      const walkNodes = (node) => {
        for (let child of node.childNodes) {
          if (child.nodeType === 3) {
            // Text node
            const text = child.textContent
            if (text.length > 0) {
              elements.push({ type: 'text', content: text })
            }
          } else if (child.nodeType === 1) {
            // Element node
            const classAttr = child.getAttribute('class') || ''
            
            // Check if this span or nested span has chord data
            const chordSpan = classAttr.includes('a') ? child : child.querySelector('span.a')
            
            if (chordSpan) {
              const chord = chordSpan.getAttribute('data-a') || chordSpan.getAttribute('data-aff')
              if (chord) {
                elements.push({ type: 'chord', content: chord })
              }
            } else if (child.tagName.toLowerCase() !== 'div') {
              // Process children of this element (but not div children)
              walkNodes(child)
            }
          }
        }
      }
      
      walkNodes(lineDiv)
      
      // Only create a line if there's content
      if (elements.length > 0) {
        lines.push(elements)
      }
    })
    
    return (
      <div
        className="font-mono text-gray-900 dark:text-gray-100 break-words leading-relaxed"
        style={{ fontSize: `${fontSize}px` }}
      >
        {lines.map((elements, lineIdx) => {
          // First pass: build lyrics string and track chord positions
          let lyricsContent = ''
          const chordPositions = []
          
          for (let elem of elements) {
            if (elem.type === 'text') {
              lyricsContent += elem.content
            } else if (elem.type === 'chord') {
              chordPositions.push({
                chord: elem.content,
                position: lyricsContent.length
              })
            }
          }
          
          lyricsContent = lyricsContent.trim()
          
          if (!lyricsContent && chordPositions.length === 0) {
            return null
          }
          
          return (
            <div key={lineIdx} className="mb-2">
              {/* Chords line - render chords with spacing to align with lyrics */}
              {chordPositions.length > 0 && (
                <div className="relative h-6 mb-0">
                  {chordPositions.map((item, chordIdx) => {
                    // Calculate approximate pixel position based on character position
                    // Use monospace font estimation
                    const charWidth = fontSize * 0.6 // Approximate monospace char width
                    const pixelOffset = item.position * charWidth
                    
                    return (
                      <span
                        key={chordIdx}
                        className="inline-block absolute bg-red-600 text-white px-1.5 py-0.5 rounded text-xs font-bold dark:bg-red-700"
                        style={{
                          left: `${pixelOffset}px`,
                          top: 0
                        }}
                      >
                        {item.chord}
                      </span>
                    )
                  })}
                </div>
              )}
              {/* Lyrics line */}
              <div style={{ whiteSpace: 'pre-wrap' }}>{lyricsContent}</div>
            </div>
          )
        })}
      </div>
    )
  }, [content, fontSize])

  if (isHtml) {
    return renderHtmlWithChords
  }

  // For [chord] format content
  return (
    <pre
      className="font-mono text-gray-900 dark:text-gray-100 whitespace-pre-wrap break-words leading-relaxed"
      style={{ fontSize: `${fontSize}px` }}
    >
      {content}
    </pre>
  )
}
