import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Send, PenLine } from 'lucide-react'

export default function StressInputArea({ onSubmit, disabled }) {
  const [text, setText] = useState('')
  const [focused, setFocused] = useState(false)

  function submit() {
    const t = text.trim()
    if (!t || disabled) return
    setText('')
    onSubmit(t)
  }

  return (
    <motion.div
      layout
      className={`rounded-card border bg-surface p-4 shadow-warm-sm transition-all ${
        focused ? 'border-cta/30 ring-2 ring-cta/15' : 'border-transparent'
      }`}
    >
      <label htmlFor="stress-describe" className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
        <PenLine size={16} className="text-cta" /> Describe my stress
      </label>
      <textarea
        id="stress-describe"
        rows={3}
        value={text}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            submit()
          }
        }}
        placeholder="What's weighing on your heart? Tell Mama anything…"
        className="w-full resize-none rounded-2xl bg-bg-glow/50 px-4 py-3 text-[15px] leading-relaxed text-ink outline-none placeholder:text-ink-soft/60 disabled:opacity-60"
      />
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          aria-label="Voice input (coming soon)"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bg-glow text-ink-soft shadow-warm-sm"
        >
          <Mic size={18} />
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={disabled || !text.trim()}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-cta font-semibold text-white shadow-warm disabled:opacity-50"
        >
          <Send size={17} /> Share with Mama
        </button>
      </div>
      <p className="mt-2 text-center text-[11px] text-ink-soft">
        Tap a stress type above, or type here — both work beautifully
      </p>
    </motion.div>
  )
}
