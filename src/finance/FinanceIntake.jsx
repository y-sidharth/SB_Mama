import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import IntakeProgress from './components/IntakeProgress'
import StepShell, { NavButtons } from './components/StepShell'
import StepIncome, { validateIncome } from './intake/StepIncome'
import StepDebts from './intake/StepDebts'
import StepExpenses from './intake/StepExpenses'
import StepSavings, { validateSavings } from './intake/StepSavings'
import StepReview from './intake/StepReview'
import MamaOrb from '../components/MamaOrb'

const META = [
  { title: 'What comes in?', subtitle: 'Tell Mama about your monthly income — main job and any side earnings.' },
  { title: 'Debts & loans', subtitle: 'Add anything you owe — no shame, just clarity so we can plan payoff together.' },
  { title: 'Where it goes', subtitle: "Recurring bills plus any big spends you're planning ahead for." },
  { title: 'Save for tomorrow', subtitle: "How much you want to set aside, and what you're saving toward." },
  { title: 'All set?', subtitle: 'Double-check everything — then Mama builds your personal dashboard.' },
]

export default function FinanceIntake() {
  const { profile, updateProfile, setIntakeStep, completeIntake } = useFinance()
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
    if (step === 0) return validateIncome(profile)
    if (step === 3) return validateSavings(profile)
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
          <MamaOrb size={100} hue={38} />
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
            {step === 0 && <StepIncome profile={profile} updateProfile={updateProfile} />}
            {step === 1 && <StepDebts profile={profile} updateProfile={updateProfile} />}
            {step === 2 && <StepExpenses profile={profile} updateProfile={updateProfile} />}
            {step === 3 && <StepSavings profile={profile} updateProfile={updateProfile} />}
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
        nextLabel={step >= 4 ? 'Build my dashboard ✨' : 'Continue'}
        showBack={step > 0}
      />
    </div>
  )
}
