import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HeartHandshake, BookOpen, Wind, Compass, Wallet } from 'lucide-react'

const TABS = [
  { to: '/career', label: 'Career', icon: Compass, end: true, color: '#A8C4D4' },
  { to: '/study', label: 'Study', icon: BookOpen, color: '#F2B85C' },
  { to: '/stress', label: 'Stress', icon: HeartHandshake, color: '#E8A598' },
  { to: '/break-free', label: 'Break Free', icon: Wind, color: '#9DB89A' },
  { to: '/financial', label: 'Finance', icon: Wallet, color: '#F2B85C' },
]

export default function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/40 bg-surface/85 backdrop-blur-xl"
      style={{
        height: 'var(--bottom-nav-h)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        boxShadow: '0 -8px 32px rgba(120, 72, 48, 0.08)',
      }}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[var(--page-max)] items-stretch justify-around px-1">
        {TABS.map(({ to, label, icon: Icon, end, color }) => {
          const isActive = end ? pathname === to : pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="relative flex min-h-[48px] min-w-[48px] flex-1 flex-col items-center justify-center gap-0.5 px-0.5 font-sans text-[9px] font-semibold transition-colors sm:text-[10px]"
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-x-1.5 inset-y-1.5 rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${color}33, ${color}18)`,
                    boxShadow: `0 4px 16px -4px ${color}55`,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex flex-col items-center gap-0.5">
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 2}
                  style={{ color: isActive ? color : undefined }}
                  className={isActive ? '' : 'text-ink-soft'}
                />
                <span
                  className="leading-none text-center"
                  style={{ color: isActive ? '#3A2E2A' : undefined }}
                >
                  {label}
                </span>
              </span>
              {isActive && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -top-0.5 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full"
                  style={{ background: color }}
                />
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
