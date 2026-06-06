import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { SUBJECTS, LANGUAGES } from '../data/content'

const DEFAULT_PLAN = {
  subject: 'Coding',
  minutes: 25,
  language: 'en',
  breakEveryMinutes: null,
}

const StudyContext = createContext(null)

export function StudyProvider({ children }) {
  const [plan, setPlan] = useState(DEFAULT_PLAN)

  const applyPlanUpdate = useCallback((patch = {}) => {
    if (!patch || typeof patch !== 'object') return
    setPlan((prev) => ({
      ...prev,
      ...(patch.subject && SUBJECTS.includes(patch.subject) ? { subject: patch.subject } : {}),
      ...(typeof patch.minutes === 'number' && patch.minutes >= 5 && patch.minutes <= 120
        ? { minutes: patch.minutes }
        : {}),
      ...(patch.language && LANGUAGES.some((l) => l.id === patch.language)
        ? { language: patch.language }
        : {}),
      ...(typeof patch.breakEveryMinutes === 'number' && patch.breakEveryMinutes >= 5
        ? { breakEveryMinutes: patch.breakEveryMinutes }
        : patch.breakEveryMinutes === null
          ? { breakEveryMinutes: null }
          : {}),
    }))
  }, [])

  const setSubject = useCallback((subject) => {
    if (SUBJECTS.includes(subject)) setPlan((p) => ({ ...p, subject }))
  }, [])

  const setLanguage = useCallback((language) => {
    if (LANGUAGES.some((l) => l.id === language)) setPlan((p) => ({ ...p, language }))
  }, [])

  const resetPlan = useCallback(() => setPlan(DEFAULT_PLAN), [])

  const value = useMemo(
    () => ({ plan, applyPlanUpdate, setSubject, setLanguage, resetPlan }),
    [plan, applyPlanUpdate, setSubject, setLanguage, resetPlan]
  )

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
}

export function useStudy() {
  const ctx = useContext(StudyContext)
  if (!ctx) throw new Error('useStudy must be used within StudyProvider')
  return ctx
}

export function languageLabel(id) {
  return LANGUAGES.find((l) => l.id === id)?.label || id
}
