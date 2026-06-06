import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Chip } from '../../components/ui'
import { EDUCATION_LEVELS, FIELD_OPTIONS, LANGUAGE_OPTIONS } from '../careerData'

export default function StepEducation({ profile, updateProfile }) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-card bg-gradient-to-br from-sky/20 to-surface p-4 shadow-warm-sm"
      >
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Heart size={16} className="text-sky" />
          Tell Mama your current stage — every path starts exactly where you are.
        </p>
      </motion.div>

      <div>
        <p className="mb-2 text-sm font-medium text-ink">Current education / stage</p>
        <div className="flex flex-wrap gap-2">
          {EDUCATION_LEVELS.map((e) => (
            <Chip
              key={e.id}
              active={profile.education === e.id}
              tint="#A8C4D455"
              onClick={() => updateProfile({ education: e.id })}
            >
              {e.emoji} {e.label}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-ink">Field of interest / stream</p>
        <div className="flex flex-wrap gap-2">
          {FIELD_OPTIONS.map((f) => (
            <Chip
              key={f.id}
              active={profile.field === f.id}
              tint="#F2B85C55"
              onClick={() => updateProfile({ field: f.id, customField: '' })}
            >
              {f.emoji} {f.label}
            </Chip>
          ))}
        </div>
        <input
          type="text"
          value={profile.customField || ''}
          onChange={(e) => updateProfile({ customField: e.target.value, field: '' })}
          placeholder="Or type your own field..."
          className="mt-3 min-h-[48px] w-full rounded-full border border-ink/10 bg-surface px-4 text-[15px] shadow-warm-sm outline-none focus:border-sky/50"
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-ink">Preferred language for guidance</p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGE_OPTIONS.map((l) => (
            <Chip
              key={l.id}
              active={profile.language === l.id}
              tint="#9DB89A55"
              onClick={() => updateProfile({ language: l.id })}
            >
              {l.label}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  )
}

export function validateEducation(profile) {
  if (!profile.education) return 'Please select your current education stage.'
  if (!profile.field && !profile.customField?.trim()) return 'Pick or type your field of interest.'
  return null
}
