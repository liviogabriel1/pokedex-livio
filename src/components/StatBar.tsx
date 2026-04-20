import { translateStat } from '../utils/typeColors'

interface Props {
  name: string
  value: number
  max?: number
  color?: string
}

export function StatBar({ name, value, max = 180, color = '#ef4444' }: Props) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="grid grid-cols-[100px_40px_1fr] items-center gap-3">
      <span className="text-white/60 text-sm">{translateStat(name)}</span>
      <span className="text-white font-mono text-sm text-right">{value}</span>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
