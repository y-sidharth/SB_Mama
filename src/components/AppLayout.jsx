import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import BottomNav from './BottomNav'
import FloatingMama from './stress/FloatingMama'
import AmbientOrbs, { themeFromPath } from './AmbientOrbs'
import { useCareer } from '../context/CareerContext'
import { useFinance } from '../context/FinanceContext'
import { useBreakFree } from '../context/BreakFreeContext'

const HIDE_NAV = ['/study/session', '/stress/breathe']
const FLOAT_ROUTES = ['/study', '/financial', '/break-free', '/career']

const BG_CLASS = {
  career: 'app-bg--career',
  study: 'app-bg--study',
  stress: 'app-bg--stress',
  breakfree: 'app-bg--breakfree',
  finance: 'app-bg--finance',
  default: '',
}

function intakeBlocksFloat(pathname, career, finance, breakFree) {
  if (pathname.startsWith('/career') && !career.intakeComplete) return true
  if (pathname.startsWith('/financial') && !finance.intakeComplete) return true
  if (pathname.startsWith('/break-free') && !breakFree.intakeComplete) return true
  return false
}

export default function AppLayout() {
  const { pathname } = useLocation()
  const { profile: career } = useCareer()
  const { profile: finance } = useFinance()
  const { profile: breakFree } = useBreakFree()

  const hideNav = HIDE_NAV.includes(pathname)
  const onFloatRoute = FLOAT_ROUTES.some((p) => pathname.startsWith(p))
  const intakeActive = intakeBlocksFloat(pathname, career, finance, breakFree)
  const showFloat = onFloatRoute && !intakeActive
  const theme = themeFromPath(pathname)
  const bgClass = BG_CLASS[theme] || ''

  return (
    <>
      <div className={`app-bg ${bgClass}`} />
      <div className="app-grain" />
      <AmbientOrbs theme={theme} />
      <div className="app-shell">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="page-content"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
      {!hideNav && <BottomNav />}
      {showFloat && <FloatingMama />}
    </>
  )
}
