import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Loader2, MessageCircleHeart } from 'lucide-react'
import { askMama } from '../lib/ai'
import { SlideHeader } from '../components/SlideDeck'
import { ActionCard, Button } from '../components/ui'
import MamaOrb from '../components/MamaOrb'

export default function GuidanceSlide({ mood, onAction, onBack, onContinue }) {
  const [message, setMessage] = useState('')
  const [actions, setActions] = useState([])
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState(0)
  const [history, setHistory] = useState([])
  const hue = mood?.orbHue ?? 175

  useEffect(() => {
    let alive = true
    setLoading(true)
    setStep(0)
    setHistory([])
    askMama({ seed: mood?.seed || 'default' })
      .then((r) => {
        if (!alive) return
        setMessage(r.text)
        setActions(r.quick)
      })
      .catch(() => {
        if (!alive) return
        setMessage("Mama can't connect right now — try again in a moment.")
        setActions([{ label: 'Try again', action: { say: '__retry__' } }])
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [mood?.id])

  async function pickAction(reply) {
    if (reply.action?.go) {
      onAction(reply.action.go, mood)
      return
    }
    setLoading(true)
    setStep((s) => s + 1)
    const nextHistory = [...history, { from: 'user', text: reply.label }]
    setHistory(nextHistory)
    try {
      const r = await askMama({
        intent: reply.action?.say,
        seed: mood?.seed,
        history: nextHistory,
      })
      setMessage(r.text)
      setActions(r.quick)
    } catch {
      setMessage("Mama can't connect right now — try again in a moment.")
      setActions([{ label: 'Try again', action: { say: '__retry__' } }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="slide-content pb-28">
      <SlideHeader
        eyebrow={mood?.label || 'Guidance'}
        title="Mama has something for you"
        subtitle="No chat clutter — just clear guidance and one-tap next steps."
        accent="#FF6B6B"
        onBack={onBack}
        badge={<MamaOrb size={56} hue={hue} speaking={loading} />}
      />

      <div className="grid flex-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`msg-${step}-${loading}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="relative overflow-hidden rounded-slide border border-white/80 bg-white/75 p-8 shadow-card backdrop-blur-xl md:p-10"
          >
            <div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
              style={{ background: `${mood?.tint || '#FF6B6B'}33` }}
            />
            <div className="relative flex items-start gap-4">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                style={{ background: '#FF6B6B20', color: '#FF6B6B' }}
              >
                <MessageCircleHeart size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Mama says</p>
                {loading ? (
                  <div className="mt-4 flex items-center gap-3 text-ink-soft">
                    <Loader2 size={20} className="animate-spin" />
                    Preparing your guidance…
                  </div>
                ) : (
                  <p className="mt-4 font-display text-xl leading-relaxed text-ink md:text-2xl">
                    {message}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
            Your next moves
          </p>
          {!loading &&
            actions.map((a, i) => (
              <ActionCard
                key={a.label + i}
                icon={ArrowRight}
                title={a.label}
                desc="Tap to continue your journey"
                tint={mood?.tint || '#2DD4BF'}
                delay={0.08 + i * 0.06}
                onClick={() => pickAction(a)}
              />
            ))}

          {!loading && actions.length === 0 && (
            <Button onClick={onContinue} accent="#FF6B6B" className="w-full">
              Explore all tools <ArrowRight size={18} />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
