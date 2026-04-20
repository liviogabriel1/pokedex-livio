import { typeColors, translateType } from '../utils/typeColors'

const types = Object.keys(typeColors)

interface Props {
  value: string | null
  onChange: (type: string | null) => void
}

export function TypeFilter({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
          value === null
            ? 'bg-amber-400/90 text-stone-950 shadow-[0_8px_24px_rgba(251,191,36,0.25)]'
            : 'glass text-white/80 hover:bg-white/10'
        }`}
      >
        Todos
      </button>
      {types.map((t) => {
        const active = value === t
        return (
          <button
            key={t}
            type="button"
            onClick={() => onChange(t)}
            style={active ? { backgroundColor: typeColors[t] } : undefined}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold text-white transition-all ${
              active ? 'shadow-lg scale-105' : 'glass hover:bg-white/10'
            }`}
          >
            {translateType(t)}
          </button>
        )
      })}
    </div>
  )
}
