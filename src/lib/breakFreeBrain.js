import { buildMamaWelcome } from '../break-free/breakFreeSuggestions'
import { COPING_TIPS, getTodayChallenge } from '../break-free/breakFreeData'

const OPENING = {
  text: "Hello beta — Break Free is your safe space. No shame here, only progress. Tell me what's on your mind, or tap a quick option below.",
  quick: [
    { label: 'Craving right now', action: { say: 'craving-now' } },
    { label: 'How to stay motivated?', action: { say: 'motivation' } },
    { label: 'I had a setback', action: { say: 'relapse' } },
  ],
}

const SAY = {
  cravings: {
    text: "Cravings are waves, not commands — they rise, peak, and fall in about 15–20 minutes. Breathe slowly, change your environment, or try urge surfing: notice the feeling without acting. You've got this.",
    quick: [
      { label: 'Urge surfing steps', action: { say: 'urge-surf' } },
      { label: 'HALT check', action: { say: 'halt' } },
      { label: 'I resisted!', action: { say: 'celebrate' } },
    ],
  },
  'craving-now': {
    text: "I hear you — the urge feels loud right now. Pause. Feet on the floor. Three slow breaths. You don't have to act on this feeling. Can you wait just 15 minutes? I'll be right here.",
    quick: [
      { label: '15-min timer mindset', action: { say: '15min' } },
      { label: 'Change my scene', action: { say: 'change-scene' } },
      { label: 'Call someone', action: { say: 'reach-out' } },
    ],
  },
  'urge-surf': {
    text: "Urge surfing: 1) Notice where you feel it in your body 2) Name it — 'this is a craving' 3) Breathe into it without fighting 4) Watch it soften. You are the sky; the urge is just a cloud passing.",
    quick: [
      { label: 'It passed!', action: { say: 'celebrate' } },
      { label: 'Still struggling', action: { say: 'craving-now' } },
    ],
  },
  halt: {
    text: "HALT: Hungry? Angry? Lonely? Tired? Often we reach for habits when a basic need is unmet. Fix the root — eat, rest, call a friend — and the urge often quiets on its own.",
    quick: [{ label: 'Craving again', action: { say: 'craving-now' } }],
  },
  '15min': {
    text: "Set a mental timer: 'Just 15 minutes.' Drink water, walk to another room, or do 10 jumping jacks. When the timer's up, check in — most people find the peak has passed.",
    quick: [{ label: 'It worked!', action: { say: 'celebrate' } }],
  },
  'change-scene': {
    text: "Stand up. Leave the room. Step outside if you can. Cravings are tied to place and routine — breaking the scene breaks the loop. Even 2 minutes in fresh air helps.",
    quick: [{ label: 'Feeling better', action: { say: 'celebrate' } }],
  },
  'reach-out': {
    text: "Text or call someone you trust: 'Hey, I'm having a tough moment.' You don't need to explain everything — connection alone weakens the urge. You're not alone in this.",
    quick: [],
  },
  relapse: {
    text: "A slip is not a failure — it's data. What triggered it? What can we learn? Reset tomorrow with kindness, not guilt. Progress isn't a straight line, beta. You're still in the fight.",
    quick: [
      { label: 'Log what happened', action: { say: 'journal-trigger' } },
      { label: 'Fresh start tomorrow', action: { say: 'fresh-start' } },
    ],
  },
  'fresh-start': {
    text: "Tomorrow is a clean page. Tonight: rest, hydrate, and forgive yourself. Mama's tracking your journey — one day doesn't erase your progress. Ready when you are. ❤️",
    quick: [{ label: 'Thank you Mama', action: { say: 'motivation' } }],
  },
  motivation: {
    text: "Remember why you started. Every resisted urge is proof you're stronger than you think. Look at your streak, your points, your badges — that's real growth. I'm proud of you.",
    quick: [
      { label: 'Daily challenge help', action: { say: 'challenge-tips' } },
      { label: 'Craving tips', action: { say: 'cravings' } },
    ],
  },
  'challenge-tips': {
    text: `Today's challenge is a small win waiting for you. Break it into tiny steps — you don't need perfection, just effort. Each completed challenge earns points and builds your streak.`,
    quick: [{ label: 'I completed it!', action: { say: 'celebrate' } }],
  },
  celebrate: {
    text: "YES! 🌟 That took real strength. Log it in your daily check-in and claim your challenge reward. Every victory matters — I'm celebrating with you!",
    quick: [
      { label: 'What badge is next?', action: { say: 'badges' } },
      { label: 'Keep going', action: { say: 'motivation' } },
    ],
  },
  badges: {
    text: "Badges unlock as you build streaks, earn points, and complete challenges. Check your Rewards section — each one is proof of how far you've come. The next one is closer than you think.",
    quick: [],
  },
  'journal-trigger': {
    text: "Write: What happened? Where were you? How did you feel before and after? Patterns reveal themselves on paper — and that knowledge is power for next time.",
    quick: [],
  },
}

export function breakFreeOpening(profile) {
  if (profile?.intakeComplete && profile.addictions?.length) {
    return buildMamaWelcome(profile)
  }
  return OPENING
}

export function breakFreeReply({ intent, userText, profile }) {
  if (intent && SAY[intent]) return SAY[intent]

  const lower = (userText || '').toLowerCase()

  if (/crav|urge|want to|need to (smoke|drink|scroll|eat|gamble)/i.test(lower)) {
    return SAY['craving-now']
  }
  if (/slip|relapse|failed|gave in|messed up/i.test(lower)) {
    return SAY.relapse
  }
  if (/motivat|keep going|hard|struggling/i.test(lower)) {
    return SAY.motivation
  }
  if (/challenge|reward|points|badge/i.test(lower)) {
    return SAY['challenge-tips']
  }
  if (/breath|calm|meditat/i.test(lower)) {
    return SAY['urge-surf']
  }

  const tip = COPING_TIPS[Math.floor(Math.random() * COPING_TIPS.length)]
  const challenge = getTodayChallenge()

  return {
    text: `${tip.body} And remember — today's challenge "${challenge.title}" is a gentle nudge toward progress. You can do this, beta.`,
    quick: [
      { label: 'Craving help', action: { say: 'craving-now' } },
      { label: 'I slipped', action: { say: 'relapse' } },
      { label: 'Motivate me', action: { say: 'motivation' } },
    ],
  }
}
