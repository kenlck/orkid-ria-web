import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, Clock3, MapPin, PhoneCall } from 'lucide-react'
import { restaurant, signatureDishes, storyPillars } from '#/content/restaurant'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      {
        title: 'Our Story | Orkid Ria Seafood – From an Orchid Garden to Langkawi\'s Favourite Table',
      },
      {
        name: 'description',
        content:
          'A fisherman\'s catch. A mother\'s kitchen. An orchid garden in Kuah. How the Loh family built Langkawi\'s most popular seafood restaurant, one plate of fresh prawns at a time.',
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
            <p className="section-label mb-3">Our Story</p>
            <h1 className="display-title max-w-4xl text-5xl leading-[0.94] font-semibold tracking-[-0.05em] text-[var(--sea-ink)] sm:text-6xl">
              From an Orchid Garden to Langkawi&apos;s Favourite Table
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              Before the large dining hall, before the aquariums filled with live lobsters, before the queues that stretch past the entrance every evening, there was a garden.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              In Kuah, the quiet district capital of Langkawi, a Chinese family ran a small eatery surrounded by orchids. Mother Loh stood at the stove. Her son went out on the water each morning and returned with the day&apos;s catch. She cooked it simply, in Chinese home-style, for whoever sat down to eat. The food was fresh because it could not be anything else.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              People noticed. They kept coming back. They told others. And eventually, the orchid garden could not hold them all.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              The family moved to Pantai Cenang, Langkawi&apos;s main tourist strip, where they could serve more people without losing what made the food worth eating in the first place. The fisherman&apos;s catch still arrives daily. The cooking still starts from fresh. The family still runs the restaurant.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)] sm:text-lg">
              Today, Orkid Ria seats hundreds across two floors of open-air dining. Taxi drivers recommend it before passengers even ask. The name &quot;Orkid Ria&quot; translates loosely to &quot;Joyful Orchid.&quot; It is a reminder of where we started and what still matters most.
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
          <p className="section-label mb-3">Signature dishes</p>
          <h2 className="display-title text-4xl font-semibold tracking-[-0.04em] text-[var(--sea-ink)] sm:text-5xl">
            Dishes worth travelling for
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
          <p className="section-label mb-3">Our promise</p>
          <p className="display-title m-0 text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-[var(--sea-ink)] sm:text-5xl">
            Ocean Rich. Langkawi Proud.
          </p>
          <p className="mt-5 mb-0 text-sm leading-7 text-[var(--sea-ink-soft)] sm:text-base">
            That is exactly why the restaurant keeps showing up in traveller
            recommendations: the value is in freshness, familiarity, and the fun
            of choosing dinner while it is still swimming. Taxi drivers across the island direct tourists here unprompted.
          </p>
        </article>
      </section>
    </main>
  )
}
