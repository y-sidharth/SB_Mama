import { motion } from 'framer-motion'
import { Edit3 } from 'lucide-react'
import { useCareer } from '../../context/CareerContext'
import {
  getEducationMeta,
  getFieldMeta,
  getLanguageMeta,
  CAREER_GOALS,
  GUIDANCE_TYPES,
} from '../careerData'

export default function StepReview({ onEditStep }) {
  const { profile } = useCareer()

  const fieldLabel = profile.customField || getFieldMeta(profile.field).label
  const goals = (profile.goals || [])
    .map((id) => CAREER_GOALS.find((g) => g.id === id))
    .filter(Boolean)
  const guidance = (profile.guidanceTypes || [])
    .map((id) => GUIDANCE_TYPES.find((g) => g.id === id))
    .filter(Boolean)

  return (
    <div className="space-y-4">
      <ReviewBlock title="Your stage" onEdit={() => onEditStep(0)}>
        <p className="text-sm text-ink">{getEducationMeta(profile.education).emoji} {getEducationMeta(profile.education).label}</p>
        <p className="text-sm text-ink">{fieldLabel}</p>
        <p className="text-sm text-ink-soft">Language: {getLanguageMeta(profile.language).label}</p>
      </ReviewBlock>

      <ReviewBlock title="Career goals" onEdit={() => onEditStep(1)}>
        {goals.map((g) => (
          <p key={g.id} className="text-sm text-ink">{g.emoji} {g.label}</p>
        ))}
      </ReviewBlock>

      <ReviewBlock title="Guidance focus" onEdit={() => onEditStep(2)}>
        {guidance.map((g) => (
          <p key={g.id} className="text-sm text-ink">{g.emoji} {g.label}</p>
        ))}
      </ReviewBlock>

      {profile.dreamRole && (
        <ReviewBlock title="Dream role" onEdit={() => onEditStep(3)}>
          <p className="text-sm italic text-ink">{profile.dreamRole}</p>
        </ReviewBlock>
      )}

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card bg-gradient-to-br from-sky/20 to-honey/10 p-4 text-center"
      >
        <p className="font-display text-lg text-ink">Ready for your career roadmap? 🗺️</p>
      </motion.div>
    </div>
  )
}

function ReviewBlock({ title, children, onEdit }) {
  return (
    <div className="rounded-card bg-surface p-4 shadow-warm-sm">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{title}</p>
        <motion.button whileTap={{ scale: 0.94 }} onClick={onEdit} className="flex items-center gap-1 text-xs font-semibold text-cta">
          <Edit3 size={12} /> Edit
        </motion.button>
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  )
}
