// Local "Mama" brain — used as the graceful fallback when no LLM key is set
// (and the offline-first default for the demo). Mirrors the persona prompt:
// 1) acknowledge feeling  2) name the need  3) ONE doable suggestion
// 4) 2–4 short tappable quick replies. Warm, 2–4 lines, never a lecture.

// A quick reply is { label, action }. Actions are interpreted by App.
// action types: { say }, { go: 'focus' | 'breathe' | 'finance' | 'summary' | 'home' }

const GREETINGS = {
  overwhelmed:
    "That sounds like a lot to carry at once, love. When everything piles up, we don’t lift it all — we lift one corner. Let’s pick the single thing pressing hardest right now.",
  focus:
    "Your mind’s buzzing and won’t settle — that’s so normal, and it isn’t a flaw in you. Focus comes back in small windows, not all at once. Want to try one gentle 25-minute window with me?",
  lonely:
    "I’m really glad you told me. Lonely is heavy, and feeling it doesn’t mean you’ll always feel it. You reached out — that counts. I’m right here with you.",
  money:
    "Money stress sits in the chest, I know. You’re not bad with money for feeling this — it’s just unmapped right now. Let’s turn the fog into a few small numbers you can see.",
  career:
    "Feeling lost about the path ahead is uncomfortable, but it usually means you’re growing, not failing. You don’t need the whole map — just the next honest step.",
  habit:
    "Fighting a habit takes real courage, and slipping isn’t starting over. Every time you notice the urge, you’re already winning a little. Let’s make the next hour kinder, not perfect.",
  default:
    "I’m here, love. Whatever it is, we’ll take it one small piece at a time. Tell me where it hurts most.",
}

const QUICK = {
  overwhelmed: [
    { label: 'Help me focus on one thing', action: { say: 'focus' } },
    { label: 'I just need to breathe', action: { go: 'breathe' } },
    { label: 'Money’s part of it', action: { go: 'finance' } },
  ],
  focus: [
    { label: 'Start a 25-min focus', action: { go: 'focus' } },
    { label: 'Why can’t I concentrate?', action: { say: 'why' } },
    { label: 'Give me one tip', action: { say: 'tip' } },
  ],
  lonely: [
    { label: 'Tell me more', action: { say: 'more' } },
    { label: 'One small thing I can do', action: { say: 'tip' } },
    { label: 'Help me breathe', action: { go: 'breathe' } },
  ],
  money: [
    { label: 'Map my money', action: { go: 'finance' } },
    { label: 'One tip to start', action: { say: 'tip' } },
    { label: 'It’s stressing me out', action: { say: 'more' } },
  ],
  career: [
    { label: 'What’s my next step?', action: { say: 'tip' } },
    { label: 'I feel behind everyone', action: { say: 'more' } },
    { label: 'Help me focus today', action: { go: 'focus' } },
  ],
  habit: [
    { label: 'I had a slip', action: { say: 'slip' } },
    { label: 'Distract me for 5 min', action: { go: 'breathe' } },
    { label: 'One tiny next step', action: { say: 'tip' } },
  ],
  default: [
    { label: 'I’m overwhelmed', action: { say: 'overwhelmed' } },
    { label: 'I can’t focus', action: { say: 'focus' } },
    { label: 'I just need to breathe', action: { go: 'breathe' } },
  ],
}

// Follow-up replies for the common "say" intents.
const FOLLOWUPS = {
  tip: {
    text:
      "Here’s one small thing: set a timer for 10 minutes and do only the easiest part of the task. Starting is the hard bit — momentum does the rest. Want me to time it?",
    quick: [
      { label: 'Start a 25-min focus', action: { go: 'focus' } },
      { label: 'Another tip', action: { say: 'tip2' } },
      { label: 'I’d rather breathe first', action: { go: 'breathe' } },
    ],
  },
  tip2: {
    text:
      "Try this: write the very next physical action, not the goal. Not “study chapter 4” — “open the book to page 40.” Small enough that you can’t say no. Shall we begin?",
    quick: [
      { label: 'Okay, start focus', action: { go: 'focus' } },
      { label: 'Show me a calm video', action: { go: 'focus' } },
      { label: 'Thanks, Mama', action: { say: 'thanks' } },
    ],
  },
  why: {
    text:
      "Usually it’s not weakness — it’s an overloaded mind asking for a break, or a task that feels too big. Both are fixable. Shrink the task or rest the mind first. Which feels truer right now?",
    quick: [
      { label: 'Shrink the task', action: { say: 'tip' } },
      { label: 'Rest my mind', action: { go: 'breathe' } },
      { label: 'Just start a session', action: { go: 'focus' } },
    ],
  },
  more: {
    text:
      "Take your time — there’s no rush here. Whatever you’re feeling is allowed, and you don’t have to fix it this second. I’m listening. What’s the hardest part of it for you?",
    quick: [
      { label: 'One thing that’d help', action: { say: 'tip' } },
      { label: 'Help me breathe', action: { go: 'breathe' } },
      { label: 'I feel a bit better', action: { say: 'thanks' } },
    ],
  },
  slip: {
    text:
      "A slip is data, not failure, love — it tells us the urge had a trigger we can plan around next time. Be as gentle with yourself as you’d be with a friend. What happened just before?",
    quick: [
      { label: 'Give me a 5-min reset', action: { go: 'breathe' } },
      { label: 'One tiny next step', action: { say: 'tip' } },
      { label: 'Thanks, Mama', action: { say: 'thanks' } },
    ],
  },
  thanks: {
    text:
      "Always, love. You did the brave thing by checking in with yourself today. I’m proud of you — come back whenever the weight gets heavy. 💛",
    quick: [
      { label: 'See my session card', action: { go: 'summary' } },
      { label: 'Back home', action: { go: 'home' } },
      { label: 'One more breather', action: { go: 'breathe' } },
    ],
  },
  // routing seeds so a quick reply can pivot the topic
  focus: { redirect: 'focus' },
  overwhelmed: { redirect: 'overwhelmed' },
}

// --- Intent-aware local brain --------------------------------------------
// When the live AI is unreachable, we still feel alive: classify the typed
// message and answer from a topic bank (with variation), instead of one line.

const INTENT_KEYWORDS = {
  crisis: ['suicide', 'kill myself', 'end it all', 'want to die', 'dont want to live', 'no reason to live', 'hurt myself', 'self harm', 'self-harm'],
  money: ['money', 'rent', 'broke', 'salary', 'afford', 'debt', 'loan', 'budget', 'fees', 'expensive', 'rupees', 'cash', 'spend', 'savings', 'emi', 'bills'],
  career: ['career', 'job', 'future', 'engineering', 'placement', 'internship', 'resume', 'interview', 'degree', 'profession', 'which field', 'what should i do after', 'no direction', 'lost on'],
  study: ['study', 'exam', 'exams', 'focus', 'concentrate', 'distract', 'homework', 'assignment', 'syllabus', 'revise', 'revision', 'test', 'marks', 'grades', 'procrastin'],
  habit: ['smoking', 'smoke', 'cigarette', 'drink', 'alcohol', 'vape', 'gambling', 'gamble', 'porn', 'scrolling', 'phone addict', 'junk', 'sugar', 'addict', 'quit', 'urge', 'relapse', 'craving'],
  lonely: ['lonely', 'alone', 'friend', 'friends', 'breakup', 'break up', 'love', 'family', 'fight', 'miss', 'nobody', 'isolated', 'left out', 'heartbroken'],
  overwhelmed: ['overwhelmed', 'stress', 'stressed', 'anxious', 'anxiety', 'panic', 'too much', "can't cope", 'pressure', 'burnt out', 'burnout', 'exhausted', 'tired'],
}

const CRISIS_REPLY = {
  text:
    "I’m really glad you said this to me, and I’m worried about you, love. You don’t have to carry this alone right now — please reach out to someone you trust or a local helpline today. I’ll stay right here with you.",
  quick: [
    { label: 'Help me find a helpline', action: { say: 'helpline' } },
    { label: 'Just breathe with me', action: { go: 'breathe' } },
    { label: 'Stay and talk', action: { say: 'more' } },
  ],
}

const INTENT_BANKS = {
  money: [
    {
      text:
        "Money stress is so real, and feeling it doesn’t make you bad with money — it just means it’s unmapped. Let’s turn the worry into a few small numbers you can actually see. Want to map it together?",
      quick: [
        { label: 'Map my money', action: { go: 'finance' } },
        { label: 'One tip to start', action: { say: 'money-tip' } },
        { label: 'It’s really heavy', action: { say: 'more' } },
      ],
    },
    {
      text:
        "I hear the weight of this. When cash feels tight, the fog is the worst part — so let’s shrink it. Even a 2-minute budget snapshot can make tomorrow feel lighter. Shall we?",
      quick: [
        { label: 'Open money snapshot', action: { go: 'finance' } },
        { label: 'Give me one money tip', action: { say: 'money-tip' } },
        { label: 'I need to breathe first', action: { go: 'breathe' } },
      ],
    },
  ],
  'money-tip': [
    {
      text:
        "Try the ‘pay yourself first’ trick: the moment money comes in, set aside even 10% before anything else. Small, automatic, and it builds a cushion against the panic. Want to see it on your numbers?",
      quick: [
        { label: 'Show me on my budget', action: { go: 'finance' } },
        { label: 'Another tip', action: { say: 'money-tip' } },
        { label: 'Thanks, Mama', action: { say: 'thanks' } },
      ],
    },
  ],
  career: [
    {
      text:
        "Feeling lost about your path usually means you’re growing, not failing, love. You don’t need the whole map — just the next honest step. Want me to help you find it?",
      quick: [
        { label: 'Find my next step', action: { say: 'career-tip' } },
        { label: 'I feel behind everyone', action: { say: 'more' } },
        { label: 'Help me focus today', action: { go: 'focus' } },
      ],
    },
    {
      text:
        "So many bright people feel exactly this after a degree — it’s a fork, not a dead end. Let’s trade the big scary question for one small experiment this week. Sound okay?",
      quick: [
        { label: 'Give me one experiment', action: { say: 'career-tip' } },
        { label: 'What are my options?', action: { say: 'career-tip' } },
        { label: 'Just breathe a sec', action: { go: 'breathe' } },
      ],
    },
  ],
  'career-tip': [
    {
      text:
        "Here’s a gentle one: pick ONE field that mildly excites you and spend 30 minutes reading what people in it actually do day-to-day. Curiosity beats pressure every time. Want a focus block to do it now?",
      quick: [
        { label: 'Start a focus block', action: { go: 'focus' } },
        { label: 'Another angle', action: { say: 'career-tip' } },
        { label: 'Thanks, Mama', action: { say: 'thanks' } },
      ],
    },
  ],
  study: [
    {
      text:
        "Your mind’s overloaded and won’t settle — that’s human, not a flaw. Focus comes back in small windows, not all at once. Want to try one gentle 25-minute block with me, video and all?",
      quick: [
        { label: 'Start a 25-min focus', action: { go: 'focus' } },
        { label: 'Why can’t I concentrate?', action: { say: 'study-tip' } },
        { label: 'I need a breather', action: { go: 'breathe' } },
      ],
    },
    {
      text:
        "Exams have a way of feeling like one giant mountain. So let’s not climb it — let’s take one small ledge. Pick the easiest topic and we’ll time just 25 minutes. Ready?",
      quick: [
        { label: 'Let’s start a session', action: { go: 'focus' } },
        { label: 'One study tip', action: { say: 'study-tip' } },
        { label: 'Calm me down first', action: { go: 'breathe' } },
      ],
    },
  ],
  'study-tip': [
    {
      text:
        "Try this: write the very next physical action, not the goal. Not ‘study chapter 4’ — ‘open the book to page 40.’ Small enough you can’t say no. Starting is the whole battle. Shall we begin?",
      quick: [
        { label: 'Okay, start focus', action: { go: 'focus' } },
        { label: 'Another tip', action: { say: 'study-tip' } },
        { label: 'Thanks, Mama', action: { say: 'thanks' } },
      ],
    },
  ],
  habit: [
    {
      text:
        "Fighting a habit takes real courage, and noticing the urge means you’re already winning a little. A slip is data, not failure. Let’s make the next hour kinder, not perfect — want a 5-minute reset?",
      quick: [
        { label: 'Give me a 5-min reset', action: { go: 'breathe' } },
        { label: 'I had a slip', action: { say: 'slip' } },
        { label: 'One tiny next step', action: { say: 'habit-tip' } },
      ],
    },
  ],
  'habit-tip': [
    {
      text:
        "When the craving rises, try ‘surf the urge’: set a 10-minute timer and just breathe through it without acting. Urges peak and fall like waves — you only have to outlast one. Want me to breathe with you?",
      quick: [
        { label: 'Breathe with me', action: { go: 'breathe' } },
        { label: 'Another idea', action: { say: 'habit-tip' } },
        { label: 'Thanks, Mama', action: { say: 'thanks' } },
      ],
    },
  ],
  lonely: [
    {
      text:
        "I’m really glad you told me. Lonely is heavy, and feeling it doesn’t mean you’ll always feel it — you reached out, and that counts. I’m right here with you. What’s sitting heaviest?",
      quick: [
        { label: 'Tell me more', action: { say: 'more' } },
        { label: 'One small thing I can do', action: { say: 'lonely-tip' } },
        { label: 'Help me breathe', action: { go: 'breathe' } },
      ],
    },
  ],
  'lonely-tip': [
    {
      text:
        "One tiny reach-out can shift a whole evening: send a single ‘hey, thinking of you’ to one person — no agenda. Connection often starts smaller than we expect. Want to sit with me a moment first?",
      quick: [
        { label: 'Breathe with me', action: { go: 'breathe' } },
        { label: 'I feel a little better', action: { say: 'thanks' } },
        { label: 'Tell me more', action: { say: 'more' } },
      ],
    },
  ],
  overwhelmed: [
    {
      text:
        "That sounds like a lot to carry at once, love. When everything piles up, we don’t lift it all — we lift one corner. Let’s pick the single thing pressing hardest right now.",
      quick: [
        { label: 'Help me focus on one thing', action: { go: 'focus' } },
        { label: 'I just need to breathe', action: { go: 'breathe' } },
        { label: 'Money’s part of it', action: { go: 'finance' } },
      ],
    },
    {
      text:
        "Breathe with me for a second — you’re allowed to put some of this down. We’ll take just the next small step, not the whole staircase. What feels most urgent?",
      quick: [
        { label: 'Calm my body first', action: { go: 'breathe' } },
        { label: 'Help me start studying', action: { go: 'focus' } },
        { label: 'Tell me more', action: { say: 'more' } },
      ],
    },
  ],
  helpline: [
    {
      text:
        "You can reach a trained, kind human any time. In India: iCall +91 9152987821, or KIRAN 1800-599-0019 (24/7). Elsewhere, findahelpline.com lists free local lines. You deserve support, love — please reach out.",
      quick: [
        { label: 'Stay and talk', action: { say: 'more' } },
        { label: 'Breathe with me', action: { go: 'breathe' } },
      ],
    },
  ],
}

// match a keyword at a word boundary (so "fees" matches "fees"/"fee structure"
// but never inside "feel"); phrases with spaces fall back to substring.
function hasKeyword(text, kw) {
  if (kw.includes(' ')) return text.includes(kw)
  return new RegExp('\\b' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text)
}

function classify(text) {
  // strip apostrophes so "don't"/"dont"/"don’t" all match the same keyword
  const t = (text || '').toLowerCase().replace(/['’]/g, '')
  if (INTENT_KEYWORDS.crisis.some((k) => hasKeyword(t, k))) return 'crisis'
  for (const intent of ['money', 'habit', 'career', 'study', 'lonely', 'overwhelmed']) {
    if (INTENT_KEYWORDS[intent].some((k) => hasKeyword(t, k))) return intent
  }
  return null
}

// pick a bank variant deterministically-ish so repeats vary
function pickVariant(arr, text) {
  if (arr.length === 1) return arr[0]
  const seedNum = (text || '').length % arr.length
  return arr[seedNum]
}

// Main entry for free-typed text in the local brain.
export function classifyReply(userText) {
  const intent = classify(userText)
  if (intent === 'crisis') return CRISIS_REPLY
  if (intent && INTENT_BANKS[intent]) return pickVariant(INTENT_BANKS[intent], userText)

  // genuinely unknown — warm, still offers concrete taps (never the dead-end line)
  return {
    text:
      "I hear you, and I’m really glad you told me. Let’s take just the next small step together — no pressure to solve it all now. Where shall we start?",
    quick: [
      { label: 'I’m overwhelmed', action: { say: 'overwhelmed' } },
      { label: 'Help me focus', action: { go: 'focus' } },
      { label: 'I just need to breathe', action: { go: 'breathe' } },
    ],
  }
}

export function mamaOpening(seed) {
  const key = GREETINGS[seed] ? seed : 'default'
  return {
    text: GREETINGS[key],
    quick: QUICK[key] || QUICK.default,
  }
}

// Resolve a "say" intent into Mama's next message.
export function mamaReply(intent, seed = 'default') {
  // pivot to a fresh topic opening
  if (GREETINGS[intent]) return mamaOpening(intent)

  const f = FOLLOWUPS[intent]
  if (f?.redirect) return mamaOpening(f.redirect)
  if (f) return { text: f.text, quick: f.quick }

  // topic banks (money-tip, career-tip, helpline, crisis, …)
  if (intent === 'crisis') return CRISIS_REPLY
  if (intent && INTENT_BANKS[intent]) return pickVariant(INTENT_BANKS[intent], intent)

  // free-typed text → classify it instead of a dead-end line
  return classifyReply(intent)
}
