import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatINR } from '../lib/format'
import type { Product } from '../data/products'
import { ProductVisual } from './visuals/ProductVisual'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { toast } = useToast()

  function quickAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      shortName: product.shortName,
      price: product.price,
      visual: product.visual,
      color: product.colors[0]?.name ?? 'Standard',
      difficulty: product.difficulties?.[0],
    })
    toast(`${product.shortName} added to cart.`, 'success')
  }

  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-square overflow-hidden rounded-[1.75rem] bg-pq-cream"
      >
        <ProductVisual
          id={product.visual}
          className="h-full w-full transition duration-500 group-hover:scale-[1.04]"
          title={product.name}
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-pq-ink px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs font-bold uppercase tracking-wider text-pq-teal">
          {product.category === 'station' ? 'Enrichment station' : product.category === 'bundle' ? 'Bundle' : 'Accessory'}
        </p>
        <h3 className="mt-1.5 text-base font-extrabold leading-snug">
          <Link to={`/product/${product.id}`} className="transition hover:text-pq-teal">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-pq-slate">{product.tagline}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold">{formatINR(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-sm font-semibold text-pq-slate line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={quickAdd}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pq-ink text-white transition hover:bg-pq-teal"
            aria-label={`Add ${product.shortName} to cart`}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  )
}
