import { motion } from 'framer-motion'
import { STRESS_TYPES } from '../../data/stressTypes'

export default function StressTypeGrid({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {STRESS_TYPES.map((t, i) => {
        const Icon = t.icon
        const active = selected === t.id
        return (
          <motion.button
            key={t.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 280, damping: 24 }}
            whileTap={{ scale: 0.96 }}
            whileHover={{ y: -2 }}
            onClick={() => onSelect(t)}
            className={`relative flex flex-col items-start gap-2 overflow-hidden rounded-card p-4 text-left shadow-warm-sm transition-all ${
              active ? 'ring-2 ring-cta shadow-warm' : 'bg-surface'
            }`}
            style={
              active
                ? { background: `linear-gradient(135deg, ${t.tint}18, var(--surface))` }
                : undefined
            }
          >
            <span
              className="grid h-10 w-10 place-items-center rounded-xl"
              style={{ background: `${t.tint}28`, color: t.tint }}
            >
              <Icon size={20} />
            </span>
            <span className="font-display text-[15px] font-medium leading-snug text-ink">
              {t.label}
            </span>
            <span className="line-clamp-2 text-[11px] leading-snug text-ink-soft">{t.desc}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
