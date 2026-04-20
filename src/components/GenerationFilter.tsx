import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { generations } from '../utils/generations'

interface Props {
  value: number
  onChange: (gen: number) => void
  disabled?: boolean
  /** Classes extras no wrapper (ex.: `min-w-0` dentro de modais). */
  className?: string
  /** Gatilho e lista ocupam 100% do pai (use dentro de modais estreitos). */
  fillWidth?: boolean
}

export function GenerationFilter({
  value,
  onChange,
  disabled,
  className = '',
  fillWidth = false,
}: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = generations.find((g) => g.id === value) ?? generations[0]

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const rootCls = fillWidth
    ? 'relative w-full min-w-0'
    : 'relative w-full min-w-0 sm:w-auto'

  const triggerCls = fillWidth
    ? 'group flex w-full min-w-0 items-center gap-2 rounded-2xl border border-white/[0.12] bg-stone-950/55 px-3 py-2.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-amber-400/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/45 disabled:cursor-not-allowed disabled:opacity-50 sm:gap-3 sm:px-4 sm:py-3'
    : 'group flex w-full min-w-0 items-center gap-2 rounded-2xl border border-white/[0.12] bg-stone-950/55 px-3 py-2.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-amber-400/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/45 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:gap-3 sm:px-4 sm:py-3'

  const listCls = fillWidth
    ? 'absolute inset-x-0 top-full z-[60] mt-2 max-h-[min(45dvh,18rem)] w-full min-w-0 overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.12] bg-stone-950/95 p-1 shadow-[0_24px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:max-h-[min(55dvh,22rem)]'
    : 'absolute inset-x-0 top-full z-[60] mt-2 max-h-[min(50dvh,20rem)] w-full min-w-0 overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.12] bg-stone-950/95 p-1 shadow-[0_24px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:left-auto sm:right-0 sm:max-h-[min(60vh,22rem)] sm:w-max sm:min-w-[17.5rem] sm:max-w-[min(calc(100vw-2rem),20rem)]'

  return (
    <div ref={rootRef} className={`${rootCls} ${className}`.trim()}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Filtrar por geração"
        onClick={() => !disabled && setOpen((o) => !o)}
        className={triggerCls}
      >
        <span className="font-display shrink-0 text-xl font-extrabold tabular-nums leading-none text-amber-400/95 sm:text-2xl">
          {current.id}
        </span>
        <span className="flex min-w-0 flex-1 flex-col border-l border-white/10 pl-2 sm:min-w-[120px] sm:pl-3 md:min-w-[140px]">
          <span className="truncate text-[9px] font-semibold uppercase tracking-wide text-white/45 sm:text-[10px] sm:tracking-[0.14em]">
            {current.region}
          </span>
          <span className="truncate text-sm font-semibold leading-tight text-white sm:text-[15px]">
            {current.name}
          </span>
        </span>
        <ChevronDown
          className={`ml-auto h-4 w-4 shrink-0 text-white/45 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="listbox"
            aria-label="Gerações"
            className={listCls}
          >
            {generations.map((g) => {
              const active = g.id === value
              return (
                <li key={g.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(g.id)
                      setOpen(false)
                    }}
                    className={`flex w-full min-w-0 items-center gap-2 rounded-xl px-2.5 py-3 text-left transition-colors sm:gap-3 sm:px-3 sm:py-2.5 ${
                      active
                        ? 'bg-amber-400/14 text-white'
                        : 'text-white/78 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span
                      className={`font-display w-6 shrink-0 text-center text-lg font-extrabold tabular-nums sm:w-7 sm:text-xl ${
                        active ? 'text-amber-400' : 'text-white/35'
                      }`}
                    >
                      {g.id}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[9px] font-semibold uppercase tracking-wide text-white/40 sm:text-[10px] sm:tracking-[0.12em]">
                        {g.region}
                      </span>
                      <span className="block truncate text-sm font-semibold leading-tight">
                        {g.name}
                      </span>
                    </span>
                    {active && (
                      <Check className="h-4 w-4 shrink-0 text-amber-400" aria-hidden />
                    )}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
