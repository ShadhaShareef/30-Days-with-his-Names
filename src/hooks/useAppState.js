import { useState, useEffect, useCallback } from 'react'
import { loadState, saveState, defaultUser, ensureDayEntry } from '../lib/storage'

const DEBOUNCE_MS = 250

export function useAppState() {
  const [state, setState] = useState(loadState)
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    if (!dirty) return
    const t = setTimeout(() => {
      saveState(state)
      setDirty(false)
    }, DEBOUNCE_MS)
    return () => clearTimeout(t)
  }, [state, dirty])

  const persist = useCallback((updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      if (next === prev) return prev
      setDirty(true)
      return next
    })
  }, [])

  const setActiveUser = useCallback(
    (userId) => {
      persist((s) => ({ ...s, activeUserId: userId }))
    },
    [persist]
  )

  const createUser = useCallback(
    (overrides = {}) => {
      const user = defaultUser(overrides)
      persist((s) => {
        const usersById = { ...s.usersById, [user.id]: user }
        return {
          ...s,
          usersById,
          activeUserId: s.activeUserId ?? user.id,
        }
      })
      return user.id
    },
    [persist]
  )

  const updateUser = useCallback(
    (userId, updates) => {
      persist((s) => {
        const u = s.usersById[userId]
        if (!u) return s
        const usersById = {
          ...s.usersById,
          [userId]: { ...u, ...updates },
        }
        return { ...s, usersById }
      })
    },
    [persist]
  )

  const updateDay = useCallback(
    (userId, dayKey, dayUpdates) => {
      persist((s) => {
        const u = s.usersById[userId]
        if (!u) return s
        const key = String(dayKey)
        const days = { ...u.days }
        const existing = ensureDayEntry(days[key])
        const morning = { ...existing.morning, ...(dayUpdates.morning || {}) }
        const night = { ...existing.night, ...(dayUpdates.night || {}) }
        const weekly = { ...existing.weekly, ...(dayUpdates.weekly || {}) }
        days[key] = {
          ...existing,
          morning,
          night,
          weekly,
          updatedAt: new Date().toISOString(),
        }
        return {
          ...s,
          usersById: { ...s.usersById, [userId]: { ...u, days } },
        }
      })
    },
    [persist]
  )

  const flush = useCallback(() => {
    setDirty(true)
    setState((prev) => {
      saveState(prev)
      return prev
    })
    setDirty(false)
  }, [])

  return {
    state,
    setState: persist,
    setActiveUser,
    createUser,
    updateUser,
    updateDay,
    flush,
    activeUser: state.activeUserId ? state.usersById[state.activeUserId] : null,
    users: Object.values(state.usersById),
  }
}
