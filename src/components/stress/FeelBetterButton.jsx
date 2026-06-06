import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function FeelBetterButton({ onClick, visible }) {
  if (!visible) return null

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="fixed left-1/2 z-30 flex min-h-[48px] -translate-x-1/2 items-center gap-2 rounded-full bg-sage px-6 font-semibold text-ink shadow-warm-lg"
      style={{ bottom: 'calc(var(--bottom-nav-h) + 12px)' }}
    >
      <Heart size={18} className="fill-current text-cta" /> I feel better 💛
    </motion.button>
  )
}
