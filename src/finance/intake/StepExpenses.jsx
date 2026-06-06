import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Home, CalendarHeart } from 'lucide-react'
import MoneyInput, { TextInput } from '../components/MoneyInput'
import { clampMoney, createId, formatINR } from '../financeStorage'

const EMPTY_EXP = { name: '', amount: '', date: '' }
const EMPTY_PLAN = { name: '', amount: '', date: '' }

export default function StepExpenses({ profile, updateProfile }) {
  const [expForm, setExpForm] = useState(EMPTY_EXP)
  const [planForm, setPlanForm] = useState(EMPTY_PLAN)
  const [showExp, setShowExp] = useState(false)
  const [showPlan, setShowPlan] = useState(false)

  function addExpense() {
    if (!expForm.name.trim() || !expForm.amount) return
    updateProfile({
      fixedExpenses: [
        ...profile.fixedExpenses,
        {
          id: createId(),
          name: expForm.name.trim(),
          amount: clampMoney(expForm.amount),
          date: expForm.date || '',
        },
      ],
    })
    setExpForm(EMPTY_EXP)
    setShowExp(false)
  }

  function addPlanned() {
    if (!planForm.name.trim() || !planForm.amount || !planForm.date) return
    updateProfile({
      plannedSpends: [
        ...profile.plannedSpends,
        {
          id: createId(),
          name: planForm.name.trim(),
          amount: clampMoney(planForm.amount),
          date: planForm.date,
        },
      ],
    })
    setPlanForm(EMPTY_PLAN)
    setShowPlan(false)
  }

  return (
    <div className="space-y-6">
      <Section title="Recurring expenses" icon={Home}>
        <ItemList
          items={profile.fixedExpenses}
          onRemove={(id) =>
            updateProfile({ fixedExpenses: profile.fixedExpenses.filter((e) => e.id !== id) })
          }
        />

        {showExp ? (
          <FormCard>
            <TextInput
              id="exp-name"
              label="Name"
              value={expForm.name}
              onChange={(v) => setExpForm((f) => ({ ...f, name: v }))}
              placeholder="Rent, food, Netflix…"
            />
            <MoneyInput
              id="exp-amt"
              label="Monthly amount"
              value={expForm.amount}
              onChange={(v) => setExpForm((f) => ({ ...f, amount: v }))}
            />
            <FormActions onCancel={() => setShowExp(false)} onSave={addExpense} saveLabel="Add expense" />
          </FormCard>
        ) : (
          <AddButton label="Add recurring expense" onClick={() => setShowExp(true)} />
        )}
      </Section>

      <Section title="Planned future spends" icon={CalendarHeart}>
        <ItemList
          items={profile.plannedSpends}
          onRemove={(id) =>
            updateProfile({ plannedSpends: profile.plannedSpends.filter((e) => e.id !== id) })
          }
          showDate
        />

        {showPlan ? (
          <FormCard>
            <TextInput
              id="plan-name"
              label="What are you saving for?"
              value={planForm.name}
              onChange={(v) => setPlanForm((f) => ({ ...f, name: v }))}
              placeholder="Trip in March"
            />
            <MoneyInput
              id="plan-amt"
              label="Amount needed"
              value={planForm.amount}
              onChange={(v) => setPlanForm((f) => ({ ...f, amount: v }))}
            />
            <TextInput
              id="plan-date"
              label="When?"
              type="date"
              value={planForm.date}
              onChange={(v) => setPlanForm((f) => ({ ...f, date: v }))}
            />
            <FormActions onCancel={() => setShowPlan(false)} onSave={addPlanned} saveLabel="Add plan" />
          </FormCard>
        ) : (
          <AddButton label="Add planned spend" onClick={() => setShowPlan(true)} />
        )}
      </Section>
    </div>
  )
}

function Section({ title, icon: Icon, children }) {
  return (
    <div>
      <p className="mb-3 flex items-center gap-2 font-display text-lg text-ink">
        <Icon size={18} className="text-ink-soft" /> {title}
      </p>
      {children}
    </div>
  )
}

function ItemList({ items, onRemove, showDate }) {
  return (
    <AnimatePresence>
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          layout
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mb-2 flex items-center justify-between rounded-card bg-surface px-4 py-3 shadow-warm-sm"
        >
          <div>
            <p className="font-medium text-ink">{item.name}</p>
            <p className="text-sm text-ink-soft">
              {formatINR(item.amount)}
              {showDate && item.date ? ` · ${item.date}` : ''}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Remove ${item.name}`}
            onClick={() => onRemove(item.id)}
            className="grid h-10 w-10 place-items-center rounded-full text-cta/70 hover:bg-cta/10"
          >
            <Trash2 size={16} />
          </button>
        </motion.div>
      ))}
    </AnimatePresence>
  )
}

function AddButton({ label, onClick }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      type="button"
      onClick={onClick}
      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-card border border-dashed border-sky/40 text-sm font-semibold text-sky"
    >
      <Plus size={16} /> {label}
    </motion.button>
  )
}

function FormCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-3 space-y-3 rounded-card border border-sky/20 bg-surface p-4 shadow-warm-sm"
    >
      {children}
    </motion.div>
  )
}

function FormActions({ onCancel, onSave, saveLabel }) {
  return (
    <div className="flex gap-2 pt-1">
      <button type="button" onClick={onCancel} className="min-h-[44px] flex-1 rounded-full bg-bg-glow text-sm font-semibold text-ink-soft">
        Cancel
      </button>
      <button type="button" onClick={onSave} className="min-h-[44px] flex-1 rounded-full bg-cta text-sm font-semibold text-white">
        {saveLabel}
      </button>
    </div>
  )
}

export function validateExpenses() {
  return null
}
