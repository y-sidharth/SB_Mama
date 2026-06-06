import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, WifiOff } from 'lucide-react'
import MamaOrb3DSafe from '../../components/three/MamaOrb3DSafe'
import StressTypeGrid from '../../components/stress/StressTypeGrid'
import StressInputArea from '../../components/stress/StressInputArea'
import QuickReplies from '../../components/QuickReplies'
import SuggestionCards from '../../components/stress/SuggestionCards'
import FeelBetterButton from '../../components/stress/FeelBetterButton'
import { askMama } from '../../lib/ai'
import { stressFromCustomText } from '../../lib/stressBrain'

export default function StressHome() {
  const navigate = useNavigate()
  const scrollRef = useRef(null)
  const historyRef = useRef([])
  const [stressType, setStressType] = useState(null)
  const [stressMeta, setStressMeta] = useState(null)
  const [thread, setThread] = useState([])
  const [quick, setQuick] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [typing, setTyping] = useState(false)
  const [started, setStarted] = useState(false)
  const [timerSec, setTimerSec] = useState(0)
  const [timerOn, setTimerOn] = useState(false)
  const [lastError, setLastError] = useState(false)

  useEffect(() => {
    if (!timerOn) return
    const t = setInterval(() => setTimerSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [timerOn])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [thread, suggestions, typing, started])

  async function converse({ userText, intent, type, typeMeta, replyAction }) {
    if (replyAction?.go === 'breathe') {
      navigate('/stress/breathe', { state: { stressType: type || stressType } })
      return
    }
    if (replyAction?.say === '__retry__') {
      const lastUser = [...historyRef.current].reverse().find((m) => m.from === 'user')
      if (lastUser) return converse({ userText: lastUser.text })
      return
    }

    const activeType = type || stressType || (userText ? stressFromCustomText(userText) : 'other')
    if (typeMeta) {
      setStressMeta(typeMeta)
      setStressType(type)
    }

    setStarted(true)
    setTyping(true)
    setTimerOn(true)
    setLastError(false)

    if (userText) {
      setThread((t) => [...t, { from: 'user', text: userText }])
      historyRef.current = [...historyRef.current, { from: 'user', text: userText }]
    }

    try {
      const r = await askMama({
        userText,
        intent: intent || replyAction?.say,
        seed: activeType,
        history: historyRef.current,
        context: 'stress-home',
        mode: 'stress',
        stressType: activeType,
      })

      setQuick(r.quick || [])
      setSuggestions(r.suggestions || [])
      setLastError(r.error)
      const mamaMsg = { from: 'mama', text: r.text, offline: r.offline, error: r.error }
      setThread((t) => [...t, mamaMsg])
      historyRef.current = [...historyRef.current, { from: 'mama', text: r.text }]
    } catch {
      setLastError(true)
      const errMsg = { from: 'mama', text: "Mama can't connect right now — try again in a moment.", error: true }
      setThread((t) => [...t, errMsg])
      setQuick([{ label: 'Try again', action: { say: '__retry__' } }])
    } finally {
      setTyping(false)
    }
  }

  function pickType(t) {
    setStressType(t.seed)
    setStressMeta(t)
    converse({ intent: null, userText: `I'm feeling ${t.label.toLowerCase()} stress.`, type: t.seed, typeMeta: t })
  }

  function pickQuick(reply) {
    if (reply.action?.go === 'breathe') {
      navigate('/stress/breathe', { state: { stressType: stressType || 'other' } })
      return
    }
    if (reply.action?.say) {
      converse({ intent: reply.action.say, replyAction: reply.action })
    } else {
      converse({ userText: reply.label, replyAction: reply.action })
    }
  }

  function handleSuggestion(s) {
    if (s.action === 'breathe' || s.type === 'breathe') {
      navigate('/stress/breathe', { state: { stressType: stressType || 'other' } })
      return
    }
    if (s.url) window.open(s.url, '_blank', 'noopener,noreferrer')
  }

  function feelBetter() {
    converse({ intent: 'better' })
    setTimerOn(false)
  }

  const hue = stressMeta?.orbHue ?? 32
  const mm = String(Math.floor(timerSec / 60)).padStart(2, '0')
  const ss = String(timerSec % 60).padStart(2, '0')

  return (
    <>
      <div ref={scrollRef} className="page-scroll page-scroll--nav-only no-scrollbar pb-28 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative isolate overflow-hidden rounded-full">
            <div
              className="pointer-events-none absolute inset-0 rounded-full blur-3xl"
              style={{
                background: `radial-gradient(circle, hsl(${hue}, 80%, 75%) 0%, transparent 70%)`,
                transform: 'scale(1.2)',
                opacity: 0.5,
              }}
              aria-hidden
            />
            <MamaOrb3DSafe size={200} hue={hue} stress={started ? 0.65 : 0.35} speaking={typing} />
          </div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 font-display text-[clamp(1.4rem,4.5vw,1.65rem)] font-light leading-snug text-ink"
          >
            How are you feeling today, beta?
            <br />
            <span className="gradient-text">Tell Mama what&apos;s weighing on your heart ❤️</span>
          </motion.h1>

          {timerOn && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 rounded-full bg-surface px-4 py-1.5 font-mono text-sm text-ink-soft shadow-warm-sm"
            >
              Session {mm}:{ss}
            </motion.p>
          )}
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-8"
        >
          <p className="mb-3 font-display text-lg text-ink">What kind of stress?</p>
          <StressTypeGrid selected={stressType} onSelect={pickType} />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-6"
        >
          <StressInputArea
            onSubmit={(text) => converse({ userText: text, type: stressFromCustomText(text) })}
            disabled={typing}
          />
        </motion.section>

        <AnimatePresence>
          {started && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 space-y-4"
            >
              <div className="rounded-card bg-surface p-5 shadow-warm">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cta">Conversation</p>
                <div className="mt-3 max-h-72 space-y-3 overflow-y-auto no-scrollbar">
                  {thread.map((msg, i) => (
                    <div key={`${msg.from}-${i}`} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[90%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          msg.from === 'user'
                            ? 'bg-cta/15 text-ink'
                            : msg.error
                              ? 'border border-cta/25 bg-cta/8 text-ink'
                              : 'bg-bg-glow/80 text-ink'
                        }`}
                      >
                        {msg.offline && (
                          <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-honey">
                            <WifiOff size={10} /> Offline reply
                          </span>
                        )}
                        {msg.error && (
                          <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cta">
                            <AlertCircle size={10} /> Connection issue
                          </span>
                        )}
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {typing && (
                    <div className="flex gap-1.5 px-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-2 w-2 rounded-full bg-ink-soft/50"
                          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  )}
                </div>
                {lastError && !typing && (
                  <p className="mt-2 text-xs text-cta">Mama can&apos;t connect right now — try again.</p>
                )}
                <div className="mt-4">
                  <QuickReplies replies={quick} onPick={pickQuick} disabled={typing} />
                </div>
              </div>

              <SuggestionCards suggestions={suggestions} onAction={handleSuggestion} />
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <FeelBetterButton visible={started} onClick={feelBetter} />
    </>
  )
}
