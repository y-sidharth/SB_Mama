import { motion } from 'framer-motion'

export default function StepDreams({ profile, updateProfile }) {
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="dreamRole" className="mb-2 block text-sm font-medium text-ink">
          Dream role or company (optional)
        </label>
        <input
          id="dreamRole"
          type="text"
          value={profile.dreamRole || ''}
          onChange={(e) => updateProfile({ dreamRole: e.target.value })}
          placeholder="e.g. Software Engineer at Google, IAS officer..."
          className="min-h-[48px] w-full rounded-full border border-ink/10 bg-surface px-4 text-[15px] shadow-warm-sm outline-none focus:border-sky/50"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-card bg-gradient-to-br from-cta/10 to-surface p-4"
      >
        <p className="font-display text-lg text-ink">Almost there, beta! 🌟</p>
        <p className="mt-2 text-sm text-ink-soft">
          Next, Mama will build your personalized career roadmap with milestones, videos, courses, and weekly goals.
        </p>
      </motion.div>
    </div>
  )
}
