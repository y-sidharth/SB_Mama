export const STORAGE_KEY = 'sbm-career-profile-v1'

export const EMPTY_PROFILE = {
  intakeComplete: false,
  intakeStep: 0,
  education: '',
  field: '',
  customField: '',
  language: 'en',
  goals: [],
  guidanceTypes: [],
  dreamRole: '',
  weeklyGoal: '',
  completedMilestones: [],
  savedRoadmap: true,
}

export function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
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
