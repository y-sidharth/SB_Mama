import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, CreditCard } from 'lucide-react'
import MoneyInput, { TextInput, RateInput } from '../components/MoneyInput'
import { clampMoney, clampRate, createId, formatINR, formatDate } from '../financeStorage'

const EMPTY = { name: '', totalOwed: '', monthlyEmi: '', interestRate: '', dueDate: '' }

export default function StepDebts({ profile, updateProfile }) {
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(profile.debts.length === 0)

  function saveDebt() {
    if (!form.name.trim()) return
    const debt = {
      id: editId || createId(),
      name: form.name.trim(),
      totalOwed: clampMoney(form.totalOwed),
      monthlyEmi: clampMoney(form.monthlyEmi),
      interestRate: clampRate(form.interestRate),
      dueDate: form.dueDate || '',
    }
    const debts = editId
      ? profile.debts.map((d) => (d.id === editId ? debt : d))
      : [...profile.debts, debt]
    updateProfile({ debts })
    setForm(EMPTY)
    setEditId(null)
    setShowForm(false)
  }

  function startEdit(d) {
    setEditId(d.id)
    setForm({
      name: d.name,
      totalOwed: d.totalOwed,
      monthlyEmi: d.monthlyEmi,
      interestRate: d.interestRate,
      dueDate: d.dueDate,
    })
    setShowForm(true)
  }

  function remove(id) {
    updateProfile({ debts: profile.debts.filter((d) => d.id !== id) })
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {profile.debts.map((d, i) => (
          <motion.div
            key={d.id}
            layout
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: i * 0.04 }}
            className="rounded-card bg-surface p-4 shadow-warm-sm"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cta/10 text-cta">
                <CreditCard size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg text-ink">{d.name}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {formatINR(d.totalOwed)} owed · {formatINR(d.monthlyEmi)}/mo · {d.interestRate}%
                </p>
                {d.dueDate && (
                  <p className="text-xs text-ink-soft">Target: {formatDate(d.dueDate)}</p>
                )}
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label={`Edit ${d.name}`}
                  onClick={() => startEdit(d)}
                  className="grid h-10 w-10 place-items-center rounded-full text-ink-soft hover:bg-bg-glow"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${d.name}`}
                  onClick={() => remove(d.id)}
                  className="grid h-10 w-10 place-items-center rounded-full text-cta/80 hover:bg-cta/10"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {showForm ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 rounded-card border border-sky/30 bg-surface p-4 shadow-warm"
        >
          <TextInput
            id="debt-name"
            label="Debt name"
            value={form.name}
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            placeholder="Education loan"
          />
          <MoneyInput
            id="debt-total"
            label="Total amount owed"
            value={form.totalOwed}
            onChange={(v) => setForm((f) => ({ ...f, totalOwed: v }))}
          />
          <MoneyInput
            id="debt-emi"
            label="Monthly EMI / payment"
            value={form.monthlyEmi}
            onChange={(v) => setForm((f) => ({ ...f, monthlyEmi: v }))}
          />
          <RateInput
            id="debt-rate"
            label="Interest rate"
            value={form.interestRate}
            onChange={(v) => setForm((f) => ({ ...f, interestRate: v }))}
            hint="Annual interest % — helps Mama prioritize payoff"
          />
          <TextInput
            id="debt-due"
            label="Payoff target date (optional)"
            type="date"
            value={form.dueDate}
            onChange={(v) => setForm((f) => ({ ...f, dueDate: v }))}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditId(null)
                setForm(EMPTY)
              }}
              className="min-h-[44px] flex-1 rounded-full bg-bg-glow text-sm font-semibold text-ink-soft"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveDebt}
              className="min-h-[44px] flex-1 rounded-full bg-cta text-sm font-semibold text-white shadow-warm-sm"
            >
              {editId ? 'Update debt' : 'Save debt'}
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setShowForm(true)}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-card border-2 border-dashed border-cta/35 bg-cta/[0.04] font-semibold text-cta"
        >
          <Plus size={18} /> Add a debt
        </motion.button>
      )}

      {profile.debts.length === 0 && !showForm && (
        <p className="text-center text-sm text-ink-soft">No debts? That's wonderful — skip ahead, love.</p>
      )}
    </div>
  )
}
