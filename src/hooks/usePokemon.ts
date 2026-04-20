import { useQuery } from '@tanstack/react-query'
import {
  fetchPokemon,
  fetchSpecies,
  fetchEvolutionChainByUrl,
  fetchPokemonByType,
  fetchAllPokemonNames,
} from '../services/pokeApi'

export function usePokemon(id: number | null) {
  return useQuery({
    queryKey: ['pokemon', id],
    queryFn: () => fetchPokemon(id!),
    enabled: id !== null && id > 0,
  })
}

export function useSpecies(id: number | null) {
  return useQuery({
    queryKey: ['species', id],
    queryFn: () => fetchSpecies(id!),
    enabled: id !== null && id > 0,
  })
}

export function useEvolutionChain(url: string | null | undefined) {
  return useQuery({
    queryKey: ['evolution', url],
    queryFn: () => fetchEvolutionChainByUrl(url!),
    enabled: !!url,
  })
}

export function usePokemonByType(type: string | null) {
  return useQuery({
    queryKey: ['type', type],
    queryFn: () => fetchPokemonByType(type!),
    enabled: !!type,
  })
}

export function useAllPokemonNames() {
  return useQuery({
    queryKey: ['all-pokemon'],
    queryFn: fetchAllPokemonNames,
    staleTime: Infinity,
  })
}
