import { AnimatePresence, motion } from 'framer-motion'
import { useCareer } from '../context/CareerContext'
import CareerIntake from '../career/CareerIntake'
import CareerDashboard from '../career/CareerDashboard'

export default function CareerMama() {
  const { profile } = useCareer()

  return (
    <div className="relative min-h-[100dvh]">
      <AnimatePresence initial={false}>
        {!profile.intakeComplete ? (
          <motion.div key="intake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
            <CareerIntake />
          </motion.div>
        ) : (
          <motion.div key="dashboard" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <CareerDashboard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
