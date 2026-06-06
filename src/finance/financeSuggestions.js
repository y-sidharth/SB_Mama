import { formatINR } from './financeStorage'

const SUBSCRIPTION_WORDS = ['netflix', 'spotify', 'subscription', 'prime', 'hotstar', 'youtube', 'gym', 'membership']

export function buildSuggestions(profile, snapshot) {
  const tips = []

  const subs = profile.fixedExpenses.filter((e) =>
    SUBSCRIPTION_WORDS.some((w) => e.name.toLowerCase().includes(w))
  )
  const subTotal = subs.reduce((s, e) => s + e.amount, 0)
  if (subTotal >= 500) {
    const save = Math.round(subTotal * 0.35)
    tips.push({
      id: 'subs',
      priority: subTotal,
      emoji: '📱',
      title: 'Subscriptions add up quietly',
      body: `Your subscriptions total ${formatINR(subTotal)}/month. Pausing even two could free up about ${formatINR(save)} — enough to breathe easier or boost a savings goal.`,
    })
  }

  if (snapshot.isOverBudget) {
    tips.push({
      id: 'over',
      priority: 99999,
      emoji: '💛',
      title: 'Your plan needs a gentle trim',
      body: `You're about ${formatINR(snapshot.overBy)} short each month on paper. Mama's not judging — let's find one expense to soften, or nudge savings down slightly until things fit.`,
      isTop: true,
    })
  }

  if (snapshot.avalancheTop && snapshot.avalancheTop.interestRate >= 8) {
    tips.push({
      id: 'avalanche',
      priority: snapshot.avalancheTop.interestRate * 1000,
      emoji: '🔥',
      title: `Attack "${snapshot.avalancheTop.name}" first`,
      body: `At ${snapshot.avalancheTop.interestRate}% interest, this debt costs you the most. The avalanche method means paying extra here first — every rupee saves future pain.`,
    })
  }

  const biggestExpense = [...profile.fixedExpenses].sort((a, b) => b.amount - a.amount)[0]
  if (biggestExpense && biggestExpense.amount > snapshot.totalIncome * 0.35) {
    tips.push({
      id: 'big-expense',
      priority: biggestExpense.amount,
      emoji: '🏠',
      title: `${biggestExpense.name} is your biggest line item`,
      body: `${formatINR(biggestExpense.amount)} is a large slice of income. Even a 5–10% reduction here would ripple through your whole month.`,
    })
  }

  if (snapshot.savingsRate < 10 && snapshot.totalIncome > 0) {
    tips.push({
      id: 'save-low',
      priority: 50,
      emoji: '🌱',
      title: 'Room to grow your savings cushion',
      body: `You're saving about ${Math.round(snapshot.savingsRate)}% right now. Even ₹500 more each month builds a softer landing when life surprises you.`,
    })
  } else if (snapshot.savingsRate >= 20) {
    tips.push({
      id: 'save-great',
      priority: 30,
      emoji: '✨',
      title: "You're saving like a star",
      body: `${Math.round(snapshot.savingsRate)}% of income set aside — that's the kind of habit that turns goals into reality. Proud of you, beta.`,
    })
  }

  if (profile.income.sideIncome === 0 && profile.income.monthly > 0) {
    tips.push({
      id: 'side',
      priority: 20,
      emoji: '💼',
      title: 'Side income could accelerate goals',
      body: 'Even a small freelance gig or tutoring could go straight to debt or savings — without touching your essentials budget.',
    })
  }

  if (profile.plannedSpends.length > 0) {
    const biggest = [...profile.plannedSpends].sort((a, b) => b.amount - a.amount)[0]
    tips.push({
      id: 'planned',
      priority: biggest.amount * 0.5,
      emoji: '🗓️',
      title: `Planning ahead for "${biggest.name}"`,
      body: `Setting aside monthly for ${formatINR(biggest.amount)} means less scramble later. You're already thinking like someone who wins with money.`,
    })
  }

  tips.sort((a, b) => b.priority - a.priority)
  const top = tips.find((t) => t.isTop) || tips[0]
  if (top && !top.isTop) top.isTop = true

  return tips.slice(0, 5)
}

export function investmentCopy(snapshot) {
  const hasEmergency = snapshot.goalProgress.some(
    (g) => /emergency/i.test(g.name) && g.pct >= 50
  )
  const hasPositiveFree = snapshot.freeToEnjoy > 0

  if (!hasPositiveFree) {
    return {
      title: 'First, stabilize the foundation',
      body: 'Before thinking about investments, Mama wants you breathing easy — cover essentials, build a small emergency buffer, then explore growth options with a professional you trust.',
      concepts: [],
    }
  }

  return {
    title: 'When you are ready to grow',
    body: "Once your emergency cushion feels real, simple options like recurring deposits (RDs), index mutual funds (SIPs), or PPF can help money work quietly in the background. Start small, stay consistent.",
    concepts: [
      { name: 'Recurring Deposit (RD)', desc: 'Fixed monthly deposit with predictable returns — great for beginners.' },
      { name: 'SIP in Index Funds', desc: 'Small automatic monthly investments that ride market growth over time.' },
      { name: 'PPF / EPF', desc: 'Long-term, tax-friendly savings backed by government or employer.' },
    ],
    disclaimer:
      "I'm not a financial advisor, love — just a friend with ideas. Please talk to a licensed professional before investing.",
    showConcepts: hasEmergency || snapshot.plannedSavings > 2000,
  }
}
