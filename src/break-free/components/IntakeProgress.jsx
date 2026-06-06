import { motion } from 'framer-motion'

const STEPS = ['Habits', 'Triggers', 'Strategies', 'Goals', 'Review']

export default function IntakeProgress({ step }) {
  const pct = ((step + 1) / STEPS.length) * 100

  return (
    <div className="sticky top-0 z-30 bg-bg-warm/90 px-[var(--page-gutter)] pb-4 pt-5 backdrop-blur-md">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        <span>Step {step + 1} of {STEPS.length}</span>
        <span className="text-cta">{STEPS[step]}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-bg-glow">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sage via-honey to-cta"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      <div className="mt-2 flex justify-between">
        {STEPS.map((label, i) => (
          <span
            key={label}
            className={`text-[9px] font-medium ${i <= step ? 'text-cta' : 'text-ink-soft/50'}`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
