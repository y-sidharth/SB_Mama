import { motion } from 'framer-motion'
import { GOAL_OPTIONS } from '../breakFreeData'

export default function StepGoals({ profile, updateProfile }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-medium text-ink">What's your goal?</p>
        <div className="space-y-2">
          {GOAL_OPTIONS.map((g) => (
            <motion.button
              key={g.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => updateProfile({ dailyGoal: g.id })}
              className={`w-full rounded-card p-4 text-left shadow-warm-sm ${
                profile.dailyGoal === g.id
                  ? 'border-2 border-cta bg-cta/10'
                  : 'bg-surface'
              }`}
            >
              <p className="font-display text-lg text-ink">
                {g.emoji} {g.label}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{g.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="motivation" className="mb-2 block text-sm font-medium text-ink">
          Why do you want to change? (optional but powerful)
        </label>
        <textarea
          id="motivation"
          value={profile.motivation || ''}
          onChange={(e) => updateProfile({ motivation: e.target.value })}
          rows={4}
          placeholder="For my health, my family, to feel free again..."
          className="w-full rounded-card border border-ink/10 bg-surface p-4 text-[15px] leading-relaxed text-ink shadow-warm-sm outline-none focus:border-sage/50"
        />
      </div>
    </div>
  )
}
