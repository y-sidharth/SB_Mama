import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import { Sparkles, LogIn, Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { LoginGate } from '../components/ProtectedRoute'
import MamaOrb3DSafe from '../components/three/MamaOrb3DSafe'
import AmbientOrbs from '../components/AmbientOrbs'
import { Button } from '../components/ui'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''
const IS_DEV = import.meta.env.DEV

export default function LoginPage() {
  const { loginWithGoogle, loginDemo, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate('/career', { replace: true })
  }, [isAuthenticated, navigate])

  function handleGoogleSuccess(credentialResponse) {
    try {
      const decoded = jwtDecode(credentialResponse.credential)
      loginWithGoogle(decoded)
      navigate('/career', { replace: true })
    } catch {
      console.error('Failed to decode Google credential')
    }
  }

  return (
    <LoginGate>
      <div className="relative min-h-[100dvh] overflow-hidden">
        <div className="app-bg app-bg--login" />
        <div className="app-grain" />
        <AmbientOrbs theme="default" />

        <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[var(--page-max)] flex-col px-[var(--page-gutter)] pb-10 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.p
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-ink-soft"
            >
              Stress Buster Mama
            </motion.p>
            <h1 className="mt-4 font-display text-[clamp(2rem,6vw,2.25rem)] font-light leading-[1.1] text-ink">
              Hello beta!
              <br />
              <span className="gradient-text-sky italic">Your future awaits</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 180, damping: 20 }}
            className="my-10 grid place-items-center"
          >
            <div className="relative isolate overflow-hidden rounded-full">
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-honey/40 via-sky/30 to-lavender/30 blur-2xl"
                style={{ transform: 'scale(1.2)' }}
                aria-hidden
              />
              <div
                className="relative overflow-hidden rounded-full shadow-warm-lg ring-4 ring-white/50"
                style={{
                  width: 168,
                  height: 168,
                  background: 'radial-gradient(circle, #FFFCF8 0%, #FDEBD6 60%, #F2B85C33 100%)',
                }}
              >
                <MamaOrb3DSafe size={168} hue={28} stress={0.2} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="glass-card rounded-card p-5 text-center"
          >
            <p className="flex items-center justify-center gap-2 text-[15px] leading-relaxed text-ink-soft">
              <Heart size={16} className="text-rose" />
              Sign in with Gmail to unlock your personalized career roadmap, study plans, and wellness journey.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38 }}
            className="mt-8 space-y-4"
          >
            {GOOGLE_CLIENT_ID ? (
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => console.warn('Google login failed')}
                  theme="filled_blue"
                  size="large"
                  text="continue_with"
                  shape="pill"
                  width="320"
                />
              </div>
            ) : (
              <Button variant="sky" className="w-full" disabled title="Google Sign-In is not configured">
                <LogIn size={18} /> Continue with Google
              </Button>
            )}

            {!GOOGLE_CLIENT_ID && IS_DEV && (
              <p className="text-center text-[11px] text-ink-muted">
                Google Sign-In unavailable in this build.
              </p>
            )}

            <Button variant="sky" className="w-full" onClick={loginDemo}>
              <LogIn size={18} /> Continue as Guest — Explore Now
            </Button>

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {['Career', 'Study', 'Stress', 'Break Free', 'Finance'].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="rounded-full px-3 py-1 text-[11px] font-semibold text-ink-soft glass-card"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <p className="flex items-center justify-center gap-2 pt-2 text-center text-xs text-ink-soft">
              <Sparkles size={14} className="text-honey" /> Warm, private, judgment-free
            </p>
          </motion.div>

          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-auto pt-10 text-center text-[11px] leading-relaxed text-ink-muted"
          >
            Mama keeps your journey safe — explore freely as a guest.
          </motion.footer>
        </div>
      </div>
    </LoginGate>
  )
}
