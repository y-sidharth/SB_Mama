import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import MamaOrb from '../components/MamaOrb'
import { Button } from '../components/ui'

export default function WelcomePage() {
  return (
    <div className="page-scroll page-scroll--nav-only no-scrollbar px-6 pb-8 pt-10">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-ink-soft">
          Stress Buster Mama
        </p>
        <h1 className="mt-3 font-display text-[34px] font-light leading-[1.15] text-ink">
          A warm companion for
          <br />
          <span className="italic text-cta">stressed students</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="my-8 grid place-items-center"
      >
        <MamaOrb size={184} hue={32} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-center text-[15px] leading-relaxed text-ink-soft"
      >
        Study-first wellness — focus sessions, breathing, career guidance, and money
        snapshots. Mama meets you wherever the stress is.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-8 space-y-3"
      >
        <Link to="/study" className="block">
          <Button className="w-full">
            Go to Study Home <ArrowRight size={18} />
          </Button>
        </Link>
        <p className="flex items-center justify-center gap-2 text-center text-xs text-ink-soft">
          <Sparkles size={14} /> Built for hackathon demo
        </p>
      </motion.div>
    </div>
  )
}
