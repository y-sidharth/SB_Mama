import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Pause, Play, Sparkles, Music4, BookOpenText, Check } from 'lucide-react'
import TopBar from '../components/TopBar'
import BottomNav from '../components/BottomNav'
import { Chip, Card, Button } from '../components/ui'
import { LANGUAGES, MOOD_PLAYLISTS } from '../data/content'
import { findStudyVideos, playlistSearchUrl, embedUrl, watchUrl } from '../lib/youtube'
import { getVerse } from '../lib/scripture'
import { languageLabel, useStudy } from '../context/StudyContext'

export default function StudySession() {
  const navigate = useNavigate()
  const { plan } = useStudy()
  const [subject, setSubject] = useState(plan.subject)
  const [minutes, setMinutes] = useState(plan.minutes)
  const [lang, setLang] = useState(plan.language)
  const [videos, setVideos] = useState([])
  const [videoFailed, setVideoFailed] = useState(false)
  const [verse, setVerse] = useState(null)
  const [playlist, setPlaylist] = useState(MOOD_PLAYLISTS[1])
  const [secondsLeft, setSecondsLeft] = useState(plan.minutes * 60)
  const [running, setRunning] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setSubject(plan.subject)
    setMinutes(plan.minutes)
    setLang(plan.language)
    setSecondsLeft(plan.minutes * 60)
  }, [plan])

  useEffect(() => {
    let alive = true
    findStudyVideos(plan.subject).then((vids) => {
      if (alive) {
        setVideos(vids)
        setReady(true)
        setRunning(true)
      }
    })
    return () => {
      alive = false
    }
  }, [plan.subject])

  useEffect(() => {
    if (!running || !ready) return
    if (secondsLeft <= 0) {
      setRunning(false)
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [running, secondsLeft, ready])

  const total = minutes * 60
  const progress = useMemo(() => 1 - secondsLeft / total, [secondsLeft, total])
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  async function revealVerse() {
    setVerse(await getVerse('courage'))
  }

  const breakNote = plan.breakEveryMinutes
    ? ` · break every ${plan.breakEveryMinutes}m`
    : ''

  return (
    <>
      <div
        className="page-scroll page-scroll--session no-scrollbar flex flex-col"
        style={{ background: 'linear-gradient(180deg, #EAF2F6 0%, transparent 35%)' }}
      >
        <TopBar
          title="Focus session"
          subtitle={`${subject} · ${minutes} min · ${languageLabel(lang)}${breakNote}`}
          hue={200}
          onBack={() => navigate('/study')}
        />

        <div className="flex-1 space-y-5 px-5 pb-6 pt-2">
          <div className="grid place-items-center py-2">
            <TimerRing progress={progress} mm={mm} ss={ss} />
            <button
              onClick={() => setRunning((r) => !r)}
              className="mt-4 flex min-h-[48px] items-center gap-2 rounded-full bg-surface px-5 py-3 font-medium text-ink shadow-warm-sm"
            >
              {running ? <Pause size={18} /> : <Play size={18} />}
              {running ? 'Pause' : 'Resume'}
            </button>
          </div>

          {videos[0] && (
            <Card className="overflow-hidden p-0">
              <div className="relative aspect-video w-full bg-black">
                {videoFailed ? (
                  <a
                    href={watchUrl(videos[0].id)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink/90 text-center text-white"
                    style={{
                      backgroundImage: `linear-gradient(rgba(58,46,42,0.55), rgba(58,46,42,0.75)), url(${videos[0].thumb})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <Play size={34} />
                    <span className="px-6 text-sm font-medium">Tap to play on YouTube ↗</span>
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
              <div className="flex items-end justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium uppercase tracking-wide text-sky">
                    Best focus pick
                  </p>
                  <p className="mt-1 line-clamp-2 font-medium text-ink">{videos[0].title}</p>
                  <p className="text-sm text-ink-soft">{videos[0].channel}</p>
                </div>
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
                  <Chip active={playlist.id === p.id} tint="#A8C4D4">
                    {p.emoji} {p.label}
                  </Chip>
                </a>
              ))}
            </div>
          </Section>

          <Section label="A little courage" icon={BookOpenText}>
            {verse ? (
              <Card className="bg-gradient-to-br from-honey/15 to-surface">
                <p className="font-display text-lg italic leading-snug text-ink">"{verse.text}"</p>
                <p className="mt-2 text-sm text-ink-soft">— {verse.source}</p>
              </Card>
            ) : (
              <button
                onClick={revealVerse}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-card border border-dashed border-honey/50 py-4 font-medium text-ink-soft"
              >
                <Sparkles size={16} /> Tap for a verse on courage
              </button>
            )}
          </Section>

          <Button onClick={() => navigate('/study')} className="w-full">
            <Check size={18} /> Finish & back to Study
          </Button>
        </div>
      </div>
      <BottomNav />
    </>
  )
}

function Section({ label, icon: Icon, children }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 font-display text-lg text-ink">
        {Icon && <Icon size={18} className="text-ink-soft" />}
        {label}
      </p>
      {children}
    </div>
  )
}

function TimerRing({ progress, mm, ss }) {
  const r = 92
  const c = 2 * Math.PI * r
  return (
    <div className="relative grid h-56 w-56 place-items-center">
      <svg className="absolute -rotate-90" width="224" height="224" viewBox="0 0 224 224">
        <circle cx="112" cy="112" r={r} fill="none" stroke="#D8E6EE" strokeWidth="14" />
        <motion.circle
          cx="112"
          cy="112"
          r={r}
          fill="none"
          stroke="#A8C4D4"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - progress) }}
          transition={{ ease: 'linear', duration: 1 }}
        />
      </svg>
      <div className="text-center">
        <div className="font-display text-5xl text-ink tabular-nums">
          {mm}:{ss}
        </div>
        <div className="text-sm text-ink-soft">stay with it, love</div>
      </div>
    </div>
  )
}
