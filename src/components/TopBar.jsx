import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import MamaOrb from './MamaOrb'

export default function TopBar({ title, subtitle, hue = 32, onBack, speaking }) {
  return (
    <div className="sticky top-0 z-20 flex shrink-0 items-center gap-3 bg-bg-warm/90 px-5 pb-3 pt-4 backdrop-blur-sm">
      {onBack && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          aria-label="Go back"
          className="grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-soft shadow-warm-sm"
        >
          <ChevronLeft size={20} />
        </motion.button>
      )}
      <div className="shrink-0">
        <MamaOrb size={44} hue={hue} speaking={speaking} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-lg leading-tight text-ink">{title}</p>
        {subtitle && <p className="truncate text-[13px] text-ink-soft">{subtitle}</p>}
      </div>
    </div>
  )
}
