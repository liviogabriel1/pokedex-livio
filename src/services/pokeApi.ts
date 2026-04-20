import type {
  Pokemon,
  PokemonListItem,
  Species,
  EvolutionChain,
  TypePokemonList,
} from '../types/pokemon'

const BASE = 'https://pokeapi.co/api/v2'

async function json<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export const fetchPokemon = (id: number) => json<Pokemon>(`${BASE}/pokemon/${id}`)

export const fetchSpecies = (id: number) => json<Species>(`${BASE}/pokemon-species/${id}`)

export const fetchEvolutionChainByUrl = (url: string) => json<EvolutionChain>(url)

export const fetchPokemonByType = (typeName: string) =>
  json<TypePokemonList>(`${BASE}/type/${typeName}`)

export async function fetchAllPokemonNames(): Promise<PokemonListItem[]> {
  const data = await json<{ results: PokemonListItem[] }>(
    `${BASE}/pokemon?limit=1025&offset=0`
  )
  return data.results
}
