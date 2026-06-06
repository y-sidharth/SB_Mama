import { motion } from 'framer-motion'
import { Edit3 } from 'lucide-react'
import { useBreakFree } from '../../context/BreakFreeContext'
import { getAddictionMeta, getStrategyMeta, GOAL_OPTIONS } from '../breakFreeData'

export default function StepReview({ onEditStep }) {
  const { profile } = useBreakFree()
  const goal = GOAL_OPTIONS.find((g) => g.id === profile.dailyGoal)

  return (
    <div className="space-y-4">
      <ReviewBlock title="Your habits" onEdit={() => onEditStep(0)}>
        {profile.addictions.map((a) => {
          const meta = a.customLabel
            ? { label: a.customLabel, emoji: '✏️' }
            : getAddictionMeta(a.type)
          return (
            <p key={a.id} className="text-sm text-ink">
              {meta.emoji} {meta.label} — <span className="text-ink-soft">{a.severity}</span>
              {a.triggers?.length > 0 && (
                <span className="block text-xs text-ink-soft">Triggers: {a.triggers.join(', ')}</span>
              )}
            </p>
          )
        })}
      </ReviewBlock>

      <ReviewBlock title="Recovery strategies" onEdit={() => onEditStep(2)}>
        {(profile.selectedStrategies || []).map((id) => {
          const s = getStrategyMeta(id)
          return s ? (
            <p key={id} className="text-sm text-ink">
              {s.emoji} {s.label}
            </p>
          ) : null
        })}
      </ReviewBlock>

      <ReviewBlock title="Your goal" onEdit={() => onEditStep(3)}>
        <p className="text-sm text-ink">
          {goal?.emoji} {goal?.label}
        </p>
        {profile.motivation && (
          <p className="mt-2 text-sm italic text-ink-soft">"{profile.motivation}"</p>
        )}
      </ReviewBlock>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card bg-gradient-to-br from-sage/20 to-honey/10 p-4 text-center"
      >
        <p className="font-display text-lg text-ink">Ready to break free, beta? 🌱</p>
        <p className="mt-2 text-sm text-ink-soft">
          Mama will track your progress, set daily challenges, and celebrate every win with you.
        </p>
      </motion.div>
    </div>
  )
}

function ReviewBlock({ title, children, onEdit }) {
  return (
    <div className="rounded-card bg-surface p-4 shadow-warm-sm">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{title}</p>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={onEdit}
          className="flex items-center gap-1 text-xs font-semibold text-cta"
        >
          <Edit3 size={12} /> Edit
        </motion.button>
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  )
}
