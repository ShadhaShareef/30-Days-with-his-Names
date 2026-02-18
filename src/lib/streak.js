import { getOrCreateDayEntry } from './storage'
import { isWeeklyDay } from './date'

/**
 * Check if a day entry is fully complete (morning + night or weekly on weekly days).
 */
export function isDayComplete(user, dayKey) {
  const entry = getOrCreateDayEntry(user, dayKey)
  const morningDone = entry.morning?.completedAt != null
  const dayNum = typeof dayKey === 'string' ? parseInt(dayKey, 10) : dayKey
  const nightDone = isWeeklyDay(dayNum)
    ? entry.weekly?.completedAt != null
    : entry.night?.completedAt != null
  return morningDone && nightDone
}

/**
 * Compute streak: consecutive complete days ending at today (counting backward from today).
 */
export function deriveStreak(user, todayDay) {
  if (!user || todayDay == null || todayDay < 1 || todayDay > 30) return 0
  let count = 0
  for (let d = todayDay; d >= 1; d--) {
    if (!isDayComplete(user, d)) break
    count++
  }
  return count
}
