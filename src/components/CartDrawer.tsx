import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatINR } from '../lib/format'
import { ProductVisual } from './visuals/ProductVisual'

export function CartDrawer() {
  const { items, count, subtotal, isDrawerOpen, closeDrawer, setQuantity, removeItem } = useCart()
  const { toast } = useToast()

  if (!isDrawerOpen) return null

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="fade-in absolute inset-0 bg-pq-ink/45 backdrop-blur-[2px]" onClick={closeDrawer} />
      <aside className="slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <ShoppingBag className="h-5 w-5 text-pq-teal" aria-hidden />
            Your cart
            <span className="rounded-full bg-pq-cream px-2 py-0.5 text-xs font-bold text-pq-slate">{count}</span>
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="grid h-9 w-9 place-items-center rounded-full text-pq-slate transition hover:bg-pq-cream hover:text-pq-ink"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-pq-cream">
              <ShoppingBag className="h-9 w-9 text-pq-slate" aria-hidden />
            </div>
            <div>
              <p className="text-lg font-extrabold">Your cart is empty</p>
              <p className="mt-1 text-sm text-pq-slate">Add a PawQuest station to start an adventure.</p>
            </div>
            <Link
              to="/shop"
              onClick={closeDrawer}
              className="rounded-full bg-pq-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-pq-charcoal"
            >
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 rounded-3xl border border-black/5 bg-pq-cream/60 p-3">
                  <Link
                    to={`/product/${item.productId}`}
                    onClick={closeDrawer}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-pq-cream"
                  >
                    <ProductVisual id={item.visual} className="h-full w-full" title={item.shortName} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={closeDrawer}
                        className="line-clamp-2 text-sm font-bold leading-snug hover:text-pq-teal"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          removeItem(item.key)
                          toast(`${item.shortName} removed from cart.`, 'info')
                        }}
                        className="rounded-full p-1.5 text-pq-slate transition hover:bg-white hover:text-red-600"
                        aria-label={`Remove ${item.shortName} from cart`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-pq-slate">
                      {item.color}
                      {item.difficulty ? ` · ${item.difficulty}` : ''}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white p-0.5">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, item.qty - 1)}
                          className="grid h-7 w-7 place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream"
                          aria-label={`Decrease quantity of ${item.shortName}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-extrabold" aria-live="polite">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, item.qty + 1)}
                          className="grid h-7 w-7 place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream"
                          aria-label={`Increase quantity of ${item.shortName}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold">{formatINR(item.price * item.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-black/5 px-5 py-5">
              <div className="flex items-center justify-between text-sm text-pq-slate">
                <span>Subtotal</span>
                <span className="text-base font-extrabold text-pq-ink">{formatINR(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-pq-slate">
                Shipping and any discounts are calculated at checkout.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="rounded-full border border-pq-ink/15 px-4 py-3 text-center text-sm font-bold transition hover:bg-pq-cream"
                >
                  View cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={closeDrawer}
                  className="rounded-full bg-pq-ink px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-pq-charcoal"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
