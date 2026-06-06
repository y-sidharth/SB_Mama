import { motion } from 'framer-motion'

export default function BrandBar({ slideId }) {
  const labels = {
    intro: 'Welcome',
    mood: 'Check-in',
    guidance: 'Guidance',
    explore: 'Toolkit',
    focus: 'Focus Lab',
    breathe: 'Breath Studio',
    finance: 'Money Map',
    summary: 'Summary',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-6 py-4 md:px-10"
    >
      <div className="flex items-center gap-3">
        <span
          className="grid h-9 w-9 place-items-center rounded-xl text-sm font-bold text-white shadow-card-sm"
          style={{ background: 'linear-gradient(135deg, #2DD4BF, #A78BFA)' }}
        >
          M
        </span>
        <div>
          <p className="font-display text-sm font-bold text-ink">Stress Buster Mama</p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
            {labels[slideId] || 'Wellness'}
          </p>
        </div>
      </div>
      <span className="hidden rounded-chip bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink-soft shadow-card-sm backdrop-blur md:inline">
        Scroll · Arrow keys · Dots
      </span>
    </motion.div>
  )
}
