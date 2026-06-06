import { motion } from 'framer-motion'
import MamaOrb from '../components/MamaOrb'

export default function ComingSoon({ title, subtitle }) {
  return (
    <div className="page-scroll page-scroll--nav-only flex flex-col items-center justify-center px-6 pb-8 pt-12 text-center">
      <MamaOrb size={120} hue={32} />
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 font-display text-3xl font-light text-ink"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mt-3 max-w-xs text-ink-soft"
      >
        {subtitle || 'Coming soon — this module arrives in the next release. Study is live now!'}
      </motion.p>
      <span className="mt-6 rounded-full bg-honey/20 px-4 py-2 text-sm font-semibold text-cta">
        Coming soon
      </span>
    </div>
  )
}
