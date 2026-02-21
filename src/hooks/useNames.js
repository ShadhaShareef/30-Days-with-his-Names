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
 * Get the name entry for Ramadan day (1-based). Rotates by index; cycles when fewer than 30 names.
 * Returns null if out of range (day < 1 or day > 30).
 */
export function getNameForDay(names, day) {
  if (!names.length || day < 1 || day > 30) return null
  const index = (day - 1) % names.length
  return names[index]
}
