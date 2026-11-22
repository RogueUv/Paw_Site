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
  Timer,
  Puzzle,
  Recycle,
} from 'lucide-react'

const FEATURE_ICONS: Record<string, typeof Check> = {
  sliders: SlidersHorizontal,
  layers: Layers,
  droplets: Droplets,
  package: Package,
  battery: PowerOff,
  grip: Anchor,
}

const HERO_PERKS = [
  { icon: Timer, label: 'No batteries' },
  { icon: Puzzle, label: 'No app' },
  { icon: Recycle, label: 'Washable tray' },
  { icon: Layers, label: '3 difficulty levels' },
]

function BoringToyVisual() {
  const uid = 'boring'
  return (
    <svg viewBox="0 0 640 640" className="h-full w-full" role="img" aria-label="A plain ball toy">
      <defs>
        <radialGradient id={`boring-bg-${uid}`} cx="46%" cy="34%" r="78%">
          <stop offset="0%" stopColor="#f3f5f6" />
          <stop offset="100%" stopColor="#d9dee1" />
        </radialGradient>
        <radialGradient id={`boring-ball-${uid}`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#d7dde1" />
          <stop offset="55%" stopColor="#aeb7bd" />
          <stop offset="100%" stopColor="#7f8a91" />
        </radialGradient>
        <filter id={`boring-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#1b1f22" floodOpacity="0.22" />
        </filter>
      </defs>
      <rect width="640" height="640" rx="36" fill={`url(#boring-bg-${uid})`} />
      <ellipse cx="320" cy="502" rx="164" ry="30" fill="#1b1f22" opacity="0.14" />
      <g filter={`url(#boring-shadow-${uid})`}>
        <circle cx="320" cy="334" r="172" fill={`url(#boring-ball-${uid})`} />
        <path d="M166 268 C250 322 392 322 474 266" fill="none" stroke="#8c969d" strokeWidth="15" strokeLinecap="round" />
        <path d="M174 404 C258 356 388 356 466 404" fill="none" stroke="#8c969d" strokeWidth="15" strokeLinecap="round" />
        <ellipse cx="252" cy="248" rx="44" ry="30" fill="#ffffff" opacity="0.4" transform="rotate(-28 252 248)" />
        <circle cx="410" cy="430" r="18" fill="#6d777e" opacity="0.55" />
        <path d="M446 176 l10 22 24 4 -17 17 4 24 -21 -11 -21 11 4 -24 -17 -17 24 -4 z" fill="#ffffff" opacity="0.5" />
      </g>
      <text
        x="320"
        y="586"
        textAnchor="middle"
        fontFamily="DM Sans, Manrope, sans-serif"
        fontSize="13"
        fontWeight="700"
        letterSpacing="4"
        fill="#8b949a"
      >
        ONE MOTION · ONE REWARD
      </text>
    </svg>
  )
}

export function HomePage() {
  usePageTitle('PawQuest™ — Less Boredom. More Brainpower.')

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="pq-grid-texture pointer-events-none absolute inset-0 opacity-90" aria-hidden />
        <div className="pq-glow pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem]" aria-hidden />
        <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-pq-cream blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="rise-in">
              <span className="pq-eyebrow rounded-full border border-pq-teal/25 bg-pq-teal-soft/80 px-4 py-2 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Proposed launch · Demo store
              </span>
              <h1 className="pq-display mt-6 text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.5rem]">
                Less Boredom.
                <br />
                <span className="bg-gradient-to-r from-pq-teal via-pq-teal to-pq-teal-deep bg-clip-text text-transparent">
                  More Brainpower.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pq-slate sm:text-xl">
                Meet PawQuest — the interactive enrichment station that transforms everyday feeding into an adventure of
                sniffing, solving, exploring and rewarding.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/product/pawquest-station" className="pq-button-primary px-7 py-4 text-sm sm:text-base">
                  Explore PawQuest
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a href="#how-it-works" className="pq-button-secondary px-7 py-4 text-sm sm:text-base">
                  <CirclePlay className="h-4.5 w-4.5 text-pq-teal" aria-hidden />
                  See How It Works
                </a>
              </div>
              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {HERO_PERKS.map((perk) => {
                  const Icon = perk.icon
                  return (
                    <li
                      key={perk.label}
                      className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/80 px-4 py-3 shadow-[0_10px_30px_-24px_rgba(27,31,34,0.5)] backdrop-blur"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-pq-teal-soft text-pq-teal-dark">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="text-sm font-extrabold text-pq-ink">{perk.label}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="rise-in relative" style={{ animationDelay: '120ms' }}>
              <div className="relative mx-auto max-w-xl rounded-[2.5rem] border border-black/5 bg-pq-cream p-3 shadow-[0_50px_90px_-45px_rgba(27,31,34,0.5)] sm:p-5">
                <div className="pq-ring-spin pointer-events-none absolute inset-6 rounded-full border border-dashed border-pq-teal/30" aria-hidden />
                <ProductVisual id="station-top" className="relative h-auto w-full rounded-[1.9rem]" />
                <div className="pq-float absolute -left-2 top-8 hidden rounded-2xl border border-black/5 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:block">
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-pq-slate">Activities</p>
                  <p className="text-lg font-extrabold leading-none">4 built in</p>
                </div>
                <div className="pq-float-delay absolute -right-2 bottom-10 hidden rounded-2xl border border-black/5 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:block">
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-pq-slate">Levels</p>
                  <p className="text-lg font-extrabold leading-none text-pq-teal">Beginner → Expert</p>
                </div>
              </div>
              <div className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-4 text-xs font-extrabold uppercase tracking-wider text-pq-slate">
                <span className="rounded-full border border-black/5 bg-white px-4 py-2">Mechanical, not digital</span>
                <span className="rounded-full border border-black/5 bg-white px-4 py-2">Refill · Wash · Repeat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="relative overflow-hidden border-t border-black/5 bg-pq-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="pq-eyebrow justify-center">The problem</p>
            <h2 className="pq-display mt-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem]">
              A bored dog deserves a better challenge.
            </h2>
            <div className="pq-rule mx-auto mt-6 w-40" aria-hidden />
            <p className="mt-5 text-base leading-relaxed text-pq-slate sm:text-lg">
              Most toys repeat the same motion until the novelty wears off — the same tug, the same bounce, the same
              reward arriving in seconds. Dogs are problem-solvers by nature, and an empty afternoon rarely gives them
              anything to solve. PawQuest replaces repetition with variety: four different activities, three difficulty
              levels and rewards that arrive gradually, so ordinary feeding becomes something worth working for.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            <article className="pq-card pq-card-hover overflow-hidden rounded-[1.75rem]">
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
            <article className="pq-card pq-card-hover overflow-hidden rounded-[1.75rem] border-pq-teal/25 ring-1 ring-pq-teal/20">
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
              <p className="pq-eyebrow">Four activities</p>
              <h2 className="pq-display mt-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem]">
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
            {ACTIVITIES.map((activity, index) => (
              <article
                key={activity.id}
                className="pq-card pq-card-hover group overflow-hidden rounded-[1.75rem]"
              >
                <Link to="/product/pawquest-station" className="relative block aspect-square overflow-hidden bg-pq-cream">
                  <ProductVisual
                    id={activity.visual as VisualId}
                    className="h-full w-full transition duration-500 group-hover:scale-[1.05]"
                    title={activity.title}
                  />
                  <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-sm font-extrabold text-pq-ink shadow-sm backdrop-blur">
                    {index + 1}
                  </span>
                </Link>
                <div className="p-5">
                  <h3 className="text-base font-extrabold">{activity.title}</h3>
                  <div className="pq-rule mt-3 w-12" aria-hidden />
                  <p className="mt-3 text-sm leading-relaxed text-pq-slate">{activity.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative overflow-hidden bg-pq-ink py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-pq-teal/25 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="pq-eyebrow text-pq-teal">Product features</p>
            <h2 className="pq-display mt-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem]">
              Built for daily use, designed for dogs.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60">
              Every detail earns its place — from the grippy base to the tray that lifts out for a quick rinse.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon] ?? Check
              return (
                <article
                  key={feature.title}
                  className="group rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-pq-teal/40 hover:bg-white/[0.07]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pq-teal text-white shadow-[0_14px_30px_-16px_rgba(14,147,132,0.9)] transition group-hover:scale-105">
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
      <section id="how-it-works" className="bg-pq-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="pq-eyebrow justify-center">How it works</p>
            <h2 className="pq-display mt-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem]">
              Three steps to a better afternoon.
            </h2>
            <div className="pq-rule mx-auto mt-6 w-40" aria-hidden />
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="pq-card relative overflow-hidden rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-pq-lift)]"
              >
                <span className="absolute right-6 top-5 font-display text-6xl font-bold text-pq-teal/10">
                  {index + 1}
                </span>
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-pq-teal text-lg font-extrabold text-white shadow-[0_14px_30px_-16px_rgba(14,147,132,0.9)]">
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
      <section id="story" className="relative overflow-hidden border-t border-black/5 bg-white py-20 lg:py-28">
        <div className="pq-glow pointer-events-none absolute -left-40 top-1/3 h-96 w-96" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="order-2 lg:order-1">
            <p className="pq-eyebrow">Our story</p>
            <h2 className="pq-display mt-4 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem]">
              We believe play should have a purpose.
            </h2>
            <div className="pq-rule mt-6 w-28" aria-hidden />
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
            <div className="mt-7 grid max-w-md grid-cols-3 gap-3">
              {[
                { value: '4', label: 'activities' },
                { value: '3', label: 'levels' },
                { value: '0', label: 'batteries' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-black/5 bg-pq-cream/70 px-3 py-4 text-center">
                  <p className="font-display text-2xl font-bold text-pq-teal">{stat.value}</p>
                  <p className="mt-0.5 text-[0.7rem] font-extrabold uppercase tracking-wider text-pq-slate">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <Link to="/product/pawquest-station" className="pq-button-primary mt-8 px-6 py-3.5 text-sm">
              Meet the station
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="pq-card relative rounded-[2.5rem] p-4 sm:p-6">
              <span className="pq-float absolute -left-3 top-6 z-10 hidden rounded-full bg-pq-ink px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg sm:block">
                Since day one
              </span>
              <ProductVisual id="station-angle" className="h-auto w-full" title="PawQuest station side view" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-pq-mist py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="pq-eyebrow justify-center">FAQ</p>
            <h2 className="pq-display mt-4 text-3xl font-extrabold sm:text-4xl">Questions, answered.</h2>
            <div className="pq-rule mx-auto mt-6 w-32" aria-hidden />
          </div>
          <div className="pq-card mt-10 overflow-hidden rounded-[1.75rem]">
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
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
            aria-hidden
          />
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pq-teal/30 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-pq-teal/20 blur-3xl" aria-hidden />
          <div className="relative">
            <p className="pq-eyebrow justify-center text-pq-teal">Ready when they are</p>
            <h2 className="pq-display mx-auto mt-5 max-w-2xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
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
