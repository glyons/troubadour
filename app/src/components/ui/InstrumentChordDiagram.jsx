import React from 'react'

// Guitar chord diagrams (6 strings)
const GUITAR_CHORDS = {
  'C': { strings: [0, 3, 2, 0, 1, 0], frets: 3, name: 'C Major' },
  'D': { strings: [0, 0, 0, 2, 3, 2], frets: 3, name: 'D Major' },
  'E': { strings: [0, 2, 2, 1, 0, 0], frets: 3, name: 'E Major' },
  'F': { strings: [1, 3, 3, 2, 1, 1], frets: 3, name: 'F Major', barFret: 1 },
  'G': { strings: [3, 2, 0, 0, 0, 3], frets: 3, name: 'G Major' },
  'A': { strings: [0, 0, 2, 2, 2, 0], frets: 3, name: 'A Major' },
  'B': { strings: [2, 4, 4, 4, 3, 2], frets: 4, name: 'B Major', barFret: 2 },
  'Am': { strings: [0, 0, 2, 2, 1, 0], frets: 3, name: 'A Minor' },
  'Bm': { strings: [2, 3, 4, 4, 3, 2], frets: 4, name: 'B Minor', barFret: 2 },
  'Cm': { strings: [0, 3, 3, 5, 5, 4], frets: 5, name: 'C Minor' },
  'Dm': { strings: [0, 0, 0, 2, 3, 1], frets: 3, name: 'D Minor' },
  'Em': { strings: [0, 2, 2, 0, 1, 0], frets: 3, name: 'E Minor' },
  'Fm': { strings: [1, 3, 3, 1, 1, 1], frets: 3, name: 'F Minor', barFret: 1 },
  'Gm': { strings: [3, 5, 5, 3, 3, 3], frets: 5, name: 'G Minor', barFret: 3 },
  'C7': { strings: [0, 3, 2, 3, 1, 0], frets: 3, name: 'C Dominant 7' },
  'D7': { strings: [0, 0, 0, 2, 1, 2], frets: 3, name: 'D Dominant 7' },
  'E7': { strings: [0, 2, 0, 1, 0, 0], frets: 3, name: 'E Dominant 7' },
  'G7': { strings: [3, 2, 0, 0, 0, 1], frets: 3, name: 'G Dominant 7' },
  'A7': { strings: [0, 0, 2, 0, 2, 0], frets: 3, name: 'A Dominant 7' },
  'Am7': { strings: [0, 0, 2, 0, 1, 0], frets: 3, name: 'A Minor 7' },
  'Em7': { strings: [0, 2, 0, 0, 1, 0], frets: 3, name: 'E Minor 7' },
  'Dm7': { strings: [0, 0, 0, 2, 1, 1], frets: 3, name: 'D Minor 7' },
  'Gm7': { strings: [3, 5, 3, 3, 3, 3], frets: 5, name: 'G Minor 7', barFret: 3 },
  'Cmaj7': { strings: [0, 3, 2, 0, 0, 0], frets: 3, name: 'C Major 7' },
  'Dmaj7': { strings: [0, 0, 0, 2, 2, 2], frets: 3, name: 'D Major 7' },
  'Emaj7': { strings: [0, 2, 1, 1, 0, 0], frets: 3, name: 'E Major 7' },
  'Gmaj7': { strings: [3, 2, 0, 0, 0, 2], frets: 3, name: 'G Major 7' },
  'Amaj7': { strings: [0, 0, 2, 1, 2, 0], frets: 3, name: 'A Major 7' },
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
  'Caug': { strings: [0, 3, 2, 1, 1, 0], frets: 3, name: 'C Augmented' },
  'Cdim': { strings: [0, 3, 1, 0, 1, 0], frets: 3, name: 'C Diminished' },
  'Edim': { strings: [0, 2, 0, 1, 0, 1], frets: 3, name: 'E Diminished' },
  'Gdim': { strings: [3, 2, 0, 1, 0, 1], frets: 3, name: 'G Diminished' },
  'Fmaj7': { strings: [1, 3, 3, 2, 1, 0], frets: 3, name: 'F Major 7', barFret: 1 },
  'F#m': { strings: [2, 4, 4, 2, 2, 2], frets: 4, name: 'F# Minor', barFret: 2 },
  'B7': { strings: [2, 1, 3, 2, 3, 2], frets: 3, name: 'B Dominant 7' },
}

// Ukulele chord diagrams (4 strings - GCEA tuning)
const UKULELE_CHORDS = {
  'C': { strings: [0, 0, 0, 3], frets: 3, name: 'C Major' },
  'D': { strings: [2, 2, 2, 0], frets: 2, name: 'D Major' },
  'E': { strings: [4, 4, 4, 2], frets: 4, name: 'E Major' },
  'F': { strings: [2, 0, 1, 0], frets: 2, name: 'F Major' },
  'G': { strings: [0, 2, 3, 2], frets: 3, name: 'G Major' },
  'A': { strings: [0, 1, 0, 0], frets: 1, name: 'A Major' },
  'B': { strings: [4, 3, 2, 4], frets: 4, name: 'B Major' },
  'Am': { strings: [0, 0, 0, 0], frets: 3, name: 'A Minor' },
  'Bm': { strings: [3, 3, 2, 4], frets: 4, name: 'B Minor' },
  'Cm': { strings: [0, 3, 3, 3], frets: 3, name: 'C Minor' },
  'Dm': { strings: [2, 2, 1, 0], frets: 2, name: 'D Minor' },
  'Em': { strings: [0, 4, 3, 2], frets: 4, name: 'E Minor' },
  'Fm': { strings: [1, 0, 1, 0], frets: 1, name: 'F Minor' },
  'Gm': { strings: [0, 2, 3, 1], frets: 3, name: 'G Minor' },
  'C7': { strings: [0, 0, 0, 1], frets: 3, name: 'C Dominant 7' },
  'D7': { strings: [2, 2, 2, 3], frets: 3, name: 'D Dominant 7' },
  'E7': { strings: [1, 3, 0, 2], frets: 3, name: 'E Dominant 7' },
  'G7': { strings: [0, 2, 1, 2], frets: 2, name: 'G Dominant 7' },
  'A7': { strings: [0, 1, 0, 3], frets: 3, name: 'A Dominant 7' },
  'Am7': { strings: [0, 0, 0, 3], frets: 3, name: 'A Minor 7' },
  'Dm7': { strings: [2, 2, 1, 3], frets: 3, name: 'D Minor 7' },
}

// Piano is just text-based (shows notes)
const PIANO_CHORDS = {
  'C': { notes: ['C', 'E', 'G'], name: 'C Major' },
  'D': { notes: ['D', 'F#', 'A'], name: 'D Major' },
  'E': { notes: ['E', 'G#', 'B'], name: 'E Major' },
  'F': { notes: ['F', 'A', 'C'], name: 'F Major' },
  'G': { notes: ['G', 'B', 'D'], name: 'G Major' },
  'A': { notes: ['A', 'C#', 'E'], name: 'A Major' },
  'B': { notes: ['B', 'D#', 'F#'], name: 'B Major' },
  'Am': { notes: ['A', 'C', 'E'], name: 'A Minor' },
  'Bm': { notes: ['B', 'D', 'F#'], name: 'B Minor' },
  'Cm': { notes: ['C', 'Eb', 'G'], name: 'C Minor' },
  'Dm': { notes: ['D', 'F', 'A'], name: 'D Minor' },
  'Em': { notes: ['E', 'G', 'B'], name: 'E Minor' },
  'Fm': { notes: ['F', 'Ab', 'C'], name: 'F Minor' },
  'Gm': { notes: ['G', 'Bb', 'D'], name: 'G Minor' },
  'C7': { notes: ['C', 'E', 'G', 'Bb'], name: 'C Dominant 7' },
  'D7': { notes: ['D', 'F#', 'A', 'C'], name: 'D Dominant 7' },
  'E7': { notes: ['E', 'G#', 'B', 'D'], name: 'E Dominant 7' },
  'G7': { notes: ['G', 'B', 'D', 'F'], name: 'G Dominant 7' },
  'A7': { notes: ['A', 'C#', 'E', 'G'], name: 'A Dominant 7' },
  'Am7': { notes: ['A', 'C', 'E', 'G'], name: 'A Minor 7' },
  'Dm7': { notes: ['D', 'F', 'A', 'C'], name: 'D Minor 7' },
  'Cmaj7': { notes: ['C', 'E', 'G', 'B'], name: 'C Major 7' },
  'Dmaj7': { notes: ['D', 'F#', 'A', 'C#'], name: 'D Major 7' },
  'Emaj7': { notes: ['E', 'G#', 'B', 'D#'], name: 'E Major 7' },
  'Gmaj7': { notes: ['G', 'B', 'D', 'F#'], name: 'G Major 7' },
  'Amaj7': { notes: ['A', 'C#', 'E', 'G#'], name: 'A Major 7' },
}

// Get chords for an instrument
function getChordsForInstrument(instrument) {
  switch(instrument) {
    case 'ukulele':
      return UKULELE_CHORDS
    case 'piano':
      return PIANO_CHORDS
    case 'guitar':
    default:
      return GUITAR_CHORDS
  }
}

// Get string labels for an instrument
function getStringLabels(instrument) {
  switch(instrument) {
    case 'ukulele':
      return ['G', 'C', 'E', 'A']
    case 'guitar':
      return ['E', 'A', 'D', 'G', 'B', 'E']
    case 'piano':
      return []
    default:
      return ['E', 'A', 'D', 'G', 'B', 'E']
  }
}

export function InstrumentChordDiagram({ chord, instrument = 'guitar', showName = true }) {
  const chords = getChordsForInstrument(instrument)
  const diagram = chords[chord]
  const strings = getStringLabels(instrument)

  if (!diagram) {
    return (
      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 text-center">
        <div className="text-sm font-bold text-gray-600 dark:text-gray-400">
          {chord}?
        </div>
      </div>
    )
  }

  // Piano view (keyboard visualization)
  if (instrument === 'piano') {
    // Piano keyboard layout - 2 octaves starting from C
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
    const whiteNotes = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
    const chordNotes = diagram.notes.map(n => n.replace('b', '#')) // Normalize flats to sharps for comparison
    
    return (
      <div className="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
        {showName && (
          <div className="text-sm font-bold text-gray-900 dark:text-white">
            {chord}
          </div>
        )}
        
        {/* Piano Keyboard */}
        <svg viewBox="0 0 140 80" className="w-full h-24 bg-gray-900 rounded">
          {/* White keys */}
          {whiteNotes.map((note, idx) => {
            const isPressed = chordNotes.includes(note)
            return (
              <g key={`white-${idx}`}>
                <rect
                  x={idx * 20}
                  y="0"
                  width="20"
                  height="75"
                  fill={isPressed ? '#ef4444' : '#ffffff'}
                  stroke="#000"
                  strokeWidth="1"
                  rx="2"
                />
                <text
                  x={idx * 20 + 10}
                  y="65"
                  textAnchor="middle"
                  className="text-xs font-bold fill-gray-800"
                >
                  {note}
                </text>
              </g>
            )
          })}
          
          {/* Black keys */}
          {['C#', 'D#', 'F#', 'G#', 'A#'].map((note, idx) => {
            const isPressed = chordNotes.includes(note)
            const positions = [13, 33, 73, 93, 113]
            return (
              <rect
                key={`black-${idx}`}
                x={positions[idx] - 7}
                y="0"
                width="14"
                height="48"
                fill={isPressed ? '#dc2626' : '#1a1a1a'}
                stroke="#000"
                strokeWidth="1"
                rx="1"
              />
            )
          })}
        </svg>
      </div>
    )
  }

  // Guitar/Ukulele view (fretboard)
  const numStrings = strings.length
  const stringSpacing = 90 / (numStrings - 1)
  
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
        <line x1="20" y1="20" x2={20 + stringSpacing * (numStrings - 1)} y2="20" strokeWidth="3" />

        {/* Vertical string lines */}
        {strings.map((_, i) => (
          <line
            key={`string-${i}`}
            x1={20 + (i * stringSpacing)}
            y1="20"
            x2={20 + (i * stringSpacing)}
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
            x2={20 + stringSpacing * (numStrings - 1)}
            y2={20 + fret * 20}
            strokeWidth="1"
          />
        ))}

        {/* Bar (for barre chords) */}
        {diagram.barFret && (
          <line
            x1="20"
            y1={20 + diagram.barFret * 20 - 10}
            x2={20 + stringSpacing * (numStrings - 1)}
            y2={20 + diagram.barFret * 20 - 10}
            stroke="rgb(34, 197, 94)"
            strokeWidth="8"
            opacity="0.3"
          />
        )}

        {/* Dots (finger positions) and X/O markers */}
        {diagram.strings.map((fret, stringIdx) => {
          const x = 20 + stringIdx * stringSpacing
          
          if (fret === 0) {
            if (diagram.muted && diagram.muted.includes(stringIdx)) {
              return (
                <g key={`pos-${stringIdx}`}>
                  <text x={x - 3} y="12" className="text-xs font-bold fill-gray-600 dark:fill-gray-400">
                    X
                  </text>
                </g>
              )
            } else {
              return (
                <g key={`pos-${stringIdx}`}>
                  <circle cx={x} cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600 dark:text-gray-400" />
                </g>
              )
            }
          } else {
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
        {strings.map((string, i) => (
          <text
            key={`string-label-${i}`}
            x={20 + i * stringSpacing - 3}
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

export default InstrumentChordDiagram
