import { buildWelcomeMessage } from '../career/careerCalc'
import { getFieldMeta, getEducationMeta } from '../career/careerData'

const OPENING = {
  text: "Hello beta! I'm here for all your career questions — roadmaps, exams, interviews, or that dream role. What's on your mind?",
  quick: [
    { label: 'Skill roadmap help', action: { say: 'skills' } },
    { label: 'Interview tips', action: { say: 'interview' } },
    { label: 'Government exam strategy', action: { say: 'govt-exam' } },
  ],
}

const SAY = {
  skills: {
    text: "Pick ONE skill for 30 days — depth beats juggling five things. Build a small project to prove it. Recruiters love GitHub links more than certificate screenshots, beta.",
    quick: [
      { label: 'Which certification?', action: { say: 'certs' } },
      { label: 'Portfolio tips', action: { say: 'portfolio' } },
    ],
  },
  interview: {
    text: "STAR method for behavioral Qs: Situation, Task, Action, Result. Practice 2 mocks before every real interview. Research the company — one specific detail in your answer shows you care.",
    quick: [
      { label: 'Mock interview now', action: { say: 'mock-interview' } },
      { label: 'Resume tips', action: { say: 'resume' } },
    ],
  },
  'mock-interview': {
    text: "Let's practice! Tell me: 'Why do you want this role?' — answer in 60 seconds, and I'll give gentle feedback. Ready when you are, beta.",
    quick: [
      { label: 'I want growth & impact', action: { say: 'mock-feedback' } },
      { label: "I'm passionate about the field", action: { say: 'mock-feedback' } },
    ],
  },
  'mock-feedback': {
    text: "Good start! Add one concrete example — a project, internship, or result with numbers. 'I built X which helped Y' lands stronger than generic passion. Try again with one proof point?",
    quick: [{ label: 'Got it, thanks Mama', action: { say: 'skills' } }],
  },
  'govt-exam': {
    text: "One exam at a time — SSC, Banking, or UPSC. Break syllabus into weekly chunks. 1 full mock/week, analyze mistakes same day. 30 min current affairs daily — consistency wins.",
    quick: [{ label: 'Study schedule help', action: { say: 'schedule' } }],
  },
  schedule: {
    text: "Block 4–6 focused hours daily: Quant + Reasoning + GA + English. Pomodoro 50/10. Sundays for revision only — no new topics. Rest is part of the plan, beta.",
    quick: [],
  },
  resume: {
    text: "Lead with impact: numbers, outcomes, tools used. One page for freshers. LinkedIn headline = your value in one line. Get 2 people to review before sending anywhere.",
    quick: [],
  },
  portfolio: {
    text: "2 solid projects > 10 half-done ones. README with demo link, tech stack, and what YOU built. Deploy on Vercel/Netlify — live links impress instantly.",
    quick: [],
  },
  certs: {
    text: "2026 high-ROI: AWS Cloud Practitioner, Google Data Analytics, or Azure Fundamentals for tech. For commerce: CFA Level 1 prep or Digital Marketing. Pick ONE, finish it, then next.",
    quick: [],
  },
  startup: {
    text: "Validate before you code — talk to 10 users. MVP = smallest thing that solves one pain. Revenue models matter early. Find a mentor who's done it before.",
    quick: [],
  },
  abroad: {
    text: "Research programs 12–18 months ahead. GRE/IELTS timelines, SOP drafts early, connect with alumni on LinkedIn. Scholarships exist — apply to many, not one.",
    quick: [],
  },
}

export function careerOpening(profile) {
  if (profile?.intakeComplete) {
    const w = buildWelcomeMessage(profile)
    return {
      text: `${w.headline} ${w.subtext}`,
      quick: OPENING.quick,
    }
  }
  return OPENING
}

export function careerReply({ intent, userText, profile }) {
  if (intent && SAY[intent]) return SAY[intent]

  const lower = (userText || '').toLowerCase()

  if (/interview|mock|hr round/i.test(lower)) return SAY.interview
  if (/resume|cv|linkedin/i.test(lower)) return SAY.resume
  if (/ssc|upsc|bank|govt|government/i.test(lower)) return SAY['govt-exam']
  if (/certif|aws|google cloud|course/i.test(lower)) return SAY.certs
  if (/startup|entrepreneur|business/i.test(lower)) return SAY.startup
  if (/abroad|gre|ielts|foreign/i.test(lower)) return SAY.abroad
  if (/skill|learn|roadmap|project/i.test(lower)) return SAY.skills

  const field = profile?.customField || getFieldMeta(profile?.field).label
  const edu = getEducationMeta(profile?.education).label

  return {
    text: `For ${field} at ${edu} stage — focus on one milestone this week from your roadmap. Small consistent steps beat overwhelming plans, beta. What specific doubt can I help with?`,
    quick: OPENING.quick,
  }
}
