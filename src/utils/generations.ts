export interface Generation {
  id: number
  name: string
  region: string
  start: number
  end: number
}

export const generations: Generation[] = [
  { id: 1, name: 'Kanto', region: 'Gen I', start: 1, end: 151 },
  { id: 2, name: 'Johto', region: 'Gen II', start: 152, end: 251 },
  { id: 3, name: 'Hoenn', region: 'Gen III', start: 252, end: 386 },
  { id: 4, name: 'Sinnoh', region: 'Gen IV', start: 387, end: 493 },
  { id: 5, name: 'Unova', region: 'Gen V', start: 494, end: 649 },
  { id: 6, name: 'Kalos', region: 'Gen VI', start: 650, end: 721 },
  { id: 7, name: 'Alola', region: 'Gen VII', start: 722, end: 809 },
  { id: 8, name: 'Galar', region: 'Gen VIII', start: 810, end: 905 },
  { id: 9, name: 'Paldea', region: 'Gen IX', start: 906, end: 1025 },
]

export function getIdsForGeneration(generationId: number): number[] {
  const gen = generations.find((g) => g.id === generationId)
  if (!gen) return []
  return Array.from({ length: gen.end - gen.start + 1 }, (_, i) => i + gen.start)
}

export const MAX_POKEMON_ID = 1025
