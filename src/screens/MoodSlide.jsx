import { motion } from 'framer-motion'
import { MOODS } from '../data/moods'
import { SlideHeader, Stagger, StaggerItem } from '../components/SlideDeck'

export default function MoodSlide({ onPickMood }) {
  return (
    <div className="slide-content pb-28">
      <SlideHeader
        eyebrow="Step 01"
        title="How are you carrying it today?"
        subtitle="Pick what feels closest — we'll tailor the next slide to you."
        accent="#A78BFA"
      />

      <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {MOODS.map((m, i) => {
          const Icon = m.icon
          const wide = i === MOODS.length - 1
          return (
            <StaggerItem key={m.id} className={wide ? 'md:col-span-2 lg:col-span-1' : ''}>
              <motion.button
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onPickMood(m)}
                className={`group relative flex h-full w-full flex-col items-start gap-4 overflow-hidden rounded-card border border-white/90 bg-white/80 p-5 text-left shadow-card-sm backdrop-blur-xl transition-shadow hover:shadow-card ${
                  wide ? 'md:flex-row md:items-center' : ''
                }`}
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(135deg, ${m.tint}18, transparent 60%)`,
                  }}
                />
                <span
                  className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                  style={{ background: `${m.tint}25`, color: m.tint }}
                >
                  <Icon size={22} />
                </span>
                <span className="relative font-display text-base font-semibold leading-snug text-ink md:text-lg">
                  {m.label}
                </span>
              </motion.button>
            </StaggerItem>
          )
        })}
      </Stagger>
    </div>
  )
}
