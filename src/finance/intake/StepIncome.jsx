import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import MoneyInput from '../components/MoneyInput'
import { clampMoney } from '../financeStorage'

export default function StepIncome({ profile, updateProfile }) {
  const { monthly, sideIncome } = profile.income
  const total = clampMoney(monthly) + clampMoney(sideIncome)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-card bg-gradient-to-br from-honey/20 to-surface p-4 shadow-warm-sm"
      >
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Sparkles size={16} className="text-honey" />
          No judgment here, love — just honest numbers so Mama can help.
        </p>
      </motion.div>

      <MoneyInput
        id="monthly-income"
        label="Total monthly income"
        value={monthly || ''}
        onChange={(v) =>
          updateProfile({ income: { ...profile.income, monthly: clampMoney(v) } })
        }
        hint="Salary, stipend, or regular earnings after tax"
      />

      <MoneyInput
        id="side-income"
        label="Extra / side income (optional)"
        value={sideIncome || ''}
        onChange={(v) =>
          updateProfile({ income: { ...profile.income, sideIncome: clampMoney(v) } })
        }
        hint="Freelance, tutoring, family support — anything extra"
      />

      {total > 0 && (
        <motion.div
          layout
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-card border border-sage/30 bg-sage/10 p-4 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Combined monthly
          </p>
          <p className="mt-1 font-display text-3xl text-ink">₹{total.toLocaleString('en-IN')}</p>
        </motion.div>
      )}
    </div>
  )
}

export function validateIncome(profile) {
  if (clampMoney(profile.income.monthly) <= 0) {
    return 'Tell Mama your main monthly income — even a rough number helps.'
  }
  return null
}
