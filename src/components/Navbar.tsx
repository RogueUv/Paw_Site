import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { Logo } from './Logo'

const LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Shop', to: '/shop', end: true },
  { label: 'How It Works', to: '/#how-it-works', end: false },
  { label: 'Our Story', to: '/#story', end: false },
  { label: 'FAQ', to: '/#faq', end: false },
]

interface NavbarProps {
  onSearchClick: () => void
}

export function Navbar({ onSearchClick }: NavbarProps) {
  const { count, openDrawer } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link to="/" aria-label="PawQuest home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive && link.end
                        ? 'bg-pq-ink text-white'
                        : 'text-pq-slate hover:bg-pq-cream hover:text-pq-ink'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onSearchClick}
            className="grid h-10 w-10 place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream"
            aria-label="Search products"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={openDrawer}
            className="relative grid h-10 w-10 place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream"
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-pq-teal px-1 text-[0.65rem] font-extrabold text-white ring-2 ring-white">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full text-pq-ink transition hover:bg-pq-cream lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="fade-in border-t border-black/5 bg-white px-4 pb-5 pt-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 text-base font-semibold transition ${
                      isActive && link.end ? 'bg-pq-ink text-white' : 'text-pq-ink hover:bg-pq-cream'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
