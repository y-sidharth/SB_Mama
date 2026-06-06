import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, WifiOff, AlertCircle } from 'lucide-react'
import QuickReplies from './QuickReplies'
import { askMama, getMamaOpening, MAMA_CONNECTION_ERROR, MAMA_RATE_LIMIT_ERROR } from '../lib/ai'

export default function AskMamaChat({
  id,
  mode,
  context,
  plan,
  stressType,
  placeholder = 'Ask Mama anything…',
  title = 'Ask Mama',
  className = '',
  onReply,
  onPlanUpdate,
  compact = false,
}) {
  const navigate = useNavigate()
  const scrollRef = useRef(null)
  const [thread, setThread] = useState([])
  const [draft, setDraft] = useState('')
  const [quick, setQuick] = useState([])
  const [typing, setTyping] = useState(false)
  const [streamingText, setStreamingText] = useState('')
  const [lastMeta, setLastMeta] = useState({ offline: false, error: false, rateLimited: false })
  const historyRef = useRef([])
  const booted = useRef(false)

  useEffect(() => {
    if (booted.current) return
    booted.current = true
    const opening = getMamaOpening({ mode, plan, stressType })
    setQuick(opening.quick || [])
    setLastMeta({ offline: false, error: false, rateLimited: false })
    setThread([{ from: 'mama', text: opening.text }])
    historyRef.current = [{ from: 'mama', text: opening.text }]
  }, [mode, plan, stressType])

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [thread, typing, streamingText])

  function handleRoute(action) {
    if (action?.go === 'breathe') {
      navigate('/stress/breathe', { state: { stressType: stressType || 'other' } })
      return true
    }
    if (action?.go === 'session') {
      navigate('/study/session')
      return true
    }
    if (action?.go === 'finance') {
      navigate('/financial')
      return true
    }
    return false
  }

  async function send({ userText, intent, replyAction }) {
    if (replyAction?.say === '__retry__') {
      const lastUser = [...historyRef.current].reverse().find((m) => m.from === 'user')
      if (lastUser) return send({ userText: lastUser.text })
      return send({ intent: null, userText: 'Hello Mama' })
    }

    if (handleRoute(replyAction)) return

    setTyping(true)
    setStreamingText('')
    setLastMeta({ offline: false, error: false, rateLimited: false })

    if (userText) {
      setThread((t) => [...t, { from: 'user', text: userText }])
      historyRef.current = [...historyRef.current, { from: 'user', text: userText }]
    }

    try {
      const streamOn = import.meta.env.VITE_AI_STREAM === 'true'
      let liveText = ''

      const r = await askMama({
        userText,
        intent: intent || replyAction?.say,
        history: historyRef.current,
        context,
        plan,
        mode,
        stressType,
        onChunk: streamOn
          ? (chunk) => {
              liveText += chunk
              setStreamingText(liveText)
            }
          : undefined,
      })

      if (r.planUpdate && onPlanUpdate) onPlanUpdate(r.planUpdate)
      if (onReply) onReply(r)

      setQuick(r.quick || [])
      setLastMeta({ offline: r.offline, error: r.error, rateLimited: r.rateLimited })

      const mamaMsg = { from: 'mama', text: r.text, offline: r.offline, error: r.error }
      setThread((t) => [...t, mamaMsg])
      historyRef.current = [...historyRef.current, { from: 'mama', text: r.text }]
    } catch {
      const errMsg = {
        from: 'mama',
        text: MAMA_CONNECTION_ERROR,
        error: true,
      }
      setThread((t) => [...t, errMsg])
      setLastMeta({ offline: false, error: true, rateLimited: false })
      setQuick([{ label: 'Try again', action: { say: '__retry__' } }])
    } finally {
      setTyping(false)
      setStreamingText('')
    }
  }

  function submitDraft() {
    const text = draft.trim()
    if (!text || typing) return
    setDraft('')
    send({ userText: text })
  }

  return (
    <div id={id} className={`rounded-card bg-surface shadow-warm ${compact ? 'p-3' : 'p-4'} ${className}`}>
      {!compact && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-cta">{title}</p>
      )}

      <div className="max-h-64 space-y-3 overflow-y-auto no-scrollbar">
        <AnimatePresence initial={false}>
          {thread.map((msg, i) => (
            <motion.div
              key={`${msg.from}-${i}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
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
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-bg-glow/80 px-4 py-3">
              {streamingText ? (
                <p className="text-sm leading-relaxed text-ink">{streamingText}</p>
              ) : (
                <div className="flex gap-1.5">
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
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {quick.length > 0 && (
        <div className="mt-3">
          <QuickReplies
            replies={quick}
            disabled={typing}
            onPick={(r) => {
              if (r.action?.say) send({ intent: r.action.say, replyAction: r.action })
              else send({ userText: r.label, replyAction: r.action })
            }}
          />
        </div>
      )}

      {lastMeta.error && !typing && (
        <p className="mt-2 text-xs text-cta">
          {lastMeta.rateLimited ? MAMA_RATE_LIMIT_ERROR : MAMA_CONNECTION_ERROR}
        </p>
      )}

      <div className="mt-3 flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submitDraft()
            }
          }}
          placeholder={placeholder}
          disabled={typing}
          className="min-h-[44px] flex-1 rounded-full border border-ink/10 bg-bg-warm px-4 text-sm text-ink outline-none placeholder:text-ink-soft/70 focus:border-cta/35 disabled:opacity-60"
        />
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={submitDraft}
          disabled={typing || !draft.trim()}
          aria-label="Send message"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cta text-white shadow-warm disabled:opacity-50"
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  )
}
