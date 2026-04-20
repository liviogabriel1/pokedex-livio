import { PokemonCard } from './PokemonCard'

interface Props {
  ids: number[]
  onSelect: (id: number) => void
  isFavorite: (id: number) => boolean
  onToggleFavorite: (id: number) => void
}

export function PokemonGrid({ ids, onSelect, isFavorite, onToggleFavorite }: Props) {
  if (ids.length === 0) {
    return (
      <div className="text-center py-20 text-white/50 glass p-10">
        Nenhum Pokémon corresponde aos filtros.
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {ids.map((id) => (
        <PokemonCard
          key={id}
          id={id}
          onClick={onSelect}
          isFavorite={isFavorite(id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
