import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import MamaOrb3DSafe from '../three/MamaOrb3DSafe'

export default function FloatingMama({ hue = 32, stress = 0.4, speaking = false }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function handleClick() {
    if (pathname.startsWith('/career')) {
      document.getElementById('career-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (pathname.startsWith('/break-free')) {
      document.getElementById('break-free-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (pathname.startsWith('/financial')) {
      document.getElementById('finance-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (pathname.startsWith('/study')) {
      document.getElementById('study-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    navigate('/career')
  }

  const orbHue = pathname.startsWith('/break-free')
    ? 145
    : pathname.startsWith('/career')
      ? 200
      : pathname.startsWith('/financial')
        ? 38
        : hue

  const glowColor = pathname.startsWith('/career')
    ? 'rgba(168,196,212,0.5)'
    : pathname.startsWith('/break-free')
      ? 'rgba(157,184,154,0.5)'
      : pathname.startsWith('/financial')
        ? 'rgba(242,184,92,0.5)'
        : 'rgba(242,184,92,0.45)'

  return (
    <motion.button
      type="button"
      aria-label="Chat with Mama"
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.04 }}
      className="floating-mama"
      style={{
        background: 'radial-gradient(circle, #FFFCF8 0%, #FDEBD6 100%)',
        boxShadow: `0 6px 24px -4px ${glowColor}, 0 0 0 2px rgba(255,255,255,0.75)`,
      }}
    >
      <MamaOrb3DSafe size={64} hue={orbHue} stress={stress} speaking={speaking} />
    </motion.button>
  )
}
