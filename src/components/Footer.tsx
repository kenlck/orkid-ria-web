import { Link } from '@tanstack/react-router'
import { restaurant } from '#/content/restaurant'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer mt-20 px-4 pb-14 pt-10 text-[var(--sea-ink-soft)]">
      <div className="page-wrap grid gap-8 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div>
          <p className="island-kicker mb-3">Orkid Ria Seafood Restaurant</p>
          <p className="m-0 max-w-md text-sm leading-7 sm:text-base">
            Fresh seafood, quick-moving dinner service, and one of Pantai
            Cenang&apos;s most recognizable live-tank dining rituals.
          </p>
          <p className="mt-4 text-sm">
            &copy; {year} {restaurant.shortName}. Crafted for discovery.
          </p>
          <p className="mt-2 text-sm text-[var(--sea-ink-soft)]/80">
            This website is empowered by{' '}
            <a
              href="https://langkawi.app"
              target="_blank"
              rel="noreferrer noopener"
              className="underline hover:text-[var(--sea-ink)]"
            >
              Langkawi.app
            </a>
          </p>
        </div>

        <div>
          <p className="island-kicker mb-3">Plan the visit</p>
          <p className="m-0 text-sm leading-7 sm:text-base">{restaurant.address}</p>
          <p className="mt-3 mb-0 text-sm leading-7 sm:text-base">
            {restaurant.hours}
          </p>
          <p className="mt-3 mb-0 text-sm leading-7">{restaurant.visitNote}</p>
        </div>

        <div>
          <p className="island-kicker mb-3">Quick links</p>
          <div className="flex flex-col items-start gap-3 text-sm font-semibold sm:text-base">
            <a href={restaurant.phoneHref} className="underline-link">
              {restaurant.phoneDisplay}
            </a>
            <a href={restaurant.mapHref} target="_blank" rel="noreferrer" className="underline-link">
              Get directions
            </a>
            <Link to="/about" className="underline-link">
              Read the story
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
