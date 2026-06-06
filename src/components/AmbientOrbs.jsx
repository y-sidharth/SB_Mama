import { motion } from 'framer-motion'

const THEMES = {
  career: [
    { color: 'rgba(168,196,212,0.45)', size: 180, top: '8%', left: '-10%', delay: 0 },
    { color: 'rgba(196,181,220,0.4)', size: 140, top: '55%', right: '-15%', delay: 2 },
    { color: 'rgba(242,184,92,0.35)', size: 120, bottom: '15%', left: '10%', delay: 4 },
  ],
  study: [
    { color: 'rgba(242,184,92,0.45)', size: 160, top: '5%', right: '-5%', delay: 0 },
    { color: 'rgba(157,184,154,0.4)', size: 130, bottom: '20%', left: '-10%', delay: 3 },
  ],
  stress: [
    { color: 'rgba(232,165,152,0.5)', size: 170, top: '10%', left: '5%', delay: 0 },
    { color: 'rgba(255,207,179,0.4)', size: 150, bottom: '25%', right: '-8%', delay: 2 },
  ],
  breakfree: [
    { color: 'rgba(157,184,154,0.45)', size: 165, top: '8%', right: '0%', delay: 0 },
    { color: 'rgba(184,212,200,0.4)', size: 130, bottom: '18%', left: '-5%', delay: 2.5 },
  ],
  finance: [
    { color: 'rgba(242,184,92,0.5)', size: 175, top: '6%', left: '-8%', delay: 0 },
    { color: 'rgba(168,196,212,0.35)', size: 125, bottom: '22%', right: '0%', delay: 3 },
  ],
  default: [
    { color: 'rgba(242,184,92,0.4)', size: 150, top: '12%', left: '50%', delay: 0 },
    { color: 'rgba(168,196,212,0.35)', size: 120, bottom: '30%', left: '10%', delay: 2 },
  ],
}

export default function AmbientOrbs({ theme = 'default' }) {
  const orbs = THEMES[theme] || THEMES.default

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="ambient-orb absolute"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            animationDelay: `${orb.delay}s`,
          }}
          animate={{ opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
        />
      ))}
    </div>
  )
}

export function themeFromPath(pathname) {
  if (pathname.startsWith('/career')) return 'career'
  if (pathname.startsWith('/study')) return 'study'
  if (pathname.startsWith('/stress')) return 'stress'
  if (pathname.startsWith('/break-free')) return 'breakfree'
  if (pathname.startsWith('/financial')) return 'finance'
  return 'default'
}
