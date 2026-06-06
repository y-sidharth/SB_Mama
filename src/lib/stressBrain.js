import {
  ACTION_PLANS,
  FUN_VIDEOS,
  MOTIVATIONAL_VIDEOS,
  RELAXATION_SONGS,
  pickVideos,
  youtubeSearch,
  youtubeWatch,
} from '../data/stressContent'
import { stressById } from '../data/stressTypes'
import { classifyReply } from '../data/mamaScript'

const OPENINGS = {
  confidence:
    "That voice in your head saying you're not enough? It's lying, beta. Confidence grows in small, honest steps — not overnight. I'm right here while we find yours.",
  time:
    "Feeling like there's never enough hours — that's exhaustion talking, not failure. We don't need to do everything today. Just the next right thing.",
  personal:
    "Heart things hurt the deepest, and I'm so glad you brought this to me. Whatever it is — love, family, friends, loneliness — you don't have to carry it alone.",
  financial:
    "Money stress sits heavy in the chest, I know. You're not bad with money for feeling this — let's turn the fog into something you can actually see and soften.",
  career:
    "Career anxiety usually means you care about your future — that's not weakness. You don't need the whole map today, love. Just the next honest step.",
  academic:
    "Exam pressure can feel like one giant wave. But waves pass — and you don't have to swim the whole ocean tonight. One small study block at a time.",
  other:
    "Thank you for trusting me with this. Whatever's weighing on you is allowed to be here. Tell me more — I'm listening with my whole heart.",
}

const FOLLOWUPS = {
  confidence: {
    text: "When did you start doubting yourself most — was it comparison, a setback, or something someone said? Naming it helps us loosen its grip.",
    quick: [
      { label: 'Comparison on social media', action: { say: 'social-comparison' } },
      { label: 'Failed at something recently', action: { say: 'recent-fail' } },
      { label: 'Show me relief options', action: { say: 'show-relief' } },
    ],
  },
  'social-comparison': {
    text: "Social media shows everyone's highlight reel — not their 2 a.m. doubts. Try a 24-hour scroll break and one thing you're proud of today. Small, but real.",
    quick: [{ label: 'Show relief options', action: { say: 'show-relief' } }],
  },
  'recent-fail': {
    text: "A setback is data, not a verdict on your worth. Every person you admire has a pile of failures behind them. What would you tell a friend in your shoes?",
    quick: [{ label: 'Show relief options', action: { say: 'show-relief' } }],
  },
  'show-relief': { showSuggestions: true },
}

function buildSuggestions(typeId) {
  const mot = pickVideos(typeId, MOTIVATIONAL_VIDEOS, 1)[0]
  const fun = pickVideos(typeId, FUN_VIDEOS, 1)[0]
  const songs = RELAXATION_SONGS.slice(0, 3)
  const plans = ACTION_PLANS[typeId] || ACTION_PLANS.other

  return [
    {
      id: 'breathe',
      type: 'breathe',
      emoji: '🌬️',
      title: 'Breathe with Mama',
      desc: '3-minute guided breathing — the 3D orb leads every inhale',
      action: 'breathe',
      tint: '#9DB89A',
    },
    mot && {
      id: 'mot-' + mot.id,
      type: 'video',
      emoji: '✨',
      title: 'Motivation pick',
      desc: mot.title,
      url: youtubeWatch(mot.id),
      thumb: mot.thumb,
      tint: '#F2B85C',
    },
    ...songs.map((s) => ({
      id: 'song-' + s.id,
      type: 'song',
      emoji: s.emoji,
      title: s.label,
      desc: 'Open calming playlist on YouTube',
      url: youtubeSearch(s.query),
      tint: '#A8C4D4',
    })),
    fun && {
      id: 'fun-' + fun.id,
      type: 'fun',
      emoji: '😊',
      title: 'Lighten the mood',
      desc: fun.title,
      url: youtubeWatch(fun.id),
      thumb: fun.thumb,
      tint: '#DD6B4E',
    },
    {
      id: 'plan',
      type: 'action',
      emoji: '📝',
      title: 'Your action plan',
      desc: plans[0],
      steps: plans,
      tint: '#9DB89A',
    },
  ].filter(Boolean)
}

export function stressOpening(typeId) {
  const type = stressById(typeId)
  const seed = type?.seed || typeId || 'other'
  return {
    text: OPENINGS[seed] || OPENINGS.other,
    quick: [
      { label: 'Tell me more', action: { say: 'followup' } },
      { label: 'What can I do right now?', action: { say: 'show-relief' } },
      { label: 'I need to breathe', action: { go: 'breathe' } },
    ],
    suggestions: null,
    stressType: typeId,
  }
}

export function stressReply({ intent, userText, stressType, history = [] }) {
  if (userText && !intent) {
    const detected = stressType || stressFromCustomText(userText)
    const classified = classifyReply(userText)
    return {
      ...classified,
      suggestions: buildSuggestions(detected),
      stressType: detected,
      quick: [
        ...(classified.quick || []),
        { label: 'Show relief options', action: { say: 'show-relief' } },
      ],
    }
  }

  if (intent === 'followup') {
    const f = FOLLOWUPS[stressType] || FOLLOWUPS.confidence
    return { ...f, suggestions: null, stressType }
  }

  if (intent === 'show-relief' || FOLLOWUPS[intent]?.showSuggestions) {
    const type = stressById(stressType) || stressById('other')
    return {
      text: "Here are some things that might help right now, love — pick whatever feels gentle. No pressure to do them all.",
      quick: [
        { label: 'I feel a little better', action: { say: 'better' } },
        { label: 'Talk more', action: { say: 'followup' } },
      ],
      suggestions: buildSuggestions(type?.seed || 'other'),
      stressType,
    }
  }

  const sub = FOLLOWUPS[intent]
  if (sub) {
    const r = { ...sub, stressType }
    if (sub.showSuggestions) r.suggestions = buildSuggestions(stressType || 'other')
    return r
  }

  if (intent === 'better') {
    return {
      text: "That's my brave beta. 💛 Even a small shift counts — your nervous system needed that. Come back anytime the weight returns.",
      quick: [
        { label: 'Check in again later', action: { say: 'followup' } },
        { label: 'More relief options', action: { say: 'show-relief' } },
      ],
      suggestions: null,
      stressType,
    }
  }

  return stressOpening(stressType || 'other')
}

export function stressFromCustomText(text) {
  const t = text.toLowerCase()
  if (/confiden|enough|imposter|compare|ugly|stupid|worthless/.test(t)) return 'confidence'
  if (/time|deadline|late|overwhelm|busy|schedule|procrastin/.test(t)) return 'time'
  if (/lonely|love|breakup|family|friend|relationship|heart/.test(t)) return 'personal'
  if (/money|rent|debt|broke|afford|bill|financial/.test(t)) return 'financial'
  if (/career|job|placement|interview|future|intern/.test(t)) return 'career'
  if (/exam|study|grade|marks|assignment|test|syllabus/.test(t)) return 'academic'
  return 'other'
}
