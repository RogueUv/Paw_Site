import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { freeShippingThreshold, formatINR } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductVisual } from '../components/visuals/ProductVisual'

export function CartPage() {
  usePageTitle('Your Cart — PawQuest™')
  const { items, count, subtotal, shipping, total, setQuantity, removeItem } = useCart()
  const { toast } = useToast()

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold() - subtotal)
  const progress = Math.min(100, (subtotal / freeShippingThreshold()) * 100)

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-pq-cream">
          <ShoppingBag className="h-9 w-9 text-pq-slate" aria-hidden />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">Your cart is empty</h1>
        <p className="text-sm leading-relaxed text-pq-slate">
          Nothing here yet — explore the shop and add a PawQuest station to get started.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-pq-ink px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-pq-teal"
        >
          Browse the shop
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Your cart</h1>
        <p className="text-sm font-bold text-pq-slate">
          {count} item{count === 1 ? '' : 's'}
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <ul className="space-y-5">
          {items.map((item) => (
            <li
              key={item.key}
              className="flex gap-4 rounded-[1.5rem] border border-black/5 bg-pq-cream/50 p-4 sm:gap-6 sm:p-5"
            >
              <Link
                to={`/product/${item.productId}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-pq-cream sm:h-32 sm:w-32"
              >
                <ProductVisual id={item.visual} className="h-full w-full" title={item.shortName} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/product/${item.productId}`}
                      className="text-sm font-extrabold leading-snug transition hover:text-pq-teal sm:text-base"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs font-semibold text-pq-slate">
                      {item.color}
                      {item.difficulty ? ` · ${item.difficulty}` : ''} · {formatINR(item.price)} each
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      removeItem(item.key)
                      toast(`${item.shortName} removed from cart.`, 'info')
                    }}
                    className="rounded-full p-2 text-pq-slate transition hover:bg-white hover:text-red-600"
                    aria-label={`Remove ${item.shortName} from cart`}
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity(item.key, item.qty - 1)}
                      className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-pq-cream"
                      aria-label={`Decrease quantity of ${item.shortName}`}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-7 text-center text-sm font-extrabold" aria-live="polite">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(item.key, item.qty + 1)}
                      className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-pq-cream"
                      aria-label={`Increase quantity of ${item.shortName}`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-base font-extrabold sm:text-lg">{formatINR(item.price * item.qty)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(27,31,34,0.4)] lg:sticky lg:top-24">
          <h2 className="text-lg font-extrabold">Order summary</h2>

          <div className="mt-4 rounded-2xl bg-pq-cream/70 p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-pq-slate">
              <Truck className="h-4 w-4 text-pq-teal" aria-hidden />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add {formatINR(remainingForFreeShipping)} more for free shipping
                </span>
              ) : (
                <span className="text-pq-teal-dark">You have free shipping</span>
              )}
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full rounded-full bg-pq-teal transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="font-semibold text-pq-slate">Subtotal</dt>
              <dd className="font-extrabold">{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-semibold text-pq-slate">Shipping</dt>
              <dd className="font-extrabold">{shipping === 0 ? 'Free' : formatINR(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-base">
              <dt className="font-extrabold">Total</dt>
              <dd className="font-extrabold text-pq-teal">{formatINR(total)}</dd>
            </div>
          </dl>

          <Link
            to="/checkout"
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-pq-ink px-6 py-4 text-sm font-extrabold text-white transition hover:bg-pq-teal"
          >
            Proceed to checkout
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/shop"
            className="mt-3 block rounded-full border border-black/10 px-6 py-3.5 text-center text-sm font-extrabold transition hover:bg-pq-cream"
          >
            Continue shopping
          </Link>
          <p className="mt-4 text-center text-[0.7rem] font-semibold leading-relaxed text-pq-slate">
            Demo store — orders placed here are demonstrations and are not shipped or charged.
          </p>
        </aside>
      </div>
    </div>
  )
}
