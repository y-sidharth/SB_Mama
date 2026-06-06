// Curated, offline-safe content. The API adapters (lib/) will try live calls
// first and fall back to this so the demo always looks full and never breaks.

// Hand-picked study / focus VODs — fixed uploads (NOT live streams, which break
// embeds with "live stream recording not available"). All validated embeddable.
export const STUDY_VIDEOS = [
  {
    id: 'lTRiuFIWV54',
    title: '1 A.M Study Session 📚 [lofi hip hop]',
    channel: 'Lofi Girl',
    thumb: 'https://i.ytimg.com/vi/lTRiuFIWV54/hqdefault.jpg',
  },
  {
    id: 'n61ULEU7CO0',
    title: 'Best of lofi hip hop 2021 ✨ [beats to relax/study to]',
    channel: 'Lofi Girl',
    thumb: 'https://i.ytimg.com/vi/n61ULEU7CO0/hqdefault.jpg',
  },
  {
    id: 'sjkrrmBnpGE',
    title: 'Ambient Study Music To Concentrate — 4 Hours',
    channel: 'Quiet Quest',
    thumb: 'https://i.ytimg.com/vi/sjkrrmBnpGE/hqdefault.jpg',
  },
]

export const MOOD_PLAYLISTS = [
  { id: 'calm', label: 'Calm rain', query: 'rain sounds for sleep and study', emoji: '🌧️' },
  { id: 'lofi', label: 'Lo-fi focus', query: 'lofi hip hop study beats', emoji: '🎧' },
  { id: 'piano', label: 'Soft piano', query: 'relaxing piano music study', emoji: '🎹' },
  { id: 'forest', label: 'Forest', query: 'forest nature sounds ambience', emoji: '🌲' },
]

// Faith-neutral verses on courage / patience / hope. Optional + respectful.
export const VERSES = [
  {
    text: 'You have the right to your actions, but never to the fruits of your actions. Act for the action’s sake.',
    source: 'Bhagavad Gita 2.47',
    theme: 'courage',
  },
  {
    text: 'Indeed, with hardship comes ease. Indeed, with hardship comes ease.',
    source: 'Qur’an 94:5–6',
    theme: 'hope',
  },
  {
    text: 'The mind is restless, but it can be trained by steady practice and by letting go.',
    source: 'Bhagavad Gita 6.35',
    theme: 'focus',
  },
  {
    text: 'And He found you lost and guided you.',
    source: 'Qur’an 93:7',
    theme: 'career',
  },
  {
    text: 'Set your heart on your work, but never on its reward.',
    source: 'Bhagavad Gita 2.47',
    theme: 'effort',
  },
]

export const verseByTheme = (theme) =>
  VERSES.find((v) => v.theme === theme) || VERSES[0]

// Tiny offline quiz bank (used if Open Trivia DB is unreachable).
export const QUIZ_FALLBACK = [
  {
    q: 'Which technique studies in 25-minute focused blocks with short breaks?',
    a: ['Pomodoro', 'Feynman', 'Cornell', 'Leitner'],
    correct: 0,
  },
  {
    q: 'Recalling info from memory (vs re-reading) is called…',
    a: ['Active recall', 'Cramming', 'Highlighting', 'Skimming'],
    correct: 0,
  },
  {
    q: 'Reviewing material at increasing intervals is…',
    a: ['Spaced repetition', 'Bingeing', 'Multitasking', 'Speed-reading'],
    correct: 0,
  },
]

export const SUBJECTS = [
  'Maths',
  'Physics',
  'Chemistry',
  'Biology',
  'Coding',
  'History',
  'Economics',
  'English',
]

export const LANGUAGES = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिंदी' },
  { id: 'es', label: 'Español' },
  { id: 'ar', label: 'العربية' },
]
