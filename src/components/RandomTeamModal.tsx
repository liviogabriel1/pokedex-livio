import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X, Users } from 'lucide-react'
import { GenerationFilter } from './GenerationFilter'
import { officialArtwork, padId } from '../utils/formatters'
import { randomTeamForGeneration } from '../utils/randomTeam'

interface Props {
  open: boolean
  onClose: () => void
  /** Geração sugerida ao abrir (ex.: a mesma do filtro da lista). */
  initialGenerationId: number
  onApplyTeam: (ids: number[]) => void
  onPickPokemon: (id: number) => void
}

export function RandomTeamModal({
  open,
  onClose,
  initialGenerationId,
  onApplyTeam,
  onPickPokemon,
}: Props) {
  const [rollGenId, setRollGenId] = useState(initialGenerationId)
  const [rolled, setRolled] = useState<number[] | null>(null)

  useEffect(() => {
    if (open) {
      setRollGenId(initialGenerationId)
      setRolled(null)
    }
  }, [open, initialGenerationId])

  const handleRoll = () => {
    setRolled(randomTeamForGeneration(rollGenId, 6))
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] flex items-start justify-center overflow-y-auto overscroll-y-contain bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4 sm:py-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative my-4 w-full min-w-0 max-w-lg overflow-visible rounded-2xl border border-white/[0.1] bg-stone-950/90 p-4 shadow-2xl sm:my-auto sm:p-6"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-1 flex items-center gap-2 pr-10">
              <Sparkles className="h-5 w-5 text-amber-400" aria-hidden />
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                Sorteador de time
              </h2>
            </div>
            <p className="mb-5 text-sm text-white/50">
              Escolha a geração e sorteie 6 Pokémon aleatórios dessa região. Depois pode aplicar
              direto na sua equipe.
            </p>

            <div className="mb-4 min-w-0">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
                Geração do sorteio
              </p>
              <GenerationFilter fillWidth value={rollGenId} onChange={setRollGenId} />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleRoll}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-400/90 px-4 py-3 text-sm font-semibold text-stone-950 shadow-[0_8px_24px_rgba(251,191,36,0.22)] transition-colors hover:bg-amber-300 sm:flex-none sm:px-6"
              >
                <Sparkles className="h-4 w-4" />
                Sortear time
              </button>
              {rolled && (
                <button
                  type="button"
                  onClick={handleRoll}
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white/90 hover:bg-white/[0.08] sm:flex-none"
                >
                  Sortear de novo
                </button>
              )}
            </div>

            {rolled && (
              <div className="mt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
                  Resultado — toque para ver detalhes
                </p>
                <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {rolled.map((id) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => onPickPokemon(id)}
                        className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] p-2 transition-colors hover:border-amber-400/35 hover:bg-amber-400/10"
                      >
                        <img
                          src={officialArtwork(id)}
                          alt=""
                          className="aspect-square w-full max-w-[4.5rem] object-contain p-0.5"
                          draggable={false}
                        />
                        <span className="font-mono text-[10px] text-white/45">{padId(id)}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    onApplyTeam(rolled)
                    onClose()
                  }}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/12 py-3 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-400/20"
                >
                  <Users className="h-4 w-4" />
                  Aplicar à minha equipe
                </button>
              </div>
            )}

            {!rolled && (
              <p className="mt-6 text-center text-xs text-white/35">
                Dica: a geração do sorteio é independente do filtro da lista acima.
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
