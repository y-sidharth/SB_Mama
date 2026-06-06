import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Chip } from '../../components/ui'
import { RECOVERY_STRATEGIES } from '../breakFreeData'
import { suggestStrategies } from '../breakFreeSuggestions'

export default function StepStrategies({ profile, toggleStrategy }) {
  const addictionIds = profile.addictions.map((a) => a.type)
  const maxSeverity = profile.addictions.some((a) => a.severity === 'severe')
    ? 'severe'
    : profile.addictions.some((a) => a.severity === 'moderate')
      ? 'moderate'
      : 'mild'

  const recommended = suggestStrategies(addictionIds, maxSeverity)
  const recommendedIds = new Set(recommended.map((s) => s.id))
  const selected = profile.selectedStrategies || []

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-card bg-gradient-to-br from-honey/20 to-surface p-4 shadow-warm-sm"
      >
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Sparkles size={16} className="text-honey" />
          Mama picked these based on your habits — select the ones that feel right for you.
        </p>
      </motion.div>

      {recommended.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cta">Recommended for you</p>
          <div className="space-y-2">
            {recommended.map((s) => (
              <StrategyCard
                key={s.id}
                strategy={s}
                active={selected.includes(s.id)}
                onToggle={() => toggleStrategy(s.id)}
                highlight
              />
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-soft">All strategies</p>
        <div className="space-y-2">
          {RECOVERY_STRATEGIES.filter((s) => !recommendedIds.has(s.id)).map((s) => (
            <StrategyCard
              key={s.id}
              strategy={s}
              active={selected.includes(s.id)}
              onToggle={() => toggleStrategy(s.id)}
            />
          ))}
        </div>
      </div>

      {selected.length > 0 && (
        <p className="text-center text-sm text-sage">
          {selected.length} strateg{selected.length > 1 ? 'ies' : 'y'} chosen ✨
        </p>
      )}
    </div>
  )
}

function StrategyCard({ strategy, active, onToggle, highlight }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className={`w-full rounded-card p-4 text-left shadow-warm-sm transition-colors ${
        active
          ? 'border-2 border-sage bg-sage/10'
          : highlight
            ? 'border border-honey/30 bg-surface'
            : 'bg-surface'
      }`}
    >
      <p className="font-medium text-ink">
        {strategy.emoji} {strategy.label}
      </p>
      <p className="mt-1 text-sm text-ink-soft">{strategy.desc}</p>
    </motion.button>
  )
}

export function validateStrategies(profile) {
  if (!(profile.selectedStrategies || []).length) {
    return 'Pick at least one recovery strategy — you can always adjust later.'
  }
  return null
}
