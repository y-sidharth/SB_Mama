import { clampMoney, monthsBetween } from './financeStorage'

export function computeFinanceSnapshot(profile) {
  const totalIncome = clampMoney(profile.income.monthly + profile.income.sideIncome)
  const totalFixed = profile.fixedExpenses.reduce((s, e) => s + clampMoney(e.amount), 0)
  const totalEmis = profile.debts.reduce((s, d) => s + clampMoney(d.monthlyEmi), 0)
  const totalDebtOwed = profile.debts.reduce((s, d) => s + clampMoney(d.totalOwed), 0)
  const plannedSavings = clampMoney(profile.savings.monthlyTarget)

  const now = new Date()
  const plannedReserve = profile.plannedSpends.reduce((s, p) => {
    const target = new Date(p.date)
    if (target <= now) return s + clampMoney(p.amount)
    const months = monthsBetween(now, target)
    return s + clampMoney(p.amount / months)
  }, 0)

  const committed = totalFixed + totalEmis + plannedSavings + plannedReserve
  const freeToEnjoy = totalIncome - committed
  const savingsRate = totalIncome > 0 ? (plannedSavings / totalIncome) * 100 : 0

  const breakdown = [
    { key: 'fixed', label: 'Fixed expenses', value: totalFixed, color: '#A8C4D4' },
    { key: 'emis', label: 'Debt EMIs', value: totalEmis, color: '#DD6B4E' },
    { key: 'savings', label: 'Planned savings', value: plannedSavings, color: '#9DB89A' },
    { key: 'planned', label: 'Future plans', value: plannedReserve, color: '#F2B85C' },
    {
      key: 'free',
      label: 'Free to enjoy',
      value: Math.max(0, freeToEnjoy),
      color: '#E8D5C4',
    },
  ].filter((b) => b.value > 0 || b.key === 'free')

  const goalProgress = profile.savingsGoals.map((g) => {
    const saved = clampMoney(g.currentSaved || 0)
    const target = clampMoney(g.targetAmount)
    const remaining = Math.max(0, target - saved)
    const pct = target > 0 ? Math.min(100, (saved / target) * 100) : 0
    const monthsLeft = monthsBetween(now, g.targetDate)
    const neededPerMonth = remaining / monthsLeft
    const projectedMonths =
      plannedSavings > 0 ? Math.ceil(remaining / plannedSavings) : null
    const projectedDate =
      projectedMonths != null
        ? new Date(now.getFullYear(), now.getMonth() + projectedMonths, 1)
        : null
    return {
      ...g,
      saved,
      target,
      remaining,
      pct,
      monthsLeft,
      neededPerMonth,
      projectedDate,
      onTrack: plannedSavings >= neededPerMonth,
    }
  })

  const debtsSorted = [...profile.debts]
    .map((d) => ({ ...d, totalOwed: clampMoney(d.totalOwed), monthlyEmi: clampMoney(d.monthlyEmi) }))
    .sort((a, b) => (b.interestRate || 0) - (a.interestRate || 0))

  const avalancheTop = debtsSorted[0] || null
  const debtFreeProjection = projectDebtFreeDate(profile.debts, plannedSavings * 0.2)

  return {
    totalIncome,
    totalFixed,
    totalEmis,
    totalDebtOwed,
    plannedSavings,
    plannedReserve,
    freeToEnjoy,
    savingsRate,
    breakdown,
    goalProgress,
    debtsSorted,
    avalancheTop,
    debtFreeProjection,
    isOverBudget: freeToEnjoy < 0,
    overBy: freeToEnjoy < 0 ? Math.abs(freeToEnjoy) : 0,
  }
}

function projectDebtFreeDate(debts, extraMonthly = 0) {
  if (!debts.length) return { months: 0, date: new Date() }

  let balances = debts.map((d) => ({
    balance: clampMoney(d.totalOwed),
    rate: (d.interestRate || 0) / 100 / 12,
    emi: clampMoney(d.monthlyEmi),
    name: d.name,
  }))

  let months = 0
  const maxMonths = 600

  while (balances.some((b) => b.balance > 0) && months < maxMonths) {
    months += 1
    balances = balances.map((b) => {
      const interest = b.balance * b.rate
      let payment = b.emi
      let balance = b.balance + interest - payment
      return { ...b, balance: Math.max(0, balance) }
    })

    const sorted = [...balances].sort((a, b) => b.rate - a.rate)
    let extra = extraMonthly
    for (const d of sorted) {
      if (extra <= 0) break
      const idx = balances.findIndex((x) => x.name === d.name)
      const cut = Math.min(extra, balances[idx].balance)
      balances[idx].balance -= cut
      extra -= cut
    }
  }

  const date = new Date()
  date.setMonth(date.getMonth() + months)
  return { months, date }
}
