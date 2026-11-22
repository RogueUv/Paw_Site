import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { searchProducts } from '../data/products'
import { formatINR } from '../lib/format'
import { ProductVisual } from './visuals/ProductVisual'

interface SearchOverlayProps {
  open: boolean
  onClose: () => void
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const results = useMemo(() => searchProducts(query), [query])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50)
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  if (!open) return null

  function choose(id: string) {
    onClose()
    navigate(`/product/${id}`)
  }

  return (
    <div className="fade-in fixed inset-0 z-[75] bg-white/95 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="mx-auto max-w-3xl px-4 pt-24 sm:px-6">
        <div className="flex items-center gap-3 rounded-3xl border border-black/10 bg-white px-5 py-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] focus-within:border-pq-teal">
          <Search className="h-5 w-5 shrink-0 text-pq-slate" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PawQuest products…"
            className="min-w-0 flex-1 bg-transparent text-base font-semibold placeholder:text-pq-slate/60 focus:outline-none"
            aria-label="Search query"
          />
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-pq-slate transition hover:bg-pq-cream hover:text-pq-ink"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          {query.trim() === '' ? (
            <p className="text-sm font-semibold text-pq-slate">
              Try “station”, “treats”, “tray” or “bundle”.
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm font-semibold text-pq-slate">No products match “{query.trim()}”.</p>
          ) : (
            <ul className="space-y-3">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => choose(product.id)}
                    className="flex w-full items-center gap-4 rounded-3xl border border-black/5 bg-pq-cream/60 p-3 text-left transition hover:border-pq-teal hover:bg-pq-cream"
                  >
                    <span className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-pq-cream">
                      <ProductVisual id={product.visual} className="h-full w-full" title={product.shortName} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-extrabold">{product.name}</span>
                      <span className="mt-0.5 block truncate text-xs font-semibold text-pq-slate">{product.tagline}</span>
                    </span>
                    <span className="shrink-0 text-sm font-extrabold text-pq-teal">{formatINR(product.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
