import { useState } from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp } from 'lucide-react'
import { SlideHeader } from '../components/SlideDeck'
import { Card, Stepper, Button } from '../components/ui'

export default function FinanceSlide({ onBack, onDone }) {
  const [income, setIncome] = useState(20000)
  const [needs, setNeeds] = useState(9000)
  const [savePct, setSavePct] = useState(20)

  const savings = Math.round((income * savePct) / 100)
  const wants = Math.max(0, income - needs - savings)
  const healthy = wants >= 0 && needs <= income * 0.6

  return (
    <div className="slide-content no-scrollbar overflow-y-auto pb-28">
      <SlideHeader
        eyebrow="Money Map"
        title="Your calm budget snapshot"
        subtitle="Slide the numbers — no judgment, just clarity."
        accent="#FBBF24"
        onBack={onBack}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card accent="#FBBF24">
          <Row label="Monthly income">
            <Stepper value={income} onChange={setIncome} step={1000} />
          </Row>
        </Card>
        <Card accent="#A78BFA">
          <Row label="Needs (rent, food, bills)">
            <Stepper value={needs} onChange={setNeeds} step={500} />
          </Row>
        </Card>

        <Card accent="#2DD4BF" className="lg:col-span-2">
          <p className="font-display text-xl font-bold text-ink">Save first: {savePct}%</p>
          <p className="mb-4 text-sm text-ink-soft">Pay yourself before you spend.</p>
          <input
            type="range"
            min="5"
            max="40"
            step="5"
            value={savePct}
            onChange={(e) => setSavePct(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-amber-soft accent-amber"
          />
        </Card>

        <motion.div layout className="grid grid-cols-3 gap-3 lg:col-span-2">
          <Stat label="Save" value={savings} tint="#2DD4BF" />
          <Stat label="Needs" value={needs} tint="#A78BFA" />
          <Stat label="Enjoy" value={wants} tint="#FBBF24" />
        </motion.div>

        <Card
          accent={healthy ? '#2DD4BF' : '#FF6B6B'}
          className={`lg:col-span-2 ${healthy ? 'bg-teal-soft/50' : 'bg-coral-soft/50'}`}
        >
          <p className="flex items-start gap-3 font-medium text-ink">
            <Wallet size={22} className="mt-0.5 shrink-0 text-ink-soft" />
            {healthy
              ? `Lovely — ₹${wants.toLocaleString()} guilt-free after saving ₹${savings.toLocaleString()}.`
              : `Needs are eating most of it. Try trimming one thing this week.`}
          </p>
          <p className="mt-3 flex items-center gap-2 text-xs text-ink-muted">
            <TrendingUp size={14} /> Companion tool, not financial advice.
          </p>
        </Card>

        <Button onClick={onDone} accent="#FBBF24" className="w-full lg:col-span-2">
          Done — see my summary
        </Button>
      </div>
    </div>
  )
}

function Row({ label, children }) {
  return (
    <div>
      <p className="mb-4 font-display text-lg font-semibold text-ink">{label}</p>
      {children}
    </div>
  )
}

function Stat({ label, value, tint }) {
  return (
    <div className="glass-panel rounded-card p-5 text-center shadow-card-sm">
      <div className="font-display text-2xl font-bold text-ink">₹{value.toLocaleString()}</div>
      <div className="mt-1 text-xs font-bold uppercase tracking-wider" style={{ color: tint }}>
        {label}
      </div>
    </div>
  )
}
