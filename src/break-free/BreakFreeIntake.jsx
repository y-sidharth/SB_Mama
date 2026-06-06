import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useBreakFree } from '../context/BreakFreeContext'
import IntakeProgress from './components/IntakeProgress'
import StepShell, { NavButtons } from '../finance/components/StepShell'
import StepAddictions, { validateAddictions } from './intake/StepAddictions'
import StepTriggers from './intake/StepTriggers'
import StepStrategies, { validateStrategies } from './intake/StepStrategies'
import StepGoals from './intake/StepGoals'
import StepReview from './intake/StepReview'
import MamaOrb from '../components/MamaOrb'

const META = [
  {
    title: 'What habits do you want to change?',
    subtitle: 'Select addictions or bad habits — Mama meets you where you are, with zero judgment.',
  },
  {
    title: 'Triggers & intensity',
    subtitle: 'Understanding when and why helps us build a plan that actually works.',
  },
  {
    title: 'Your recovery toolkit',
    subtitle: 'Pick strategies that resonate — you can mix and match as you grow.',
  },
  {
    title: 'Set your intention',
    subtitle: 'A clear goal and your "why" become anchors on hard days.',
  },
  {
    title: 'Your Break Free plan',
    subtitle: 'Review everything — then we start tracking, challenging, and celebrating you.',
  },
]

export default function BreakFreeIntake() {
  const {
    profile,
    updateProfile,
    setIntakeStep,
    completeIntake,
    toggleAddiction,
    updateAddiction,
    toggleStrategy,
  } = useBreakFree()
  const [step, setStep] = useState(profile.intakeStep || 0)
  const [dir, setDir] = useState(1)
  const [error, setError] = useState('')

  function go(next) {
    setDir(next > step ? 1 : -1)
    setStep(next)
    setIntakeStep(next)
    setError('')
  }

  function validate() {
    if (step === 0) return validateAddictions(profile)
    if (step === 2) return validateStrategies(profile)
    return null
  }

  function next() {
    const err = validate()
    if (err) {
      setError(err)
      return
    }
    if (step >= 4) {
      completeIntake()
      return
    }
    go(step + 1)
  }

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <IntakeProgress step={step} />

      {step === 0 && (
        <div className="grid place-items-center py-2">
          <MamaOrb size={100} hue={145} />
        </div>
      )}

      <div className="page-scroll no-scrollbar flex-1 pb-32">
        <AnimatePresence mode="wait" custom={dir}>
          <StepShell
            stepKey={step}
            direction={dir}
            title={META[step].title}
            subtitle={META[step].subtitle}
          >
            {step === 0 && (
              <StepAddictions
                profile={profile}
                toggleAddiction={toggleAddiction}
                updateProfile={updateProfile}
              />
            )}
            {step === 1 && (
              <StepTriggers profile={profile} updateAddiction={updateAddiction} />
            )}
            {step === 2 && (
              <StepStrategies profile={profile} toggleStrategy={toggleStrategy} />
            )}
            {step === 3 && <StepGoals profile={profile} updateProfile={updateProfile} />}
            {step === 4 && <StepReview onEditStep={go} />}
            {error && (
              <p className="mt-4 rounded-card bg-cta/10 px-4 py-3 text-sm text-cta" role="alert">
                {error}
              </p>
            )}
          </StepShell>
        </AnimatePresence>
      </div>

      <NavButtons
        onBack={() => go(step - 1)}
        onNext={next}
        nextLabel={step >= 4 ? 'Start my journey ✨' : 'Continue'}
        showBack={step > 0}
      />
    </div>
  )
}
