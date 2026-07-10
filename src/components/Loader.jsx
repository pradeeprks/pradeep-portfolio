import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const lines = [
  'booting test runner...',
  'loading suite: portfolio.spec.js',
  '✓ profile data',
  '✓ project repository',
  '✓ skill matrix',
  'ALL TESTS PASSED',
]

export default function Loader({ onDone }) {
  const [visible, setVisible] = useState(true)
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    if (lineIndex < lines.length) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 220)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 400)
    return () => clearTimeout(t)
  }, [lineIndex, onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950"
        >
          <div className="w-[90%] max-w-md font-mono text-sm text-accent-400">
            {lines.slice(0, lineIndex).map((l, i) => (
              <div key={i} className={l.startsWith('✓') ? 'text-pass' : l.includes('PASSED') ? 'text-pass font-semibold' : 'text-slate-400'}>
                {l.startsWith('✓') || l.includes('PASSED') ? l : `> ${l}`}
              </div>
            ))}
            <span className="terminal-caret text-accent-400" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
