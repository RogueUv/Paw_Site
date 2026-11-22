import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Facebook, Instagram, Mail, Youtube } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import { Logo } from './Logo'

const SHOP_LINKS = [
  { label: 'All products', to: '/shop' },
  { label: 'PawQuest Station', to: '/product/pawquest-station' },
  { label: 'Snack Blend', to: '/product/pawquest-snack-blend' },
  { label: 'Spare Tray', to: '/product/pawquest-spare-tray' },
  { label: 'Duo Bundle', to: '/product/pawquest-duo-bundle' },
]

const COMPANY_LINKS = [
  { label: 'Our Story', to: '/#story' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Careers', to: '/#story' },
  { label: 'Press kit', to: '/#story' },
]

const SUPPORT_LINKS = [
  { label: 'FAQ', to: '/#faq' },
  { label: 'Shipping & delivery', to: '/#faq' },
  { label: 'Returns', to: '/#faq' },
  { label: 'Contact us', to: '/#faq' },
]

export function Footer() {
  const { toast } = useToast()
  const [email, setEmail] = useState('')

  function handleNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast('Please enter a valid email address.', 'error')
      return
    }
    setEmail('')
    toast('Thanks — you are on the PawQuest list.', 'success')
  }

  return (
    <footer className="bg-pq-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Interactive enrichment for dogs whose favourite adventure starts when you leave. Designed as a proposed
              launch concept — mechanical, washable and app-free.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => toast(`The ${label} link will be added at launch.`, 'info')}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-pq-teal hover:bg-pq-teal hover:text-white"
                >
                  <Icon className="h-4.5 w-4.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white/45">Shop</h3>
              <ul className="mt-4 space-y-2.5">
                {SHOP_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/70 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white/45">Company</h3>
              <ul className="mt-4 space-y-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/70 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white/45">Support</h3>
              <ul className="mt-4 space-y-2.5">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/70 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white/45">Newsletter</h3>
            <p className="mt-4 text-sm text-white/60">Launch news and enrichment ideas. No spam.</p>
            <form onSubmit={handleNewsletter} className="mt-4" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex rounded-full border border-white/15 bg-white/5 p-1 transition focus-within:border-pq-teal">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pq-teal text-white transition hover:bg-pq-teal-dark"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
            <ul className="mt-6 space-y-2 text-sm text-white/55">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-white/35" aria-hidden />
                <span>hello@pawquest.example</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center text-[0.6rem] text-white/35" aria-hidden>
                  ☎
                </span>
                <span>+91 00000 00000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PawQuest. All rights reserved. Contact details are editable placeholders.</p>
          <p>Prices, stock and specifications are proposed for launch and shown for demonstration.</p>
        </div>
      </div>
    </footer>
  )
}
