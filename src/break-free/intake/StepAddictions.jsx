import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Plus } from 'lucide-react'
import { Chip } from '../../components/ui'
import { ADDICTION_TYPES } from '../breakFreeData'
import { createId } from '../breakFreeStorage'

export default function StepAddictions({ profile, toggleAddiction, updateProfile }) {
  const [custom, setCustom] = useState('')
  const selected = profile.addictions.map((a) => a.type)

  function addCustom() {
    const label = custom.trim()
    if (!label) return
    updateProfile({
      addictions: [
        ...profile.addictions,
        {
          id: createId(),
          type: `custom_${createId()}`,
          severity: 'moderate',
          triggers: [],
          customLabel: label,
        },
      ],
    })
    setCustom('')
  }

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-card bg-gradient-to-br from-sage/20 to-surface p-4 shadow-warm-sm"
      >
        <p className="flex items-center gap-2 text-sm leading-relaxed text-ink-soft">
          <Heart size={16} className="shrink-0 text-sage" />
          No judgment, beta — just honesty so Mama can guide you with love. Select all that apply.
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-2">
        {ADDICTION_TYPES.map((a) => (
          <Chip
            key={a.id}
            active={selected.includes(a.id)}
            tint={`${a.color}55`}
            onClick={() => toggleAddiction(a.id)}
          >
            {a.emoji} {a.label}
          </Chip>
        ))}
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-ink">Something else?</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustom()}
            placeholder="Type your habit..."
            className="min-h-[48px] flex-1 rounded-full border border-ink/10 bg-surface px-4 text-[15px] text-ink shadow-warm-sm outline-none focus:border-sage/50"
          />
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={addCustom}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage text-white shadow-warm-sm"
            aria-label="Add custom habit"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </div>

      {profile.addictions.filter((a) => a.customLabel).map((a) => (
        <motion.div
          key={a.id}
          layout
          className="rounded-card bg-surface p-3 text-sm text-ink shadow-warm-sm"
        >
          ✏️ Custom: <strong>{a.customLabel}</strong>
        </motion.div>
      ))}

      {selected.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-sage"
        >
          {selected.length} habit{selected.length > 1 ? 's' : ''} selected — you're taking the first step ❤️
        </motion.p>
      )}
    </div>
  )
}

export function validateAddictions(profile) {
  if (!profile.addictions?.length) return 'Please select at least one habit you want to work on.'
  return null
}
