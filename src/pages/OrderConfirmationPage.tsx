import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CircleCheck, Mail, MapPin, Package, Phone, ShieldCheck, Wallet } from 'lucide-react'
import { getOrder } from '../lib/orders'
import { formatINR } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const order = orderId ? getOrder(orderId) : undefined
  usePageTitle(order ? `Order ${order.id} confirmed — PawQuest™` : 'Order confirmation — PawQuest™')

  if (!order) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-24 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-pq-cream">
          <Package className="h-7 w-7 text-pq-slate" aria-hidden />
        </div>
        <h1 className="text-2xl font-extrabold">Order not found</h1>
        <p className="text-sm leading-relaxed text-pq-slate">
          We couldn’t find that order on this device. Demo orders are stored locally in your browser.
        </p>
        <Link
          to="/shop"
          className="rounded-full bg-pq-ink px-6 py-3 text-sm font-extrabold text-white transition hover:bg-pq-teal"
        >
          Back to shop
        </Link>
      </div>
    )
  }

  const placedAt = new Date(order.createdAt)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-pq-teal-soft">
          <CircleCheck className="h-8 w-8 text-pq-teal" aria-hidden />
        </span>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">Order confirmed</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Thanks, {order.customer.name.split(' ')[0]}!</h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-pq-slate sm:text-base">
          Your demo order receipt was created by the order endpoint. Nothing was charged and nothing will ship — this is
          how the PawQuest checkout behaves before a real payment gateway and fulfilment are connected.
        </p>
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-black/5 bg-pq-cream/70 px-6 py-4 text-sm font-extrabold">
          <span>
            Order number: <span className="text-pq-teal">{order.id}</span>
          </span>
          <span className="text-pq-slate">
            {placedAt.toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </span>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-[1.5rem] border border-black/5 bg-white p-6" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="flex items-center gap-2 text-base font-extrabold">
            <Package className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
            Order summary
          </h2>
          <ul className="mt-4 space-y-3">
            {order.items.map((item) => (
              <li key={item.key} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-pq-slate">
                  {item.shortName}
                  <span className="ml-1.5 font-bold text-pq-ink">× {item.qty}</span>
                  <span className="block text-xs font-semibold text-pq-slate/80">
                    {item.color}
                    {item.difficulty ? ` · ${item.difficulty}` : ''}
                  </span>
                </span>
                <span className="shrink-0 font-extrabold">{formatINR(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="font-semibold text-pq-slate">Subtotal</dt>
              <dd className="font-extrabold">{formatINR(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-semibold text-pq-slate">Shipping</dt>
              <dd className="font-extrabold">{order.shipping === 0 ? 'Free' : formatINR(order.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-2 text-base">
              <dt className="font-extrabold">Total</dt>
              <dd className="font-extrabold text-pq-teal">{formatINR(order.total)}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[1.5rem] border border-black/5 bg-white p-6" aria-labelledby="details-heading">
          <h2 id="details-heading" className="text-base font-extrabold">
            Delivery & payment
          </h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pq-teal" aria-hidden />
              <span className="font-semibold text-pq-slate">
                {order.customer.name}
                <br />
                {order.customer.address}
                <br />
                {order.customer.city}, {order.customer.state} — {order.customer.pin}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pq-teal" aria-hidden />
              <span className="font-semibold text-pq-slate">{order.customer.email}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pq-teal" aria-hidden />
              <span className="font-semibold text-pq-slate">{order.customer.phone}</span>
            </li>
            <li className="flex gap-3">
              <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-pq-teal" aria-hidden />
              <span className="font-semibold text-pq-slate">
                {order.payment === 'cod' ? 'Cash on Delivery (demo)' : 'Online payment (demo mode — not charged)'}
              </span>
            </li>
          </ul>
          <div className="mt-5 flex gap-2.5 rounded-2xl border border-pq-teal/25 bg-pq-teal-soft/60 p-3.5 text-xs font-semibold leading-relaxed text-pq-teal-dark">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            Demo order — the endpoint returned a receipt, no payment was taken, and no shipment was created.
          </div>
        </section>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-pq-ink px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-pq-teal"
        >
          Continue shopping
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link to="/" className="text-sm font-extrabold text-pq-slate transition hover:text-pq-teal">
          Back to home
        </Link>
      </div>
    </div>
  )
}
