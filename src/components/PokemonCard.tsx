import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { usePokemon } from '../hooks/usePokemon'
import { typeColors } from '../utils/typeColors'
import { padId, formatName, officialArtwork } from '../utils/formatters'
import { TypeBadge } from './TypeBadge'

interface Props {
  id: number
  onClick: (id: number) => void
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export function PokemonCard({ id, onClick, isFavorite, onToggleFavorite }: Props) {
  const { data, isLoading, error } = usePokemon(id)

  if (isLoading) {
    return <div className="glass h-64 animate-pulse" aria-busy="true" />
  }
  if (error || !data) {
    return (
      <div className="glass h-64 flex items-center justify-center text-white/40 text-sm">
        {padId(id)}
      </div>
    )
  }

  const primaryType = data.types[0]?.type.name ?? 'normal'
  const color = typeColors[primaryType] ?? typeColors.normal
  const sprite = data.sprites.other['official-artwork']?.front_default ?? officialArtwork(data.id)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="relative"
    >
      <motion.button
        type="button"
        onClick={() => onClick(data.id)}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.98 }}
        className="relative glass glass-hover p-4 text-left group overflow-hidden w-full"
        style={{
          backgroundImage: `linear-gradient(135deg, ${color}33 0%, transparent 70%)`,
        }}
      >
        <span
          aria-hidden
          className="absolute -top-8 -right-8 w-40 h-40 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"
          style={{ backgroundColor: color }}
        />
        <div className="relative z-[1]">
          <div className="text-white/40 text-xs font-mono mb-1">{padId(data.id)}</div>
          <div className="aspect-square flex items-center justify-center mb-2">
            <img
              src={sprite}
              alt={data.name}
              loading="lazy"
              className="max-w-full max-h-full object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="text-white text-base font-semibold capitalize mb-2 truncate">
            {formatName(data.name)}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.types.map((t) => (
              <TypeBadge key={t.type.name} type={t.type.name} />
            ))}
          </div>
        </div>
      </motion.button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorite(data.id)
        }}
        className="absolute top-3 right-3 z-[2] p-2 rounded-full hover:bg-white/10 transition-colors"
        aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      >
        <Heart
          className={`w-5 h-5 transition-colors ${
            isFavorite ? 'fill-red-500 text-red-500' : 'text-white/60'
          }`}
        />
      </button>
    </motion.div>
  )
}
