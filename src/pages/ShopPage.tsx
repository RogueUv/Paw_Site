import { useMemo, useState } from 'react'
import { ProductCard } from '../components/ProductCard'
import { PRODUCTS, type Product } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'

type Filter = 'all' | 'station' | 'accessory' | 'bundle'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'station', label: 'Stations' },
  { id: 'accessory', label: 'Accessories' },
  { id: 'bundle', label: 'Bundles' },
]

export function ShopPage() {
  usePageTitle('Shop — PawQuest™')
  const [filter, setFilter] = useState<Filter>('all')

  const visible: Product[] = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">Shop</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          Everything for the adventure.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-pq-slate">
          The PawQuest station and its companion accessories. Prices are proposed launch prices for this demo store.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter products">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition ${
              filter === f.id
                ? 'bg-pq-ink text-white'
                : 'border border-black/10 bg-white text-pq-slate hover:bg-pq-cream hover:text-pq-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
