import { Link } from 'react-router-dom'
import { ACTIVITIES, FEATURES, HOME_FAQS, STEPS } from '../data/products'
import type { VisualId } from '../data/products'
import { FAQAccordion } from '../components/FAQAccordion'
import { ProductVisual } from '../components/visuals/ProductVisual'
import { usePageTitle } from '../lib/usePageTitle'
import {
  ArrowRight,
  PowerOff,
  Check,
  Droplets,
  Layers,
  Package,
  CirclePlay,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Anchor,
} from 'lucide-react'

const FEATURE_ICONS: Record<string, typeof Check> = {
  sliders: SlidersHorizontal,
  layers: Layers,
  droplets: Droplets,
  package: Package,
  battery: PowerOff,
  grip: Anchor,
}

function BoringToyVisual() {
  return (
    <svg viewBox="0 0 640 640" className="h-full w-full" role="img" aria-label="A plain ball toy">
      <rect width="640" height="640" rx="36" fill="#eceff1" />
      <ellipse cx="320" cy="486" rx="168" ry="30" fill="#1b1f22" opacity="0.08" />
      <circle cx="320" cy="330" r="168" fill="#b9c1c6" />
      <path d="M168 268 C 250 320 390 320 472 268" fill="none" stroke="#9aa4aa" strokeWidth="14" strokeLinecap="round" />
      <path d="M176 402 C 258 356 386 356 464 402" fill="none" stroke="#9aa4aa" strokeWidth="14" strokeLinecap="round" />
      <circle cx="252" cy="252" r="16" fill="#dfe4e7" />
    </svg>
  )
}

export function HomePage() {
  usePageTitle('PawQuest™ — Less Boredom. More Brainpower.')

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-pq-teal-soft/70 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="rise-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-pq-teal/25 bg-pq-teal-soft px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-pq-teal-dark">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Proposed launch · Demo store
              </span>
              <h1 className="mt-5 text-[2.75rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                Less Boredom.
                <br />
                <span className="text-pq-teal">More Brainpower.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pq-slate">
                Meet PawQuest — the interactive enrichment station that transforms everyday feeding into an adventure of
                sniffing, solving, exploring and rewarding.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/product/pawquest-station"
                  className="inline-flex items-center gap-2 rounded-full bg-pq-ink px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-pq-teal sm:text-base"
                >
                  Explore PawQuest
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-pq-ink/15 px-7 py-4 text-sm font-extrabold text-pq-ink transition hover:-translate-y-0.5 hover:bg-pq-cream sm:text-base"
                >
                  <CirclePlay className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
                  See How It Works
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-pq-slate">
                {['No batteries', 'No app', 'Washable tray', '3 difficulty levels'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-pq-teal-soft text-pq-teal-dark">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rise-in relative" style={{ animationDelay: '120ms' }}>
              <div className="relative mx-auto max-w-xl rounded-[2.5rem] bg-pq-cream p-3 shadow-[0_40px_80px_-40px_rgba(27,31,34,0.45)] sm:p-5">
                <ProductVisual id="station-top" className="h-auto w-full rounded-[1.9rem]" />
                <div className="absolute -left-2 top-8 hidden rounded-2xl border border-black/5 bg-white px-4 py-3 shadow-lg sm:block">
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-pq-slate">Activities</p>
                  <p className="text-lg font-extrabold leading-none">4 built in</p>
                </div>
                <div className="absolute -right-2 bottom-10 hidden rounded-2xl border border-black/5 bg-white px-4 py-3 shadow-lg sm:block">
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-pq-slate">Levels</p>
                  <p className="text-lg font-extrabold leading-none text-pq-teal">Beginner → Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="bg-pq-cream/70 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">The problem</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              A bored dog deserves a better challenge.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-pq-slate sm:text-lg">
              Most toys repeat the same motion until the novelty wears off — the same tug, the same bounce, the same
              reward arriving in seconds. Dogs are problem-solvers by nature, and an empty afternoon rarely gives them
              anything to solve. PawQuest replaces repetition with variety: four different activities, three difficulty
              levels and rewards that arrive gradually, so ordinary feeding becomes something worth working for.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            <article className="overflow-hidden rounded-[1.75rem] border border-black/5 bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <BoringToyVisual />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold">The same toy, every day</h3>
                <p className="mt-2 text-sm leading-relaxed text-pq-slate">
                  One motion, one reward, gone in minutes. Repetitive play rarely changes pace, so interest fades — and
                  so does the mental effort.
                </p>
              </div>
            </article>
            <article className="overflow-hidden rounded-[1.75rem] border border-pq-teal/30 bg-white ring-1 ring-pq-teal/20">
              <div className="aspect-[4/3] overflow-hidden bg-pq-cream">
                <ProductVisual id="station-angle" className="h-full w-full" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold">
                  Four activities, <span className="text-pq-teal">three levels</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pq-slate">
                  Sniffing, rotating, sliding and tracking in one station. Hide rewards differently each time and the
                  puzzle never plays the same way twice.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Four activities */}
      <section id="activities" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">Four activities</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
                Four ways to keep them guessing.
              </h2>
            </div>
            <Link
              to="/product/pawquest-station"
              className="group inline-flex items-center gap-2 text-sm font-extrabold text-pq-ink transition hover:text-pq-teal"
            >
              See the full station
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVITIES.map((activity) => (
              <article
                key={activity.id}
                className="group overflow-hidden rounded-[1.75rem] border border-black/5 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgba(27,31,34,0.4)]"
              >
                <Link to="/product/pawquest-station" className="block aspect-square overflow-hidden bg-pq-cream">
                  <ProductVisual
                    id={activity.visual as VisualId}
                    className="h-full w-full transition duration-500 group-hover:scale-[1.05]"
                    title={activity.title}
                  />
                </Link>
                <div className="p-5">
                  <h3 className="text-base font-extrabold">{activity.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-pq-slate">{activity.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-pq-ink py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">Product features</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Built for daily use, designed for dogs.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon] ?? Check
              return (
                <article
                  key={feature.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.07]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pq-teal text-white">
                    <Icon className="h-5.5 w-5.5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{feature.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">How it works</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Three steps to a better afternoon.
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative rounded-[1.75rem] border border-black/5 bg-pq-cream/60 p-7">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-pq-teal text-lg font-extrabold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pq-slate">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-3xl border border-pq-teal/25 bg-pq-teal-soft/60 p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pq-teal-dark" aria-hidden />
            <p className="text-sm font-semibold leading-relaxed text-pq-teal-dark">
              Supervise initial use and assess whether the product is suitable for your dog. Every dog works at their
              own pace — start on Beginner and move up only when they are ready.
            </p>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section id="story" className="bg-pq-cream/70 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">Our story</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              We believe play should have a purpose.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-pq-slate">
              <p>
                PawQuest began with a simple observation: dogs spend a lot of hours alone, and most of the objects we
                leave them with ask for the same movement over and over. We wanted feeding time to do more — to give a
                dog something to figure out, not just something to finish.
              </p>
              <p>
                So we designed one station around four kinds of challenge: sniffing, rotating, sliding and tracking.
                Everything is mechanical and deliberate — refillable, washable, with no batteries and no app to
                babysit. Thoughtful product design, applied to the everyday ritual of an empty bowl.
              </p>
            </div>
            <Link
              to="/product/pawquest-station"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-pq-ink px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-pq-teal"
            >
              Meet the station
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-[2.5rem] bg-white p-4 shadow-[0_40px_80px_-45px_rgba(27,31,34,0.4)] sm:p-6">
              <ProductVisual id="station-angle" className="h-auto w-full" title="PawQuest station side view" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pq-teal">FAQ</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Questions, answered.</h2>
          </div>
          <div className="mt-10">
            <FAQAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </div>
          <p className="mt-6 text-center text-sm font-semibold text-pq-slate">
            More detail lives on the{' '}
            <Link to="/product/pawquest-station" className="font-extrabold text-pq-teal hover:underline">
              product page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-pq-ink px-6 py-16 text-center text-white sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pq-teal/30 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-pq-teal/20 blur-3xl" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Give boredom a new opponent.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/65">
              One station, four activities, three levels — and an afternoon that finally has a plan.
            </p>
            <Link
              to="/product/pawquest-station"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-pq-teal px-8 py-4 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-pq-teal-dark"
            >
              Get Your PawQuest
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
