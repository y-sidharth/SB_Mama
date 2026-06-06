import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { EMPTY_PROFILE, loadProfile, saveProfile } from '../career/careerStorage'
import { REHYDRATE_EVENT } from '../lib/demoSeed'
import { computeCareerSnapshot, buildWelcomeMessage } from '../career/careerCalc'

const CareerContext = createContext(null)

export function CareerProvider({ children }) {
  const [profile, setProfileState] = useState(() => loadProfile())

  useEffect(() => {
    function rehydrate(e) {
      const next = e?.detail?.career ?? loadProfile()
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
    () => persist((prev) => ({ ...prev, intakeComplete: true, intakeStep: 4 })),
    [persist]
  )

  const reopenIntake = useCallback(
    () => persist((prev) => ({ ...prev, intakeComplete: false, intakeStep: 0 })),
    [persist]
  )

  const resetProfile = useCallback(() => persist({ ...EMPTY_PROFILE }), [persist])

  const toggleGoal = useCallback(
    (goalId) => {
      persist((prev) => {
        const goals = prev.goals || []
        if (goals.includes(goalId)) {
          return { ...prev, goals: goals.filter((g) => g !== goalId) }
        }
        return { ...prev, goals: [...goals, goalId] }
      })
    },
    [persist]
  )

  const toggleGuidance = useCallback(
    (typeId) => {
      persist((prev) => {
        const guidanceTypes = prev.guidanceTypes || []
        if (guidanceTypes.includes(typeId)) {
          return { ...prev, guidanceTypes: guidanceTypes.filter((g) => g !== typeId) }
        }
        return { ...prev, guidanceTypes: [...guidanceTypes, typeId] }
      })
    },
    [persist]
  )

  const toggleMilestone = useCallback(
    (milestoneId) => {
      persist((prev) => {
        const completed = prev.completedMilestones || []
        if (completed.includes(milestoneId)) {
          return { ...prev, completedMilestones: completed.filter((id) => id !== milestoneId) }
        }
        return { ...prev, completedMilestones: [...completed, milestoneId] }
      })
    },
    [persist]
  )

  const setWeeklyGoal = useCallback(
    (text) => persist((prev) => ({ ...prev, weeklyGoal: text })),
    [persist]
  )

  const snapshot = useMemo(() => computeCareerSnapshot(profile), [profile])

  const value = useMemo(
    () => ({
      profile,
      snapshot,
      updateProfile,
      setIntakeStep,
      completeIntake,
      reopenIntake,
      resetProfile,
      toggleGoal,
      toggleGuidance,
      toggleMilestone,
      setWeeklyGoal,
      buildWelcome: (userName) => buildWelcomeMessage(profile, userName),
    }),
    [profile, snapshot, updateProfile, setIntakeStep, completeIntake, reopenIntake, resetProfile, toggleGoal, toggleGuidance, toggleMilestone, setWeeklyGoal]
  )

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
}

export function useCareer() {
  const ctx = useContext(CareerContext)
  if (!ctx) throw new Error('useCareer must be used within CareerProvider')
  return ctx
}
