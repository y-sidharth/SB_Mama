import {
  BookOpen,
  HeartHandshake,
  Sprout,
  Compass,
  Wallet,
  Wind,
  Timer,
} from 'lucide-react'
import { SlideHeader, Stagger, StaggerItem } from '../components/SlideDeck'

const TOOLS = [
  {
    id: 'focus',
    label: 'Focus Lab',
    desc: 'Pomodoro sessions with study videos & mood music',
    icon: BookOpen,
    tint: '#38BDF8',
    go: 'focus',
  },
  {
    id: 'breathe',
    label: 'Breath Studio',
    desc: 'Guided breathing with a living orb',
    icon: Wind,
    tint: '#2DD4BF',
    go: 'breathe',
  },
  {
    id: 'talk',
    label: 'Talk to Mama',
    desc: 'Personal guidance for whatever feels heavy',
    icon: HeartHandshake,
    tint: '#FF6B6B',
    go: 'talk',
  },
  {
    id: 'habit',
    label: 'Habit Helper',
    desc: 'Gentle support for breaking patterns',
    icon: Sprout,
    tint: '#86EFAC',
    go: 'habit',
  },
  {
    id: 'career',
    label: 'Career Compass',
    desc: 'Find clarity on your next step',
    icon: Compass,
    tint: '#FBBF24',
    go: 'career',
  },
  {
    id: 'money',
    label: 'Money Map',
    desc: 'Visual budget without judgment',
    icon: Wallet,
    tint: '#A78BFA',
    go: 'finance',
  },
]

export default function ExploreSlide({ onOpen }) {
  return (
    <div className="slide-content pb-28">
      <SlideHeader
        eyebrow="Wellness Toolkit"
        title="Pick your power tool"
        subtitle="Each module is a full experience — tap any card to dive in."
        accent="#38BDF8"
      />

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((t) => {
          const Icon = t.icon
          return (
            <StaggerItem key={t.id}>
              <button
                onClick={() => onOpen(t.go)}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-card border border-white/80 bg-white/75 p-6 text-left shadow-card-sm backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div
                  className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ color: t.tint }}
                >
                  <Timer size={18} />
                </div>
                <span
                  className="grid h-14 w-14 place-items-center rounded-2xl"
                  style={{ background: `${t.tint}20`, color: t.tint }}
                >
                  <Icon size={26} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{t.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.desc}</p>
                <span
                  className="mt-4 text-sm font-semibold transition-colors group-hover:underline"
                  style={{ color: t.tint }}
                >
                  Open module →
                </span>
              </button>
            </StaggerItem>
          )
        })}
      </Stagger>
    </div>
  )
}
