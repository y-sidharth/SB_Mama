import { motion } from 'framer-motion'

export default function SuggestionCards({ suggestions = [], onAction }) {
  if (!suggestions?.length) return null

  return (
    <div className="space-y-3">
      <p className="font-display text-lg text-ink">Mama's picks for you</p>
      <div className="grid gap-3">
        {suggestions.map((s, i) => (
          <motion.button
            key={s.id}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, type: 'spring', stiffness: 260, damping: 24 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAction(s)}
            className="flex w-full gap-4 overflow-hidden rounded-card bg-surface p-4 text-left shadow-warm-sm transition-shadow hover:shadow-warm"
          >
            {s.thumb ? (
              <img
                src={s.thumb}
                alt=""
                className="h-16 w-24 shrink-0 rounded-xl object-cover"
              />
            ) : (
              <span
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-2xl"
                style={{ background: `${s.tint}22` }}
              >
                {s.emoji}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: s.tint }}>
                {s.type === 'breathe' ? 'Guided' : s.type === 'song' ? 'Music' : s.type === 'fun' ? 'Fun' : s.type === 'action' ? 'Plan' : 'Video'}
              </p>
              <p className="font-display text-base text-ink">{s.title}</p>
              <p className="mt-0.5 line-clamp-2 text-sm text-ink-soft">{s.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
