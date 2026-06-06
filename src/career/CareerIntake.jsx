import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useCareer } from '../context/CareerContext'
import IntakeProgress from './components/IntakeProgress'
import StepShell, { NavButtons } from '../finance/components/StepShell'
import StepEducation, { validateEducation } from './intake/StepEducation'
import StepGoals, { validateGoals } from './intake/StepGoals'
import StepGuidance, { validateGuidance } from './intake/StepGuidance'
import StepDreams from './intake/StepDreams'
import StepReview from './intake/StepReview'
import MamaOrb from '../components/MamaOrb'

const META = [
  {
    title: "What's your current stage?",
    subtitle: 'Hello beta! Education, field, and language — so Mama can guide you in the way you understand best.',
  },
  {
    title: 'What are your career goals?',
    subtitle: 'High paying job, government role, startup, higher studies — pick everything that excites you.',
  },
  {
    title: 'What guidance do you need?',
    subtitle: 'Skill roadmap, interview prep, exams, entrepreneurship — tap all that apply.',
  },
  {
    title: 'Your dreams',
    subtitle: 'Share your dream role or company — Mama will keep it in mind while planning.',
  },
  {
    title: 'Your career plan',
    subtitle: 'Review and tap Start — your personalized roadmap awaits.',
  },
]

export default function CareerIntake() {
  const { profile, updateProfile, setIntakeStep, completeIntake, toggleGoal, toggleGuidance } = useCareer()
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
    if (step === 0) return validateEducation(profile)
    if (step === 1) return validateGoals(profile)
    if (step === 2) return validateGuidance(profile)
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
          <MamaOrb size={100} hue={200} />
        </div>
      )}

      <div className="page-scroll no-scrollbar flex-1 pb-32">
        <AnimatePresence mode="wait" custom={dir}>
          <StepShell stepKey={step} direction={dir} title={META[step].title} subtitle={META[step].subtitle}>
            {step === 0 && <StepEducation profile={profile} updateProfile={updateProfile} />}
            {step === 1 && <StepGoals profile={profile} toggleGoal={toggleGoal} />}
            {step === 2 && <StepGuidance profile={profile} toggleGuidance={toggleGuidance} />}
            {step === 3 && <StepDreams profile={profile} updateProfile={updateProfile} />}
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
        nextLabel={step >= 4 ? 'Start Career Guidance ✨' : 'Continue'}
        showBack={step > 0}
      />
    </div>
  )
}
