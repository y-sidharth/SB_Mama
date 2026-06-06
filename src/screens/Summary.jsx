import { motion } from 'framer-motion'
import { Sparkles, Clock, Music4, BookOpenText, Wind, Home, RotateCcw } from 'lucide-react'
import MamaOrb from '../components/MamaOrb'
import { Button } from '../components/ui'
import { SlideHeader, Stagger, StaggerItem } from '../components/SlideDeck'

export default function SummarySlide({ session = {}, onHome, onAgain }) {
  const { subject, minutes, video, playlist, verse, breatheMinutes } = session
  const rows = [
    minutes && { icon: Clock, label: 'Focused', value: `${minutes} min on ${subject || 'study'}`, tint: '#38BDF8' },
    video && { icon: Sparkles, label: 'Watched', value: video.title, tint: '#A78BFA' },
    playlist && { icon: Music4, label: 'Vibe', value: `${playlist.emoji} ${playlist.label}`, tint: '#FBBF24' },
    breatheMinutes && { icon: Wind, label: 'Breathed', value: `${breatheMinutes} min paced`, tint: '#2DD4BF' },
    verse && { icon: BookOpenText, label: 'Carried', value: `"${trim(verse.text)}"`, tint: '#FB7185' },
  ].filter(Boolean)

  return (
    <div className="slide-content justify-center pb-28">
      <SlideHeader
        eyebrow="Session Complete"
        title="You showed up for yourself"
        subtitle="Here's everything you accomplished — share-worthy and real."
        accent="#FB7185"
      />

      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 22 }}
          className="flex flex-col items-center"
        >
          <MamaOrb size={160} hue={340} />
          <p className="mt-6 max-w-xs text-center font-display text-2xl font-bold text-ink">
            Today with <span className="gradient-text">Mama</span>
          </p>
        </motion.div>

        <Stagger className="space-y-3">
          {rows.length === 0 && (
            <StaggerItem>
              <div className="glass-panel rounded-card p-6 text-center text-ink-soft shadow-card-sm">
                A gentle check-in. That counts too.
              </div>
            </StaggerItem>
          )}
          {rows.map((r, i) => {
            const Icon = r.icon
            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 rounded-card border border-white/80 bg-white/75 p-4 shadow-card-sm backdrop-blur-xl"
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                    style={{ background: `${r.tint}20`, color: r.tint }}
                  >
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      {r.label}
                    </p>
                    <p className="truncate font-medium text-ink">{r.value}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="soft" onClick={onAgain} className="flex-1">
          <RotateCcw size={17} /> Explore more
        </Button>
        <Button onClick={onHome} accent="#FB7185" className="flex-1">
          <Home size={17} /> Start over
        </Button>
      </div>
    </div>
  )
}

const trim = (s) => (s.length > 64 ? s.slice(0, 64) + '…' : s)
