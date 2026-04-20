import { useCallback, useEffect, useState } from 'react'

const KEY = 'pokedex:team'
const MAX = 6

function load(): number[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const ids = parsed.filter((n) => typeof n === 'number' && n > 0)
    const seen = new Set<number>()
    const unique: number[] = []
    for (const id of ids) {
      if (seen.has(id) || unique.length >= MAX) continue
      seen.add(id)
      unique.push(id)
    }
    return unique
  } catch {
    return []
  }
}

export function useTeam() {
  const [team, setTeam] = useState<number[]>([])

  useEffect(() => {
    setTeam(load())
  }, [])

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(team))
  }, [team])

  const reorder = useCallback((next: number[]) => {
    setTeam(next.slice(0, MAX))
  }, [])

  const toggle = useCallback((id: number) => {
    setTeam((t) => {
      if (t.includes(id)) return t.filter((x) => x !== id)
      if (t.length >= MAX) return t
      return [...t, id]
    })
  }, [])

  const remove = useCallback((id: number) => {
    setTeam((t) => t.filter((x) => x !== id))
  }, [])

  const clear = useCallback(() => {
    setTeam([])
  }, [])

  const replace = useCallback((ids: number[]) => {
    const seen = new Set<number>()
    const next: number[] = []
    for (const id of ids) {
      if (typeof id !== 'number' || id <= 0 || seen.has(id)) continue
      seen.add(id)
      next.push(id)
      if (next.length >= MAX) break
    }
    setTeam(next)
  }, [])

  const has = useCallback((id: number) => team.includes(id), [team])

  const isFull = team.length >= MAX

  return { team, reorder, toggle, remove, clear, replace, has, isFull }
}
