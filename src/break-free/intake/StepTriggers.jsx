import { motion } from 'framer-motion'
import { Chip } from '../../components/ui'
import { TRIGGER_OPTIONS, SEVERITY_OPTIONS, getAddictionMeta } from '../breakFreeData'

export default function StepTriggers({ profile, updateAddiction }) {
  return (
    <div className="space-y-6">
      {profile.addictions.map((a, i) => {
        const meta = a.customLabel
          ? { ...getAddictionMeta(a.type), label: a.customLabel }
          : getAddictionMeta(a.type)

        return (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-card bg-surface p-4 shadow-warm-sm"
          >
            <p className="font-display text-lg text-ink">
              {meta.emoji} {meta.label}
            </p>

            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-ink-soft">
              How strong is this habit?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SEVERITY_OPTIONS.map((s) => (
                <Chip
                  key={s.id}
                  active={a.severity === s.id}
                  tint="#F2B85C55"
                  onClick={() => updateAddiction(a.id, { severity: s.id })}
                  className="text-left"
                >
                  <span className="block font-semibold">{s.label}</span>
                  <span className="block text-[11px] font-normal opacity-80">{s.desc}</span>
                </Chip>
              ))}
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-soft">
              What triggers it? (pick any)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TRIGGER_OPTIONS.map((t) => {
                const active = (a.triggers || []).includes(t)
                return (
                  <Chip
                    key={t}
                    active={active}
                    tint="#9DB89A55"
                    onClick={() => {
                      const triggers = a.triggers || []
                      updateAddiction(a.id, {
                        triggers: active ? triggers.filter((x) => x !== t) : [...triggers, t],
                      })
                    }}
                  >
                    {t}
                  </Chip>
                )
              })}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
