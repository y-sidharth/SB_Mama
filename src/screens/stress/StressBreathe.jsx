import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import MamaOrb3DSafe from '../../components/three/MamaOrb3DSafe'
import CalmParticles from '../../components/three/CalmParticles'

const CYCLE = [
  { phase: 'in', label: 'Breathe in…', ms: 4000 },
  { phase: 'hold', label: 'Hold gently…', ms: 2000 },
  { phase: 'out', label: 'And release…', ms: 6000 },
]

export default function StressBreathe() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [idx, setIdx] = useState(0)
  const [remaining, setRemaining] = useState(180)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    const cur = CYCLE[idx % CYCLE.length]
    const t = setTimeout(() => setIdx((i) => i + 1), cur.ms)
    return () => clearTimeout(t)
  }, [idx])

  useEffect(() => {
    if (!running) return
    if (remaining <= 0) return
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [remaining, running])

  const cur = CYCLE[idx % CYCLE.length]
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6">
      <CalmParticles />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 20%, rgba(157,184,154,0.35) 0%, rgba(251,244,234,0.95) 60%)',
        }}
      />

      <button
        type="button"
        onClick={() => navigate('/stress')}
        aria-label="Close breathing"
        className="absolute right-5 top-6 grid h-11 w-11 place-items-center rounded-full bg-surface/80 text-ink-soft shadow-warm-sm backdrop-blur"
      >
        <X size={20} />
      </button>

      <MamaOrb3DSafe size={280} hue={150} stress={0.3} phase={cur.phase} />

      <AnimatePresence mode="wait">
        <motion.p
          key={cur.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="mt-10 font-display text-3xl font-light text-ink"
        >
          {cur.label}
        </motion.p>
      </AnimatePresence>

      <p className="mt-4 rounded-full bg-surface/80 px-5 py-2 font-mono text-lg tabular-nums text-ink-soft shadow-warm-sm">
        {mm}:{ss}
      </p>

      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        className="mt-6 min-h-[48px] rounded-full bg-surface px-6 font-semibold text-ink shadow-warm-sm"
      >
        {running ? 'Pause' : 'Resume'}
      </button>

      {remaining <= 0 && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate('/stress')}
          className="mt-6 min-h-[48px] rounded-full bg-sage px-8 font-semibold text-ink shadow-warm"
        >
          I feel lighter — back to Mama
        </motion.button>
      )}
    </div>
  )
}
