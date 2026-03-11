import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, Clock3, MapPin, PhoneCall } from 'lucide-react'
import { restaurant, signatureDishes, storyPillars } from '#/content/restaurant'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      {
        title: 'About Orkid Ria | Langkawi',
      },
      {
        name: 'description',
        content:
          'Background, visit essentials, and signature dishes for Orkid Ria Seafood Restaurant in Pantai Cenang, Langkawi.',
      },
    ],
  }),
  component: About,
})

function About() {
  return (
    <main className="page-wrap px-4 pb-20 pt-10 sm:pt-14">
      <section className="hero-shell relative overflow-hidden rounded-[2.2rem] px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="pointer-events-none absolute left-[-8%] top-[-10%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(154,67,110,0.24),transparent_70%)] blur-2xl" />
        <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div>
            <p className="section-label mb-3">About the restaurant</p>
            <h1 className="display-title max-w-4xl text-5xl leading-[0.94] font-semibold tracking-[-0.05em] text-[var(--sea-ink)] sm:text-6xl">
              The story behind one of Pantai Cenang&apos;s busiest seafood tables.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              Orkid Ria is typically described as a Chinese family-run seafood
              restaurant whose roots stretch back to a smaller Kuah eatery. Its
              current Pantai Cenang presence turns that family history into a
              louder, livelier format: big room, live tanks, fast service, and
              dishes built for sharing.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              The strongest appeal is not polished luxury. It is confidence.
              Diners see the seafood, choose the style, and trust the kitchen to
              keep the night moving.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/" className="ghost-link">
                <ArrowLeft size={18} />
                Back home
              </Link>
              <a href={restaurant.phoneHref} className="primary-link">
                Reserve by phone
              </a>
            </div>
          </div>

          <aside className="orbital-card rounded-[1.9rem] p-6 sm:p-7">
            <p className="section-label mb-3">Plan the visit</p>
            <div className="grid gap-4 text-sm text-[var(--sea-ink-soft)] sm:text-base">
              <div className="info-row">
                <MapPin size={18} />
                <span>{restaurant.address}</span>
              </div>
              <div className="info-row">
                <Clock3 size={18} />
                <span>{restaurant.hours}</span>
              </div>
              <div className="info-row">
                <PhoneCall size={18} />
                <span>{restaurant.phoneDisplay}</span>
              </div>
            </div>
            <p className="mt-5 mb-0 text-sm leading-7 text-[var(--sea-ink-soft)]">
              {restaurant.visitNote}
            </p>
          </aside>
        </div>
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-3">
        {storyPillars.map((pillar, index) => (
          <article
            key={pillar.label}
            className="story-pillar rise-in rounded-[1.65rem] p-5"
            style={{ animationDelay: `${index * 100 + 80}ms` }}
          >
            <p className="section-label mb-2">{pillar.label}</p>
            <h2 className="display-title text-3xl font-semibold tracking-[-0.04em] text-[var(--sea-ink)]">
              {pillar.label}
            </h2>
            <p className="mt-3 mb-0 text-sm leading-7 text-[var(--sea-ink-soft)] sm:text-base">
              {pillar.text}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="island-shell rounded-[2rem] p-6 sm:p-7">
          <p className="section-label mb-3">What to order first</p>
          <h2 className="display-title text-4xl font-semibold tracking-[-0.04em] text-[var(--sea-ink)] sm:text-5xl">
            A smart first round balances spectacle and comfort.
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {signatureDishes.map((dish, index) => (
              <div
                key={dish.name}
                className="review-card rise-in rounded-[1.4rem] p-4"
                style={{ animationDelay: `${index * 90 + 80}ms` }}
              >
                <p className="section-label mb-2">{dish.accent}</p>
                <h3 className="m-0 text-lg font-semibold text-[var(--sea-ink)] sm:text-xl">
                  {dish.name}
                </h3>
                <p className="mt-3 mb-0 text-sm leading-7 text-[var(--sea-ink-soft)] sm:text-base">
                  {dish.description}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className="quote-card rounded-[2rem] p-6 sm:p-7">
          <p className="section-label mb-3">Best framing</p>
          <p className="display-title m-0 text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-[var(--sea-ink)] sm:text-5xl">
            Think of it as a beach-adjacent seafood institution, not a delicate tasting-room experience.
          </p>
          <p className="mt-5 mb-0 text-sm leading-7 text-[var(--sea-ink-soft)] sm:text-base">
            That is exactly why the restaurant keeps showing up in traveler
            recommendations: the value is in freshness, familiarity, and the fun
            of choosing dinner while it is still swimming.
          </p>
        </article>
      </section>
    </main>
  )
}
