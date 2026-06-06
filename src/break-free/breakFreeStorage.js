export const STORAGE_KEY = 'sbm-break-free-v1'

export const EMPTY_PROFILE = {
  intakeComplete: false,
  intakeStep: 0,
  addictions: [],
  selectedStrategies: [],
  dailyGoal: 'reduce',
  motivation: '',
  startDate: null,
  dailyLogs: {},
  totalPoints: 0,
  badges: [],
  completedChallenges: [],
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

export function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  } catch {
    return iso
  }
}

export function daysBetween(fromIso, toIso) {
  const a = new Date(fromIso)
  const b = new Date(toIso)
  a.setHours(0, 0, 0, 0)
  b.setHours(0, 0, 0, 0)
  return Math.max(0, Math.round((b - a) / 86400000))
}
