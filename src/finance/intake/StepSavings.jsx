import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Target } from 'lucide-react'
import MoneyInput, { TextInput } from '../components/MoneyInput'
import { clampMoney, createId, formatINR, formatDate } from '../financeStorage'

const EMPTY_GOAL = { name: '', targetAmount: '', targetDate: '', currentSaved: '' }

export default function StepSavings({ profile, updateProfile }) {
  const [form, setForm] = useState(EMPTY_GOAL)
  const [showForm, setShowForm] = useState(false)

  function addGoal() {
    if (!form.name.trim() || !form.targetAmount || !form.targetDate) return
    updateProfile({
      savingsGoals: [
        ...profile.savingsGoals,
        {
          id: createId(),
          name: form.name.trim(),
          targetAmount: clampMoney(form.targetAmount),
          targetDate: form.targetDate,
          currentSaved: clampMoney(form.currentSaved),
        },
      ],
    })
    setForm(EMPTY_GOAL)
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <MoneyInput
        id="monthly-save"
        label="How much do you want to save each month?"
        value={profile.savings.monthlyTarget || ''}
        onChange={(v) =>
          updateProfile({ savings: { monthlyTarget: clampMoney(v) } })
        }
        hint="Pay yourself first — even ₹500 counts"
      />

      <div>
        <p className="mb-3 flex items-center gap-2 font-display text-lg text-ink">
          <Target size={18} className="text-sage" /> Savings goals
        </p>

        <AnimatePresence>
          {profile.savingsGoals.map((g, i) => (
            <motion.div
              key={g.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="mb-2 flex items-center justify-between rounded-card bg-surface p-4 shadow-warm-sm"
            >
              <div>
                <p className="font-medium text-ink">{g.name}</p>
                <p className="text-sm text-ink-soft">
                  {formatINR(g.targetAmount)} by {formatDate(g.targetDate)}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove goal ${g.name}`}
                onClick={() =>
                  updateProfile({
                    savingsGoals: profile.savingsGoals.filter((x) => x.id !== g.id),
                  })
                }
                className="grid h-10 w-10 place-items-center rounded-full text-cta/70 hover:bg-cta/10"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {showForm ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 space-y-3 rounded-card border border-sage/30 bg-surface p-4 shadow-warm-sm"
          >
            <TextInput
              id="goal-name"
              label="Goal name"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
              placeholder="Emergency fund"
            />
            <MoneyInput
              id="goal-target"
              label="Target amount"
              value={form.targetAmount}
              onChange={(v) => setForm((f) => ({ ...f, targetAmount: v }))}
            />
            <MoneyInput
              id="goal-saved"
              label="Already saved (optional)"
              value={form.currentSaved}
              onChange={(v) => setForm((f) => ({ ...f, currentSaved: v }))}
            />
            <TextInput
              id="goal-date"
              label="Target date"
              type="date"
              value={form.targetDate}
              onChange={(v) => setForm((f) => ({ ...f, targetDate: v }))}
            />
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowForm(false)} className="min-h-[44px] flex-1 rounded-full bg-bg-glow text-sm font-semibold text-ink-soft">
                Cancel
              </button>
              <button type="button" onClick={addGoal} className="min-h-[44px] flex-1 rounded-full bg-sage text-sm font-semibold text-ink">
                Add goal
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-card border border-dashed border-sage/40 font-semibold text-sage"
          >
            <Plus size={16} /> Add a savings goal
          </motion.button>
        )}
      </div>
    </div>
  )
}

export function validateSavings(profile) {
  if (clampMoney(profile.savings.monthlyTarget) <= 0) {
    return 'Even a small monthly savings amount helps Mama plan — try ₹500 or more.'
  }
  return null
}
