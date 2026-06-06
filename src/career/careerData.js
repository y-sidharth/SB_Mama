export const EDUCATION_LEVELS = [
  { id: '10th', label: '10th / Secondary', emoji: '📚' },
  { id: '12th', label: '12th / Higher Secondary', emoji: '🎓' },
  { id: 'btech', label: 'Graduation — B.Tech / BE', emoji: '💻' },
  { id: 'bcom', label: 'Graduation — B.Com / BA', emoji: '📊' },
  { id: 'bsc', label: 'Graduation — B.Sc / Medical', emoji: '🔬' },
  { id: 'postgrad', label: 'Post-graduation / PG', emoji: '🎯' },
  { id: 'working', label: 'Working Professional', emoji: '💼' },
]

export const FIELD_OPTIONS = [
  { id: 'cs_it', label: 'Computer Science / IT', emoji: '💻' },
  { id: 'commerce', label: 'Commerce / Finance', emoji: '📈' },
  { id: 'arts', label: 'Arts / Humanities', emoji: '🎨' },
  { id: 'science', label: 'Pure Science', emoji: '🔬' },
  { id: 'medical', label: 'Medical / Healthcare', emoji: '🏥' },
  { id: 'law', label: 'Law / Legal', emoji: '⚖️' },
  { id: 'design', label: 'Design / Creative', emoji: '✨' },
  { id: 'management', label: 'Management / MBA path', emoji: '📋' },
]

export const LANGUAGE_OPTIONS = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'Hindi' },
  { id: 'ta', label: 'Tamil' },
  { id: 'te', label: 'Telugu' },
  { id: 'bn', label: 'Bengali' },
  { id: 'mr', label: 'Marathi' },
]

export const CAREER_GOALS = [
  { id: 'high_pay', label: 'High Paying Job', emoji: '💰' },
  { id: 'govt', label: 'Government Job', emoji: '🏛️' },
  { id: 'startup', label: 'Startup / Entrepreneurship', emoji: '🚀' },
  { id: 'higher_studies', label: 'Higher Studies', emoji: '🎓' },
  { id: 'skills', label: 'Skill Development', emoji: '🛠️' },
  { id: 'abroad', label: 'Study / Work Abroad', emoji: '🌍' },
]

export const GUIDANCE_TYPES = [
  { id: 'skill_roadmap', label: 'Skill Development Roadmap', emoji: '🗺️' },
  { id: 'job_prep', label: 'Job / Interview Prep', emoji: '💼' },
  { id: 'higher_studies', label: 'Higher Studies Guidance', emoji: '📖' },
  { id: 'entrepreneur', label: 'Entrepreneurship Path', emoji: '🚀' },
  { id: 'govt_exam', label: 'Government Exam Strategy', emoji: '📝' },
  { id: 'resume', label: 'Resume & LinkedIn Tips', emoji: '📄' },
]

export const CERTIFICATIONS = [
  { name: 'Google Data Analytics', provider: 'Coursera / Google', field: 'cs_it', year: 2026 },
  { name: 'AWS Cloud Practitioner', provider: 'Amazon', field: 'cs_it', year: 2026 },
  { name: 'Microsoft Azure Fundamentals', provider: 'Microsoft', field: 'cs_it', year: 2026 },
  { name: 'Meta Front-End Developer', provider: 'Coursera', field: 'cs_it', year: 2026 },
  { name: 'CFA Level 1 Prep', provider: 'CFA Institute', field: 'commerce', year: 2026 },
  { name: 'Digital Marketing Pro', provider: 'Google Skillshop', field: 'commerce', year: 2026 },
  { name: 'UPSC / SSC Strategy Bundle', provider: 'Unacademy / PW', field: 'govt', year: 2026 },
  { name: 'UI/UX Design Certificate', provider: 'Google / Coursera', field: 'design', year: 2026 },
]

export const FREE_COURSES = [
  { name: 'freeCodeCamp Full Stack', url: 'https://www.freecodecamp.org', field: 'cs_it' },
  { name: 'CS50 — Harvard (edX)', url: 'https://cs50.harvard.edu', field: 'cs_it' },
  { name: 'Khan Academy Economics', url: 'https://khanacademy.org', field: 'commerce' },
  { name: 'Google Digital Garage', url: 'https://learndigital.withgoogle.com', field: 'commerce' },
  { name: 'NPTEL (IIT lectures)', url: 'https://nptel.ac.in', field: 'science' },
  { name: 'SWAYAM Govt Courses', url: 'https://swayam.gov.in', field: 'govt' },
]

export const MOTIVATION_QUOTES = [
  { text: 'Small steps every day beat perfect plans you never start.', author: 'Mama' },
  { text: 'Your career is a marathon of experiments — each one teaches you.', author: 'Mama' },
  { text: 'Beta, comparison steals joy. Compare only with yesterday\'s you.', author: 'Mama' },
]

export const ROADMAP_TEMPLATES = {
  cs_it_high_pay: [
    { id: 'm1', title: 'Pick your stack', desc: 'Choose 1 language (Python/JS) + 1 framework. Depth beats breadth.', timeline: 'Week 1–2', skills: ['Programming basics'] },
    { id: 'm2', title: 'Build 2 portfolio projects', desc: 'Real apps on GitHub — recruiters love proof over certificates.', timeline: 'Week 3–8', skills: ['Git', 'APIs', 'Deployment'] },
    { id: 'm3', title: 'DSA fundamentals', desc: 'Arrays, trees, graphs — 30 min/day on LeetCode or NeetCode.', timeline: 'Week 4–12', skills: ['Data structures', 'Problem solving'] },
    { id: 'm4', title: 'Cloud certification', desc: 'AWS Cloud Practitioner or Azure Fundamentals — high ROI in 2026.', timeline: 'Month 2–3', skills: ['Cloud basics'] },
    { id: 'm5', title: 'Mock interviews', desc: '2 mock interviews/week — use Pramp or peer groups.', timeline: 'Month 3+', skills: ['Communication', 'System design intro'] },
    { id: 'm6', title: 'Apply strategically', desc: '10 tailored applications/week with customized resume.', timeline: 'Month 4+', skills: ['Resume', 'LinkedIn'] },
  ],
  cs_it_startup: [
    { id: 'm1', title: 'Validate an idea', desc: 'Talk to 10 potential users before writing code.', timeline: 'Week 1–2', skills: ['Customer discovery'] },
    { id: 'm2', title: 'Build MVP', desc: 'Smallest version that solves one pain point well.', timeline: 'Week 3–6', skills: ['Rapid prototyping'] },
    { id: 'm3', title: 'Launch & iterate', desc: 'Ship publicly, collect feedback, improve weekly.', timeline: 'Month 2+', skills: ['Product thinking'] },
    { id: 'm4', title: 'Learn business basics', desc: 'Revenue models, unit economics, pitch deck structure.', timeline: 'Month 2–3', skills: ['Business'] },
  ],
  commerce_govt: [
    { id: 'm1', title: 'Choose your exam', desc: 'SSC, Banking (IBPS), RBI, or State PSC — pick ONE first.', timeline: 'Week 1', skills: ['Exam research'] },
    { id: 'm2', title: 'Syllabus breakdown', desc: 'Chunk syllabus into weekly targets with revision slots.', timeline: 'Week 2', skills: ['Planning'] },
    { id: 'm3', title: 'Daily study block', desc: '4–6 focused hours: Quant + Reasoning + GA + English.', timeline: 'Month 1–6', skills: ['Discipline'] },
    { id: 'm4', title: 'Mock test rhythm', desc: '1 full mock/week, analyze mistakes same day.', timeline: 'Month 2+', skills: ['Test strategy'] },
    { id: 'm5', title: 'Current affairs habit', desc: '30 min daily — The Hindu / Indian Express summaries.', timeline: 'Daily', skills: ['General awareness'] },
  ],
  default: [
    { id: 'm1', title: 'Self-assessment', desc: 'List strengths, interests, and what energizes you vs drains you.', timeline: 'Week 1', skills: ['Self-awareness'] },
    { id: 'm2', title: 'Explore 3 career paths', desc: 'Watch interviews, read day-in-the-life posts, talk to 2 people in each field.', timeline: 'Week 2–3', skills: ['Research'] },
    { id: 'm3', title: 'Skill gap analysis', desc: 'Compare your skills vs job descriptions for target roles.', timeline: 'Week 4', skills: ['Gap analysis'] },
    { id: 'm4', title: 'Learn one high-value skill', desc: 'Pick ONE skill to go deep on for 30 days.', timeline: 'Month 2', skills: ['Focused learning'] },
    { id: 'm5', title: 'Build proof of work', desc: 'Project, internship, certification, or portfolio piece.', timeline: 'Month 2–3', skills: ['Portfolio'] },
    { id: 'm6', title: 'Network gently', desc: 'Connect with 5 professionals on LinkedIn — ask smart questions.', timeline: 'Month 3+', skills: ['Networking'] },
  ],
}

export function getEducationMeta(id) {
  return EDUCATION_LEVELS.find((e) => e.id === id) || { id, label: id, emoji: '📚' }
}

export function getFieldMeta(id) {
  return FIELD_OPTIONS.find((f) => f.id === id) || { id, label: id, emoji: '🎯' }
}

export function getLanguageMeta(id) {
  return LANGUAGE_OPTIONS.find((l) => l.id === id) || { id, label: 'English' }
}

export function pickRoadmapKey(profile) {
  const field = profile.field || 'default'
  const goal = profile.goals?.[0] || 'skills'

  if (field === 'cs_it' && goal === 'high_pay') return 'cs_it_high_pay'
  if (field === 'cs_it' && goal === 'startup') return 'cs_it_startup'
  if ((field === 'commerce' || goal === 'govt') && profile.goals.includes('govt')) return 'commerce_govt'
  return 'default'
}
