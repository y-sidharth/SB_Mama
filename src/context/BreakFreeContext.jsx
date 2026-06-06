import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { EMPTY_PROFILE, loadProfile, saveProfile, todayKey, createId } from '../break-free/breakFreeStorage'
import { REHYDRATE_EVENT } from '../lib/demoSeed'
import { computeSnapshot } from '../break-free/breakFreeCalc'
import { buildRecoveryPlan } from '../break-free/breakFreeSuggestions'
import { getTodayChallenge } from '../break-free/breakFreeData'

const BreakFreeContext = createContext(null)

export function BreakFreeProvider({ children }) {
  const [profile, setProfileState] = useState(() => loadProfile())

  useEffect(() => {
    function rehydrate(e) {
      const next = e?.detail?.breakFree ?? loadProfile()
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
    () =>
      persist((prev) => ({
        ...prev,
        intakeComplete: true,
        intakeStep: 4,
        startDate: prev.startDate || todayKey(),
      })),
    [persist]
  )

  const reopenIntake = useCallback(
    () => persist((prev) => ({ ...prev, intakeComplete: false, intakeStep: 0 })),
    [persist]
  )

  const resetProfile = useCallback(() => persist({ ...EMPTY_PROFILE }), [persist])

  const logDailyCheckIn = useCallback(
    ({ mood, resisted, notes, cravings = 0 }) => {
      const today = todayKey()
      persist((prev) => {
        const dailyLogs = {
          ...prev.dailyLogs,
          [today]: { mood, resisted, notes, cravings, loggedAt: new Date().toISOString() },
        }
        let totalPoints = prev.totalPoints || 0
        const prevLog = prev.dailyLogs[today]
        if (resisted && !prevLog?.resisted) totalPoints += 5

        const snapshot = computeSnapshot({ ...prev, dailyLogs, totalPoints })
        const badges = [...new Set([...(prev.badges || []), ...snapshot.earnedBadges])]

        return { ...prev, dailyLogs, totalPoints, badges }
      })
    },
    [persist]
  )

  const completeChallenge = useCallback(() => {
    const today = todayKey()
    const challenge = getTodayChallenge(new Date(today))
    persist((prev) => {
      const already = (prev.completedChallenges || []).some(
        (c) => c.id === challenge.id && c.date === today
      )
      if (already) return prev

      const completedChallenges = [
        ...(prev.completedChallenges || []),
        { id: challenge.id, date: today, completed: true },
      ]
      const totalPoints = (prev.totalPoints || 0) + challenge.points
      const snapshot = computeSnapshot({ ...prev, completedChallenges, totalPoints })
      const badges = [...new Set([...(prev.badges || []), ...snapshot.earnedBadges])]

      return { ...prev, completedChallenges, totalPoints, badges }
    })
  }, [persist])

  const toggleAddiction = useCallback(
    (type) => {
      persist((prev) => {
        const exists = prev.addictions.find((a) => a.type === type)
        if (exists) {
          return { ...prev, addictions: prev.addictions.filter((a) => a.type !== type) }
        }
        return {
          ...prev,
          addictions: [
            ...prev.addictions,
            { id: createId(), type, severity: 'moderate', triggers: [], customLabel: '' },
          ],
        }
      })
    },
    [persist]
  )

  const updateAddiction = useCallback(
    (id, patch) => {
      persist((prev) => ({
        ...prev,
        addictions: prev.addictions.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      }))
    },
    [persist]
  )

  const toggleStrategy = useCallback(
    (strategyId) => {
      persist((prev) => {
        const selected = prev.selectedStrategies || []
        if (selected.includes(strategyId)) {
          return { ...prev, selectedStrategies: selected.filter((s) => s !== strategyId) }
        }
        return { ...prev, selectedStrategies: [...selected, strategyId] }
      })
    },
    [persist]
  )

  const snapshot = useMemo(() => computeSnapshot(profile), [profile])
  const recoveryPlan = useMemo(() => buildRecoveryPlan(profile), [profile])

  const value = useMemo(
    () => ({
      profile,
      snapshot,
      recoveryPlan,
      updateProfile,
      setIntakeStep,
      completeIntake,
      reopenIntake,
      resetProfile,
      logDailyCheckIn,
      completeChallenge,
      toggleAddiction,
      updateAddiction,
      toggleStrategy,
    }),
    [
      profile,
      snapshot,
      recoveryPlan,
      updateProfile,
      setIntakeStep,
      completeIntake,
      reopenIntake,
      resetProfile,
      logDailyCheckIn,
      completeChallenge,
      toggleAddiction,
      updateAddiction,
      toggleStrategy,
    ]
  )

  return <BreakFreeContext.Provider value={value}>{children}</BreakFreeContext.Provider>
}

export function useBreakFree() {
  const ctx = useContext(BreakFreeContext)
  if (!ctx) throw new Error('useBreakFree must be used within BreakFreeProvider')
  return ctx
}
