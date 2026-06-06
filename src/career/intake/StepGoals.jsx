import { motion } from 'framer-motion'
import { Chip } from '../../components/ui'
import { CAREER_GOALS } from '../careerData'

export default function StepGoals({ profile, toggleGoal }) {
  const selected = profile.goals || []

  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-soft">Select all career goals that matter to you — Mama will blend them into your roadmap.</p>
      <div className="flex flex-wrap gap-2">
        {CAREER_GOALS.map((g) => (
          <Chip
            key={g.id}
            active={selected.includes(g.id)}
            tint="#DD6B4E33"
            onClick={() => toggleGoal(g.id)}
          >
            {g.emoji} {g.label}
          </Chip>
        ))}
      </div>
      {selected.length > 0 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm text-cta">
          {selected.length} goal{selected.length > 1 ? 's' : ''} selected ✨
        </motion.p>
      )}
    </div>
  )
}

export function validateGoals(profile) {
  if (!(profile.goals || []).length) return 'Pick at least one career goal.'
  return null
}
