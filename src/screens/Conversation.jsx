import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mic, Send, Keyboard } from 'lucide-react'
import TopBar from '../components/TopBar'
import QuickReplies from '../components/QuickReplies'
import { askMama } from '../lib/ai'

export default function Conversation({ mood, onAction, onBack }) {
  const [messages, setMessages] = useState([])
  const [quick, setQuick] = useState([])
  const [typing, setTyping] = useState(false)
  const [showInput, setShowInput] = useState(false)
  const [draft, setDraft] = useState('')
  const scrollRef = useRef(null)
  const hue = mood?.orbHue ?? 32

  // open with Mama's greeting for this mood
  useEffect(() => {
    let alive = true
    setMessages([])
    setQuick([])
    setTyping(true)
    askMama({ seed: mood?.seed || 'default' }).then((r) => {
      if (!alive) return
      setTyping(false)
      setMessages([{ from: 'mama', text: r.text }])
      setQuick(r.quick)
    })
    return () => {
      alive = false
    }
  }, [mood?.id])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: 'smooth' })
  }, [messages, typing])

  const pushUser = (text) =>
    setMessages((m) => [...m, { from: 'user', text }])

  async function handlePick(reply) {
    // a quick reply may route to another screen…
    if (reply.action?.go) {
      onAction(reply.action.go, mood)
      return
    }
    // …or continue the conversation
    pushUser(reply.label)
    setQuick([])
    setTyping(true)
    const r = await askMama({
      intent: reply.action?.say,
      seed: mood?.seed,
      history: messages,
    })
    setTyping(false)
    setMessages((m) => [...m, { from: 'mama', text: r.text }])
    setQuick(r.quick)
  }

  async function handleSend() {
    const text = draft.trim()
    if (!text) return
    setDraft('')
    pushUser(text)
    setQuick([])
    setTyping(true)
    const r = await askMama({ userText: text, seed: mood?.seed, history: messages })
    setTyping(false)
    setMessages((m) => [...m, { from: 'mama', text: r.text }])
    setQuick(r.quick)
  }

  return (
    <div className="flex flex-1 flex-col">
      <TopBar
        title="Mama"
        subtitle={typing ? 'typing…' : 'here with you'}
        hue={hue}
        onBack={onBack}
        speaking={typing}
      />

      <div ref={scrollRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-5 py-4">
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <Bubble key={i} from={m.from} text={m.text} />
          ))}
        </AnimatePresence>
        {typing && <TypingDots />}

        {/* quick replies sit right under the last message — no dead gap */}
        {quick.length > 0 && !showInput && !typing && (
          <div className="pt-1">
            <QuickReplies replies={quick} onPick={handlePick} />
          </div>
        )}
      </div>

      {/* tap-first input zone */}
      <div className="space-y-3 px-5 pb-6 pt-2">
        {showInput ? (
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tell Mama anything…"
              className="min-h-[48px] flex-1 rounded-full bg-surface px-5 text-[15px] text-ink shadow-warm-sm outline-none placeholder:text-ink-soft/60"
            />
            <button
              onClick={handleSend}
              aria-label="Send message"
              className="grid h-12 w-12 place-items-center rounded-full bg-cta text-white shadow-warm"
            >
              <Send size={18} />
            </button>
          </div>
        ) : null}

        <button
          onClick={() => setShowInput((s) => !s)}
          className="mx-auto flex items-center gap-2 text-[13px] font-medium text-ink-soft"
        >
          {showInput ? (
            <>
              <Mic size={15} /> Tap replies instead
            </>
          ) : (
            <>
              <Keyboard size={15} /> Type or talk to Mama
            </>
          )}
        </button>
      </div>
    </div>
  )
}

function Bubble({ from, text }) {
  const mine = from === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[82%] rounded-3xl px-4 py-3 text-[15px] leading-relaxed shadow-warm-sm ${
          mine
            ? 'rounded-br-md bg-cta text-white'
            : 'rounded-bl-md bg-surface text-ink'
        }`}
      >
        {text}
      </div>
    </motion.div>
  )
}

function TypingDots() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1.5 rounded-3xl rounded-bl-md bg-surface px-4 py-4 shadow-warm-sm">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full bg-ink-soft/50"
            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  )
}
