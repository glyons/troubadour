import React from 'react'

// Standard guitar chord diagrams - shows fret positions for common chords
const CHORD_DIAGRAMS = {
  // Basic Major Chords
  'C': { strings: [0, 3, 2, 0, 1, 0], frets: 3, name: 'C Major' },
  'D': { strings: [0, 0, 0, 2, 3, 2], frets: 3, name: 'D Major' },
  'E': { strings: [0, 2, 2, 1, 0, 0], frets: 3, name: 'E Major' },
  'F': { strings: [1, 3, 3, 2, 1, 1], frets: 3, name: 'F Major', barFret: 1 },
  'G': { strings: [3, 2, 0, 0, 0, 3], frets: 3, name: 'G Major' },
  'A': { strings: [0, 0, 2, 2, 2, 0], frets: 3, name: 'A Major' },
  'B': { strings: [2, 4, 4, 4, 3, 2], frets: 4, name: 'B Major', barFret: 2 },
  
  // Minor Chords
  'Am': { strings: [0, 0, 2, 2, 1, 0], frets: 3, name: 'A Minor' },
  'Bm': { strings: [2, 3, 4, 4, 3, 2], frets: 4, name: 'B Minor', barFret: 2 },
  'Cm': { strings: [0, 3, 3, 5, 5, 4], frets: 5, name: 'C Minor' },
  'Dm': { strings: [0, 0, 0, 2, 3, 1], frets: 3, name: 'D Minor' },
  'Em': { strings: [0, 2, 2, 0, 1, 0], frets: 3, name: 'E Minor' },
  'Fm': { strings: [1, 3, 3, 1, 1, 1], frets: 3, name: 'F Minor', barFret: 1 },
  'Gm': { strings: [3, 5, 5, 3, 3, 3], frets: 5, name: 'G Minor', barFret: 3 },
  
  // Seventh Chords
  'C7': { strings: [0, 3, 2, 3, 1, 0], frets: 3, name: 'C Dominant 7' },
  'D7': { strings: [0, 0, 0, 2, 1, 2], frets: 3, name: 'D Dominant 7' },
  'E7': { strings: [0, 2, 0, 1, 0, 0], frets: 3, name: 'E Dominant 7' },
  'G7': { strings: [3, 2, 0, 0, 0, 1], frets: 3, name: 'G Dominant 7' },
  'A7': { strings: [0, 0, 2, 0, 2, 0], frets: 3, name: 'A Dominant 7' },
  
  // Minor 7 Chords
  'Am7': { strings: [0, 0, 2, 0, 1, 0], frets: 3, name: 'A Minor 7' },
  'Em7': { strings: [0, 2, 0, 0, 1, 0], frets: 3, name: 'E Minor 7' },
  'Dm7': { strings: [0, 0, 0, 2, 1, 1], frets: 3, name: 'D Minor 7' },
  'Gm7': { strings: [3, 5, 3, 3, 3, 3], frets: 5, name: 'G Minor 7', barFret: 3 },
  
  // Major 7 Chords
  'Cmaj7': { strings: [0, 3, 2, 0, 0, 0], frets: 3, name: 'C Major 7' },
  'Dmaj7': { strings: [0, 0, 0, 2, 2, 2], frets: 3, name: 'D Major 7' },
  'Emaj7': { strings: [0, 2, 1, 1, 0, 0], frets: 3, name: 'E Major 7' },
  'Gmaj7': { strings: [3, 2, 0, 0, 0, 2], frets: 3, name: 'G Major 7' },
  'Amaj7': { strings: [0, 0, 2, 1, 2, 0], frets: 3, name: 'A Major 7' },
  
  // Sus Chords
  'Csus2': { strings: [0, 3, 3, 0, 1, 0], frets: 3, name: 'C sus2' },
  'Csus4': { strings: [0, 3, 3, 0, 1, 1], frets: 3, name: 'C sus4' },
  'Dsus2': { strings: [0, 0, 0, 2, 3, 3], frets: 3, name: 'D sus2' },
  'Dsus4': { strings: [0, 0, 0, 2, 3, 3], frets: 3, name: 'D sus4' },
  'Esus2': { strings: [0, 2, 4, 4, 5, 0], frets: 5, name: 'E sus2' },
  'Esus4': { strings: [0, 2, 2, 2, 0, 0], frets: 3, name: 'E sus4' },
  'Gsus2': { strings: [3, 2, 0, 0, 3, 3], frets: 3, name: 'G sus2' },
  'Gsus4': { strings: [3, 2, 0, 0, 1, 3], frets: 3, name: 'G sus4' },
  'Asus2': { strings: [0, 0, 2, 2, 0, 0], frets: 3, name: 'A sus2' },
  'Asus4': { strings: [0, 0, 2, 2, 3, 0], frets: 3, name: 'A sus4' },
  
  // Augmented & Diminished
  'Caug': { strings: [0, 3, 2, 1, 1, 0], frets: 3, name: 'C Augmented' },
  'Cdim': { strings: [0, 3, 1, 0, 1, 0], frets: 3, name: 'C Diminished' },
  'Edim': { strings: [0, 2, 0, 1, 0, 1], frets: 3, name: 'E Diminished' },
  'Gdim': { strings: [3, 2, 0, 1, 0, 1], frets: 3, name: 'G Diminished' },
  
  // Common Variations
  'Fmaj7': { strings: [1, 3, 3, 2, 1, 0], frets: 3, name: 'F Major 7', barFret: 1 },
  'F#m': { strings: [2, 4, 4, 2, 2, 2], frets: 4, name: 'F# Minor', barFret: 2 },
  'B7': { strings: [2, 1, 3, 2, 3, 2], frets: 3, name: 'B Dominant 7' },
}

// Guitar string notes
const STRINGS = ['E', 'A', 'D', 'G', 'B', 'E']

export function GuitarChordDiagram({ chord, showName = true }) {
  const diagram = CHORD_DIAGRAMS[chord]

  if (!diagram) {
    return (
      <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-400 text-center">
        Chord diagram not available
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
      {showName && (
        <div className="text-sm font-bold text-gray-900 dark:text-white text-center">
          {chord}
        </div>
      )}
      
      {/* Chord Diagram */}
      <svg
        viewBox="0 0 120 140"
        className="w-20 h-28 stroke-gray-400 dark:stroke-gray-300"
        strokeWidth="1"
        fill="none"
      >
        {/* Fret numbers on left */}
        <text x="5" y="35" className="text-xs fill-gray-600 dark:fill-gray-400">1</text>
        <text x="5" y="55" className="text-xs fill-gray-600 dark:fill-gray-400">2</text>
        <text x="5" y="75" className="text-xs fill-gray-600 dark:fill-gray-400">3</text>
        <text x="5" y="95" className="text-xs fill-gray-600 dark:fill-gray-400">4</text>

        {/* Nut / fret 0 line */}
        <line x1="20" y1="20" x2="110" y2="20" strokeWidth="3" />

        {/* Vertical string lines */}
        {STRINGS.map((_, i) => (
          <line
            key={`string-${i}`}
            x1={20 + (i * 15)}
            y1="20"
            x2={20 + (i * 15)}
            y2="110"
            strokeWidth="1.5"
          />
        ))}

        {/* Horizontal fret lines */}
        {[1, 2, 3, 4].map((fret) => (
          <line
            key={`fret-${fret}`}
            x1="20"
            y1={20 + fret * 20}
            x2="110"
            y2={20 + fret * 20}
            strokeWidth="1"
          />
        ))}

        {/* Bar (for barre chords) */}
        {diagram.barFret && (
          <line
            x1="20"
            y1={20 + diagram.barFret * 20 - 10}
            x2="110"
            y2={20 + diagram.barFret * 20 - 10}
            stroke="rgb(34, 197, 94)"
            strokeWidth="8"
            opacity="0.3"
          />
        )}

        {/* Dots (finger positions) and X/O markers */}
        {diagram.strings.map((fret, stringIdx) => {
          const x = 20 + stringIdx * 15
          
          if (fret === 0) {
            // Open string or muted
            if (diagram.muted && diagram.muted.includes(stringIdx)) {
              // Muted - show X
              return (
                <g key={`pos-${stringIdx}`}>
                  <text x={x - 3} y="12" className="text-xs font-bold fill-gray-600 dark:fill-gray-400">
                    X
                  </text>
                </g>
              )
            } else {
              // Open - show O
              return (
                <g key={`pos-${stringIdx}`}>
                  <circle cx={x} cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600 dark:text-gray-400" />
                </g>
              )
            }
          } else {
            // Fretted note - show dot
            const y = 20 + fret * 20 - 10
            return (
              <circle
                key={`pos-${stringIdx}`}
                cx={x}
                cy={y}
                r="5"
                fill="rgb(239, 68, 68)"
                className="opacity-90"
              />
            )
          }
        })}

        {/* String labels at bottom */}
        {STRINGS.map((string, i) => (
          <text
            key={`string-label-${i}`}
            x={20 + i * 15 - 3}
            y="125"
            className="text-xs font-semibold fill-gray-600 dark:fill-gray-400"
          >
            {string}
          </text>
        ))}
      </svg>
    </div>
  )
}

export default GuitarChordDiagram
