// Curated stress-relief content — offline-safe, always works for hackathon demo.

export const MOTIVATIONAL_VIDEOS = [
  {
    id: 'ZXsQAXx_ao0',
    title: 'You Are Enough — Motivational Speech',
    channel: 'Motivation2Study',
    thumb: 'https://i.ytimg.com/vi/ZXsQAXx_ao0/hqdefault.jpg',
    tags: ['confidence', 'academic', 'career', 'other'],
  },
  {
    id: 'mgmVOuLgMP0',
    title: 'Believe in Yourself',
    channel: 'MotivationHub',
    thumb: 'https://i.ytimg.com/vi/mgmVOuLgMP0/hqdefault.jpg',
    tags: ['confidence', 'career', 'other'],
  },
  {
    id: 'TQMbvJNRpLE',
    title: 'Overcome Stress & Anxiety',
    channel: 'Motivation2Study',
    thumb: 'https://i.ytimg.com/vi/TQMbvJNRpLE/hqdefault.jpg',
    tags: ['academic', 'time', 'personal', 'other'],
  },
]

export const FUN_VIDEOS = [
  {
    id: 'nDq6TTFLEPL',
    title: 'Wholesome animal moments to reset your mood',
    channel: 'Feel Good',
    thumb: 'https://i.ytimg.com/vi/nDq6TTFLEPL/hqdefault.jpg',
    tags: ['personal', 'other', 'confidence', 'time'],
  },
  {
    id: 'l5806ByFIsM',
    title: 'Gentle comedy — laugh without guilt',
    channel: 'Comedy Clips',
    thumb: 'https://i.ytimg.com/vi/l5806ByFIsM/hqdefault.jpg',
    tags: ['personal', 'other'],
  },
]

export const RELAXATION_SONGS = [
  { id: 'calm', label: 'Calm rain ambience', query: 'rain sounds relaxation sleep', emoji: '🌧️' },
  { id: 'piano', label: 'Soft piano', query: 'relaxing piano music stress relief', emoji: '🎹' },
  { id: 'lofi', label: 'Lo-fi calm', query: 'lofi hip hop chill beats stress', emoji: '🎧' },
  { id: 'nature', label: 'Forest sounds', query: 'forest nature sounds meditation', emoji: '🌲' },
  { id: 'hindi', label: 'Hindi calming', query: 'hindi calming music meditation', emoji: '🪷' },
]

export const ACTION_PLANS = {
  confidence: [
    'Write 3 things you did well today — even tiny wins count.',
    'Pick one skill and practice it for 15 minutes without comparing.',
    'Say one kind thing to yourself out loud before bed.',
  ],
  time: [
    'List your top 3 tasks — do only #1 for the next 25 minutes.',
    'Say no to one non-essential thing this week.',
    'Set a "shutdown time" tonight — no work after that.',
  ],
  personal: [
    'Send one honest message to someone you trust.',
    'Write what you feel without sending it — just release.',
    'Take a 10-minute walk with no phone.',
  ],
  financial: [
    'Open your Money Map and name one number you can control today.',
    'List expenses — just list, no judgment for 5 minutes.',
    'Identify one subscription you could pause this month.',
  ],
  career: [
    'Spend 20 minutes researching one role that mildly interests you.',
    'Update one line on your resume — just one.',
    'Message one person in a field you admire — a simple hello.',
  ],
  academic: [
    'Break study into one 25-minute block on the easiest topic.',
    'Write the very next physical action — not the whole syllabus.',
    'Sleep before you cram — rest is part of the strategy.',
  ],
  other: [
    'Name the feeling out loud — naming it reduces its power.',
    'Do one small kind thing for yourself in the next hour.',
    'Tell Mama more — I am listening, love.',
  ],
}

export function pickVideos(typeId, pool, count = 1) {
  const tagged = pool.filter((v) => v.tags.includes(typeId) || v.tags.includes('other'))
  return tagged.slice(0, count)
}

export function youtubeWatch(id) {
  return `https://www.youtube.com/watch?v=${id}`
}

export function youtubeSearch(q) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`
}

export function youtubeThumb(id) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}
