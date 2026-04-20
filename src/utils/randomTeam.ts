import { getIdsForGeneration } from './generations'

/** Fisher–Yates parcial: embaralha e devolve os primeiros `count` IDs únicos. */
export function pickRandomUniqueIds(pool: number[], count: number): number[] {
  if (pool.length === 0) return []
  const n = Math.min(count, pool.length)
  const a = [...pool]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}

/** Até 6 Pokémon distintos da Pokédex nacional na faixa da geração. */
export function randomTeamForGeneration(generationId: number, size = 6): number[] {
  return pickRandomUniqueIds(getIdsForGeneration(generationId), size)
}
