import { motion } from 'framer-motion'

export default function MamaOrb({
  size = 200,
  hue = 32,
  speaking = false,
  phase = null,
}) {
  const c1 = `hsl(${hue} 95% 88%)`
  const c2 = `hsl(${hue} 85% 70%)`
  const c3 = `hsl(${(hue + 12) % 360} 70% 56%)`

  const autoScale = [0.9, 1.06, 0.9]
  const manual =
    phase === 'in' ? 1.18 : phase === 'out' ? 0.82 : phase === 'hold' ? 1.18 : null

  const animate =
    manual !== null
      ? { scale: manual }
      : { scale: speaking ? [0.96, 1.04, 0.96] : autoScale }

  const transition =
    manual !== null
      ? { duration: phase === 'hold' ? 0.4 : 4, ease: 'easeInOut' }
      : { duration: speaking ? 2.6 : 8, ease: 'easeInOut', repeat: Infinity }

  return (
    <div
      className="relative isolate grid place-items-center overflow-hidden"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <motion.div
        className="pointer-events-none absolute rounded-full blur-2xl"
        style={{
          width: size * 1.1,
          height: size * 1.1,
          background: `radial-gradient(circle at 40% 35%, ${c1}, ${c2} 45%, transparent 72%)`,
          opacity: 0.45,
        }}
        animate={manual !== null ? { scale: manual * 0.95 } : { scale: autoScale }}
        transition={transition}
      />
      <motion.div
        className="relative shadow-warm-lg"
        style={{
          width: size,
          height: size,
          background: `radial-gradient(circle at 38% 32%, ${c1} 0%, ${c2} 42%, ${c3} 100%)`,
          boxShadow: `0 24px 60px -12px ${c3}66, inset 0 -10px 30px ${c3}55, inset 0 12px 28px ${c1}cc`,
        }}
        initial={{ borderRadius: '46% 54% 57% 43% / 50% 45% 55% 50%' }}
        animate={{
          ...animate,
          borderRadius: [
            '46% 54% 57% 43% / 50% 45% 55% 50%',
            '56% 44% 47% 53% / 44% 56% 44% 56%',
            '46% 54% 57% 43% / 50% 45% 55% 50%',
          ],
        }}
        transition={{
          ...transition,
          borderRadius: { duration: 12, ease: 'easeInOut', repeat: Infinity },
        }}
      >
        <div
          className="absolute rounded-full blur-md"
          style={{
            width: size * 0.32,
            height: size * 0.22,
            top: size * 0.16,
            left: size * 0.2,
            background: 'rgba(255,255,255,0.65)',
          }}
        />
      </motion.div>
    </div>
  )
}
