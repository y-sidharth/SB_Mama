import { motion } from 'framer-motion'
import { languageLabel, useStudy } from '../context/StudyContext'

export default function PlanSummaryCard() {
  const { plan } = useStudy()

  return (
    <motion.div
      layout
      className="rounded-card border border-sky/30 bg-surface/90 p-4 shadow-warm-sm"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        Your study plan
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <PlanPill label={plan.subject} tint="#A8C4D4" />
        <PlanPill label={`${plan.minutes} min`} tint="#F2B85C" />
        <PlanPill label={languageLabel(plan.language)} tint="#9DB89A" />
        {plan.breakEveryMinutes ? (
          <PlanPill label={`Break every ${plan.breakEveryMinutes}m`} tint="#DD6B4E" />
        ) : null}
      </div>
    </motion.div>
  )
}

function PlanPill({ label, tint }) {
  return (
    <span
      className="rounded-full px-3 py-1.5 text-[13px] font-medium text-ink"
      style={{ background: `${tint}33` }}
    >
      {label}
    </span>
  )
}
