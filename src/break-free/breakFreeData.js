export const ADDICTION_TYPES = [
  { id: 'smoking', label: 'Smoking / Vaping', emoji: '🚬', color: '#A8C4D4' },
  { id: 'alcohol', label: 'Alcohol', emoji: '🍺', color: '#F2B85C' },
  { id: 'social_media', label: 'Social Media', emoji: '📱', color: '#9DB89A' },
  { id: 'screen_time', label: 'Screen / Gaming', emoji: '🎮', color: '#DD6B4E' },
  { id: 'junk_food', label: 'Junk Food / Sugar', emoji: '🍔', color: '#F2B85C' },
  { id: 'gambling', label: 'Gambling', emoji: '🎰', color: '#DD6B4E' },
  { id: 'pornography', label: 'Adult Content', emoji: '🔒', color: '#8A7A70' },
  { id: 'caffeine', label: 'Caffeine Overuse', emoji: '☕', color: '#A8C4D4' },
  { id: 'procrastination', label: 'Procrastination', emoji: '⏰', color: '#9DB89A' },
  { id: 'shopping', label: 'Impulsive Shopping', emoji: '🛍️', color: '#F2B85C' },
  { id: 'nail_biting', label: 'Nail Biting / Picking', emoji: '✋', color: '#A8C4D4' },
  { id: 'drugs', label: 'Substance Use', emoji: '💊', color: '#DD6B4E' },
]

export const TRIGGER_OPTIONS = [
  'Stress', 'Boredom', 'Loneliness', 'Social pressure', 'Late night',
  'After meals', 'Work breaks', 'Anxiety', 'Celebration', 'Habit cue',
]

export const SEVERITY_OPTIONS = [
  { id: 'mild', label: 'Mild', desc: 'I want to cut back before it grows' },
  { id: 'moderate', label: 'Moderate', desc: 'It affects my daily life sometimes' },
  { id: 'severe', label: 'Strong', desc: 'It feels hard to control right now' },
]

export const GOAL_OPTIONS = [
  { id: 'quit', label: 'Quit completely', emoji: '🎯', desc: 'Zero tolerance — I want freedom' },
  { id: 'reduce', label: 'Reduce gradually', emoji: '📉', desc: 'Smaller steps, steady progress' },
  { id: 'awareness', label: 'Build awareness', emoji: '🪞', desc: 'Understand triggers first, then act' },
]

export const RECOVERY_STRATEGIES = [
  {
    id: 'cold_turkey',
    label: 'Cold Turkey',
    emoji: '❄️',
    desc: 'Stop completely with a clear quit date',
    bestFor: ['smoking', 'alcohol', 'caffeine', 'gambling'],
  },
  {
    id: 'gradual_reduction',
    label: 'Gradual Reduction',
    emoji: '📉',
    desc: 'Cut back 10–20% each week until free',
    bestFor: ['social_media', 'junk_food', 'screen_time', 'caffeine'],
  },
  {
    id: 'replacement_habit',
    label: 'Replacement Habit',
    emoji: '🔄',
    desc: 'Swap the urge with a healthier action',
    bestFor: ['nail_biting', 'junk_food', 'procrastination', 'smoking'],
  },
  {
    id: 'urge_surfing',
    label: 'Urge Surfing',
    emoji: '🌊',
    desc: 'Ride cravings like waves — they pass in 15–20 min',
    bestFor: ['smoking', 'alcohol', 'pornography', 'gambling', 'drugs'],
  },
  {
    id: 'mindfulness',
    label: 'Mindfulness & Breath',
    emoji: '🧘',
    desc: 'Pause, breathe, observe without acting',
    bestFor: ['stress', 'anxiety', 'social_media', 'procrastination'],
  },
  {
    id: 'exercise',
    label: 'Move When Craving Hits',
    emoji: '🏃',
    desc: 'Walk, stretch, or 10 jumping jacks to reset',
    bestFor: ['smoking', 'junk_food', 'screen_time', 'procrastination'],
  },
  {
    id: 'journaling',
    label: 'Trigger Journal',
    emoji: '📝',
    desc: 'Log when, where, and why urges appear',
    bestFor: ['awareness', 'gambling', 'shopping', 'alcohol'],
  },
  {
    id: 'accountability',
    label: 'Accountability Partner',
    emoji: '🤝',
    desc: 'Share progress with someone you trust',
    bestFor: ['alcohol', 'gambling', 'drugs', 'pornography'],
  },
  {
    id: 'digital_detox',
    label: 'App Blocking / Limits',
    emoji: '🔒',
    desc: 'Use screen time limits and block triggers',
    bestFor: ['social_media', 'screen_time', 'pornography', 'gambling'],
  },
  {
    id: 'support_group',
    label: 'Support Groups',
    emoji: '👥',
    desc: 'Connect with others on the same journey',
    bestFor: ['alcohol', 'drugs', 'gambling', 'smoking'],
  },
  {
    id: 'professional_help',
    label: 'Professional Help',
    emoji: '🩺',
    desc: 'Therapist, counselor, or helpline support',
    bestFor: ['severe', 'drugs', 'alcohol', 'gambling'],
  },
  {
    id: 'reward_system',
    label: 'Reward Yourself',
    emoji: '🎁',
    desc: 'Celebrate small wins with non-trigger rewards',
    bestFor: ['reduce', 'quit', 'shopping', 'junk_food'],
  },
]

export const DAILY_CHALLENGES = [
  { id: 'breathe_3', title: '3 Mindful Breaths', desc: 'When an urge hits, pause and take 3 slow breaths', points: 10, emoji: '🌬️' },
  { id: 'no_social_2h', title: '2-Hour Social Detox', desc: 'Stay off social apps for 2 hours today', points: 15, emoji: '📵' },
  { id: 'walk_15', title: '15-Min Walk', desc: 'Replace a craving moment with a short walk', points: 15, emoji: '🚶' },
  { id: 'gratitude_3', title: '3 Gratitudes', desc: 'Write 3 things you\'re grateful for today', points: 10, emoji: '💛' },
  { id: 'water_urge', title: 'Water Instead', desc: 'Drink a full glass of water when urge strikes', points: 10, emoji: '💧' },
  { id: 'call_friend', title: 'Reach Out', desc: 'Call or message someone who supports you', points: 20, emoji: '📞' },
  { id: 'journal_trigger', title: 'Log a Trigger', desc: 'Write what triggered an urge and how you responded', points: 15, emoji: '📝' },
  { id: 'sleep_early', title: 'Wind Down Early', desc: 'Start bedtime routine 30 min earlier tonight', points: 15, emoji: '🌙' },
  { id: 'healthy_meal', title: 'One Healthy Meal', desc: 'Eat one nourishing meal mindfully today', points: 10, emoji: '🥗' },
  { id: 'cold_shower', title: 'Cold Splash Reset', desc: 'Splash cold water on face when craving peaks', points: 10, emoji: '❄️' },
  { id: 'no_trigger_zone', title: 'Avoid Trigger Zone', desc: 'Skip one place/situation that triggers you', points: 20, emoji: '🚫' },
  { id: 'affirmation', title: 'Power Affirmation', desc: 'Say "I am stronger than this urge" 5 times', points: 10, emoji: '💪' },
]

export const BADGES = [
  { id: 'day1', label: 'Day 1 Warrior', emoji: '🌱', desc: 'Logged your first clean day', pointsNeeded: 0, streakNeeded: 1 },
  { id: 'streak3', label: '3-Day Spark', emoji: '✨', desc: '3 days of progress', streakNeeded: 3 },
  { id: 'streak7', label: 'Week Strong', emoji: '🔥', desc: '7-day streak!', streakNeeded: 7 },
  { id: 'streak14', label: 'Fortnight Hero', emoji: '🏅', desc: 'Two weeks of dedication', streakNeeded: 14 },
  { id: 'streak30', label: 'Month Master', emoji: '👑', desc: '30 days — incredible!', streakNeeded: 30 },
  { id: 'points50', label: "Mama's Hug", emoji: '🤗', desc: 'Earned 50 reward points', pointsNeeded: 50 },
  { id: 'points100', label: 'Century Club', emoji: '💯', desc: '100 points collected', pointsNeeded: 100 },
  { id: 'challenge5', label: 'Challenge Champ', emoji: '🏆', desc: 'Completed 5 daily challenges', challengesNeeded: 5 },
  { id: 'perfect_week', label: 'Perfect Week', emoji: '⭐', desc: '7 challenges in 7 days', challengesNeeded: 7 },
]

export const COPING_TIPS = [
  { title: 'HALT Check', body: 'Ask: Am I Hungry, Angry, Lonely, or Tired? Fix that first — urges often mask a basic need.' },
  { title: '15-Minute Rule', body: 'Tell yourself "just 15 more minutes." Most cravings fade within that window.' },
  { title: 'Change Your Scene', body: 'Leave the room, step outside, or switch activities. Environment shapes behavior.' },
  { title: 'Play the Tape Forward', body: 'Visualize how you\'ll feel 1 hour after giving in vs. 1 hour after resisting.' },
  { title: 'Tiny Victory', body: 'Every resisted urge is a rep for your willpower muscle. Count it, celebrate it.' },
]

export function getAddictionMeta(id) {
  return ADDICTION_TYPES.find((a) => a.id === id) || { id, label: id, emoji: '🎯', color: '#F2B85C' }
}

export function getStrategyMeta(id) {
  return RECOVERY_STRATEGIES.find((s) => s.id === id)
}

export function getTodayChallenge(seedDate = new Date()) {
  const day = seedDate.getDate() + seedDate.getMonth() * 31
  return DAILY_CHALLENGES[day % DAILY_CHALLENGES.length]
}
