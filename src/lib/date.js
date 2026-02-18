const MS_PER_DAY = 86400000
const WEEKLY_DAYS = [7, 14, 21, 28]

/**
 * Local date string YYYY-MM-DD for a given Date.
 */
export function toDateString(d) {
  const date = new Date(d)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/**
 * Ramadan day (1–30) from user's startDate (YYYY-MM-DD). Uses local midnight.
 * Returns null if startDate is invalid or before start.
 */
export function getRamadanDay(startDate) {
  if (!startDate) return null
  const start = new Date(startDate + 'T00:00:00')
  if (Number.isNaN(start.getTime())) return null
  const today = new Date()
  const todayStr = toDateString(today)
  const todayMidnight = new Date(todayStr + 'T00:00:00')
  const startStr = toDateString(start)
  const startMidnight = new Date(startStr + 'T00:00:00')
  const diff = (todayMidnight - startMidnight) / MS_PER_DAY
  const day = Math.floor(diff) + 1
  if (day < 1 || day > 30) return null
  return day
}

/**
 * Current time as HH:MM (local).
 */
export function getCurrentTimeString() {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}

/**
 * Compare two "HH:MM" strings. Returns -1 if a < b, 0 if a === b, 1 if a > b.
 */
function compareTime(a, b) {
  const [ah, am] = a.split(':').map(Number)
  const [bh, bm] = b.split(':').map(Number)
  if (ah !== bh) return ah < bh ? -1 : 1
  return am < bm ? -1 : am > bm ? 1 : 0
}

/**
 * 'morning' if current local time is before maghribTime, else 'night'.
 */
export function getMode(maghribTime) {
  if (!maghribTime) return 'morning'
  const now = getCurrentTimeString()
  return compareTime(now, maghribTime) < 0 ? 'morning' : 'night'
}

export function isWeeklyDay(day) {
  return day != null && WEEKLY_DAYS.includes(day)
}
