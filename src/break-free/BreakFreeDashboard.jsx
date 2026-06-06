import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Trophy,
  Target,
  TrendingUp,
  Edit3,
  Sparkles,
  Gift,
  Flame,
  MessageCircle,
  Shield,
} from 'lucide-react'
import { useBreakFree } from '../context/BreakFreeContext'
import { moodEmoji, moodLabel } from './breakFreeCalc'
import { BADGES, COPING_TIPS } from './breakFreeData'
import { formatDate } from './breakFreeStorage'
import AskMamaChat from '../components/AskMamaChat'

export default function BreakFreeDashboard() {
  const {
    profile,
    snapshot,
    recoveryPlan,
    reopenIntake,
    logDailyCheckIn,
    completeChallenge,
  } = useBreakFree()

  const [mood, setMood] = useState(snapshot.todayLog?.mood || 0)
  const [resisted, setResisted] = useState(snapshot.todayLog?.resisted ?? null)
  const [notes, setNotes] = useState(snapshot.todayLog?.notes || '')
  const [saved, setSaved] = useState(!!snapshot.todayLog)

  function saveCheckIn() {
    if (mood < 1 || resisted === null) return
    logDailyCheckIn({ mood, resisted, notes })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const earnedBadgeMetas = BADGES.filter((b) => (profile.badges || []).includes(b.id))

  return (
    <div className="page-scroll page-scroll--nav-only no-scrollbar pb-8 pt-6">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <p className="section-label">Break Free</p>
        <h1 className="mt-1 hero-title">
          Your journey to
          <br />
          <span className="gradient-text-sage italic">freedom & growth</span>
        </h1>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={reopenIntake}
          className="mt-4 flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-sage shadow-warm-sm"
        >
          <Edit3 size={16} /> Edit my habits
        </motion.button>
      </motion.header>

      {/* Streak & points hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6 rounded-card border border-white/50 bg-gradient-to-br from-sage/30 via-mint-light/25 to-honey/15 p-5 shadow-warm"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
              <Flame size={14} className="text-cta" /> Current streak
            </p>
            <p className="font-display text-5xl text-ink">{snapshot.streak}</p>
            <p className="text-sm text-ink-soft">
              day{snapshot.streak !== 1 ? 's' : ''} strong · best {snapshot.longestStreak}
            </p>
          </div>
          <div className="text-right">
            <p className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
              <Gift size={14} className="text-honey" /> Points
            </p>
            <p className="font-display text-4xl text-cta">{snapshot.totalPoints}</p>
            <p className="text-xs text-ink-soft">since {formatDate(profile.startDate)}</p>
          </div>
        </div>
      </motion.div>

      {/* Daily check-in */}
      <Section icon={Target} title="Today's check-in" delay={0.05}>
        <motion.div className="rounded-card bg-surface p-5 shadow-warm">
          <p className="text-sm text-ink-soft">How are you feeling today?</p>
          <div className="mt-3 flex justify-between gap-1">
            {[1, 2, 3, 4, 5].map((m) => (
              <motion.button
                key={m}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMood(m)}
                className={`flex min-h-[52px] flex-1 flex-col items-center justify-center rounded-2xl text-xl transition-colors ${
                  mood === m ? 'bg-sage/25 ring-2 ring-sage' : 'bg-bg-glow'
                }`}
              >
                {moodEmoji(m)}
                <span className="mt-0.5 text-[9px] font-medium text-ink-soft">{moodLabel(m)}</span>
              </motion.button>
            ))}
          </div>

          <p className="mt-5 text-sm font-medium text-ink">Did you stay on track today?</p>
          <div className="mt-2 flex gap-2">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setResisted(true)}
              className={`min-h-[48px] flex-1 rounded-full font-semibold ${
                resisted === true ? 'bg-sage text-white shadow-warm' : 'bg-bg-glow text-ink-soft'
              }`}
            >
              ✓ Yes, I resisted
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setResisted(false)}
              className={`min-h-[48px] flex-1 rounded-full font-semibold ${
                resisted === false ? 'bg-cta/90 text-white shadow-warm' : 'bg-bg-glow text-ink-soft'
              }`}
            >
              I slipped
            </motion.button>
          </div>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional: what triggered you? what helped?"
            rows={2}
            className="mt-4 w-full rounded-2xl border border-ink/5 bg-bg-warm p-3 text-sm text-ink outline-none focus:border-sage/40"
          />

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={saveCheckIn}
            disabled={mood < 1 || resisted === null}
            className="mt-4 min-h-[48px] w-full rounded-full bg-sage font-semibold text-white shadow-warm disabled:opacity-45"
          >
            {saved ? 'Saved! +5 pts if you resisted ✨' : 'Save today\'s check-in'}
          </motion.button>
        </motion.div>
      </Section>

      {/* Daily challenge */}
      <Section icon={Trophy} title="Today's challenge" delay={0.1}>
        <motion.div
          className={`rounded-card p-5 shadow-warm ${
            snapshot.challengeDoneToday
              ? 'border-2 border-honey bg-honey/10'
              : 'bg-surface'
          }`}
        >
          <p className="text-3xl">{snapshot.todayChallenge.emoji}</p>
          <p className="mt-2 font-display text-xl text-ink">{snapshot.todayChallenge.title}</p>
          <p className="mt-1 text-sm text-ink-soft">{snapshot.todayChallenge.desc}</p>
          <p className="mt-3 text-xs font-semibold text-honey">
            Reward: +{snapshot.todayChallenge.points} points
          </p>
          {!snapshot.challengeDoneToday ? (
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={completeChallenge}
              className="mt-4 min-h-[48px] w-full rounded-full bg-honey font-semibold text-ink shadow-warm-sm"
            >
              Mark challenge complete 🎉
            </motion.button>
          ) : (
            <p className="mt-4 text-center text-sm font-semibold text-sage">Challenge completed today! 🏆</p>
          )}
        </motion.div>
      </Section>

      {/* 7-day progress */}
      <Section icon={TrendingUp} title="This week" delay={0.15}>
        <div className="flex items-end justify-between gap-1 rounded-card bg-surface p-4 shadow-warm-sm">
          {snapshot.weekProgress.map((d) => {
            const dayLabel = new Date(d.date).toLocaleDateString('en-IN', { weekday: 'narrow' })
            const height = d.resisted === true ? 100 : d.resisted === false ? 30 : 15
            const color = d.resisted === true ? '#9DB89A' : d.resisted === false ? '#DD6B4E' : '#E8DDD0'
            return (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  className="w-full max-w-[28px] min-h-[8px] rounded-t-lg"
                  style={{ background: color, maxHeight: 48 }}
                />
                <span className="text-[10px] text-ink-soft">{dayLabel}</span>
              </div>
            )
          })}
        </div>
        <p className="mt-2 text-center text-xs text-ink-soft">
          {snapshot.resistedDays} clean day{snapshot.resistedDays !== 1 ? 's' : ''} logged · {snapshot.totalCheckIns} total check-ins
        </p>
      </Section>

      {/* Recovery plan */}
      <Section icon={Shield} title="Your recovery plan" delay={0.2}>
        <motion.div className="rounded-card bg-surface p-5 shadow-warm-sm">
          <p className="text-sm leading-relaxed text-ink-soft">{recoveryPlan.goalMessage}</p>
          {profile.motivation && (
            <p className="mt-3 rounded-2xl bg-sage/10 p-3 text-sm italic text-ink">
              " {profile.motivation} "
            </p>
          )}
        </motion.div>
        {recoveryPlan.addictionPlans.map((plan, i) => (
          <motion.div
            key={plan.addiction.id || i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 + i * 0.05 }}
            className="mt-3 rounded-card bg-surface p-4 shadow-warm-sm"
          >
            <p className="font-medium text-ink">
              {plan.addiction.emoji} {plan.addiction.label}
            </p>
            {plan.strategies.length > 0 && (
              <ul className="mt-2 space-y-1">
                {plan.strategies.map((s) => (
                  <li key={s.id} className="text-sm text-ink-soft">
                    {s.emoji} {s.label} — {s.desc}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </Section>

      {/* Coping tips */}
      <Section icon={Sparkles} title="Quick coping tips" delay={0.25}>
        {COPING_TIPS.map((tip, i) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.28 + i * 0.04 }}
            className="mb-2 rounded-card bg-surface p-4 shadow-warm-sm"
          >
            <p className="font-medium text-ink">{tip.title}</p>
            <p className="mt-1 text-sm text-ink-soft">{tip.body}</p>
          </motion.div>
        ))}
      </Section>

      {/* Rewards & badges */}
      <Section icon={Gift} title="Rewards & badges" delay={0.3}>
        <div className="grid grid-cols-2 gap-2">
          {BADGES.map((b) => {
            const earned = (profile.badges || []).includes(b.id)
            return (
              <motion.div
                key={b.id}
                className={`rounded-card p-3 text-center shadow-warm-sm ${
                  earned ? 'bg-gradient-to-br from-honey/25 to-surface' : 'bg-surface opacity-50'
                }`}
              >
                <p className="text-2xl">{b.emoji}</p>
                <p className="mt-1 text-xs font-semibold text-ink">{b.label}</p>
                <p className="mt-0.5 text-[10px] text-ink-soft">{b.desc}</p>
              </motion.div>
            )
          })}
        </div>
        {earnedBadgeMetas.length > 0 && (
          <p className="mt-3 text-center text-sm text-sage">
            {earnedBadgeMetas.length} badge{earnedBadgeMetas.length > 1 ? 's' : ''} unlocked — keep going! 🌟
          </p>
        )}
      </Section>

      <Section icon={MessageCircle} title="Talk to Mama" delay={0.35}>
        <AskMamaChat
          id="break-free-chat"
          mode="break-free"
          context="break-free-home"
          plan={profile}
          placeholder="Craving right now? Tell Mama…"
        />
      </Section>
    </div>
  )
}

function Section({ icon: Icon, title, children, delay = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 200, damping: 24 }}
      className="mb-8"
    >
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl text-ink">
        <Icon size={20} className="text-ink-soft" /> {title}
      </h2>
      {children}
    </motion.section>
  )
}
