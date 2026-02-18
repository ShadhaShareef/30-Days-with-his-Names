const STORAGE_KEY = '30dwhn_appState'
const VERSION = 1

function defaultDayEntry() {
  return {
    morning: { intention: '', completedAt: null },
    night: {
      livedThisName: '',
      salahPresence: '',
      quranEngagement: '',
      mistake: '',
      gratitude: '',
      completedAt: null,
    },
    weekly: { reflection: '', completedAt: null },
    updatedAt: new Date().toISOString(),
  }
}

function defaultUser(overrides = {}) {
  return {
    id: overrides.id ?? crypto.randomUUID(),
    name: overrides.name ?? '',
    startDate: overrides.startDate ?? '',
    focus: overrides.focus ?? 'presence',
    maghribTime: overrides.maghribTime ?? '18:30',
    streak: overrides.streak ?? 0,
    days: overrides.days ?? {},
    ...overrides,
  }
}

function defaultState() {
  return {
    version: VERSION,
    activeUserId: null,
    usersById: {},
  }
}

function migrate(state) {
  if (!state || typeof state !== 'object') return defaultState()
  if (state.version !== VERSION) {
    // future: apply migrations
    return { ...defaultState(), ...state, version: VERSION }
  }
  return state
}

function ensureDayEntry(entry) {
  if (!entry || typeof entry !== 'object') return defaultDayEntry()
  return {
    morning: { ...defaultDayEntry().morning, ...entry.morning },
    night: { ...defaultDayEntry().night, ...entry.night },
    weekly: { ...defaultDayEntry().weekly, ...entry.weekly },
    updatedAt: entry.updatedAt ?? new Date().toISOString(),
  }
}

function ensureUser(user) {
  if (!user || typeof user !== 'object') return defaultUser()
  const u = {
    ...defaultUser(),
    id: user.id,
    name: user.name ?? '',
    startDate: user.startDate ?? '',
    focus: user.focus ?? 'presence',
    maghribTime: user.maghribTime ?? '18:30',
    streak: typeof user.streak === 'number' ? user.streak : 0,
    days: typeof user.days === 'object' ? user.days : {},
  }
  return u
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw == null) return defaultState()
    const parsed = JSON.parse(raw)
    const state = migrate(parsed)
    state.usersById = state.usersById || {}
    Object.keys(state.usersById).forEach((id) => {
      state.usersById[id] = ensureUser(state.usersById[id])
    })
    return state
  } catch {
    return defaultState()
  }
}

export function saveState(state) {
  try {
    const toSave = {
      version: state.version ?? VERSION,
      activeUserId: state.activeUserId ?? null,
      usersById: state.usersById ?? {},
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch (e) {
    console.warn('Failed to save state', e)
  }
}

export function getOrCreateDayEntry(user, dayKey) {
  const key = String(dayKey)
  const existing = user.days[key]
  const entry = ensureDayEntry(existing)
  if (!existing) {
    entry.updatedAt = new Date().toISOString()
  }
  return entry
}

export { defaultDayEntry, defaultUser, defaultState, ensureUser, ensureDayEntry, STORAGE_KEY, VERSION }
