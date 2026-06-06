import { motion } from 'framer-motion'

export default function DonutChart({ segments, size = 200, stroke = 28 }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  let offset = 0

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#FDEBD6"
          strokeWidth={stroke}
        />
        {segments.map((seg, i) => {
          const len = (seg.value / total) * c
          const dash = `${len} ${c - len}`
          const el = (
            <motion.circle
              key={seg.key}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={dash}
              strokeDashoffset={-offset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            />
          )
          offset += len
          return el
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Monthly</p>
        <p className="font-display text-2xl text-ink">flow</p>
      </div>
    </div>
  )
}

export function StackedBar({ segments }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1

  return (
    <div className="overflow-hidden rounded-full bg-bg-glow shadow-warm-sm">
      <div className="flex h-4 w-full">
        {segments.map((seg) => (
          <motion.div
            key={seg.key}
            layout
            initial={{ width: 0 }}
            animate={{ width: `${(seg.value / total) * 100}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            style={{ background: seg.color }}
            title={`${seg.label}: ${seg.value}`}
          />
        ))}
      </div>
    </div>
  )
}
