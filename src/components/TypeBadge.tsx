import { typeColors, translateType } from '../utils/typeColors'

interface Props {
  type: string
  size?: 'sm' | 'md'
}

export function TypeBadge({ type, size = 'sm' }: Props) {
  const color = typeColors[type] ?? typeColors.normal
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-sm'
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold text-white shadow-sm ${sizeClasses}`}
      style={{ backgroundColor: color }}
    >
      {translateType(type)}
    </span>
  )
}
