import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, MapPin, PhoneCall } from 'lucide-react'
import { useRef, useState, useCallback } from 'react'
import { restaurant } from '#/content/restaurant'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Orkid Ria Seafood Restaurant | Fresh Seafood in Pantai Cenang, Langkawi' },
      {
        name: 'description',
        content:
          "Family-run since the 1990s. Choose your live seafood from our tanks, pick your cooking style, and dine in Langkawi's most popular open-air seafood hall. Lunch and dinner daily from 1 PM.",
      },
    ],
  }),
  component: Home,
})

const DISHES = [
  {
    num: '01',
    accent: 'The #1 dish on the island',
    name: 'Butter Tiger\nPrawns',
    hint: 'The consensus favourite. Crisp butter coating, firm and juicy inside.',
    hue: 'var(--gold)',
    img: 'photo-1619810815691-4766cd4b8054',
  },
  {
    num: '02',
    accent: 'Showstopper',
    name: 'Cheese-Baked\nLobster',
    hint: 'Fresh from the tank. Indulgent. Built to share.',
    hue: 'var(--gold-dark)',
    img: 'photo-1699251960748-8bac6464477c',
  },
  {
    num: '03',
    accent: 'Wok-fired to order',
    name: 'Chilli Mud\nCrab',
    hint: 'Andaman Sea crab. Consistently praised. Your style, your way.',
    hue: 'var(--wood)',
    img: 'photo-1702940860770-f742273de15c',
  },
  {
    num: '04',
    accent: 'House Favourite',
    name: 'Black Pepper\nTiger Prawns',
    hint: 'Punchy, fresh, unmissable. 12 cooking styles to choose from.',
    hue: 'var(--wood-dark)',
    img: 'photo-1676300183339-09e3824b215d',
  },
] as const

const ORDER_STEPS = [
  {
    n: '01',
    title: 'Choose from our live tanks',
    body: 'Walk to our aquarium row at the entrance. Point to tiger prawns, lobster, crab, grouper, or mantis prawns—all live, all from the Andaman Sea. We net it, weigh it in front of you, and confirm the price before cooking. No frozen fish, no surprises.',
  },
  {
    n: '02',
    title: 'Pick your cooking style',
    body: 'Tell us how you want it: butter, black pepper, cheese-baked, steamed, fried, sambal, chilli, or Thai-style. Tiger prawns have 12 cooking options; lobster has 8. We adjust spice levels to your preference. Your seafood, your way.',
  },
  {
    n: '03',
    title: 'Share and enjoy',
    body: 'Every dish is built for sharing. Order several dishes for the table—that’s how Langkawi seafood works. Families, couples, and groups all fit. Lunch and dinner daily from 1 PM.',
  },
] as const

const VISIT_ROWS = [
  { label: 'Address', value: restaurant.address },
  { label: 'Hours', value: restaurant.hours },
  { label: 'Best for', value: 'Groups, families, beach-to-dinner evenings' },
  { label: 'Tip', value: 'Call or WhatsApp ahead for groups of 6+. Arrive before 7 PM in peak season.' },
] as const

const GALLERY = [
  { id: 'photo-1519351635902-7c60d09cb2ed', alt: 'Seafood platter' },
  { id: 'photo-1570533459920-076b827c7b69', alt: 'Langkawi beach' },
  { id: 'photo-1676300185004-c31cf62d3bc8', alt: 'Seafood spread' },
  { id: 'photo-1698898605355-b4752c89dfe0', alt: 'Langkawi coastline' },
  { id: 'photo-1712049355823-fb91d398c288', alt: 'Tropical beach Malaysia' },
] as const

const PARALLAX_INTENSITY = 24
const H1_GROW_MAX = 1.06
const H1_GROW_RADIUS = 420

function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [h1Scale, setH1Scale] = useState(1)

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = heroRef.current
      const h1 = h1Ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setParallax({
        x: (x - 0.5) * PARALLAX_INTENSITY,
        y: (y - 0.5) * PARALLAX_INTENSITY,
      })
      setIsHovering(true)

      if (h1) {
        const h1Rect = h1.getBoundingClientRect()
        const h1CenterX = h1Rect.left + h1Rect.width / 2
        const h1CenterY = h1Rect.top + h1Rect.height / 2
        const dx = e.clientX - h1CenterX
        const dy = e.clientY - h1CenterY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const influence = Math.max(0, 1 - distance / H1_GROW_RADIUS)
        setH1Scale(1 + (H1_GROW_MAX - 1) * influence)
      }
    },
    [],
  )

  const handleHeroMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 })
    setIsHovering(false)
    setH1Scale(1)
  }, [])

  return (
    <main className="pb-28">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="hero-cinema"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <img
          src="/image/Orkid%20Ria%20Langkawi.jpg"
          alt="Orkid Ria Langkawi"
          className="hero-cinema__bg"
          fetchPriority="high"
          style={{
            transform: `scale(1.18) translate(${-parallax.x}px, ${-parallax.y}px)`,
            opacity: isHovering ? 0.52 : 0.32,
            transition: 'opacity 0.4s ease, transform 0.12s ease-out',
            willChange: isHovering ? 'transform' : 'auto',
          }}
        />
        <div className="hero-cinema__inner page-wrap px-4 sm:px-6">
          <p className="section-label mb-6" style={{ color: 'var(--gold)' }}>
            Pantai Cenang · Langkawi · Malaysia
          </p>
          <h1
            ref={h1Ref}
            className="display-title hero-cinema__h1"
            style={{
              transform: `scale(${h1Scale})`,
              transformOrigin: 'left center',
              transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: isHovering ? 'transform' : 'auto',
            }}
          >
            Langkawi&apos;s Most-Loved
            <br />
            Seafood Restaurant
          </h1>
          <p className="hero-cinema__sub">
            Three generations. One promise. The freshest catch from the Andaman Sea, prepared the way you choose, served in Pantai Cenang&apos;s liveliest dining hall.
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
          {[
            { val: 'Live Tanks', lbl: 'Fresh from the Andaman Sea' },
            { val: 'Hundreds of Seats', lbl: 'Families & groups' },
            { val: '1pm – 11pm', lbl: 'Daily lunch & dinner' },
            { val: restaurant.phoneDisplay, lbl: 'Call or WhatsApp', href: restaurant.whatsappHref },
          ].map(({ val, lbl, href }, index) => (
            <div
              key={val}
              className="stats-strip__item"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <dt className="stats-strip__value">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="stats-strip__value-link"
                  >
                    {val}
                  </a>
                ) : (
                  val
                )}
              </dt>
              <dd className="stats-strip__label">{lbl}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ── THE ORKID RIA DIFFERENCE ──────────────────────── */}
      <section className="page-wrap px-4 sm:px-6 mt-20 sm:mt-28">
        <p className="section-label mb-3">The Orkid Ria Difference</p>
        <h2 className="display-title mt-2 mb-6 text-4xl sm:text-5xl leading-none tracking-[-0.04em] text-[var(--sea-ink)]">
          Choose it live. Watch us weigh it. Tell us how to cook it.
        </h2>
        <div className="max-w-3xl space-y-4 text-base leading-7 text-[var(--sea-ink-soft)] sm:text-lg">
          <p className="m-0">
            We started as a fisherman&apos;s family cooking the day&apos;s catch in an orchid garden. Today, that same philosophy drives every plate that leaves our kitchen.
          </p>
          <p className="m-0">
            Walk through our entrance and you&apos;ll see it immediately: rows of aquariums holding live lobsters, mantis prawns, tiger prawns, dragon groupers, and giant crabs. You choose what you want. We weigh it in front of you. You tell us how you want it prepared—butter, black pepper, grilled, steamed with egg white, sizzling hot plate, sambal, or any of up to 12 cooking styles depending on the seafood.
          </p>
          <p className="m-0 font-medium text-[var(--sea-ink)]">
            No frozen fish. No mystery pricing. No guesswork. Just honest seafood, cooked to your taste.
          </p>
        </div>
      </section>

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

      {/* ── HOW TO ORDER ───────────────────────────────────── */}
      <section id="experience" className="experience-band mt-20 sm:mt-28 scroll-mt-24">
        <div className="page-wrap px-4 sm:px-6 py-16 sm:py-20">
          <p className="section-label mb-3" style={{ color: 'var(--gold)' }}>
            How to Order Live Seafood
          </p>
          <h2 className="display-title mt-2 mb-4 text-5xl sm:text-[4.2rem] leading-none tracking-[-0.04em] text-white">
            Three steps to your Langkawi seafood dinner
          </h2>
          <p className="mb-12 sm:mb-16 max-w-2xl text-lg text-white/80">
            At Orkid Ria, you don&apos;t order from a menu—you choose your seafood live, watch us weigh it, and tell us how to cook it. Here&apos;s how it works.
          </p>
          <div className="ritual-steps">
            {ORDER_STEPS.map((step, index) => (
              <article
                key={step.n}
                className="ritual-step"
                style={{ animationDelay: `${index * 120}ms` }}
              >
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
            <p className="section-label mb-4">Reserve by Phone or WhatsApp</p>
            <a href={restaurant.phoneHref} className="visit-split__phone display-title">
              {restaurant.phoneDisplay}
            </a>
            <p className="mt-2 mb-0 text-sm text-[var(--sea-ink-soft)]">
              {restaurant.alternatePhoneDisplay}
            </p>
            <a href={restaurant.whatsappHref} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-[var(--lagoon)] hover:underline">
              WhatsApp to reserve
            </a>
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

