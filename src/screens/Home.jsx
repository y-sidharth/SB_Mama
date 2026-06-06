import { motion } from 'framer-motion'
import { BookOpen, HeartHandshake, Sprout, Compass, Wallet, Wind } from 'lucide-react'
import MamaOrb from '../components/MamaOrb'

const TILES = [
  { id: 'study', label: 'Study', desc: 'Focus sessions & plans', icon: BookOpen, tint: '#A8C4D4', go: 'focus' },
  { id: 'calm', label: 'Calm', desc: 'Breathe & unwind', icon: Wind, tint: '#9DB89A', go: 'breathe' },
  { id: 'talk', label: 'Talk to Mama', desc: 'Whatever’s heavy', icon: HeartHandshake, tint: '#DD6B4E', go: 'talk' },
  { id: 'habit', label: 'Habit', desc: 'Gentle support', icon: Sprout, tint: '#9DB89A', go: 'habit' },
  { id: 'career', label: 'Career', desc: 'Find your next step', icon: Compass, tint: '#F2B85C', go: 'career' },
  { id: 'money', label: 'Money', desc: 'Map your budget', icon: Wallet, tint: '#9DB89A', go: 'finance' },
]

export default function Home({ onOpen, onBack }) {
  return (
    <div className="flex flex-1 flex-col px-6 pb-10 pt-12">
      <div className="flex items-center gap-4">
        <MamaOrb size={64} hue={32} />
        <div>
          <h1 className="font-display text-3xl font-light text-ink">Mama’s here</h1>
          <p className="text-ink-soft">Wherever the stress is, pick a door.</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {TILES.map((t, i) => {
          const Icon = t.icon
          return (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 24 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpen(t.go)}
              className="flex flex-col gap-3 rounded-card bg-surface p-5 text-left shadow-warm-sm active:shadow-warm"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl"
                style={{ background: `${t.tint}2e`, color: t.tint }}
              >
                <Icon size={22} />
              </span>
              <div>
                <p className="font-display text-xl text-ink">{t.label}</p>
                <p className="text-[13px] text-ink-soft">{t.desc}</p>
              </div>
            </motion.button>
          )
        })}
      </div>

      <button onClick={onBack} className="mx-auto mt-7 text-sm font-medium text-ink-soft">
        ← Back to mood check-in
      </button>
    </div>
  )
}
