import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export const SLIDE_META = {
  intro: { label: 'Welcome', accent: '#2DD4BF', glowA: 'rgba(45,212,191,0.4)', glowB: 'rgba(56,189,248,0.2)', bg: '#F0FDFA' },
  mood: { label: 'Check-in', accent: '#A78BFA', glowA: 'rgba(167,139,250,0.35)', glowB: 'rgba(251,113,133,0.2)', bg: '#FAF5FF' },
  guidance: { label: 'Guidance', accent: '#FF6B6B', glowA: 'rgba(255,107,107,0.3)', glowB: 'rgba(251,191,36,0.25)', bg: '#FFF7ED' },
  explore: { label: 'Tools', accent: '#38BDF8', glowA: 'rgba(56,189,248,0.35)', glowB: 'rgba(45,212,191,0.2)', bg: '#F0F9FF' },
  focus: { label: 'Focus', accent: '#38BDF8', glowA: 'rgba(56,189,248,0.4)', glowB: 'rgba(167,139,250,0.2)', bg: '#EFF6FF' },
  breathe: { label: 'Breathe', accent: '#2DD4BF', glowA: 'rgba(45,212,191,0.45)', glowB: 'rgba(134,239,172,0.2)', bg: '#ECFDF5' },
  finance: { label: 'Finance', accent: '#FBBF24', glowA: 'rgba(251,191,36,0.35)', glowB: 'rgba(45,212,191,0.2)', bg: '#FFFBEB' },
  summary: { label: 'Summary', accent: '#FB7185', glowA: 'rgba(251,113,133,0.35)', glowB: 'rgba(167,139,250,0.25)', bg: '#FFF1F2' },
}

export function applySlideTheme(slideId) {
  const meta = SLIDE_META[slideId] || SLIDE_META.intro
  const root = document.documentElement
  root.style.setProperty('--slide-accent', meta.accent)
  root.style.setProperty('--slide-glow-a', meta.glowA)
  root.style.setProperty('--slide-glow-b', meta.glowB)
  root.style.setProperty('--slide-bg', meta.bg)
}

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? '110%' : '-110%',
    opacity: 0,
    scale: 0.94,
    filter: 'blur(8px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (dir) => ({
    x: dir > 0 ? '-110%' : '110%',
    opacity: 0,
    scale: 0.94,
    filter: 'blur(8px)',
  }),
}

export function SlideTransition({ slideKey, direction, children }) {
  return (
    <motion.div
      key={slideKey}
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: 'spring', stiffness: 280, damping: 32 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.45 },
        filter: { duration: 0.35 },
      }}
      className="slide-shell absolute inset-0"
    >
      {children}
    </motion.div>
  )
}

export function SlideNav({
  slides,
  current,
  onGo,
  onPrev,
  onNext,
  canPrev,
  canNext,
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-4 pb-6 pt-8">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{ background: 'linear-gradient(to top, var(--slide-bg) 20%, transparent)' }}
      />

      <div className="pointer-events-auto flex items-center gap-2">
        {slides.map((id) => {
          const active = id === current
          const meta = SLIDE_META[id]
          return (
            <button
              key={id}
              onClick={() => onGo(id)}
              aria-label={`Go to ${meta.label}`}
              className="group relative flex flex-col items-center gap-1.5 px-1"
            >
              <motion.span
                animate={{
                  width: active ? 32 : 8,
                  backgroundColor: active ? meta.accent : '#CBD5E1',
                }}
                className="block h-2 rounded-full transition-colors"
              />
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider transition-opacity ${
                  active ? 'text-ink opacity-100' : 'text-ink-muted opacity-0 group-hover:opacity-70'
                }`}
              >
                {meta.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="pointer-events-auto flex items-center gap-3">
        <NavArrow dir="prev" disabled={!canPrev} onClick={onPrev} />
        <NavArrow dir="next" disabled={!canNext} onClick={onNext} accent={SLIDE_META[current]?.accent} />
      </div>
    </div>
  )
}

function NavArrow({ dir, onClick, disabled, accent }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.92 }}
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'prev' ? 'Previous slide' : 'Next slide'}
      className={`grid h-12 w-12 place-items-center rounded-full border shadow-card-sm transition-all ${
        disabled
          ? 'cursor-not-allowed border-slate-200 bg-white/40 text-ink-muted opacity-40'
          : 'border-white bg-white/90 text-ink shadow-float hover:shadow-card'
      }`}
      style={!disabled && dir === 'next' ? { boxShadow: `0 12px 40px -12px ${accent || '#2DD4BF'}66` } : undefined}
    >
      <Icon size={22} />
    </motion.button>
  )
}

export function SlideHeader({ eyebrow, title, subtitle, accent, onBack, badge }) {
  return (
    <header className="flex shrink-0 items-start justify-between gap-4 pb-6 pt-20 md:pt-24">
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.25em]"
            style={{ color: accent || 'var(--slide-accent)' }}
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 max-w-xl text-base text-ink-soft md:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {badge}
        {onBack && (
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onBack}
            className="glass-panel grid h-11 w-11 place-items-center rounded-full text-ink-soft shadow-card-sm"
            aria-label="Go back"
          >
            <ChevronLeft size={20} />
          </motion.button>
        )}
      </div>
    </header>
  )
}

export function Stagger({ children, className = '', delay = 0.08 }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 24 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
