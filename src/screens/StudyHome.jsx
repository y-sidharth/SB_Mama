import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import MamaOrb from '../components/MamaOrb'
import PlanSummaryCard from '../components/PlanSummaryCard'
import AskMamaChat from '../components/AskMamaChat'
import { Button, Chip } from '../components/ui'
import { SUBJECTS, LANGUAGES } from '../data/content'
import { useStudy } from '../context/StudyContext'

export default function StudyHome() {
  const navigate = useNavigate()
  const { plan, applyPlanUpdate, setSubject, setLanguage } = useStudy()
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [])

  return (
    <div ref={scrollRef} className="page-scroll page-scroll--nav-only no-scrollbar pb-8 pt-8">
      <div className="relative isolate mx-auto grid w-fit place-items-center overflow-hidden rounded-full py-2">
        <MamaOrb size={140} hue={32} />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 text-center font-display text-[clamp(1.4rem,4.5vw,1.65rem)] font-light leading-snug text-ink"
      >
        Ready to study, beta?
        <br />
        <span className="text-cta">I&apos;m right here with you ❤️</span>
      </motion.h1>

      <div className="mt-6">
        <PlanSummaryCard />
      </div>

      <div className="mt-6">
        <Button onClick={() => navigate('/study/session')} className="w-full">
          <Play size={18} /> Start New Study Session
        </Button>
      </div>

      <Section label="Subject">
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((s) => (
            <Chip key={s} active={plan.subject === s} tint="#A8C4D4" onClick={() => setSubject(s)}>
              {s}
            </Chip>
          ))}
        </div>
      </Section>

      <Section label="Language">
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <Chip key={l.id} active={plan.language === l.id} tint="#9DB89A" onClick={() => setLanguage(l.id)}>
              {l.label}
            </Chip>
          ))}
        </div>
      </Section>

      <Section label="Mama">
        <AskMamaChat
          id="study-chat"
          mode="study"
          context="study-home"
          plan={plan}
          onPlanUpdate={applyPlanUpdate}
          placeholder="Tell Mama your study plan…"
        />
      </Section>
    </div>
  )
}

function Section({ label, children }) {
  return (
    <section className="mt-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">{label}</p>
      {children}
    </section>
  )
}
