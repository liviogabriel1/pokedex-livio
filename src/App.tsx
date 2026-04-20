import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Sparkles } from 'lucide-react'
import { GenerationFilter } from './components/GenerationFilter'
import { PokemonDetailModal } from './components/PokemonDetailModal'
import { RandomTeamModal } from './components/RandomTeamModal'
import { PokemonGrid } from './components/PokemonGrid'
import { SearchBar } from './components/SearchBar'
import { TeamDock } from './components/TeamDock'
import { TypeFilter } from './components/TypeFilter'
import { useFavorites } from './hooks/useFavorites'
import { useTeam } from './hooks/useTeam'
import { useAllPokemonNames, usePokemonByType } from './hooks/usePokemon'
import { extractIdFromUrl } from './utils/formatters'
import { getIdsForGeneration } from './utils/generations'

export default function App() {
  const [generationId, setGenerationId] = useState(9)
  const [typeFilter, setTypeFilter] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [randomTeamOpen, setRandomTeamOpen] = useState(false)

  const { toggle, isFavorite } = useFavorites()
  const {
    team,
    reorder,
    toggle: toggleTeam,
    remove,
    clear,
    replace,
    has: isOnTeam,
    isFull: teamFull,
  } = useTeam()

  const { data: allPokemon, isLoading: loadingNames } = useAllPokemonNames()
  const { data: typeList, isLoading: loadingType } = usePokemonByType(typeFilter)

  const generationIds = useMemo(() => getIdsForGeneration(generationId), [generationId])

  const idsAfterType = useMemo(() => {
    if (!typeFilter) return generationIds
    if (!typeList) return []
    const inType = new Set(
      typeList.pokemon.map((entry) => extractIdFromUrl(entry.pokemon.url))
    )
    return generationIds.filter((id) => inType.has(id))
  }, [generationIds, typeFilter, typeList])

  const filteredIds = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return idsAfterType

    if (/^\d+$/.test(q)) {
      return idsAfterType.filter((id) =>
        String(id).padStart(4, '0').includes(q)
      )
    }

    if (!allPokemon) return []

    const nameHits = new Set(
      allPokemon
        .filter((p) => p.name.toLowerCase().includes(q))
        .map((p) => extractIdFromUrl(p.url))
    )
    return idsAfterType.filter((id) => nameHits.has(id))
  }, [idsAfterType, search, allPokemon])

  const needsNameIndex = search.trim().length > 0 && !/^\d+$/.test(search.trim())
  const gridLoading =
    (typeFilter !== null && loadingType) || (needsNameIndex && loadingNames)

  const handleSelect = useCallback((id: number) => {
    setSelectedId(id)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedId(null)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (selectedId !== null) {
        setSelectedId(null)
        return
      }
      if (randomTeamOpen) {
        setRandomTeamOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [randomTeamOpen, selectedId])

  return (
    <div className="min-h-screen pb-[11rem] sm:pb-40">
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-stone-950/75 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Pokédex
                </h1>
                <p className="mt-1 text-sm text-white/50">
                  Geração, tipo e busca — dados da{' '}
                  <a
                    href="https://pokeapi.co/"
                    className="font-medium text-amber-400/90 underline-offset-2 hover:text-amber-300 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PokéAPI
                  </a>
                  .
                </p>
              </div>
              <GenerationFilter value={generationId} onChange={setGenerationId} />
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <SearchBar value={search} onChange={setSearch} />
              <div className="flex flex-wrap items-center gap-3">
                <p className="shrink-0 whitespace-nowrap text-xs text-white/40 lg:text-sm">
                  {gridLoading ? '…' : `${filteredIds.length} Pokémon`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(null)
                    setRandomTeamOpen(true)
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/18 sm:text-sm"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-amber-400" aria-hidden />
                  Sorteador de time
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <section className="mb-8">
          <TypeFilter value={typeFilter} onChange={setTypeFilter} />
        </section>

        {gridLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-white/50">
            <Loader2 className="h-10 w-10 animate-spin" aria-hidden />
            <span className="text-sm">Carregando lista…</span>
          </div>
        ) : (
          <PokemonGrid
            ids={filteredIds}
            onSelect={handleSelect}
            isFavorite={isFavorite}
            onToggleFavorite={toggle}
          />
        )}
      </main>

      <TeamDock
        team={team}
        onReorder={reorder}
        onSelect={handleSelect}
        onRemove={remove}
        onClear={clear}
      />

      <RandomTeamModal
        open={randomTeamOpen}
        onClose={() => setRandomTeamOpen(false)}
        initialGenerationId={generationId}
        onApplyTeam={replace}
        onPickPokemon={handleSelect}
      />

      <PokemonDetailModal
        id={selectedId}
        onClose={handleCloseModal}
        onSelect={handleSelect}
        isFavorite={selectedId !== null ? isFavorite(selectedId) : false}
        onToggleFavorite={toggle}
        isOnTeam={selectedId !== null ? isOnTeam(selectedId) : false}
        teamFull={teamFull}
        onToggleTeam={toggleTeam}
      />
    </div>
  )
}
