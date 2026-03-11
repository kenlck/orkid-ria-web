import { Link } from '@tanstack/react-router'
import { restaurant } from '#/content/restaurant'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Menu', href: '/#menu' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Story', to: '/about' as const },
  { label: 'Visit', href: '/#visit' },
] as const

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] px-4 backdrop-blur-xl">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-3 py-3 sm:py-4">
        <h2 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-[var(--sea-ink)] no-underline shadow-[0_12px_28px_rgba(53,22,35,0.12)] sm:px-4 sm:py-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,255,255,0.36)] bg-[linear-gradient(145deg,var(--orchid),var(--lagoon))] text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white">
              OR
            </span>
            <span>
              <span className="block text-[0.62rem] font-semibold tracking-[0.28em] text-[var(--kicker)] uppercase">
                Langkawi
              </span>
              <span className="block text-sm font-semibold sm:text-base">
                {restaurant.shortName}
              </span>
            </span>
          </Link>
        </h2>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={restaurant.phoneHref}
            className="hidden rounded-full border border-[rgba(255,207,142,0.32)] bg-[rgba(255,207,142,0.14)] px-4 py-2 text-sm font-semibold text-[var(--sea-ink)] no-underline shadow-[0_10px_24px_rgba(53,22,35,0.1)] transition hover:-translate-y-0.5 hover:bg-[rgba(255,207,142,0.22)] sm:inline-flex"
          >
            Call to reserve
          </a>
          <ThemeToggle />
        </div>

        <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:order-2 sm:w-auto sm:flex-nowrap sm:pb-0">
          <Link
            to="/"
            className="nav-link"
            activeProps={{ className: 'nav-link is-active' }}
          >
            Home
          </Link>
          {links.map((link) =>
            'to' in link ? (
              <Link
                key={link.label}
                to={link.to}
                className="nav-link"
                activeProps={{ className: 'nav-link is-active' }}
              >
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ),
          )}
        </div>
      </nav>
    </header>
  )
}
