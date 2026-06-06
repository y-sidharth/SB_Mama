import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Compass,
  Map,
  Youtube,
  BookOpen,
  Award,
  Target,
  MessageCircle,
  Edit3,
  LogOut,
  CheckCircle2,
  Circle,
  ExternalLink,
} from 'lucide-react'
import { useCareer } from '../context/CareerContext'
import { useAuth } from '../context/AuthContext'
import { buildGuidanceTips, getGuidanceLabel } from '../career/careerCalc'
import { findCareerVideos, watchUrl } from '../lib/youtube'
import AskMamaChat from '../components/AskMamaChat'
import { resetAndReseedDemo, dispatchRehydrate, isGuestUser } from '../lib/demoSeed'

export default function CareerDashboard() {
  const { profile, snapshot, reopenIntake, toggleMilestone, setWeeklyGoal, buildWelcome } = useCareer()
  const { user, logout } = useAuth()
  const welcome = buildWelcome(user?.name?.split(' ')[0])

  const [videos, setVideos] = useState([])
  const [activeGuidance, setActiveGuidance] = useState(profile.guidanceTypes?.[0] || 'skill_roadmap')
  const [weeklyDraft, setWeeklyDraft] = useState(profile.weeklyGoal || '')
  const [demoResetVersion, setDemoResetVersion] = useState(0)
  const [resetStatus, setResetStatus] = useState('')

  useEffect(() => {
    findCareerVideos(snapshot.youtubeQuery).then(setVideos)
  }, [snapshot.youtubeQuery])

  useEffect(() => {
    setWeeklyDraft(profile.weeklyGoal || '')
    setActiveGuidance(profile.guidanceTypes?.[0] || 'skill_roadmap')
  }, [profile.weeklyGoal, profile.guidanceTypes])

  function handleResetDemo() {
    const fresh = resetAndReseedDemo()
    dispatchRehydrate(fresh)
    setDemoResetVersion(fresh.version)
    setResetStatus('Demo restored — fresh sample data across all tabs ✓')
    setTimeout(() => setResetStatus(''), 4000)
  }

  const guidanceTips = buildGuidanceTips(activeGuidance)
  const completed = profile.completedMilestones || []

  return (
    <div className="page-scroll page-scroll--nav-only no-scrollbar pb-8 pt-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="section-label">Career Guidelines</p>
            <h1 className="mt-1 hero-title">
              {welcome.headline.split(' ❤️')[0]}
              <span className="gradient-text-sky"> ❤️</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{welcome.subtext}</p>
          </div>
          {user?.picture && (
            <img
              src={user.picture}
              alt=""
              className="h-12 w-12 rounded-full border-2 border-sky/40 shadow-glow-sky ring-2 ring-white/60"
            />
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={reopenIntake}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-sky shadow-warm-sm"
          >
            <Edit3 size={16} /> Edit profile
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={logout}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-ink-soft shadow-warm-sm"
          >
            <LogOut size={16} /> Sign out
          </motion.button>
          {isGuestUser(user) && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleResetDemo}
              className="flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-ink-soft shadow-warm-sm"
            >
              Reset demo
            </motion.button>
          )}
        </div>
        {resetStatus && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-card bg-sage/15 px-4 py-2 text-sm text-ink"
            role="status"
          >
            {resetStatus}
          </motion.p>
        )}
      </motion.header>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6 rounded-card border border-white/50 bg-gradient-to-br from-sky/30 via-lavender-light/20 to-honey/20 p-5 shadow-warm"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Roadmap progress</p>
        <p className="font-display text-4xl text-ink">{snapshot.progressPct}%</p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-bg-glow">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-sky to-cta"
            initial={{ width: 0 }}
            animate={{ width: `${snapshot.progressPct}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          {snapshot.completedCount} of {snapshot.totalMilestones} milestones complete
        </p>
      </motion.div>

      {/* Motivation */}
      <motion.blockquote
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6 rounded-card border-l-4 border-honey bg-surface p-4 italic text-ink shadow-warm-sm"
      >
        "{snapshot.quote.text}" — {snapshot.quote.author}
      </motion.blockquote>

      {/* Roadmap */}
      <Section icon={Map} title="Your career roadmap">
        {snapshot.milestones.map((m, i) => {
          const done = completed.includes(m.id)
          return (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleMilestone(m.id)}
              className={`mb-2 flex w-full gap-3 rounded-card p-4 text-left shadow-warm-sm ${
                done ? 'border border-sage/40 bg-sage/10' : 'bg-surface'
              }`}
            >
              {done ? (
                <CheckCircle2 className="shrink-0 text-sage" size={22} />
              ) : (
                <Circle className="shrink-0 text-ink-soft" size={22} />
              )}
              <div>
                <p className="font-medium text-ink">{m.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{m.desc}</p>
                <p className="mt-2 text-xs font-semibold text-sky">{m.timeline}</p>
                {m.skills?.length > 0 && (
                  <p className="mt-1 text-xs text-ink-soft">Skills: {m.skills.join(', ')}</p>
                )}
              </div>
            </motion.button>
          )
        })}
      </Section>

      {/* YouTube */}
      <Section icon={Youtube} title="Recommended videos">
        <div className="space-y-3">
          {videos.map((v) => (
            <a
              key={v.id}
              href={watchUrl(v.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-card bg-surface p-3 shadow-warm-sm transition-transform active:scale-[0.98]"
            >
              {v.thumb && (
                <img
                  src={v.thumb}
                  alt=""
                  loading="lazy"
                  className="h-16 w-28 shrink-0 rounded-xl bg-bg-glow object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.style.display = 'none'
                  }}
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-medium text-ink">{v.title}</p>
                <p className="mt-1 text-xs text-ink-soft">{v.channel}</p>
              </div>
              <ExternalLink size={16} className="shrink-0 text-ink-soft" />
            </a>
          ))}
        </div>
      </Section>

      {/* Guidance chips */}
      <Section icon={Compass} title="Interactive guidance">
        <div className="mb-3 flex flex-wrap gap-2">
          {(profile.guidanceTypes || ['skill_roadmap']).map((id) => (
            <motion.button
              key={id}
              whileTap={{ scale: 0.94 }}
              onClick={() => setActiveGuidance(id)}
              className={`min-h-[40px] rounded-full px-4 text-sm font-medium ${
                activeGuidance === id ? 'bg-sky/25 text-ink ring-2 ring-sky' : 'bg-surface text-ink-soft shadow-warm-sm'
              }`}
            >
              {getGuidanceLabel(id)}
            </motion.button>
          ))}
        </div>
        {guidanceTips.map((tip, i) => (
          <motion.div key={i} className="mb-2 rounded-card bg-surface p-3 text-sm text-ink-soft shadow-warm-sm">
            • {tip}
          </motion.div>
        ))}
      </Section>

      {/* Courses & certs */}
      <Section icon={BookOpen} title="Free courses">
        {snapshot.courses.map((c) => (
          <a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 flex items-center justify-between rounded-card bg-surface p-4 shadow-warm-sm"
          >
            <span className="text-sm font-medium text-ink">{c.name}</span>
            <ExternalLink size={16} className="text-sky" />
          </a>
        ))}
      </Section>

      <Section icon={Award} title="Certifications for 2026">
        {snapshot.certifications.map((c) => (
          <div key={c.name} className="mb-2 rounded-card bg-surface p-4 shadow-warm-sm">
            <p className="font-medium text-ink">{c.name}</p>
            <p className="text-sm text-ink-soft">{c.provider} · {c.year}</p>
          </div>
        ))}
      </Section>

      {/* Weekly goal */}
      <Section icon={Target} title="Weekly goal">
        <div className="rounded-card bg-surface p-4 shadow-warm-sm">
          <input
            type="text"
            value={weeklyDraft}
            onChange={(e) => setWeeklyDraft(e.target.value)}
            placeholder="e.g. Complete 2 DSA problems daily"
            className="min-h-[48px] w-full rounded-full border border-ink/10 bg-bg-warm px-4 text-sm outline-none focus:border-sky/40"
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => setWeeklyGoal(weeklyDraft)}
            className="mt-3 min-h-[44px] w-full rounded-full bg-honey font-semibold text-ink"
          >
            Save weekly goal
          </motion.button>
          {profile.weeklyGoal && (
            <p className="mt-3 text-sm text-sage">Current: {profile.weeklyGoal}</p>
          )}
        </div>
      </Section>

      <motion.button
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={() => document.getElementById('career-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
        className="mb-8 w-full rounded-card bg-gradient-to-r from-cta/20 to-honey/20 p-5 text-left shadow-warm"
      >
        <p className="font-display text-lg text-ink">One-click mock interview 🎤</p>
        <p className="mt-1 text-sm text-ink-soft">Scroll to Ask Mama and try &quot;Interview tips&quot; or ask anything</p>
      </motion.button>

      <Section icon={MessageCircle} title="Ask Mama">
        <AskMamaChat
          key={demoResetVersion}
          id="career-chat"
          mode="career"
          context="career-home"
          plan={profile}
          placeholder="Ask about career, exams, skills…"
        />
      </Section>
    </div>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl text-ink">
        <Icon size={20} className="text-ink-soft" /> {title}
      </h2>
      {children}
    </motion.section>
  )
}
