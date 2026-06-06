import { RECOVERY_STRATEGIES, COPING_TIPS, getAddictionMeta } from './breakFreeData'

export function suggestStrategies(addictionIds, severity = 'moderate') {
  const scores = new Map()

  for (const strat of RECOVERY_STRATEGIES) {
    let score = 0
    for (const aid of addictionIds) {
      if (strat.bestFor.includes(aid)) score += 2
      if (strat.bestFor.includes('severe') && severity === 'severe') score += 1
      if (strat.bestFor.includes('awareness')) score += 0.5
    }
    if (score > 0) scores.set(strat.id, score)
  }

  if (severity === 'severe') {
    scores.set('professional_help', (scores.get('professional_help') || 0) + 3)
    scores.set('accountability', (scores.get('accountability') || 0) + 2)
  }

  return RECOVERY_STRATEGIES.filter((s) => scores.has(s.id))
    .sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))
    .slice(0, 6)
}

export function buildRecoveryPlan(profile) {
  const addictionIds = profile.addictions.map((a) => a.type)
  const strategies = profile.selectedStrategies
    .map((id) => RECOVERY_STRATEGIES.find((s) => s.id === id))
    .filter(Boolean)

  const addictionPlans = profile.addictions.map((a) => {
    const meta = getAddictionMeta(a.type)
    const relevant = strategies.filter((s) => s.bestFor.includes(a.type) || s.bestFor.length > 3)
    return {
      addiction: meta,
      severity: a.severity,
      triggers: a.triggers || [],
      strategies: relevant.length ? relevant : strategies.slice(0, 3),
    }
  })

  const goalCopy = {
    quit: 'Your goal is complete freedom — Mama believes in you, one day at a time.',
    reduce: 'Gradual reduction is wise — small wins add up to big change.',
    awareness: 'Understanding your patterns is the first step to lasting change.',
  }

  return {
    headline: `Your path to freedom from ${addictionIds.length > 1 ? 'these habits' : getAddictionMeta(addictionIds[0]).label}`,
    goalMessage: goalCopy[profile.dailyGoal] || goalCopy.reduce,
    addictionPlans,
    dailyTips: COPING_TIPS.slice(0, 3),
    motivation: profile.motivation,
  }
}

export function buildMamaWelcome(profile) {
  const names = profile.addictions.map((a) => getAddictionMeta(a.type).label).join(', ')
  const count = profile.addictions.length
  return {
    text: count === 1
      ? `I'm so proud you came here, beta. Breaking free from ${names} takes courage — and you have it. Every day we track, every urge you surf, you're getting stronger. ❤️`
      : `You're taking on ${count} habits at once — that's brave, love. We'll tackle ${names} together, one gentle step at a time. Mama's with you. ❤️`,
    quick: [
      { label: 'How do I handle cravings?', action: { say: 'cravings' } },
      { label: "Today's challenge tips", action: { say: 'challenge-tips' } },
      { label: 'I slipped today', action: { say: 'relapse' } },
    ],
  }
}
