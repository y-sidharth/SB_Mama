import { motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'btn-gradient text-white',
    sky: 'btn-gradient-sky font-semibold text-ink',
    soft: 'glass-card text-ink hover:shadow-warm',
    ghost: 'bg-transparent text-ink-soft hover:text-ink',
    sage: 'bg-gradient-to-r from-sage to-mint text-ink font-semibold shadow-glow-sage',
  }[variant]

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 font-sans text-[15px] font-semibold ${styles} disabled:cursor-not-allowed disabled:opacity-55 ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export function Chip({ children, active = false, tint, onClick, className = '' }) {
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: active ? 1 : 1.02 }}
      onClick={onClick}
      className={`min-h-[44px] rounded-full px-4 font-sans text-[15px] font-medium transition-all duration-200 ${
        active
          ? 'text-ink shadow-warm ring-2 ring-white/60'
          : 'glass-card text-ink-soft hover:text-ink hover:shadow-warm-sm'
      } ${className}`}
      style={
        active
          ? {
              background: tint
                ? `linear-gradient(135deg, ${tint}, rgba(255,252,248,0.9))`
                : 'linear-gradient(135deg, #F2B85C, #FFCFB3)',
            }
          : undefined
      }
    >
      {children}
    </motion.button>
  )
}

export function Card({ children, className = '', variant = 'default', ...props }) {
  const variants = {
    default: 'glass-card rounded-card p-5 shadow-warm',
    gradient: 'rounded-card p-5 shadow-warm border border-white/50 bg-gradient-to-br from-surface via-bg-glow to-peach-light/30',
    elevated: 'rounded-card bg-surface p-5 shadow-warm-lg border border-white/40',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${variants[variant] || variants.default} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({ label, title, subtitle, gradient = 'default' }) {
  const gradClass = gradient === 'sky' ? 'gradient-text-sky' : gradient === 'sage' ? 'gradient-text-sage' : 'gradient-text'
  return (
    <header className="mb-6">
      {label && <p className="section-label">{label}</p>}
      {title && (
        <h1 className={`mt-1 hero-title ${typeof title === 'string' && title.includes('span') ? '' : ''}`}>
          {typeof title === 'string' ? (
            title
          ) : (
            title
          )}
        </h1>
      )}
      {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{subtitle}</p>}
    </header>
  )
}

export function GlowStat({ label, value, sub, accent = 'honey' }) {
  const accents = {
    honey: 'from-honey/30 via-peach-light/20 to-surface',
    sky: 'from-sky/30 via-lavender-light/20 to-surface',
    sage: 'from-sage/30 via-mint-light/20 to-surface',
    rose: 'from-rose/30 via-peach-light/20 to-surface',
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`rounded-card bg-gradient-to-br ${accents[accent] || accents.honey} p-5 shadow-warm border border-white/50`}
    >
      <p className="section-label">{label}</p>
      <p className="mt-1 font-display text-4xl text-ink">{value}</p>
      {sub && <p className="mt-1 text-sm text-ink-soft">{sub}</p>}
    </motion.div>
  )
}

export function Stepper({ value, onChange, step = 500, min = 0, prefix = '₹' }) {
  const dec = () => onChange(Math.max(min, value - step))
  const inc = () => onChange(value + step)
  return (
    <div className="flex items-center justify-between gap-3">
      <RoundIcon onClick={dec} label="Decrease">
        <Minus size={18} />
      </RoundIcon>
      <div className="min-w-[96px] text-center font-display text-2xl text-ink">
        {prefix}
        {value.toLocaleString()}
      </div>
      <RoundIcon onClick={inc} label="Increase">
        <Plus size={18} />
      </RoundIcon>
    </div>
  )
}

function RoundIcon({ children, onClick, label }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full glass-card text-cta shadow-warm-sm"
    >
      {children}
    </motion.button>
  )
}
