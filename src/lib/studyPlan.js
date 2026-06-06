import { SUBJECTS, LANGUAGES } from '../data/content'

const SUBJECT_ALIASES = {
  maths: 'Maths',
  math: 'Maths',
  mathematics: 'Maths',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  coding: 'Coding',
  code: 'Coding',
  programming: 'Coding',
  history: 'History',
  economics: 'Economics',
  english: 'English',
}

const LANG_ALIASES = {
  english: 'en',
  hindi: 'hi',
  hind: 'hi',
  'हिंदी': 'hi',
  spanish: 'es',
  espanol: 'es',
  español: 'es',
  arabic: 'ar',
  'العربية': 'ar',
}

/** Parse free-text study tweaks into a partial plan patch (offline fallback). */
export function parseStudyPlanUpdate(text, currentPlan = {}) {
  if (!text) return null
  const t = text.toLowerCase()
  const patch = {}

  const minMatch = t.match(/(\d+)\s*[- ]?\s*min(?:ute)?s?/)
  if (minMatch) {
    const m = Number(minMatch[1])
    if (m >= 5 && m <= 120) patch.minutes = m
  }

  const breakMatch = t.match(/break\s+(?:every\s+)?(\d+)\s*min/)
  if (breakMatch) {
    patch.breakEveryMinutes = Number(breakMatch[1])
  } else if (/no breaks?|without breaks?/.test(t)) {
    patch.breakEveryMinutes = null
  }

  for (const [alias, subject] of Object.entries(SUBJECT_ALIASES)) {
    if (new RegExp(`\\b${alias}\\b`, 'i').test(t)) {
      patch.subject = subject
      break
    }
  }

  for (const [alias, langId] of Object.entries(LANG_ALIASES)) {
    if (new RegExp(`\\b${alias}\\b`, 'i').test(t) || t.includes(alias)) {
      patch.language = langId
      break
    }
  }

  if (/switch to hindi|in hindi|hindi mein|hindi plan/.test(t)) patch.language = 'hi'
  if (/switch to english|in english/.test(t)) patch.language = 'en'
  if (/switch to spanish|in spanish|en español/.test(t)) patch.language = 'es'
  if (/switch to arabic|in arabic/.test(t)) patch.language = 'ar'

  if (Object.keys(patch).length === 0) return null

  const merged = { ...currentPlan, ...patch }
  return { patch, merged }
}

export function buildPlanConfirmation(patch, merged) {
  const parts = []
  if (patch.subject) parts.push(patch.subject)
  if (patch.minutes) parts.push(`${patch.minutes} min`)
  if (patch.language) {
    const label = LANGUAGES.find((l) => l.id === patch.language)?.label || patch.language
    parts.push(label)
  }
  if (patch.breakEveryMinutes) parts.push(`break every ${patch.breakEveryMinutes} min`)
  if (patch.breakEveryMinutes === null && merged.breakEveryMinutes === null) {
    /* no break mention */
  }

  if (!parts.length) return null
  return `Done, beta — updated your plan: ${parts.join(' · ')}. Tap Start when you're ready. ❤️`
}

export function normalizePlanUpdate(raw) {
  if (!raw || typeof raw !== 'object') return null
  const patch = {}
  if (raw.subject && SUBJECTS.includes(raw.subject)) patch.subject = raw.subject
  if (typeof raw.minutes === 'number') patch.minutes = raw.minutes
  if (raw.language && LANGUAGES.some((l) => l.id === raw.language)) patch.language = raw.language
  if (typeof raw.breakEveryMinutes === 'number' || raw.breakEveryMinutes === null) {
    patch.breakEveryMinutes = raw.breakEveryMinutes
  }
  return Object.keys(patch).length ? patch : null
}
