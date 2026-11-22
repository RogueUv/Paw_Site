import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ACTIVITIES,
  PRODUCT_FAQS,
  getProduct,
  relatedProducts,
  type Difficulty,
  type VisualId,
} from '../data/products'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatINR, freeShippingThreshold } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { FAQAccordion } from '../components/FAQAccordion'
import { ProductCard } from '../components/ProductCard'
import { QuantitySelector } from '../components/QuantitySelector'
import { ProductVisual } from '../components/visuals/ProductVisual'
import {
  ArrowRight,
  Check,
  CircleCheck,
  Droplets,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
  Undo2,
} from 'lucide-react'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProduct(id) : undefined
  usePageTitle(product ? `${product.name} — PawQuest™` : 'Product — PawQuest™')

  const [galleryIndex, setGalleryIndex] = useState(0)
  const [color, setColor] = useState(product?.colors[0]?.name ?? '')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>(product?.difficulties?.[0] ?? '')
  const [qty, setQty] = useState(1)

  const { addItem, closeDrawer } = useCart()
  const { toast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    setGalleryIndex(0)
    setColor(product?.colors[0]?.name ?? '')
    setDifficulty(product?.difficulties?.[0] ?? '')
    setQty(1)
  }, [product?.id, product?.colors, product?.difficulties])

  if (!product) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-28 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-pq-cream">
          <Sparkles className="h-7 w-7 text-pq-slate" aria-hidden />
        </div>
        <h1 className="text-2xl font-extrabold">Product not found</h1>
        <p className="text-sm text-pq-slate">That listing doesn’t exist in the PawQuest demo store.</p>
        <Link
          to="/shop"
          className="rounded-full bg-pq-ink px-6 py-3 text-sm font-extrabold text-white transition hover:bg-pq-teal"
        >
          Back to shop
        </Link>
      </div>
    )
  }

  const gallery: VisualId[] = product.gallery.length > 0 ? product.gallery : [product.visual]
  const related = relatedProducts(product)

  function handleAdd(andCheckout: boolean) {
    if (!product) return
    addItem(
      {
        productId: product.id,
        name: product.name,
        shortName: product.shortName,
        price: product.price,
        visual: product.visual,
        color: color || product.colors[0]?.name || 'Standard',
        difficulty: difficulty || undefined,
      },
      qty,
    )
    if (andCheckout) {
      closeDrawer()
      navigate('/checkout')
    } else {
      toast(`${product.shortName} added to cart.`, 'success')
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-pq-slate">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="transition hover:text-pq-teal">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/shop" className="transition hover:text-pq-teal">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-pq-ink" aria-current="page">
            {product.shortName}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-[2rem] bg-pq-cream">
            <ProductVisual
              key={gallery[galleryIndex]}
              id={gallery[galleryIndex]}
              className="h-auto w-full"
              title={`${product.name} — view ${galleryIndex + 1}`}
            />
          </div>
          {gallery.length > 1 && (
            <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1">
              {gallery.map((visual, index) => (
                <button
                  key={visual}
                  type="button"
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Show view ${index + 1}`}
                  aria-current={galleryIndex === index}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                    galleryIndex === index
                      ? 'border-pq-teal shadow-[0_8px_20px_-12px_rgba(14,147,132,0.9)]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <ProductVisual id={visual} className="h-full w-full" title={`Thumbnail ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Buy box */}
        <div>
          {product.badge && (
            <span className="inline-flex rounded-full bg-pq-ink px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-wide text-white">
              {product.badge}
            </span>
          )}
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-base font-semibold text-pq-slate">{product.tagline}</p>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-extrabold">{formatINR(product.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg font-semibold text-pq-slate line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
                <span className="rounded-full bg-pq-teal-soft px-3 py-1 text-xs font-extrabold text-pq-teal-dark">
                  Save {formatINR(product.compareAtPrice - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-pq-slate">
            Inclusive of taxes · Proposed launch price
          </p>

          <p className="mt-6 leading-relaxed text-pq-slate">{product.description}</p>

          <div className="mt-7 space-y-6">
            {product.colors.length > 0 && (
              <fieldset>
                <legend className="text-sm font-extrabold">
                  Colour: <span className="text-pq-slate">{color}</span>
                </legend>
                <div className="mt-3 flex gap-3">
                  {product.colors.map((option) => (
                    <button
                      key={option.name}
                      type="button"
                      onClick={() => setColor(option.name)}
                      aria-pressed={color === option.name}
                      title={option.name}
                      className={`grid h-11 w-11 place-items-center rounded-full border-2 transition ${
                        color === option.name ? 'border-pq-ink' : 'border-black/10 hover:border-black/30'
                      }`}
                    >
                      <span
                        className="h-7 w-7 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: option.hex }}
                        aria-hidden
                      />
                      <span className="sr-only">{option.name}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {product.difficulties && product.difficulties.length > 0 && (
              <fieldset>
                <legend className="text-sm font-extrabold">
                  Difficulty level: <span className="text-pq-slate">{difficulty || 'Not set'}</span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.difficulties.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      aria-pressed={difficulty === level}
                      className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition ${
                        difficulty === level
                          ? 'bg-pq-teal text-white'
                          : 'border border-black/10 bg-white text-pq-slate hover:bg-pq-cream hover:text-pq-ink'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs font-semibold text-pq-slate">
                  Difficulty is a setup choice — you can change how many rewards are hidden and how hard they are to
                  reach at any time.
                </p>
              </fieldset>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-sm font-extrabold">Quantity</p>
                <div className="mt-2">
                  <QuantitySelector value={qty} onChange={setQty} label={`${product.shortName} quantity`} />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => handleAdd(false)}
                className="flex-1 rounded-full border border-pq-ink px-6 py-4 text-sm font-extrabold transition hover:-translate-y-0.5 hover:bg-pq-cream sm:text-base"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-pq-ink px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-pq-teal sm:text-base"
              >
                Buy Now
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 rounded-3xl border border-black/5 bg-pq-cream/70 p-5 text-sm font-semibold text-pq-slate sm:grid-cols-2">
            <li className="flex items-center gap-2.5">
              <CircleCheck className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
              {product.inStock ? 'In stock (proposed)' : 'Backorder (proposed)'}
            </li>
            <li className="flex items-center gap-2.5">
              <Truck className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
              Free shipping over {formatINR(freeShippingThreshold())}
            </li>
            <li className="flex items-center gap-2.5">
              <Undo2 className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
              {product.deliveryNote}
            </li>
            <li className="flex items-center gap-2.5">
              <PackageCheck className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
              Cash on delivery available
            </li>
          </ul>
        </div>
      </div>

      {/* Specs */}
      <section className="mt-20 rounded-[2rem] border border-black/5 bg-pq-cream/60 p-6 sm:p-10" aria-labelledby="specs-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="specs-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Product specifications
          </h2>
          <span className="rounded-full border border-pq-teal/30 bg-pq-teal-soft px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-pq-teal-dark">
            Proposed specifications
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-pq-slate">
          Everything below is a proposed specification for this concept product, pending final verification before
          launch.
        </p>
        <dl className="mt-7 grid gap-x-10 gap-y-0 sm:grid-cols-2">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex items-baseline justify-between gap-4 border-b border-black/5 py-3.5">
              <dt className="text-sm font-bold text-pq-slate">{spec.label}</dt>
              <dd className="text-right text-sm font-extrabold">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Materials + safety */}
      <section className="mt-8 grid gap-6 lg:grid-cols-2" aria-label="Materials and safety">
        <div className="rounded-[2rem] border border-black/5 bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-xl font-extrabold">
            <Droplets className="h-5 w-5 text-pq-teal" aria-hidden />
            Materials & cleaning
          </h2>
          <ul className="mt-5 space-y-3">
            {product.materials.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-pq-slate">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pq-teal" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] border border-black/5 bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-xl font-extrabold">
            <ShieldCheck className="h-5 w-5 text-pq-teal" aria-hidden />
            Safety & supervision
          </h2>
          <ul className="mt-5 space-y-3">
            {product.safety.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-pq-slate">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pq-teal" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Activities detail */}
      <section className="mt-20" aria-labelledby="activities-heading">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">The four activities</p>
          <h2 id="activities-heading" className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            What your dog actually does
          </h2>
        </div>
        <div className="mt-9 grid gap-6 sm:grid-cols-2">
          {ACTIVITIES.map((activity) => (
            <article key={activity.id} className="overflow-hidden rounded-[1.75rem] border border-black/5 bg-white">
              <div className="aspect-[16/10] overflow-hidden bg-pq-cream">
                <ProductVisual id={activity.visual} className="h-full w-full" title={activity.title} />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold">{activity.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pq-slate">{activity.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Product FAQs */}
      <section className="mt-20" aria-labelledby="product-faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="product-faq-heading" className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-8">
            <FAQAccordion items={PRODUCT_FAQS} idPrefix="product-faq" />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-heading">
          <div className="flex items-end justify-between gap-4">
            <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              You may also like
            </h2>
            <Link
              to="/shop"
              className="group hidden items-center gap-2 text-sm font-extrabold transition hover:text-pq-teal sm:inline-flex"
            >
              All products
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
