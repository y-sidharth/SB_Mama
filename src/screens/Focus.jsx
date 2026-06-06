import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, Sparkles, Music4, BookOpenText, Check } from 'lucide-react'
import { SlideHeader } from '../components/SlideDeck'
import { Chip, Card, Button } from '../components/ui'
import { SUBJECTS, LANGUAGES, MOOD_PLAYLISTS } from '../data/content'
import { findStudyVideos, playlistSearchUrl, embedUrl, watchUrl } from '../lib/youtube'
import { getVerse } from '../lib/scripture'

export default function FocusSlide({ onBack, onComplete, logSession }) {
  const [step, setStep] = useState('setup')
  const [subject, setSubject] = useState('Coding')
  const [minutes, setMinutes] = useState(25)
  const [lang, setLang] = useState('en')
  const [videos, setVideos] = useState([])
  const [videoFailed, setVideoFailed] = useState(false)
  const [verse, setVerse] = useState(null)
  const [playlist, setPlaylist] = useState(MOOD_PLAYLISTS[1])
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  async function begin() {
    const vids = await findStudyVideos(subject)
    setVideos(vids)
    setSecondsLeft(minutes * 60)
    setStep('session')
    setRunning(true)
  }

  useEffect(() => {
    if (!running) return
    if (secondsLeft <= 0) {
      setRunning(false)
      logSession?.({ subject, minutes, video: videos[0], playlist })
      onComplete?.()
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [running, secondsLeft])

  const total = minutes * 60
  const progress = useMemo(() => 1 - secondsLeft / total, [secondsLeft, total])
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  async function revealVerse() {
    setVerse(await getVerse('courage'))
  }

  return (
    <div className="slide-content no-scrollbar overflow-y-auto pb-28">
      <SlideHeader
        eyebrow="Focus Lab"
        title={step === 'setup' ? 'Design your session' : `${subject} · ${minutes} min`}
        subtitle={
          step === 'setup'
            ? 'Choose subject, duration, and language — then lock in.'
            : 'Stay with it. Mama believes in you.'
        }
        accent="#38BDF8"
        onBack={onBack}
      />

      {step === 'setup' ? (
        <div className="grid gap-8 lg:grid-cols-2">
          <Section label="What are we studying?">
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((s) => (
                <Chip key={s} active={subject === s} tint="#38BDF8" onClick={() => setSubject(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </Section>

          <Section label="For how long?">
            <div className="flex gap-3">
              {[15, 25, 45].map((m) => (
                <motion.button
                  key={m}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setMinutes(m)}
                  className={`flex-1 rounded-card py-6 text-center shadow-card-sm transition-all ${
                    minutes === m
                      ? 'bg-sky-soft text-ink ring-2 ring-sky'
                      : 'glass-panel text-ink-soft'
                  }`}
                >
                  <div className="font-display text-3xl font-bold">{m}</div>
                  <div className="text-xs font-medium uppercase tracking-wider">min</div>
                </motion.button>
              ))}
            </div>
          </Section>

          <Section label="Language" className="lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <Chip key={l.id} active={lang === l.id} tint="#38BDF8" onClick={() => setLang(l.id)}>
                  {l.label}
                </Chip>
              ))}
            </div>
          </Section>

          <div className="lg:col-span-2">
            <Button onClick={begin} accent="#38BDF8" className="w-full md:w-auto">
              Start {minutes}-minute focus
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center">
            <TimerRing progress={progress} mm={mm} ss={ss} />
            <button
              onClick={() => setRunning((r) => !r)}
              className="mt-4 flex items-center gap-2 rounded-chip bg-white px-6 py-3 font-semibold text-ink shadow-card-sm"
            >
              {running ? <Pause size={18} /> : <Play size={18} />}
              {running ? 'Pause' : 'Resume'}
            </button>
          </div>

          <div className="space-y-5">
            {videos[0] && (
              <Card accent="#38BDF8" className="overflow-hidden p-0">
                <div className="relative aspect-video w-full bg-ink">
                  {videoFailed ? (
                    <a
                      href={watchUrl(videos[0].id)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-full w-full flex-col items-center justify-center gap-2 text-white"
                      style={{
                        backgroundImage: `linear-gradient(rgba(15,23,42,0.6), rgba(15,23,42,0.8)), url(${videos[0].thumb})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    >
                      <Play size={34} />
                      <span className="text-sm font-medium">Open on YouTube ↗</span>
                    </a>
                  ) : (
                    <iframe
                      title={videos[0].title}
                      src={embedUrl(videos[0].id)}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      onError={() => setVideoFailed(true)}
                    />
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky">Best focus pick</p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">{videos[0].title}</p>
                  <p className="text-sm text-ink-soft">{videos[0].channel}</p>
                </div>
              </Card>
            )}

            <Section label="Mood music" icon={Music4}>
              <div className="flex flex-wrap gap-2">
                {MOOD_PLAYLISTS.map((p) => (
                  <a
                    key={p.id}
                    href={playlistSearchUrl(p.query)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setPlaylist(p)}
                  >
                    <Chip active={playlist.id === p.id} tint="#38BDF8">
                      {p.emoji} {p.label}
                    </Chip>
                  </a>
                ))}
              </div>
            </Section>

            <Section label="A little courage" icon={BookOpenText}>
              {verse ? (
                <Card accent="#FBBF24">
                  <p className="font-display text-lg italic leading-snug text-ink">"{verse.text}"</p>
                  <p className="mt-2 text-sm text-ink-soft">— {verse.source}</p>
                </Card>
              ) : (
                <button
                  onClick={revealVerse}
                  className="flex w-full items-center justify-center gap-2 rounded-card border-2 border-dashed border-amber/50 py-5 font-medium text-ink-soft"
                >
                  <Sparkles size={16} /> Tap for a verse on courage
                </button>
              )}
            </Section>

            <Button
              onClick={() => {
                logSession?.({ subject, minutes, video: videos[0], playlist, verse })
                onComplete?.()
              }}
              accent="#38BDF8"
              className="w-full"
            >
              <Check size={18} /> Finish session
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ label, icon: Icon, children, className = '' }) {
  return (
    <div className={className}>
      <p className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-ink">
        {Icon && <Icon size={18} className="text-ink-soft" />}
        {label}
      </p>
      {children}
    </div>
  )
}

function TimerRing({ progress, mm, ss }) {
  const r = 88
  const c = 2 * Math.PI * r
  return (
    <div className="relative grid h-52 w-52 place-items-center">
      <svg className="absolute -rotate-90" width="208" height="208" viewBox="0 0 208 208">
        <circle cx="104" cy="104" r={r} fill="none" stroke="#E0F2FE" strokeWidth="12" />
        <motion.circle
          cx="104"
          cy="104"
          r={r}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - progress) }}
          transition={{ ease: 'linear', duration: 1 }}
        />
      </svg>
      <div className="text-center">
        <div className="font-display text-5xl font-bold tabular-nums text-ink">
          {mm}:{ss}
        </div>
        <div className="text-sm text-ink-soft">deep focus</div>
      </div>
    </div>
  )
}
