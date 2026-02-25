import React, { useState } from 'react'
import InstrumentChordDiagram from '../ui/InstrumentChordDiagram'
import { extractChordsFromContent } from '../../utils/chordUtils'

export function ChordsPanel({ songContent, isHtmlFormat = false, onInstrumentChange }) {
  const [instrument, setInstrument] = useState('guitar')
  const chords = extractChordsFromContent(songContent, isHtmlFormat)

  const handleInstrumentChange = (inst) => {
    setInstrument(inst)
    onInstrumentChange?.(inst)
  }

  if (chords.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Chords</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center py-4">
          No chords found in this song
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-fit sticky top-32">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Chords</h3>
      
      {/* Instrument Selector */}
      <div className="flex gap-2 mb-4">
        {['guitar', 'ukulele', 'piano'].map((inst) => (
          <button
            key={inst}
            onClick={() => handleInstrumentChange(inst)}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              instrument === inst
                ? 'bg-red-600 text-white dark:bg-red-600'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {inst.charAt(0).toUpperCase() + inst.slice(1)}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-2 gap-3 overflow-hidden">
        {chords.map((chord) => (
          <div key={chord} className="flex justify-center">
            <InstrumentChordDiagram chord={chord} instrument={instrument} showName={true} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ChordsPanel
