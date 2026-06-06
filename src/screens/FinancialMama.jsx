import { AnimatePresence, motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import FinanceIntake from '../finance/FinanceIntake'
import FinanceDashboard from '../finance/FinanceDashboard'

export default function FinancialMama() {
  const { profile } = useFinance()

  return (
    <div className="relative min-h-[100dvh]">
      <AnimatePresence initial={false}>
        {!profile.intakeComplete ? (
          <motion.div key="intake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
            <FinanceIntake />
          </motion.div>
        ) : (
          <motion.div key="dashboard" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <FinanceDashboard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
