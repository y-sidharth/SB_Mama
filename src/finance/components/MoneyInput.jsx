export default function MoneyInput({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  placeholder = '0',
  className = '',
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-lg text-ink-soft">
          ₹
        </span>
        <input
          id={id}
          type="number"
          min="0"
          inputMode="numeric"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-describedby={hint || error ? `${id}-hint` : undefined}
          className="min-h-[52px] w-full rounded-card border border-transparent bg-surface pl-10 pr-4 font-display text-xl text-ink shadow-warm-sm outline-none ring-cta/30 transition focus:border-cta/30 focus:ring-2"
        />
      </div>
      {error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-cta">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function TextInput({ id, label, value, onChange, type = 'text', hint, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[48px] w-full rounded-card bg-surface px-4 text-[15px] text-ink shadow-warm-sm outline-none ring-cta/30 focus:ring-2"
      />
      {hint && <p className="mt-1.5 text-xs text-ink-soft">{hint}</p>}
    </div>
  )
}

export function RateInput({ id, label, value, onChange, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          min="0"
          max="100"
          step="0.1"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[48px] w-full rounded-card bg-surface px-4 pr-10 text-[15px] text-ink shadow-warm-sm outline-none ring-cta/30 focus:ring-2"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft">%</span>
      </div>
      {hint && <p className="mt-1.5 text-xs text-ink-soft">{hint}</p>}
    </div>
  )
}
