import { todayKey, daysBetween } from './breakFreeStorage'
import { BADGES, getTodayChallenge } from './breakFreeData'

export function computeSnapshot(profile) {
  const today = todayKey()
  const startDate = profile.startDate || today
  const logs = profile.dailyLogs || {}

  const streak = calcStreak(logs, today)
  const longestStreak = calcLongestStreak(logs)
  const daysSinceStart = daysBetween(startDate, today) + 1

  const last7 = getLastNDays(7, today)
  const weekProgress = last7.map((d) => ({
    date: d,
    log: logs[d] || null,
    resisted: logs[d]?.resisted ?? null,
    mood: logs[d]?.mood ?? null,
  }))

  const resistedDays = Object.values(logs).filter((l) => l.resisted === true).length
  const totalCheckIns = Object.keys(logs).length
  const todayLog = logs[today] || null
  const todayChallenge = getTodayChallenge(new Date(today))
  const challengeDoneToday = (profile.completedChallenges || []).some(
    (c) => c.id === todayChallenge.id && c.date === today
  )

  const earnedBadges = computeEarnedBadges(profile, streak)
  const newBadges = earnedBadges.filter((b) => !(profile.badges || []).includes(b))

  return {
    today,
    startDate,
    daysSinceStart,
    streak,
    longestStreak: Math.max(longestStreak, streak),
    weekProgress,
    resistedDays,
    totalCheckIns,
    todayLog,
    todayChallenge,
    challengeDoneToday,
    earnedBadges,
    newBadges,
    totalPoints: profile.totalPoints || 0,
  }
}

function calcStreak(logs, today) {
  let streak = 0
  let d = new Date(today)
  while (true) {
    const key = d.toISOString().slice(0, 10)
    const log = logs[key]
    if (!log || log.resisted !== true) break
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

function calcLongestStreak(logs) {
  const dates = Object.keys(logs).sort()
  let max = 0
  let current = 0
  let prev = null

  for (const d of dates) {
    if (logs[d]?.resisted === true) {
      if (prev && daysBetween(prev, d) === 1) {
        current++
      } else {
        current = 1
      }
      max = Math.max(max, current)
    } else {
      current = 0
    }
    prev = d
  }
  return max
}

function getLastNDays(n, endDate) {
  const days = []
  const end = new Date(endDate)
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().slice(0, 10))
  }
  return days
}

function computeEarnedBadges(profile, streak) {
  const earned = []
  const points = profile.totalPoints || 0
  const challenges = (profile.completedChallenges || []).length

  for (const b of BADGES) {
    if (b.streakNeeded && streak >= b.streakNeeded) earned.push(b.id)
    if (b.pointsNeeded && points >= b.pointsNeeded) earned.push(b.id)
    if (b.challengesNeeded && challenges >= b.challengesNeeded) earned.push(b.id)
  }
  return [...new Set(earned)]
}

export function moodLabel(mood) {
  const labels = ['', 'Struggling', 'Low', 'Okay', 'Good', 'Great']
  return labels[mood] || '—'
}

export function moodEmoji(mood) {
  const emojis = ['', '😔', '😐', '🙂', '😊', '🌟']
  return emojis[mood] || '💭'
}
