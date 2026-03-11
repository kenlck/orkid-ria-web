import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, MapPin, PhoneCall } from 'lucide-react'
import { restaurant } from '#/content/restaurant'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Orkid Ria Seafood Restaurant | Langkawi' },
      {
        name: 'description',
        content:
          "Live seafood tanks. Chinese-style cooking. Langkawi's most-loved seafood table on Pantai Cenang.",
      },
    ],
  }),
  component: Home,
})

const DISHES = [
  {
    num: '01',
    accent: 'Showstopper',
    name: 'Cheese-Baked\nLobster',
    hint: 'Indulgent. Theatrical. Built to share.',
    hue: 'var(--orchid)',
    img: 'photo-1699251960748-8bac6464477c',
  },
  {
    num: '02',
    accent: 'House Favourite',
    name: 'Black Pepper\nTiger Prawns',
    hint: 'Punchy, fresh, unmissable.',
    hue: 'var(--lagoon)',
    img: 'photo-1619810815691-4766cd4b8054',
  },
  {
    num: '03',
    accent: 'Thai Edge',
    name: 'Tom Yam\nPrawns',
    hint: 'Fragrant heat, perfect balance.',
    hue: 'var(--sunset)',
    img: 'photo-1702940860770-f742273de15c',
  },
  {
    num: '04',
    accent: 'Comfort Plate',
    name: 'Tofu with\nCrab Meat',
    hint: 'Soft, savoury, steadies the table.',
    hue: 'var(--palm)',
    img: 'photo-1676300183339-09e3824b215d',
  },
] as const

const STEPS = [
  {
    n: '01',
    title: 'Pick your catch',
    body: 'Live tanks greet you at the entrance. Lobster, prawns, crab, grouper — you choose.',
  },
  {
    n: '02',
    title: 'Name your style',
    body: 'Black pepper, cheese-baked, steamed, fried, or mild. The kitchen adapts.',
  },
  {
    n: '03',
    title: 'Share everything',
    body: 'Order wide and let the table decide. Every dish is sized for sharing.',
  },
] as const

const VISIT_ROWS = [
  { label: 'Address', value: restaurant.address },
  { label: 'Hours', value: 'Lunch 11:00–15:00 · Dinner 18:00–23:00' },
  { label: 'Best for', value: 'Groups, families, beach-to-dinner evenings' },
  { label: 'Tip', value: 'Call ahead for large groups or busy evenings.' },
] as const

const GALLERY = [
  { id: 'photo-1519351635902-7c60d09cb2ed', alt: 'Seafood platter' },
  { id: 'photo-1570533459920-076b827c7b69', alt: 'Langkawi beach' },
  { id: 'photo-1676300185004-c31cf62d3bc8', alt: 'Seafood spread' },
  { id: 'photo-1698898605355-b4752c89dfe0', alt: 'Langkawi coastline' },
  { id: 'photo-1712049355823-fb91d398c288', alt: 'Tropical beach Malaysia' },
] as const

function Home() {
  return (
    <main className="pb-28">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="hero-cinema">
        <img
          src="https://images.unsplash.com/photo-1570533459920-076b827c7b69?w=1920&h=1080&fit=crop&q=80&auto=format"
          alt="Langkawi tropical coast"
          className="hero-cinema__bg"
          fetchPriority="high"
        />
        <div className="grain-overlay" aria-hidden="true" />
        <div className="hero-cinema__inner page-wrap px-4 sm:px-6">
          <p className="section-label mb-6" style={{ color: 'var(--orchid-soft)' }}>
            Pantai Cenang · Langkawi · Malaysia
          </p>
          <h1 className="display-title hero-cinema__h1">
            The tank.
            <br />
            The choice.
            <br />
            The dinner.
          </h1>
          <p className="hero-cinema__sub">
            Live seafood, chosen by you. Chinese style, built for sharing.
          </p>
          <div className="flex flex-wrap gap-3 mt-10">
            <a href={restaurant.phoneHref} className="primary-link primary-link--hero">
              <PhoneCall size={17} />
              Call to Reserve
            </a>
            <a
              href={restaurant.mapHref}
              target="_blank"
              rel="noreferrer"
              className="ghost-link ghost-link--on-dark"
            >
              Get Directions
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ───────────────────────────────────── */}
      <div className="page-wrap px-4 sm:px-6">
        <dl className="stats-strip">
          {(
            [
              ['Live Tanks', 'Fresh from the sea'],
              ['~250 Seats', 'Families & groups'],
              ['11am – 11pm', 'Daily lunch & dinner'],
              [restaurant.phoneDisplay, 'Call ahead'],
            ] as const
          ).map(([val, lbl]) => (
            <div key={val} className="stats-strip__item">
              <dt className="stats-strip__value">{val}</dt>
              <dd className="stats-strip__label">{lbl}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ── MENU ──────────────────────────────────────────── */}
      <section id="menu" className="page-wrap px-4 sm:px-6 mt-20 sm:mt-28 scroll-mt-24">
        <p className="section-label mb-3">What to Order</p>
        <h2 className="display-title mt-2 mb-10 sm:mb-14 text-5xl sm:text-[4.2rem] leading-none tracking-[-0.04em] text-[var(--sea-ink)]">
          The signatures.
        </h2>
        <div className="dish-grid">
          {DISHES.map((dish) => (
            <article
              key={dish.num}
              className="dish-card"
              style={{ '--dish-hue': dish.hue } as React.CSSProperties}
            >
              <img
                src={`https://images.unsplash.com/${dish.img}?w=600&h=700&fit=crop&q=75&auto=format`}
                alt={dish.name.replace('\n', ' ')}
                className="dish-card__img"
                loading="lazy"
              />
              <span className="dish-card__bg-num" aria-hidden="true">
                {dish.num}
              </span>
              <p className="dish-card__accent">{dish.accent}</p>
              <h3 className="dish-card__name">{dish.name}</h3>
              <p className="dish-card__hint">{dish.hint}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── RITUAL ────────────────────────────────────────── */}
      <section id="experience" className="experience-band mt-20 sm:mt-28 scroll-mt-24">
        <div className="page-wrap px-4 sm:px-6 py-16 sm:py-20">
          <p className="section-label mb-3" style={{ color: 'var(--orchid-soft)' }}>
            How it Works
          </p>
          <h2 className="display-title mt-2 mb-12 sm:mb-16 text-5xl sm:text-[4.2rem] leading-none tracking-[-0.04em] text-white">
            The ritual.
          </h2>
          <div className="ritual-steps">
            {STEPS.map((step) => (
              <article key={step.n} className="ritual-step">
                <span className="ritual-step__num">{step.n}</span>
                <h3 className="ritual-step__title">{step.title}</h3>
                <p className="ritual-step__body">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ─────────────────────────────────── */}
      <div className="photo-strip" aria-label="Restaurant and location gallery">
        {GALLERY.map(({ id, alt }) => (
          <img
            key={id}
            src={`https://images.unsplash.com/${id}?w=600&h=420&fit=crop&q=75&auto=format`}
            alt={alt}
            className="photo-strip__img"
            loading="lazy"
          />
        ))}
      </div>

      {/* ── VISIT ─────────────────────────────────────────── */}
      <section id="visit" className="page-wrap px-4 sm:px-6 mt-20 sm:mt-28 scroll-mt-24">
        <p className="section-label mb-3">Plan Your Visit</p>
        <h2 className="display-title mt-2 mb-8 sm:mb-10 text-5xl sm:text-[4.2rem] leading-none tracking-[-0.04em] text-[var(--sea-ink)]">
          Reserve &amp; find us.
        </h2>
        <div className="visit-split">
          <div className="island-shell rounded-[2rem] p-7 sm:p-9">
            <p className="section-label mb-4">Reserve by Phone</p>
            <a href={restaurant.phoneHref} className="visit-split__phone display-title">
              {restaurant.phoneDisplay}
            </a>
            <p className="mt-2 mb-0 text-sm text-[var(--sea-ink-soft)]">
              {restaurant.alternatePhoneDisplay}
            </p>
            <p className="mt-4 mb-0 text-sm text-[var(--sea-ink-soft)] leading-7">
              {restaurant.visitNote}
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href={restaurant.mapHref} target="_blank" rel="noreferrer" className="primary-link">
                <MapPin size={16} />
                Get Directions
              </a>
              <Link to="/about" className="ghost-link">
                Our Story
              </Link>
            </div>
          </div>
          <div className="island-shell rounded-[2rem] p-5 sm:p-6">
            {VISIT_ROWS.map((row) => (
              <div key={row.label} className="visit-detail-row">
                <p className="visit-detail-row__label">{row.label}</p>
                <p className="visit-detail-row__value">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

