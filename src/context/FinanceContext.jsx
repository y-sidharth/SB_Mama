import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { EMPTY_PROFILE, loadProfile, saveProfile, createId, todayKey } from '../finance/financeStorage'
import { REHYDRATE_EVENT } from '../lib/demoSeed'
import { computeFinanceSnapshot } from '../finance/financeCalc'
import { buildSuggestions, investmentCopy } from '../finance/financeSuggestions'

const FinanceContext = createContext(null)

export function FinanceProvider({ children }) {
  const [profile, setProfileState] = useState(() => loadProfile())

  useEffect(() => {
    function rehydrate(e) {
      const next = e?.detail?.finance ?? loadProfile()
      setProfileState({ ...EMPTY_PROFILE, ...next })
    }
    window.addEventListener(REHYDRATE_EVENT, rehydrate)
    return () => window.removeEventListener(REHYDRATE_EVENT, rehydrate)
  }, [])

  const persist = useCallback((updater) => {
    setProfileState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveProfile(next)
      return next
    })
  }, [])

  const updateProfile = useCallback(
    (patch) => persist((prev) => ({ ...prev, ...patch })),
    [persist]
  )

  const setIntakeStep = useCallback(
    (step) => persist((prev) => ({ ...prev, intakeStep: step })),
    [persist]
  )

  const completeIntake = useCallback(
    () => persist((prev) => ({ ...prev, intakeComplete: true, intakeStep: 5 })),
    [persist]
  )

  const reopenIntake = useCallback(
    () => persist((prev) => ({ ...prev, intakeComplete: false, intakeStep: 0 })),
    [persist]
  )

  const resetProfile = useCallback(() => persist({ ...EMPTY_PROFILE }), [persist])

  const logExpenseCheckIn = useCallback(
    ({ mood, note, spent }) => {
      const today = todayKey()
      persist((prev) => {
        const checkIns = [...(prev.expenseCheckIns || [])]
        const idx = checkIns.findIndex((c) => c.date === today)
        const entry = {
          id: idx >= 0 ? checkIns[idx].id : createId(),
          date: today,
          mood,
          note: note?.trim() || '',
          spent: Number(spent) || 0,
        }
        if (idx >= 0) checkIns[idx] = entry
        else checkIns.unshift(entry)
        return { ...prev, expenseCheckIns: checkIns.slice(0, 14) }
      })
    },
    [persist]
  )

  const snapshot = useMemo(() => computeFinanceSnapshot(profile), [profile])
  const suggestions = useMemo(() => buildSuggestions(profile, snapshot), [profile, snapshot])
  const investments = useMemo(() => investmentCopy(snapshot), [snapshot])

  const value = useMemo(
    () => ({
      profile,
      snapshot,
      suggestions,
      investments,
      updateProfile,
      setIntakeStep,
      completeIntake,
      reopenIntake,
      resetProfile,
      logExpenseCheckIn,
    }),
    [profile, snapshot, suggestions, investments, updateProfile, setIntakeStep, completeIntake, reopenIntake, resetProfile, logExpenseCheckIn]
  )

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const ctx = useContext(FinanceContext)
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider')
  return ctx
}
