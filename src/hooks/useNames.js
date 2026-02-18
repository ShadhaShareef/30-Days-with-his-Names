import { useState, useEffect } from 'react'

const NAMES_URL = '/data/names.json'

export function useNames() {
  const [names, setNames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(NAMES_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load names')
        return res.json()
      })
      .then((data) => {
        setNames(Array.isArray(data) ? data : [])
        setError(null)
      })
      .catch((err) => {
        setError(err.message)
        setNames([])
      })
      .finally(() => setLoading(false))
  }, [])

  return { names, loading, error }
}

/**
 * Get the name entry for Ramadan day (1-based). Returns null if out of range.
 */
export function getNameForDay(names, day) {
  if (!names.length || day < 1 || day > 30) return null
  const index = day - 1
  return index < names.length ? names[index] : null
}
