import { ChevronRight } from 'lucide-react'
import type { EvolutionChain, EvolutionNode } from '../types/pokemon'
import { extractIdFromUrl, officialArtwork, padId, formatName } from '../utils/formatters'

interface Props {
  chain: EvolutionChain
  onSelect: (id: number) => void
}

interface Stage {
  id: number
  name: string
}

function flattenChain(root: EvolutionNode): Stage[][] {
  const stages: Stage[][] = []
  const walk = (node: EvolutionNode, stage: number) => {
    if (!stages[stage]) stages[stage] = []
    const id = extractIdFromUrl(node.species.url)
    stages[stage].push({ id, name: node.species.name })
    for (const evo of node.evolves_to) walk(evo, stage + 1)
  }
  walk(root, 0)
  return stages
}

export function EvolutionDisplay({ chain, onSelect }: Props) {
  const stages = flattenChain(chain.chain)
  if (stages.length === 1 && stages[0].length === 1) {
    return (
      <div className="text-center text-white/50 text-sm py-4">
        Este Pokémon não possui evoluções.
      </div>
    )
  }
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      {stages.map((stage, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="flex flex-col gap-2">
            {stage.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelect(p.id)}
                className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <img
                  src={officialArtwork(p.id)}
                  alt={p.name}
                  loading="lazy"
                  className="w-20 h-20 object-contain drop-shadow-lg"
                />
                <span className="text-white/90 text-xs capitalize font-medium">
                  {formatName(p.name)}
                </span>
                <span className="text-white/40 text-[10px] font-mono">{padId(p.id)}</span>
              </button>
            ))}
          </div>
          {i < stages.length - 1 && (
            <ChevronRight className="w-6 h-6 text-white/30 shrink-0" />
          )}
        </div>
      ))}
    </div>
  )
}
