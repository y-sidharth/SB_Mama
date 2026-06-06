import { motion } from 'framer-motion'
import { MoreHorizontal } from 'lucide-react'
import MamaOrb from '../components/MamaOrb'
import { MOODS } from '../data/moods'

// The 2-second hook: greeting → orb → mood chips cascade in.
export default function Hero({ onPickMood, onMore }) {
  return (
    <div className="flex flex-1 flex-col px-6 pb-8 pt-12">
      {/* greeting — first to arrive */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-center"
      >
        <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-ink-soft">
          Stress Buster Mama
        </p>
        <h1 className="mt-3 font-display text-[34px] font-light leading-[1.15] text-ink">
          How are you carrying
          <br />
          it today, <span className="italic text-cta">love?</span>
        </h1>
      </motion.div>

      {/* the living orb — arrives second */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
        className="my-8 grid place-items-center"
      >
        <MamaOrb size={184} hue={32} />
      </motion.div>

      {/* mood chips cascade in — the "wow" */}
      <div className="grid grid-cols-2 gap-3">
        {MOODS.map((m, i) => {
          const Icon = m.icon
          const wide = i === MOODS.length - 1 // "Just need a breather" full-width
          return (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08, type: 'spring', stiffness: 320, damping: 24 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onPickMood(m)}
              className={`flex items-center gap-3 rounded-card bg-surface p-4 text-left shadow-warm-sm active:shadow-warm ${
                wide ? 'col-span-2 justify-center' : ''
              }`}
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full"
                style={{ background: `${m.tint}33`, color: shade(m.tint) }}
              >
                <Icon size={20} />
              </span>
              <span className="font-sans text-[15px] font-medium leading-tight text-ink">
                {m.label}
              </span>
            </motion.button>
          )
        })}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={onMore}
        className="mx-auto mt-6 flex items-center gap-2 text-sm font-medium text-ink-soft"
      >
        <MoreHorizontal size={18} /> Explore all of Mama
      </motion.button>
    </div>
  )
}

// darken a tint for the icon glyph so it stays legible on its own wash
function shade(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.max(0, ((n >> 16) & 255) - 60)
  const g = Math.max(0, ((n >> 8) & 255) - 60)
  const b = Math.max(0, (n & 255) - 60)
  return `rgb(${r},${g},${b})`
}
