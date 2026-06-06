import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Send } from 'lucide-react'
import MamaOrb from './MamaOrb'
import QuickReplies from './QuickReplies'
import { askMama } from '../lib/ai'

// A cute, always-there floating assistant. The orb is the button; tapping it
// opens a compact chat that can also whisk the user into a tool (focus/breathe…).
export default function MamaBubble({ screen, onRoute }) {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(true)
  const [messages, setMessages] = useState([])
  const [quick, setQuick] = useState([])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const scrollRef = useRef(null)

  // greet once on first open
  useEffect(() => {
    if (!open || messages.length) return
    setTyping(true)
    askMama({ seed: 'default', context: screen }).then((r) => {
      setTyping(false)
      setMessages([{ from: 'mama', text: r.text }])
      setQuick(r.quick)
    })
  }, [open])

  // auto-dismiss the little tooltip after a bit
  useEffect(() => {
    const t = setTimeout(() => setHint(false), 6000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: 'smooth' })
  }, [messages, typing])

  async function send(text, intent) {
    if (!text) return
    setMessages((m) => [...m, { from: 'user', text }])
    setQuick([])
    setDraft('')
    setTyping(true)
    const r = await askMama({
      userText: intent ? undefined : text,
      intent,
      seed: 'default',
      history: messages,
      context: screen,
    })
    setTyping(false)
    setMessages((m) => [...m, { from: 'mama', text: r.text }])
    setQuick(r.quick)
  }

  function pick(reply) {
    if (reply.action?.go) {
      setOpen(false)
      onRoute?.(reply.action.go)
      return
    }
    send(reply.label, reply.action?.say)
  }

  return (
    <>
      {/* floating launcher */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="pointer-events-none absolute bottom-5 right-4 z-40 flex items-end gap-2"
          >
            <AnimatePresence>
              {hint && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="pointer-events-none mb-3 max-w-[150px] rounded-2xl rounded-br-sm bg-surface px-3 py-2 text-[13px] font-medium text-ink shadow-warm"
                >
                  Pst — need me, love? 💛
                </motion.div>
              )}
            </AnimatePresence>
            <motion.button
              onClick={() => {
                setOpen(true)
                setHint(false)
              }}
              className="pointer-events-auto grid place-items-center rounded-full"
              whileTap={{ scale: 0.9 }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              aria-label="Chat with Mama"
            >
              <MamaOrb size={62} hue={32} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="absolute bottom-4 right-3 z-40 flex h-[64dvh] max-h-[560px] w-[min(360px,calc(100%-1.5rem))] flex-col overflow-hidden rounded-card bg-bg-warm/95 shadow-warm-lg backdrop-blur"
          >
            <div className="flex items-center gap-3 px-4 pb-2 pt-3">
              <MamaOrb size={40} hue={32} speaking={typing} />
              <div className="flex-1">
                <p className="font-display text-lg leading-tight text-ink">Mama</p>
                <p className="text-[12px] text-ink-soft">{typing ? 'typing…' : 'always here to help'}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-9 w-9 place-items-center rounded-full bg-surface text-ink-soft shadow-warm-sm"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto px-4 py-2">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow-warm-sm ${
                      m.from === 'user'
                        ? 'rounded-br-sm bg-cta text-white'
                        : 'rounded-bl-sm bg-surface text-ink'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex gap-1.5 rounded-2xl rounded-bl-sm bg-surface px-3 py-3 shadow-warm-sm w-fit">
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

            <div className="space-y-2.5 px-4 pb-3 pt-1">
              {quick.length > 0 && <QuickReplies replies={quick} onPick={pick} />}
              <div className="flex items-center gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send(draft.trim())}
                  placeholder="Ask Mama anything…"
                  className="min-h-[44px] flex-1 rounded-full bg-surface px-4 text-[14px] text-ink shadow-warm-sm outline-none placeholder:text-ink-soft/60"
                />
                <button
                  onClick={() => send(draft.trim())}
                  aria-label="Send message"
                  className="grid h-11 w-11 place-items-center rounded-full bg-cta text-white shadow-warm"
                >
                  <Send size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
