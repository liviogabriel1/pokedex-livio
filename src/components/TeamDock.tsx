import { useRef } from 'react'
import { Reorder } from 'framer-motion'
import { Trash2, Plus } from 'lucide-react'
import { officialArtwork } from '../utils/formatters'

interface Props {
  team: number[]
  onReorder: (ids: number[]) => void
  onSelect: (id: number) => void
  onRemove: (id: number) => void
  onClear: () => void
}

function TeamSlot({
  id,
  onSelect,
  onRemove,
}: {
  id: number
  onSelect: (id: number) => void
  onRemove: (id: number) => void
}) {
  const ptr = useRef({ x: 0, y: 0 })

  return (
    <Reorder.Item
      value={id}
      className="relative shrink-0 w-[72px] sm:w-20 cursor-grab active:cursor-grabbing"
      whileDrag={{ scale: 1.04, zIndex: 50 }}
    >
      <div className="rounded-2xl border border-white/[0.12] bg-stone-950/80 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onSelect(id)
            }
          }}
          onPointerDown={(e) => {
            ptr.current = { x: e.clientX, y: e.clientY }
          }}
          onPointerUp={(e) => {
            const d = Math.hypot(e.clientX - ptr.current.x, e.clientY - ptr.current.y)
            if (d < 6) onSelect(id)
          }}
          className="relative block w-full aspect-square bg-gradient-to-b from-white/[0.07] to-transparent outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 rounded-t-2xl"
          aria-label={`Abrir Pokémon #${id}`}
        >
          <img
            src={officialArtwork(id)}
            alt=""
            className="w-full h-full object-contain p-1 scale-90 drop-shadow-md pointer-events-none"
            draggable={false}
          />
        </div>
        <div className="flex justify-center pb-1">
          <button
            type="button"
            aria-label="Remover da equipe"
            className="p-1.5 rounded-lg text-white/35 hover:text-red-400 hover:bg-white/5"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              onRemove(id)
            }}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </Reorder.Item>
  )
}

export function TeamDock({ team, onReorder, onSelect, onRemove, onClear }: Props) {
  const empty = Math.max(0, 6 - team.length)

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 pointer-events-none pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-white/[0.1] bg-stone-950/90 backdrop-blur-xl shadow-[0_-12px_40px_rgba(0,0,0,0.45)] px-3 py-3 sm:px-4 sm:py-3">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-white tracking-tight">
                Minha equipe
              </p>
              <p className="text-[11px] text-white/45">
                Até 6 · arraste os cartões para trocar a ordem
              </p>
            </div>
            {team.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="text-xs font-medium text-white/50 hover:text-amber-400/90 px-2 py-1 rounded-lg hover:bg-white/5 transition-colors"
              >
                Limpar
              </button>
            )}
          </div>

          <div className="flex items-stretch gap-2 overflow-x-auto pb-1">
            <Reorder.Group
              axis="x"
              values={team}
              onReorder={onReorder}
              className="flex gap-2 min-w-0"
            >
              {team.map((id) => (
                <TeamSlot key={id} id={id} onSelect={onSelect} onRemove={onRemove} />
              ))}
            </Reorder.Group>

            {Array.from({ length: empty }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="shrink-0 w-[72px] sm:w-20 rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] flex flex-col items-center justify-center gap-1 text-white/25"
                aria-hidden
              >
                <Plus className="w-5 h-5" strokeWidth={1.5} />
                <span className="text-[9px] uppercase tracking-wider">vago</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
