import { motion } from 'framer-motion'

const slide = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0, filter: 'blur(6px)' }),
  center: { x: 0, opacity: 1, filter: 'blur(0px)' },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0, filter: 'blur(6px)' }),
}

export default function StepShell({ stepKey, direction, children, title, subtitle }) {
  return (
    <motion.div
      key={stepKey}
      custom={direction}
      variants={slide}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ type: 'spring', stiffness: 280, damping: 32 }}
      className="flex flex-col"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="px-[var(--page-gutter)] pb-4 pt-2"
      >
        <h2 className="font-display text-[28px] font-light leading-tight text-ink">{title}</h2>
        {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{subtitle}</p>}
      </motion.div>
      <div className="flex-1 px-[var(--page-gutter)] pb-6">{children}</div>
    </motion.div>
  )
}

export function NavButtons({ onBack, onNext, nextLabel = 'Continue', nextDisabled, showBack = true }) {
  return (
    <div className="sticky bottom-[var(--bottom-nav-h)] z-20 flex gap-3 border-t border-white/40 bg-surface/90 px-[var(--page-gutter)] py-4 backdrop-blur-xl">
      {showBack ? (
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onBack}
          className="min-h-[48px] flex-1 rounded-full glass-card font-semibold text-ink-soft"
        >
          Back
        </motion.button>
      ) : null}
      <motion.button
        whileTap={{ scale: 0.96 }}
        whileHover={{ scale: 1.01 }}
        onClick={onNext}
        disabled={nextDisabled}
        className="btn-gradient min-h-[48px] flex-[1.4] rounded-full font-semibold text-white disabled:opacity-45"
      >
        {nextLabel}
      </motion.button>
    </div>
  )
}
