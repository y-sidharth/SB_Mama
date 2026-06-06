import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  Sparkles,
  AlertCircle,
  Edit3,
  Shield,
  MessageCircle,
  ClipboardList,
  Lightbulb,
} from 'lucide-react'
import { useFinance } from '../context/FinanceContext'
import DonutChart, { StackedBar } from './components/DonutChart'
import { formatINR, formatDate, todayKey } from './financeStorage'
import AskMamaChat from '../components/AskMamaChat'

const BUDGET_TIPS = [
  { emoji: '📒', title: 'Track one week first', body: 'Write every spend for 7 days — awareness alone often frees ₹2,000–5,000 without cutting joy.' },
  { emoji: '🎯', title: 'Pay yourself first', body: 'Move savings on payday, before spending. Automate so willpower isn\'t required every month.' },
  { emoji: '☕', title: 'Swap, don\'t sacrifice', body: 'Trade one dine-out for a home date, one OTT plan for a library card — gentler than cold turkey.' },
]

const MOOD_OPTIONS = [
  { id: 'good', label: 'On track', emoji: '😊' },
  { id: 'okay', label: 'Okay', emoji: '😐' },
  { id: 'stressed', label: 'Stressed', emoji: '😰' },
]

export default function FinanceDashboard() {
  const { profile, snapshot, suggestions, investments, reopenIntake, logExpenseCheckIn } = useFinance()
  const topTip = suggestions.find((s) => s.isTop) || suggestions[0]
  const today = todayKey()
  const todayCheckIn = (profile.expenseCheckIns || []).find((c) => c.date === today)

  const [mood, setMood] = useState(todayCheckIn?.mood || '')
  const [note, setNote] = useState(todayCheckIn?.note || '')
  const [spent, setSpent] = useState(todayCheckIn?.spent?.toString() || '')
  const [saved, setSaved] = useState(false)

  function saveCheckIn() {
    if (!mood) return
    logExpenseCheckIn({ mood, note, spent })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="page-scroll page-scroll--nav-only no-scrollbar pb-8 pt-6">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <p className="section-label">Financial Mama</p>
        <h1 className="mt-1 hero-title">
          Your money,
          <br />
          <span className="gradient-text italic">mapped with love</span>
        </h1>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={reopenIntake}
          className="mt-4 flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-cta shadow-warm-sm"
        >
          <Edit3 size={16} /> Edit my numbers
        </motion.button>
      </motion.header>

      {snapshot.isOverBudget && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-5 flex gap-3 rounded-card border border-cta/25 bg-cta/10 p-4"
        >
          <AlertCircle className="shrink-0 text-cta" size={22} />
          <p className="text-sm text-ink">
            Your plan exceeds income by {formatINR(snapshot.overBy)} — Mama's tips below will help you rebalance gently.
          </p>
        </motion.div>
      )}

      <Section icon={Wallet} title="Monthly snapshot" delay={0.05}>
        <motion.div layout className="rounded-card bg-surface p-5 shadow-warm">
          <DonutChart segments={snapshot.breakdown.filter((b) => b.value > 0)} />
          <div className="mt-5 space-y-2">
            {snapshot.breakdown.map((b) => (
              <div key={b.key} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-soft">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} />
                  {b.label}
                </span>
                <span className="font-medium text-ink">{formatINR(b.value)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <StackedBar segments={snapshot.breakdown.filter((b) => b.value > 0)} />
          </div>
          <motion.div layout className="mt-5 rounded-2xl bg-gradient-to-r from-sage/20 to-honey/20 p-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Free to enjoy</p>
            <p className="mt-1 font-display text-3xl text-ink">{formatINR(Math.max(0, snapshot.freeToEnjoy))}</p>
            <p className="mt-1 text-xs text-ink-soft">guilt-free, after saving & essentials</p>
          </motion.div>
        </motion.div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <StatCard label="Income" value={snapshot.totalIncome} tint="#F2B85C" />
          <StatCard label="Fixed costs" value={snapshot.totalFixed} tint="#A8C4D4" />
          <StatCard label="Debt EMIs" value={snapshot.totalEmis} tint="#DD6B4E" />
          <StatCard label="Saving" value={snapshot.plannedSavings} tint="#9DB89A" />
        </div>
      </Section>

      <Section icon={Lightbulb} title="Budgeting tips" delay={0.1}>
        {BUDGET_TIPS.map((tip, i) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 + i * 0.05 }}
            className="mb-2 rounded-card bg-surface p-4 shadow-warm-sm"
          >
            <p className="font-medium text-ink">{tip.emoji} {tip.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{tip.body}</p>
          </motion.div>
        ))}
      </Section>

      <Section icon={PiggyBank} title="Savings goals" delay={0.14}>
        <motion.div layout className="rounded-card bg-surface p-5 shadow-warm-sm">
          <p className="text-sm text-ink-soft">You're saving</p>
          <p className="font-display text-4xl text-cta">{Math.round(snapshot.savingsRate)}%</p>
          <p className="text-sm text-ink-soft">of income each month</p>
        </motion.div>

        {snapshot.goalProgress.length === 0 ? (
          <div className="empty-state mt-3">Add a savings goal in intake to track progress here.</div>
        ) : (
          snapshot.goalProgress.map((g, i) => (
            <motion.div
              key={g.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="mt-3 rounded-card bg-surface p-4 shadow-warm-sm"
            >
              <div className="flex justify-between text-sm">
                <span className="font-medium text-ink">{g.name}</span>
                <span className="text-ink-soft">{Math.round(g.pct)}%</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-bg-glow">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sage to-honey"
                  initial={{ width: 0 }}
                  animate={{ width: `${g.pct}%` }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                />
              </div>
              <p className="mt-2 text-xs text-ink-soft">
                {g.projectedDate
                  ? `At your pace, around ${formatDate(g.projectedDate.toISOString())}`
                  : `Need ${formatINR(g.neededPerMonth)}/mo to hit ${formatDate(g.targetDate)}`}
              </p>
            </motion.div>
          ))
        )}
      </Section>

      <Section icon={ClipboardList} title="Expense check-in" delay={0.18}>
        <motion.div layout className="rounded-card bg-surface p-4 shadow-warm-sm">
          <p className="text-sm text-ink-soft">How did spending feel today?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {MOOD_OPTIONS.map((m) => (
              <motion.button
                key={m.id}
                whileTap={{ scale: 0.94 }}
                onClick={() => setMood(m.id)}
                className={`min-h-[40px] rounded-full px-4 text-sm font-medium ${
                  mood === m.id ? 'bg-honey/30 text-ink ring-2 ring-honey' : 'bg-bg-glow text-ink-soft'
                }`}
              >
                {m.emoji} {m.label}
              </motion.button>
            ))}
          </div>
          <input
            type="number"
            min="0"
            value={spent}
            onChange={(e) => setSpent(e.target.value)}
            placeholder="Optional: today's discretionary spend (₹)"
            className="mt-3 min-h-[44px] w-full rounded-full border border-ink/10 bg-bg-warm px-4 text-sm outline-none focus:border-honey/40"
          />
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Quick note — e.g. packed lunch, skipped delivery"
            className="mt-2 min-h-[44px] w-full rounded-full border border-ink/10 bg-bg-warm px-4 text-sm outline-none focus:border-honey/40"
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={saveCheckIn}
            disabled={!mood}
            className="mt-3 min-h-[44px] w-full rounded-full bg-honey font-semibold text-ink disabled:opacity-50"
          >
            {saved ? 'Saved ✓' : 'Log today\'s check-in'}
          </motion.button>
        </motion.div>

        {(profile.expenseCheckIns || []).length > 0 && (
          <div className="mt-3 space-y-2">
            {profile.expenseCheckIns.slice(0, 5).map((c) => (
              <div key={c.id} className="rounded-card bg-surface/80 px-4 py-3 text-sm shadow-warm-sm">
                <p className="font-medium text-ink">
                  {formatDate(c.date)} · {MOOD_OPTIONS.find((m) => m.id === c.mood)?.label || c.mood}
                  {c.spent > 0 ? ` · ${formatINR(c.spent)}` : ''}
                </p>
                {c.note && <p className="mt-1 text-ink-soft">{c.note}</p>}
              </div>
            ))}
          </div>
        )}
      </Section>

      {profile.debts.length > 0 && (
        <Section icon={TrendingUp} title="Debt payoff" delay={0.22}>
          <motion.div layout className="rounded-card bg-surface p-5 shadow-warm-sm">
            <p className="text-sm text-ink-soft">Total debt</p>
            <p className="font-display text-3xl text-ink">{formatINR(snapshot.totalDebtOwed)}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Projected debt-free around{' '}
              <strong className="text-ink">{formatDate(snapshot.debtFreeProjection.date.toISOString())}</strong>
            </p>
          </motion.div>
          {snapshot.avalancheTop && (
            <motion.div layout className="mt-3 rounded-card border border-honey/40 bg-gradient-to-br from-honey/15 to-surface p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-honey">Avalanche method</p>
              <p className="mt-2 font-display text-lg text-ink">Attack "{snapshot.avalancheTop.name}" first</p>
              <p className="mt-2 text-sm text-ink-soft">
                At {snapshot.avalancheTop.interestRate}% interest — pay minimums everywhere, then send extra here.
              </p>
            </motion.div>
          )}
        </Section>
      )}

      <Section icon={Sparkles} title="Where Mama would save" delay={0.26}>
        {topTip ? (
          <motion.div layout className="mb-3 rounded-card bg-gradient-to-br from-cta/15 to-honey/10 p-5 shadow-warm">
            <p className="text-xs font-bold uppercase tracking-wider text-cta">Your #1 opportunity</p>
            <p className="mt-2 font-display text-xl text-ink">{topTip.emoji} {topTip.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{topTip.body}</p>
          </motion.div>
        ) : (
          <div className="empty-state">Complete your intake to unlock personalized savings tips.</div>
        )}
        {suggestions
          .filter((s) => s.id !== topTip?.id)
          .map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="mb-2 rounded-card bg-surface p-4 shadow-warm-sm"
            >
              <p className="font-medium text-ink">{tip.emoji} {tip.title}</p>
              <p className="mt-1 text-sm text-ink-soft">{tip.body}</p>
            </motion.div>
          ))}
      </Section>

      <Section icon={Shield} title={investments.title} delay={0.3}>
        <motion.div layout className="rounded-card bg-surface p-5 shadow-warm-sm">
          <p className="text-sm leading-relaxed text-ink-soft">{investments.body}</p>
          {investments.showConcepts &&
            investments.concepts.map((c) => (
              <div key={c.name} className="mt-4 border-t border-ink/5 pt-4">
                <p className="font-medium text-ink">{c.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{c.desc}</p>
              </div>
            ))}
          <p className="mt-4 text-xs italic text-ink-soft">{investments.disclaimer}</p>
        </motion.div>
      </Section>

      <Section icon={MessageCircle} title="Ask Mama — finance" delay={0.34}>
        <AskMamaChat
          id="finance-chat"
          mode="finance"
          context="finance-home"
          plan={profile}
          placeholder="Ask about budgeting, saving, or debt…"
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

function StatCard({ label, value, tint }) {
  return (
    <motion.div layout className="rounded-card bg-surface p-3 shadow-warm-sm">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">{label}</p>
      <p className="mt-1 font-display text-lg text-ink">{formatINR(value)}</p>
      <div className="mt-2 h-1 rounded-full" style={{ background: `${tint}55` }} />
    </motion.div>
  )
}
