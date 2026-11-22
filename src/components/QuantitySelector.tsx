import { Minus, Plus } from 'lucide-react'

interface QuantitySelectorProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  size?: 'sm' | 'md'
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 20,
  label = 'Quantity',
  size = 'md',
}: QuantitySelectorProps) {
  const dim = size === 'sm' ? 'h-9' : 'h-12'
  const btn = size === 'sm' ? 'h-7 w-7' : 'h-10 w-10'
  return (
    <div className={`inline-flex items-center gap-1 rounded-full border border-black/10 bg-white p-1 ${dim}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`grid ${btn} place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream disabled:cursor-not-allowed disabled:opacity-35`}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className={`min-w-8 text-center font-extrabold ${size === 'sm' ? 'text-sm' : 'text-base'}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`grid ${btn} place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream disabled:cursor-not-allowed disabled:opacity-35`}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}
