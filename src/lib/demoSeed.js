import { STORAGE_KEY as CAREER_KEY, EMPTY_PROFILE as EMPTY_CAREER, saveProfile as saveCareer, loadProfile as loadCareer } from '../career/careerStorage'
import { STORAGE_KEY as FINANCE_KEY, EMPTY_PROFILE as EMPTY_FINANCE, saveProfile as saveFinance, loadProfile as loadFinance } from '../finance/financeStorage'
import { STORAGE_KEY as BREAKFREE_KEY, EMPTY_PROFILE as EMPTY_BREAKFREE, saveProfile as saveBreakFree, loadProfile as loadBreakFree, todayKey } from '../break-free/breakFreeStorage'

const DEMO_FLAG = 'sbm-demo-seeded-v1'
export const REHYDRATE_EVENT = 'sbm-rehydrate'

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export function isDemoSeeded() {
  return localStorage.getItem(DEMO_FLAG) === 'true'
}

export function isGuestUser(user) {
  if (!user) return false
  return user.provider === 'demo' || user.id === 'demo-user' || user.email === 'demo@stressbustermama.app'
}

function writeCareerDemo() {
  saveCareer({
    ...EMPTY_CAREER,
    intakeComplete: true,
    intakeStep: 4,
    education: 'btech',
    field: 'cs_it',
    language: 'en',
    goals: ['high_pay', 'skills'],
    guidanceTypes: ['skill_roadmap', 'job_prep'],
    dreamRole: 'Software Engineer',
    weeklyGoal: 'Complete 2 DSA problems daily',
    completedMilestones: ['m1', 'm2'],
    savedRoadmap: true,
  })
}

function writeFinanceDemo() {
  saveFinance({
    ...EMPTY_FINANCE,
    intakeComplete: true,
    intakeStep: 5,
    income: { monthly: 45000, sideIncome: 5000 },
    debts: [
      { id: 'd1', name: 'Education loan', balance: 180000, emi: 4500, interestRate: 9.5 },
    ],
    fixedExpenses: [
      { id: 'e1', name: 'Rent', amount: 12000 },
      { id: 'e2', name: 'Food & groceries', amount: 6000 },
      { id: 'e3', name: 'Transport', amount: 2000 },
    ],
    plannedSpends: [{ id: 'p1', name: 'Phone upgrade', amount: 15000, month: '2026-08' }],
    savings: { monthlyTarget: 8000 },
    savingsGoals: [
      {
        id: 'demo-goal-1',
        name: 'Emergency fund',
        targetAmount: 50000,
        currentAmount: 12000,
        targetDate: '2026-12-01',
      },
    ],
    expenseCheckIns: [
      { id: 'c1', date: daysAgo(2), mood: 'okay', note: 'Stayed under dining budget', spent: 320 },
      { id: 'c2', date: daysAgo(0), mood: 'good', note: 'Packed lunch twice', spent: 180 },
    ],
  })
}

function writeBreakFreeDemo() {
  const today = todayKey()
  const yesterday = daysAgo(1)
  const twoDaysAgo = daysAgo(2)
  saveBreakFree({
    ...EMPTY_BREAKFREE,
    intakeComplete: true,
    intakeStep: 4,
    addictions: [{ id: 'a1', type: 'social_media', severity: 'moderate', triggers: ['boredom'], customLabel: '' }],
    selectedStrategies: ['urge_surfing', 'environment'],
    dailyGoal: 'reduce',
    motivation: 'More focus for studies and sleep',
    startDate: twoDaysAgo,
    totalPoints: 28,
    badges: ['day1'],
    dailyLogs: {
      [twoDaysAgo]: { mood: 3, resisted: true, notes: 'Skipped late-night scroll', cravings: 1, loggedAt: new Date().toISOString() },
      [yesterday]: { mood: 4, resisted: true, notes: 'Used timer app', cravings: 0, loggedAt: new Date().toISOString() },
      [today]: { mood: 4, resisted: true, notes: 'Morning walk instead of phone', cravings: 1, loggedAt: new Date().toISOString() },
    },
    completedChallenges: [{ id: 'sleep_early', date: yesterday, completed: true }],
  })
}

export function seedDemoState({ force = false } = {}) {
  if (!force && isDemoSeeded()) return false

  writeCareerDemo()
  writeFinanceDemo()
  writeBreakFreeDemo()
  localStorage.setItem(DEMO_FLAG, 'true')
  return true
}

export function resetDemoState() {
  localStorage.removeItem(DEMO_FLAG)
  localStorage.removeItem(CAREER_KEY)
  localStorage.removeItem(FINANCE_KEY)
  localStorage.removeItem(BREAKFREE_KEY)
}

/** Wipe module data and write fresh demo profiles. */
export function resetAndReseedDemo() {
  resetDemoState()
  seedDemoState({ force: true })
  return {
    career: loadCareer(),
    finance: loadFinance(),
    breakFree: loadBreakFree(),
    version: Date.now(),
  }
}

export function dispatchRehydrate(detail) {
  window.dispatchEvent(new CustomEvent(REHYDRATE_EVENT, { detail }))
}
