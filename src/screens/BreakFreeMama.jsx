import { AnimatePresence, motion } from 'framer-motion'
import { useBreakFree } from '../context/BreakFreeContext'
import BreakFreeIntake from '../break-free/BreakFreeIntake'
import BreakFreeDashboard from '../break-free/BreakFreeDashboard'

export default function BreakFreeMama() {
  const { profile } = useBreakFree()

  return (
    <div className="relative min-h-[100dvh]">
      <AnimatePresence initial={false}>
        {!profile.intakeComplete ? (
          <motion.div key="intake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
            <BreakFreeIntake />
          </motion.div>
        ) : (
          <motion.div key="dashboard" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <BreakFreeDashboard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
