import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Heart, Zap } from 'lucide-react'
import MamaOrb from '../components/MamaOrb'
import { Button } from '../components/ui'
import { Stagger, StaggerItem } from '../components/SlideDeck'

const STATS = [
  { icon: Heart, label: 'Emotional support', tint: '#FB7185' },
  { icon: Zap, label: 'Instant tools', tint: '#FBBF24' },
  { icon: Sparkles, label: 'AI-powered', tint: '#A78BFA' },
]

export default function IntroSlide({ onStart }) {
  return (
    <div className="slide-content justify-center pb-28">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <Stagger className="order-2 lg:order-1">
          <StaggerItem>
            <span className="inline-flex items-center gap-2 rounded-chip bg-teal-soft px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-dark">
              <Sparkles size={14} /> Hackathon Demo
            </span>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] text-ink">
              Meet{' '}
              <span className="gradient-text">Stress Buster</span>
              <br />
              Mama
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft md:text-xl">
              A vibrant wellness companion that meets students wherever the pressure hits — focus,
              breathe, talk, or plan — one beautiful slide at a time.
            </p>
          </StaggerItem>

          <StaggerItem className="mt-8 flex flex-wrap items-center gap-4">
            <Button onClick={onStart} accent="#2DD4BF">
              Begin your journey <ArrowRight size={18} />
            </Button>
            <p className="text-sm text-ink-muted">Swipe or use arrows to navigate</p>
          </StaggerItem>

          <StaggerItem className="mt-10 flex flex-wrap gap-3">
            {STATS.map(({ icon: Icon, label, tint }) => (
              <span
                key={label}
                className="glass-panel inline-flex items-center gap-2 rounded-chip px-4 py-2.5 text-sm font-medium text-ink shadow-card-sm"
              >
                <Icon size={16} style={{ color: tint }} />
                {label}
              </span>
            ))}
          </StaggerItem>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 20, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-teal/30"
              style={{ width: 320, height: 320, margin: 'auto', top: -20, left: -20 }}
            />
            <MamaOrb size={280} hue={175} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
