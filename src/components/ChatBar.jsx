import { useState } from 'react'
import { Mic, Send } from 'lucide-react'

export default function ChatBar({ onSend, disabled, hint = 'Type to chat with Mama, or tap a card.' }) {
  const [draft, setDraft] = useState('')

  function submit() {
    const text = draft.trim()
    if (!text || disabled) return
    setDraft('')
    onSend(text)
  }

  return (
    <div
      className="fixed inset-x-0 z-40 border-t border-ink/5 bg-surface/95 backdrop-blur-md"
      style={{ bottom: 'var(--bottom-nav-h)', height: 'var(--chat-bar-h)' }}
    >
      <div className="mx-auto flex h-full w-full max-w-[var(--page-max)] flex-col justify-center gap-1 px-[var(--page-gutter)]">
        <p className="text-center text-[11px] text-ink-soft">{hint}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Voice input (coming soon)"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bg-glow text-ink-soft shadow-warm-sm"
          >
            <Mic size={18} />
          </button>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="Tell Mama anything…"
            disabled={disabled}
            className="min-h-[48px] flex-1 rounded-full bg-surface px-5 text-[15px] text-ink shadow-warm-sm outline-none placeholder:text-ink-soft/60 disabled:opacity-60"
          />
          <button
            type="button"
            onClick={submit}
            disabled={disabled || !draft.trim()}
            aria-label="Send message"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cta text-white shadow-warm disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
