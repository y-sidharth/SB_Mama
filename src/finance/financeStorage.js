export const STORAGE_KEY = 'sbm-finance-profile-v1'

export const EMPTY_PROFILE = {
  intakeComplete: false,
  intakeStep: 0,
  income: { monthly: 0, sideIncome: 0 },
  debts: [],
  fixedExpenses: [],
  plannedSpends: [],
  savings: { monthlyTarget: 0 },
  savingsGoals: [],
  expenseCheckIns: [],
}

export function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY_PROFILE }
    return { ...EMPTY_PROFILE, ...JSON.parse(raw) }
  } catch {
    return { ...EMPTY_PROFILE }
  }
}

export function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export function clampMoney(n) {
  const v = Number(n)
  if (!Number.isFinite(v) || v < 0) return 0
  return Math.round(v)
}

export function clampRate(n) {
  const v = Number(n)
  if (!Number.isFinite(v) || v < 0) return 0
  if (v > 100) return 100
  return Math.round(v * 10) / 10
}

export function formatINR(n) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`
}

export function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
  } catch {
    return iso
  }
}

export function monthsBetween(from, to) {
  const a = new Date(from)
  const b = new Date(to)
  return Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()))
}
