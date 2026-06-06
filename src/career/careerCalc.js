import { pickRoadmapKey, ROADMAP_TEMPLATES, CERTIFICATIONS, FREE_COURSES, MOTIVATION_QUOTES, getEducationMeta, getFieldMeta, getLanguageMeta, CAREER_GOALS, GUIDANCE_TYPES } from './careerData'

export function computeCareerSnapshot(profile) {
  const roadmapKey = pickRoadmapKey(profile)
  const milestones = ROADMAP_TEMPLATES[roadmapKey] || ROADMAP_TEMPLATES.default
  const completed = profile.completedMilestones || []
  const progressPct = milestones.length
    ? Math.round((completed.filter((id) => milestones.some((m) => m.id === id)).length / milestones.length) * 100)
    : 0

  const field = profile.field || 'cs_it'
  const certs = CERTIFICATIONS.filter((c) => c.field === field || c.field === 'govt' && profile.goals?.includes('govt')).slice(0, 4)
  const courses = FREE_COURSES.filter((c) => c.field === field || c.field === 'govt').slice(0, 3)
  const quote = MOTIVATION_QUOTES[Math.floor(Date.now() / 86400000) % MOTIVATION_QUOTES.length]

  return {
    roadmapKey,
    milestones,
    progressPct,
    completedCount: completed.length,
    totalMilestones: milestones.length,
    certifications: certs,
    courses,
    quote,
    youtubeQuery: buildYoutubeQuery(profile),
  }
}

function buildYoutubeQuery(profile) {
  const field = getFieldMeta(profile.field).label
  const goal = CAREER_GOALS.find((g) => profile.goals?.includes(g.id))?.label || 'career guidance'
  const edu = getEducationMeta(profile.education).label
  return `${field} ${goal} ${edu} India 2026`
}

export function buildWelcomeMessage(profile, userName) {
  const name = userName || 'beta'
  const field = profile.customField || getFieldMeta(profile.field).label
  const goals = (profile.goals || [])
    .map((id) => CAREER_GOALS.find((g) => g.id === id)?.label)
    .filter(Boolean)
    .join(', ')

  return {
    headline: `Hello ${name}! Let's plan your bright future together ❤️`,
    subtext: goals
      ? `You're exploring ${field} with goals like ${goals}. Mama has built a roadmap just for you.`
      : `Based on your ${field} background, here's a gentle path forward — one milestone at a time.`,
  }
}

export function buildGuidanceTips(guidanceType) {
  const tips = {
    skill_roadmap: [
      'Pick ONE skill to master for 30 days before switching.',
      'Build projects — employers hire proof, not just courses.',
      'Track learning hours; consistency beats cramming.',
    ],
    job_prep: [
      'Tailor your resume for each role — keywords from JD matter.',
      'Practice STAR method for behavioral questions.',
      'Do 2 mock interviews before every real one.',
    ],
    higher_studies: [
      'Research programs 12 months before deadlines.',
      'Connect with alumni on LinkedIn for honest insights.',
      'Prepare SOP drafts early — iterate with feedback.',
    ],
    entrepreneur: [
      'Validate before you build — talk to users first.',
      'Revenue > vanity metrics in early stage.',
      'Find a co-founder or mentor who complements your skills.',
    ],
    govt_exam: [
      'One exam at a time — depth over spreading thin.',
      'Revision calendar is as important as first reading.',
      'Analyze every mock test the same day.',
    ],
    resume: [
      'Lead with impact numbers: "Increased X by Y%".',
      'LinkedIn headline = your value proposition in one line.',
      'Get 2 people to review before sending anywhere.',
    ],
  }
  return tips[guidanceType] || tips.skill_roadmap
}

export function getGuidanceLabel(id) {
  return GUIDANCE_TYPES.find((g) => g.id === id)?.label || id
}

export function getGoalLabels(ids = []) {
  return ids.map((id) => CAREER_GOALS.find((g) => g.id === id)).filter(Boolean)
}

export function getLanguageLabel(id) {
  return getLanguageMeta(id).label
}
