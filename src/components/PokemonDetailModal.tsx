import { AnimatePresence, motion } from 'framer-motion'
import { X, Heart, Ruler, Weight, Sparkles, Loader2, Users } from 'lucide-react'
import { usePokemon, useSpecies, useEvolutionChain } from '../hooks/usePokemon'
import { typeColors } from '../utils/typeColors'
import {
  padId,
  formatName,
  formatHeight,
  formatWeight,
  officialArtwork,
  cleanFlavorText,
  extractIdFromUrl,
} from '../utils/formatters'
import { TypeBadge } from './TypeBadge'
import { StatBar } from './StatBar'
import { EvolutionDisplay } from './EvolutionDisplay'

interface Props {
  id: number | null
  onClose: () => void
  onSelect: (id: number) => void
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  isOnTeam: boolean
  teamFull: boolean
  onToggleTeam: (id: number) => void
}

export function PokemonDetailModal({
  id,
  onClose,
  onSelect,
  isFavorite,
  onToggleFavorite,
  isOnTeam,
  teamFull,
  onToggleTeam,
}: Props) {
  const { data: poke, isLoading } = usePokemon(id)
  const speciesId = poke ? extractIdFromUrl(poke.species.url) : null
  const { data: species } = useSpecies(speciesId)
  const { data: evolution } = useEvolutionChain(species?.evolution_chain.url)

  const primaryType = poke?.types[0]?.type.name ?? 'normal'
  const color = typeColors[primaryType] ?? typeColors.normal

  const flavor =
    species?.flavor_text_entries.find((f) => f.language.name === 'pt-br') ??
    species?.flavor_text_entries.find((f) => f.language.name === 'en')
  const genus = species?.genera.find((g) => g.language.name === 'en')?.genus

  return (
    <AnimatePresence>
      {id !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative glass w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            style={{
              backgroundImage: `linear-gradient(135deg, ${color}38 0%, rgba(12,10,9,0.92) 58%)`,
            }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full hover:bg-white/10 text-white/80"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            {isLoading || !poke ? (
              <div className="flex items-center justify-center p-20">
                <Loader2 className="w-8 h-8 text-white/60 animate-spin" />
              </div>
            ) : (
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-[1fr_1.5fr] gap-6 md:gap-8">
                  <div className="flex flex-col items-center">
                    <div
                      className="relative w-full aspect-square flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at center, ${color}44 0%, transparent 70%)`,
                      }}
                    >
                      <img
                        src={
                          poke.sprites.other['official-artwork']?.front_default ??
                          officialArtwork(poke.id)
                        }
                        alt={poke.name}
                        className="max-w-full max-h-full object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                    <div className="mt-4 flex w-full max-w-xs flex-col gap-2 sm:max-w-none sm:flex-row sm:justify-center">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(poke.id)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isFavorite ? 'fill-red-500 text-red-500' : 'text-white/70'
                          }`}
                        />
                        {isFavorite ? 'Favoritado' : 'Favoritar'}
                      </button>
                      <button
                        type="button"
                        disabled={teamFull && !isOnTeam}
                        title={teamFull && !isOnTeam ? 'Equipe cheia (máx. 6)' : undefined}
                        onClick={() => onToggleTeam(poke.id)}
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                          isOnTeam
                            ? 'border border-amber-400/45 bg-amber-400/12 text-amber-100 hover:bg-amber-400/18'
                            : 'border border-white/[0.1] bg-white/[0.04] text-white hover:border-amber-400/35 hover:bg-white/[0.07]'
                        }`}
                      >
                        <Users className={`h-4 w-4 ${isOnTeam ? 'text-amber-400' : 'text-white/70'}`} />
                        {isOnTeam ? 'Na equipe' : 'Adicionar à equipe'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-white/40 text-sm font-mono mb-1">{padId(poke.id)}</div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white capitalize">
                      {formatName(poke.name)}
                    </h2>
                    {genus && (
                      <p className="text-white/60 text-sm mt-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {genus}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 mt-4">
                      {poke.types.map((t) => (
                        <TypeBadge key={t.type.name} type={t.type.name} size="md" />
                      ))}
                    </div>

                    {flavor && (
                      <p className="text-white/80 text-sm leading-relaxed mt-5">
                        {cleanFlavorText(flavor.flavor_text)}
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <div className="glass p-3">
                        <div className="flex items-center gap-1.5 text-white/60 text-xs">
                          <Ruler className="w-3.5 h-3.5" />
                          Altura
                        </div>
                        <div className="text-white font-semibold mt-1">
                          {formatHeight(poke.height)}
                        </div>
                      </div>
                      <div className="glass p-3">
                        <div className="flex items-center gap-1.5 text-white/60 text-xs">
                          <Weight className="w-3.5 h-3.5" />
                          Peso
                        </div>
                        <div className="text-white font-semibold mt-1">
                          {formatWeight(poke.weight)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h3 className="text-white/80 text-sm font-semibold mb-2">Habilidades</h3>
                      <div className="flex flex-wrap gap-2">
                        {poke.abilities.map((a) => (
                          <span
                            key={a.ability.name}
                            className="glass px-3 py-1 text-sm text-white/80 capitalize"
                          >
                            {formatName(a.ability.name)}
                            {a.is_hidden && (
                              <span className="ml-1 text-[10px] text-white/50">(oculta)</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-white font-semibold mb-4">Status base</h3>
                  <div className="space-y-2.5">
                    {poke.stats.map((s) => (
                      <StatBar
                        key={s.stat.name}
                        name={s.stat.name}
                        value={s.base_stat}
                        color={color}
                      />
                    ))}
                  </div>
                </div>

                {evolution && (
                  <div className="mt-8">
                    <h3 className="text-white font-semibold mb-4">Linha evolutiva</h3>
                    <EvolutionDisplay chain={evolution} onSelect={onSelect} />
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
