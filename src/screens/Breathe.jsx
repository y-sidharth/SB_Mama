import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MamaOrb from '../components/MamaOrb'
import { SlideHeader } from '../components/SlideDeck'

const CYCLE = [
  { phase: 'in', label: 'Breathe in', ms: 4000 },
  { phase: 'hold', label: 'Hold', ms: 2000 },
  { phase: 'out', label: 'Breathe out', ms: 6000 },
]
const DURATIONS = [1, 3, 5]

export default function BreatheSlide({ onBack, onComplete, logSession }) {
  const [picked, setPicked] = useState(null)
  const [idx, setIdx] = useState(0)
  const [remaining, setRemaining] = useState(0)
  const startRef = useRef(0)

  useEffect(() => {
    if (!picked) return
    const cur = CYCLE[idx % CYCLE.length]
    const t = setTimeout(() => setIdx((i) => i + 1), cur.ms)
    return () => clearTimeout(t)
  }, [picked, idx])

  useEffect(() => {
    if (!picked) return
    startRef.current = picked * 60
    setRemaining(picked * 60)
    const iv = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(iv)
          logSession?.({ breatheMinutes: picked })
          setTimeout(() => onComplete?.(), 600)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(iv)
  }, [picked])

  const cur = CYCLE[idx % CYCLE.length]
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')

  return (
    <div className="slide-content justify-center pb-28">
      {!picked ? (
        <>
          <SlideHeader
            eyebrow="Breath Studio"
            title="Slow it all down"
            subtitle="Pick a duration — the orb guides every breath."
            accent="#2DD4BF"
            onBack={onBack}
          />
          <div className="flex flex-col items-center">
            <MamaOrb size={200} hue={175} />
            <div className="mt-10 flex gap-4">
              {DURATIONS.map((m) => (
                <motion.button
                  key={m}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setPicked(m)}
                  className="glass-panel rounded-card px-8 py-6 text-center shadow-card-sm"
                >
                  <div className="font-display text-4xl font-bold text-ink">{m}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    minutes
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <button
            onClick={onBack}
            className="absolute right-6 top-8 rounded-chip bg-white/80 px-4 py-2 text-sm font-medium text-ink-soft shadow-card-sm md:right-12"
          >
            Exit
          </button>
          <MamaOrb size={260} hue={175} phase={cur.phase} />
          <AnimatePresence mode="wait">
            <motion.p
              key={cur.label}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              className="mt-10 font-display text-4xl font-bold tracking-wide text-ink md:text-5xl"
            >
              {cur.label}
            </motion.p>
          </AnimatePresence>
          <p className="mt-4 rounded-chip bg-teal-soft px-5 py-2 font-mono text-lg tabular-nums text-teal-dark">
            {mm}:{ss} remaining
          </p>
        </div>
      )}
    </div>
  )
}
