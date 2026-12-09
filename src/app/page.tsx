import type { Metadata } from 'next'
import HeroShopBay from '@/components/HeroShopBay'
import Image from 'next/image'
import Link from 'next/link'
import { ogImage } from '@/lib/site'
import ScheduleButton from '@/components/ScheduleButton'

export const metadata: Metadata = {
  title: { absolute: 'Elite Custom Automotive | Lift Kits & Auto Repair in Lockport, LA' },
  description:
    'Lockport, LA shop for lift kits, engine and transmission work, tires and rims, and everyday auto repair. Honest work from owner Colin Richard. Call now.',
  openGraph: {
    title: 'Elite Custom Automotive | Lift Kits & Auto Repair in Lockport, LA',
    description:
      "Custom lift kits, engine rebuilds, transmission swap service, custom wheels and tires. Serving Lockport, Houma, Thibodaux and all of Lafourche & Terrebonne Parish. Call (985) 258-3831.",
    url: 'https://elitecustomauto.co',
    images: [ogImage],
  },
  alternates: { canonical: 'https://elitecustomauto.co' },
}

const featuredServices = [
  {
    title: 'Lift Kits & Suspension',
    tagline: 'BDS, Cognito, Superlift & more',
    description:
      'Custom suspension lifts from 2" leveling kits to 8"+ big-lift builds. We install BDS, Cognito, Superlift and other top suspension brands on Ford, Chevy, GMC, RAM and Jeep.',
    href: '/services/lift-kits-suspension-lockport-la',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12V7a2 2 0 012-2h10a2 2 0 012 2v5M3 12h18M5 17h2m10 0h2M7 21h10" />
      </svg>
    ),
  },
  {
    title: 'Tires & Rims',
    tagline: 'Sold and installed in Lockport',
    description:
      'Tires and rims sold and installed at the shop, from a replacement set on your daily driver to a full wheel and tire package. Touchless mounting, Road Force balancing, TPMS service and alignment.',
    href: '/services/tires-rims-lockport-la',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
        <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeWidth={1.5} d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M5.6 18.4l4.2-4.2M14.2 9.8l4.2-4.2" />
      </svg>
    ),
  },
  {
    title: 'Auto Repair',
    tagline: 'Oil changes, brakes, AC, diagnostics',
    description:
      'Everyday repair and maintenance on the vehicle you drive to work: oil changes, brakes, car AC, check engine lights, batteries and electrical, tune-ups, steering and suspension.',
    href: '/services/auto-repair-lockport-la',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.7 6.3a4 4 0 00-5.2 5.2L3.6 17.4a1.5 1.5 0 002.1 2.1l5.9-5.9a4 4 0 005.2-5.2l-2.5 2.5-2.1-.5-.5-2.1 2.5-2.5z" />
      </svg>
    ),
  },
]

const reviews = [
  {
    name: 'Holden Landry',
    rating: 5,
    body: 'Colin & his team are top notch service. Brought both of my vehicles in for some PM work. They diagnosed them both and work that could be done in the future that fits my budget. Super pumped our area has this level of service & business. Highly recommend these guys for anything automotive.',
    service: 'Diagnostics • Brakes • Oil change',
  },
  {
    name: 'Brutus Van Hammer',
    rating: 5,
    body: '…Very knowledgeable staff, genuine, honest, and family oriented. They have my business. From small to big; they can handle it all.',
    service: 'Transmission',
  },
  {
    name: 'Adam Plaisance',
    rating: 5,
    body: 'Called them on a Friday, they took my truck on short notice and had me fixed up and back on the road by Saturday afternoon. Highly recommend them.',
    service: 'Brakes',
  },
  {
    name: 'Jacob Foret',
    rating: 5,
    body: 'The team at Elite always gets me fix up quick fast and in a hurry!!! Thank yall',
    service: 'Repair',
  },
]

const galleryPreviews = [
  { src: '/images/build-1.jpg', alt: 'Lifted Ford F-250 Super Duty custom build by Elite Custom Automotive in Lockport, LA' },
  { src: '/images/build-2.jpg', alt: 'Custom forged wheels and mud-terrain tires installed by Elite Custom Automotive in Lockport, LA' },
  { src: '/images/build-3.jpg', alt: 'BDS suspension lift kit installation at Elite Custom Automotive in Lockport, Louisiana' },
  { src: '/images/build-4.jpg', alt: 'Engine rebuild work performed at Elite Custom Automotive in Lockport, Louisiana' },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'AutoRepair'],
      '@id': 'https://elitecustomauto.co/#business',
      name: 'Elite Custom Automotive LLC',
      description:
        "Lockport, Louisiana shop for lift kits and suspension, tires and rims, auto repair and maintenance, engine rebuilds and swaps, and transmission replacement. Owned by Colin Richard, also the owner of CTR Pro Coat ceramic coating.",
      url: 'https://elitecustomauto.co',
      telephone: '+1-985-258-3831',
      email: 'elitecustomautollc@gmail.com',
      image: 'https://elitecustomauto.co/images/logo.png',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5609 Hwy 1',
        addressLocality: 'Lockport',
        addressRegion: 'LA',
        postalCode: '70374',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 29.6446,
        longitude: -90.5414,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '07:30',
          closes: '17:00',
        },
      ],
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Lafourche Parish' },
        { '@type': 'AdministrativeArea', name: 'Terrebonne Parish' },
        { '@type': 'City', name: 'Lockport' },
        { '@type': 'City', name: 'Houma' },
        { '@type': 'City', name: 'Thibodaux' },
        { '@type': 'City', name: 'Raceland' },
        { '@type': 'City', name: 'Larose' },
      ],
      sameAs: ['https://www.facebook.com/profile.php?id=61573142575763'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Automotive Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Lift Kits & Suspension', url: 'https://elitecustomauto.co/services/lift-kits-suspension-lockport-la' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tires & Rims', url: 'https://elitecustomauto.co/services/tires-rims-lockport-la' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Auto Repair & Maintenance', url: 'https://elitecustomauto.co/services/auto-repair-lockport-la' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Engine Rebuilds & Swaps', url: 'https://elitecustomauto.co/services/engine-rebuild-lockport-la' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Transmission Replacement', url: 'https://elitecustomauto.co/services/transmission-replacement-lockport-la' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Window Tinting' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ceramic Coating' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://elitecustomauto.co/#website',
      url: 'https://elitecustomauto.co',
      name: 'Elite Custom Automotive',
      publisher: { '@id': 'https://elitecustomauto.co/#business' },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── HERO ────────────────────────────────────────────────── */}
      <HeroShopBay />

      {/* ── TRUST BAR ───────────────────────────────────────────── */}
      <div className="bg-accent" role="region" aria-label="Company highlights">
        <div className="container-wide py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-accent-light/30 text-white text-center">
            <div className="py-3 sm:py-0 px-4">
              <p className="font-display uppercase tracking-widest text-xl">12+ Years</p>
              <p className="text-sm font-medium text-white/80">Lockport Family-Owned</p>
            </div>
            <div className="py-3 sm:py-0 px-4">
              <p className="font-display uppercase tracking-widest text-xl">BDS · Cognito & More</p>
              <p className="text-sm font-medium text-white/80">Lift Kit Installs · All Brands Welcome</p>
            </div>
            <div className="py-3 sm:py-0 px-4">
              <p className="font-display uppercase tracking-widest text-xl">5.0 ★ Rated</p>
              <p className="text-sm font-medium text-white/80">Google Reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── SERVICES ────────────────────────────────────────────── */}
      <section className="section-standard bg-primary" aria-labelledby="services-heading">
        <div className="container-wide">
          <div className="mb-8 md:mb-10 max-w-3xl">
            <p className="section-label">Shop Services</p>
            <h2 id="services-heading" className="text-section md:text-section-lg text-chrome mt-3 mb-5">
              What We Do in Lockport
            </h2>
            <p className="text-chrome-dark text-lg leading-relaxed">
              Lift kits are what we&apos;re known for. We also sell and install tires and rims, handle everyday
              auto repair, and take on engine rebuilds and transmission replacement, all at the shop on Hwy 1.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-0">
            {featuredServices.map((service, index) => (
              <Link
                key={service.title}
                href={service.href}
                className={`group border-t border-chrome-dark/40 hover:border-accent-text py-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index === 0 ? 'pb-10' : ''}`}
              >
                {index === 0 && (
                  <div className="relative aspect-photo overflow-hidden">
                    <Image
                      src="/images/truck-grey-f250-shop.jpg"
                      alt="Grey Ford F-250 with large off-road tires inside the shop beneath hexagon ceiling lights"
                      fill
                      loading="lazy"
                      sizes="(min-width: 1280px) 592px, (min-width: 1024px) calc((100vw - 96px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className={index === 0 ? '' : 'lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-x-8'}>
                <div className="text-accent-text mb-4 lg:col-start-1">
                  {service.icon}
                </div>
                <h3 className="text-chrome text-2xl mb-1 lg:col-start-1">{service.title}</h3>
                <p className="text-accent-text text-sm font-medium uppercase mb-4 lg:col-start-1">{service.tagline}</p>
                <p className="text-chrome-dark text-base leading-relaxed mb-6 lg:col-start-2 lg:row-start-1 lg:row-span-3">{service.description}</p>
                <span className="text-accent-text font-display uppercase tracking-wider text-sm group-hover:text-chrome-light transition-colors inline-flex items-center gap-2">
                  Learn More
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Engine and transmission pages (Lockport) */}
          <div className="grid grid-cols-1">
            {[
              {
                title: 'Engine Rebuilds & Swaps',
                body: 'Full engine rebuilds and engine swaps at the Lockport shop.',
                href: '/services/engine-rebuild-lockport-la',
              },
              {
                title: 'Transmission Replacement',
                body: 'Complete replacement units installed. We do not do internal rebuilds.',
                href: '/services/transmission-replacement-lockport-la',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group border-t border-chrome-dark/40 hover:border-accent-text py-6 flex items-center justify-between gap-8 transition-colors"
              >
                <span>
                  <span className="block text-chrome font-display uppercase tracking-wider text-xl">{item.title}</span>
                  <span className="mt-1 block text-chrome-dark text-base leading-relaxed">{item.body}</span>
                </span>
                <svg className="w-5 h-5 shrink-0 text-accent-text group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 md:mt-10">
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED BUILDS ─────────────────────────────────────── */}
      <section className="section-standard bg-primary-dark" aria-labelledby="builds-heading">
        <div className="container-wide">
          <div className="text-center mb-8 md:mb-10">
            <p className="section-label">Recent Builds</p>
            <h2 id="builds-heading" className="text-section md:text-section-lg text-chrome mt-3">
              From Our Shop
            </h2>
            <p className="mt-4 text-chrome-dark max-w-2xl mx-auto leading-relaxed">Lift kits, wheel and tire packages and builds that rolled out of our Lockport bays.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {galleryPreviews.map((photo) => (
              <div key={photo.src} className="relative aspect-square overflow-hidden rounded-sm group border border-primary-light hover:border-accent transition-colors">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 295px, (min-width: 1024px) calc((100vw - 100px) / 4), (min-width: 640px) calc((100vw - 60px) / 2), calc((100vw - 44px) / 2)"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:mt-10">
            <Link href="/gallery" className="btn-outline">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ───────────────────────────────────────── */}
      <section className="section-standard bg-primary" aria-labelledby="about-snippet-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div className="relative h-80 lg:h-[500px] rounded-sm overflow-hidden border border-primary-light">
              <Image
                src="/images/shop-interior.jpg"
                alt="Lifted Ford F-250 Super Duty inside the hexagon-lit Elite Custom Automotive shop in Lockport, Louisiana — owned by Colin Richard"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-accent-text font-display uppercase tracking-widest text-xs">Lockport, LA</p>
                <p className="text-chrome font-display uppercase tracking-wider text-2xl">Colin Richard, Owner</p>
              </div>
            </div>

            <div>
              <p className="section-label">About Elite</p>
              <h2 id="about-snippet-heading" className="text-section md:text-section-lg text-chrome mt-3 mb-6">
                Built by Locals,<br />
                <span className="text-accent-text">Trusted by Truck Owners</span>
              </h2>
              <p className="text-chrome-dark leading-relaxed mb-4">
                <strong className="text-chrome">Colin Richard</strong> opened Elite Custom Automotive in January 2025,
                but he&apos;s been working in this same Lockport bay for over a decade. His sister business,
                <strong className="text-chrome"> CTR Pro Coat</strong>, has been Lafourche Parish&apos;s ceramic coating
                specialist for more than ten years.
              </p>
              <p className="text-chrome-dark leading-relaxed mb-8">
                Elite is the expansion: lift kits, engine rebuilds, transmission swap service, custom wheels, and full-service
                auto repair — built on top of a decade of detail and finishing work. Every job comes with the same
                promise: no pressure, just honest work.
              </p>
              <Link href="/about" className="btn-accent">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────────────────────────── */}
      <section className="section-standard bg-primary-dark" aria-labelledby="reviews-heading">
        <div className="container-wide">
          <div className="text-center mb-8 md:mb-10">
            <p className="section-label">5.0 ★ on Google</p>
            <h2 id="reviews-heading" className="text-section md:text-section-lg text-chrome mt-3">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <article key={r.name} className="border-t border-chrome-dark/40 py-6">
                <div className="flex items-center gap-1 mb-4" role="img" aria-label={`${r.rating} star rating`}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-accent-text" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-chrome leading-relaxed mb-5 font-normal not-italic font-sans">&ldquo;{r.body}&rdquo;</p>
                <div className="border-l-2 border-accent pl-4 mt-6">
                  <p className="text-chrome font-sans font-semibold uppercase text-base">{r.name}</p>
                  <p className="text-chrome-dark text-xs mt-1">{r.service}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ────────────────────────────────────────── */}
      <section className="section-compact bg-primary" aria-labelledby="service-area-heading">
        <div className="container-wide area-layout">
          <p className="section-label">Service Area</p>
          <h2 id="service-area-heading" className="text-section md:text-section-lg text-chrome mt-3 mb-6">
            Serving All of Bayou Country
          </h2>
          <p className="text-chrome-dark max-w-2xl mb-8 lg:mb-0 leading-relaxed">
            Based in Lockport at 5609 Hwy 1, Elite Custom Automotive serves truck owners and drivers across
            Lafourche and Terrebonne Parish.
          </p>
          <ul className="city-list">
            {['Lockport', 'Houma', 'Thibodaux', 'Raceland', 'Larose', 'Galliano', 'Cut Off', 'Mathews', 'Bourg'].map((city) => (
              <li key={city}>
                {city}, LA
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────── */}
      <section className="closing-cta text-center" aria-labelledby="cta-heading">
        <div className="container-wide closing-layout">
          <h2 id="cta-heading" className="text-section md:text-section-lg text-chrome mb-5">
            Ready to <span className="text-accent-text">Build Something?</span>
          </h2>
          <p className="text-chrome-dark text-lg max-w-xl mx-auto mb-10">
            Whether it&apos;s a 2&quot; leveling kit or a full ground-up custom build, the Elite team has you covered.
            Get in touch for a free, no-pressure quote.
          </p>
          <div className="cta-actions justify-center">
            <Link href="/contact" className="btn-accent text-base">
              Request a Free Quote
            </Link>
            <a href="tel:+19852583831" className="btn-outline text-base">
              Call (985) 258-3831
            </a>
            <ScheduleButton />
          </div>
        </div>
      </section>
    </>
  )
}
