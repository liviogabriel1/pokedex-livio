export interface PokemonListItem {
  name: string
  url: string
}

export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number
  sprites: {
    front_default: string | null
    other: {
      'official-artwork': {
        front_default: string | null
      }
      home: {
        front_default: string | null
      }
    }
  }
  types: { slot: number; type: { name: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
  abilities: { ability: { name: string }; is_hidden: boolean }[]
  species: { url: string }
}

export interface Species {
  id: number
  flavor_text_entries: {
    flavor_text: string
    language: { name: string }
    version: { name: string }
  }[]
  evolution_chain: { url: string }
  genera: { genus: string; language: { name: string } }[]
}

export interface EvolutionNode {
  species: { name: string; url: string }
  evolves_to: EvolutionNode[]
}

export interface EvolutionChain {
  id: number
  chain: EvolutionNode
}

export interface TypePokemonList {
  pokemon: { pokemon: { name: string; url: string } }[]
}
