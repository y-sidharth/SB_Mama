import { motion } from 'framer-motion'
import { Pencil } from 'lucide-react'
import { useFinance } from '../../context/FinanceContext'
import { formatINR, formatDate } from '../financeStorage'

export default function StepReview({ onEditStep }) {
  const { profile, snapshot } = useFinance()

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card bg-gradient-to-br from-bg-glow to-surface p-5 shadow-warm"
      >
        <p className="font-display text-xl text-ink">Looking good, beta 💛</p>
        <p className="mt-2 text-sm text-ink-soft">
          Here's everything — tap any section to edit before we build your dashboard.
        </p>
      </motion.div>

      <ReviewBlock title="Income" step={0} onEdit={onEditStep}>
        <Row label="Monthly" value={formatINR(profile.income.monthly)} />
        <Row label="Side income" value={formatINR(profile.income.sideIncome)} />
        <Row label="Total" value={formatINR(snapshot.totalIncome)} bold />
      </ReviewBlock>

      <ReviewBlock title="Debts" step={1} onEdit={onEditStep}>
        {profile.debts.length === 0 ? (
          <p className="text-sm text-ink-soft">None — lucky you!</p>
        ) : (
          profile.debts.map((d) => (
            <p key={d.id} className="text-sm text-ink">
              {d.name}: {formatINR(d.totalOwed)} · {formatINR(d.monthlyEmi)}/mo @ {d.interestRate}%
            </p>
          ))
        )}
      </ReviewBlock>

      <ReviewBlock title="Expenses & plans" step={2} onEdit={onEditStep}>
        <Row label="Fixed / month" value={formatINR(snapshot.totalFixed)} />
        <Row label="Planned reserve / mo" value={formatINR(snapshot.plannedReserve)} />
      </ReviewBlock>

      <ReviewBlock title="Savings" step={3} onEdit={onEditStep}>
        <Row label="Monthly target" value={formatINR(profile.savings.monthlyTarget)} />
        {profile.savingsGoals.map((g) => (
          <p key={g.id} className="text-sm text-ink-soft">
            {g.name}: {formatINR(g.targetAmount)} by {formatDate(g.targetDate)}
          </p>
        ))}
      </ReviewBlock>

      <motion.div
        layout
        className={`rounded-card p-4 ${snapshot.isOverBudget ? 'bg-cta/10' : 'bg-sage/15'}`}
      >
        <p className="text-sm font-medium text-ink">
          {snapshot.isOverBudget
            ? `Heads up — you're about ${formatINR(snapshot.overBy)} short on paper. Mama will help you find fixes on the dashboard.`
            : `You'll have about ${formatINR(snapshot.freeToEnjoy)} guilt-free each month — lovely.`}
        </p>
      </motion.div>
    </div>
  )
}

function ReviewBlock({ title, step, onEdit, children }) {
  return (
    <motion.div
      layout
      className="rounded-card bg-surface p-4 shadow-warm-sm"
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="font-display text-lg text-ink">{title}</p>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="flex items-center gap-1 text-sm font-semibold text-cta"
          aria-label={`Edit ${title}`}
        >
          <Pencil size={14} /> Edit
        </button>
      </div>
      <div className="space-y-1">{children}</div>
    </motion.div>
  )
}

function Row({ label, value, bold }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-ink-soft">{label}</span>
      <span className={bold ? 'font-semibold text-ink' : 'text-ink'}>{value}</span>
    </div>
  )
}
