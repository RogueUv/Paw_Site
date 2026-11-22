import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CircleAlert, CreditCard, Lock, ShieldCheck, Truck, Wallet } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatINR } from '../lib/format'
import {
  createIdempotencyKey,
  saveOrder,
  submitOrder,
  type Order,
  type OrderCustomer,
  type OrderPayment,
} from '../lib/orders'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductVisual } from '../components/visuals/ProductVisual'

const STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
]

interface FormState {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pin: string
  payment: OrderPayment | ''
}

type FormErrors = Partial<Record<keyof FormState, string>>

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pin: '',
  payment: '',
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'Enter a valid email address, for example you@example.com.'
  const digits = form.phone.replace(/\D/g, '')
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits
  if (!/^[6-9]\d{9}$/.test(normalized)) errors.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (form.address.trim().length < 8) errors.address = 'Please enter your complete shipping address.'
  if (form.city.trim().length < 2) errors.city = 'Please enter your city.'
  if (!form.state) errors.state = 'Please select your state or union territory.'
  if (!/^\d{6}$/.test(form.pin.trim())) errors.pin = 'PIN code must be exactly 6 digits.'
  if (!form.payment) errors.payment = 'Please choose a payment option.'
  return errors
}

const FIELD_CLASS =
  'w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-semibold placeholder:font-medium placeholder:text-pq-slate/55 transition focus:outline-none'

export function CheckoutPage() {
  usePageTitle('Checkout — PawQuest™')
  const { items, subtotal, shipping, total, clearCart } = useCart()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const idempotencyKeyRef = useRef<string | null>(null)

  useEffect(() => {
    idempotencyKeyRef.current = null
  }, [items])

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function blur(field: keyof FormState) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const next = validate({ ...form, [field]: form[field] })
    setErrors((prev) => ({ ...prev, [field]: next[field] }))
  }

  function fieldError(field: keyof FormState): string | undefined {
    return touched[field] ? errors[field] : undefined
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submittingRef.current) return

    if (items.length === 0) {
      toast('Your cart is empty — add something first.', 'error')
      navigate('/shop')
      return
    }

    const nextErrors = validate(form)
    setErrors(nextErrors)
    setTouched({
      name: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      state: true,
      pin: true,
      payment: true,
    })

    if (Object.keys(nextErrors).length > 0) {
      toast('Please fix the highlighted fields.', 'error')
      const firstKey = Object.keys(nextErrors)[0]
      window.setTimeout(() => {
        document.getElementById(firstKey)?.focus()
      }, 60)
      return
    }

    const customer: OrderCustomer = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state,
      pin: form.pin.trim(),
    }
    const payment = form.payment as OrderPayment

    submittingRef.current = true
    setIsSubmitting(true)
    if (!idempotencyKeyRef.current) idempotencyKeyRef.current = createIdempotencyKey()

    try {
      const receipt = await submitOrder(
        {
          customer,
          items: items.map((item) => ({
            productId: item.productId,
            qty: item.qty,
            color: item.color,
            difficulty: item.difficulty,
          })),
          payment,
        },
        idempotencyKeyRef.current,
      )

      const order: Order = {
        id: receipt.orderId,
        createdAt: receipt.createdAt,
        items,
        subtotal: receipt.subtotal,
        shipping: receipt.shipping,
        total: receipt.total,
        payment,
        customer,
      }

      saveOrder(order)
      clearCart()
      navigate(`/order-confirmation/${order.id}`)
    } catch (error) {
      toast(error instanceof Error ? error.message : 'The order could not be placed. Please try again.', 'error')
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Nothing to check out</h1>
        <p className="text-sm text-pq-slate">Your cart is empty, so there is no order to place yet.</p>
        <Link
          to="/shop"
          className="rounded-full bg-pq-ink px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-pq-teal"
        >
          Browse the shop
        </Link>
      </div>
    )
  }

  const inputBorder = (field: keyof FormState) =>
    fieldError(field) ? 'border-red-400' : 'border-black/10 focus:border-pq-teal'

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="pq-eyebrow">Checkout</p>
        <h1 className="pq-display mt-3 text-3xl font-extrabold sm:text-4xl">Where should we send it?</h1>
        <p className="mt-3 text-sm leading-relaxed text-pq-slate">
          This is a demo store — no real payment is taken and no goods are shipped. Fill the form as you would for a
          real order.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="space-y-8">
          <section aria-labelledby="contact-heading" className="rounded-[1.5rem] border border-black/5 bg-white p-6 sm:p-7">
            <h2 id="contact-heading" className="text-lg font-extrabold">
              Contact details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-sm font-extrabold">
                  Full name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  onBlur={() => blur('name')}
                  placeholder="Aarav Sharma"
                  aria-invalid={Boolean(fieldError('name'))}
                  aria-describedby={fieldError('name') ? 'name-error' : undefined}
                  className={`${FIELD_CLASS} ${inputBorder('name')}`}
                />
                {fieldError('name') && (
                  <p id="name-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-extrabold">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  onBlur={() => blur('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldError('email'))}
                  aria-describedby={fieldError('email') ? 'email-error' : undefined}
                  className={`${FIELD_CLASS} ${inputBorder('email')}`}
                />
                {fieldError('email') && (
                  <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-extrabold">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  onBlur={() => blur('phone')}
                  placeholder="98765 43210"
                  aria-invalid={Boolean(fieldError('phone'))}
                  aria-describedby={fieldError('phone') ? 'phone-error' : undefined}
                  className={`${FIELD_CLASS} ${inputBorder('phone')}`}
                />
                {fieldError('phone') && (
                  <p id="phone-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section aria-labelledby="shipping-heading" className="rounded-[1.5rem] border border-black/5 bg-white p-6 sm:p-7">
            <h2 id="shipping-heading" className="text-lg font-extrabold">
              Shipping address
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="address" className="mb-1.5 block text-sm font-extrabold">
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  onBlur={() => blur('address')}
                  placeholder="House / flat number, street, area, landmark"
                  aria-invalid={Boolean(fieldError('address'))}
                  aria-describedby={fieldError('address') ? 'address-error' : undefined}
                  className={`${FIELD_CLASS} resize-none ${inputBorder('address')}`}
                />
                {fieldError('address') && (
                  <p id="address-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="mb-1.5 block text-sm font-extrabold">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  onBlur={() => blur('city')}
                  placeholder="Bengaluru"
                  aria-invalid={Boolean(fieldError('city'))}
                  aria-describedby={fieldError('city') ? 'city-error' : undefined}
                  className={`${FIELD_CLASS} ${inputBorder('city')}`}
                />
                {fieldError('city') && (
                  <p id="city-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="mb-1.5 block text-sm font-extrabold">
                  State <span className="text-red-500">*</span>
                </label>
                <select
                  id="state"
                  name="state"
                  autoComplete="address-level1"
                  value={form.state}
                  onChange={(e) => update('state', e.target.value)}
                  onBlur={() => blur('state')}
                  aria-invalid={Boolean(fieldError('state'))}
                  aria-describedby={fieldError('state') ? 'state-error' : undefined}
                  className={`${FIELD_CLASS} ${inputBorder('state')}`}
                >
                  <option value="">Select a state</option>
                  {STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
                {fieldError('state') && (
                  <p id="state-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.state}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="pin" className="mb-1.5 block text-sm font-extrabold">
                  PIN code <span className="text-red-500">*</span>
                </label>
                <input
                  id="pin"
                  name="pin"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  value={form.pin}
                  onChange={(e) => update('pin', e.target.value.replace(/[^\d]/g, ''))}
                  onBlur={() => blur('pin')}
                  placeholder="560001"
                  aria-invalid={Boolean(fieldError('pin'))}
                  aria-describedby={fieldError('pin') ? 'pin-error' : undefined}
                  className={`${FIELD_CLASS} ${inputBorder('pin')}`}
                />
                {fieldError('pin') && (
                  <p id="pin-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                    {errors.pin}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section aria-labelledby="payment-heading" className="rounded-[1.5rem] border border-black/5 bg-white p-6 sm:p-7">
            <h2 id="payment-heading" className="text-lg font-extrabold">
              Payment method
            </h2>
            <div className="mt-5 grid gap-3">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                  form.payment === 'cod' ? 'border-pq-teal bg-pq-teal-soft/50' : 'border-black/10 hover:bg-pq-cream/60'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={form.payment === 'cod'}
                  onChange={() => update('payment', 'cod')}
                  className="mt-1 h-4 w-4 accent-[#0e9384]"
                />
                <span>
                  <span className="flex items-center gap-2 text-sm font-extrabold">
                    <Wallet className="h-4 w-4 text-pq-teal" aria-hidden />
                    Cash on Delivery
                  </span>
                  <span className="mt-1 block text-xs font-semibold leading-relaxed text-pq-slate">
                    Pay in cash when the order arrives. Available as a demo option in this store.
                  </span>
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                  form.payment === 'online-demo'
                    ? 'border-pq-teal bg-pq-teal-soft/50'
                    : 'border-black/10 hover:bg-pq-cream/60'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="online-demo"
                  checked={form.payment === 'online-demo'}
                  onChange={() => update('payment', 'online-demo')}
                  className="mt-1 h-4 w-4 accent-[#0e9384]"
                />
                <span>
                  <span className="flex items-center gap-2 text-sm font-extrabold">
                    <CreditCard className="h-4 w-4 text-pq-teal" aria-hidden />
                    Online payment <span className="text-pq-slate">(demo mode)</span>
                  </span>
                  <span className="mt-1 block text-xs font-semibold leading-relaxed text-pq-slate">
                    Simulated for demonstration — no card details are requested and no money is charged.
                  </span>
                </span>
              </label>

              {form.payment === 'online-demo' && (
                <div className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-semibold leading-relaxed text-amber-900">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <p>
                    <strong>Demonstration only:</strong> this store is not connected to a payment gateway, so the
                    online payment step is faked end to end. A real provider (for example Razorpay, Cashfree or
                    Stripe) must be integrated before any real order can be charged.
                  </p>
                </div>
              )}

              {errors.payment && (
                <p className="flex items-center gap-1.5 text-xs font-bold text-red-600">
                  <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                  {errors.payment}
                </p>
              )}
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-pq-slate">
              <Lock className="h-3.5 w-3.5" aria-hidden />
              Your contact and delivery details are sent only to the demo order endpoint to create a receipt. No payment
              details are collected.
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-[1.5rem] border border-black/5 bg-pq-cream/60 p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-extrabold">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {items.map((item) => (
              <li key={item.key} className="flex gap-3">
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                  <ProductVisual id={item.visual} className="h-full w-full" title={item.shortName} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-xs font-extrabold leading-snug">{item.name}</span>
                  <span className="mt-0.5 block text-[0.7rem] font-semibold text-pq-slate">
                    {item.color}
                    {item.difficulty ? ` · ${item.difficulty}` : ''} · Qty {item.qty}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-extrabold">{formatINR(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2.5 border-t border-black/10 pt-4 text-sm">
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

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="pq-button-primary mt-6 w-full px-6 py-4 text-sm disabled:cursor-wait disabled:opacity-65"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden />
            {isSubmitting ? 'Placing order…' : 'Place demo order'}
          </button>

          <div className="mt-4 flex items-start gap-2 text-[0.7rem] font-semibold leading-relaxed text-pq-slate">
            <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            Proposed dispatch 3–5 working days. This demo does not create real shipments.
          </div>
        </aside>
      </form>
    </div>
  )
}
