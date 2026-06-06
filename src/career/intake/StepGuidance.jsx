import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { GUIDANCE_TYPES } from '../careerData'

export default function StepGuidance({ profile, toggleGuidance }) {
  const selected = profile.guidanceTypes || []

  return (
    <div className="space-y-4">
      <motion.div className="rounded-card bg-gradient-to-br from-honey/20 to-surface p-4 shadow-warm-sm">
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Sparkles size={16} className="text-honey" />
          What type of guidance do you want most right now?
        </p>
      </motion.div>

      <div className="space-y-2">
        {GUIDANCE_TYPES.map((g) => (
          <motion.button
            key={g.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleGuidance(g.id)}
            className={`w-full rounded-card p-4 text-left shadow-warm-sm ${
              selected.includes(g.id) ? 'border-2 border-sky bg-sky/10' : 'bg-surface'
            }`}
          >
            <p className="font-medium text-ink">{g.emoji} {g.label}</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export function validateGuidance(profile) {
  if (!(profile.guidanceTypes || []).length) return 'Select at least one guidance type.'
  return null
}
