import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { pageContent, serviceMeta, cityMeta, getServicePage } from './content'
import { ogImage } from '@/lib/site'
import ScheduleButton from '@/components/ScheduleButton'

export function generateStaticParams() {
  return pageContent.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const data = getServicePage(slug)
  if (!data) return {}

  const url = `https://elitecustomauto.co/services/${data.slug}`

  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url,
      type: 'website',
      images: [ogImage],
    },
  }
}

export default async function ServiceCityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = getServicePage(slug)
  if (!data) notFound()

  const service = serviceMeta[data.serviceKey]
  const cityInfo = cityMeta[data.city]
  const url = `https://elitecustomauto.co/services/${data.slug}`

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.shortName} in ${data.city}, LA`,
    description: data.metaDescription,
    url,
    serviceType: service.fullName,
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://elitecustomauto.co/#business',
      name: 'Elite Custom Automotive LLC',
      telephone: '+1-985-258-3831',
      email: 'elitecustomautollc@gmail.com',
      url: 'https://elitecustomauto.co',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5609 Hwy 1',
        addressLocality: 'Lockport',
        addressRegion: 'LA',
        postalCode: '70374',
        addressCountry: 'US',
      },
    },
    areaServed: [
      { '@type': 'City', name: data.city, address: { '@type': 'PostalAddress', addressRegion: 'LA' } },
      { '@type': 'AdministrativeArea', name: data.parish },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://elitecustomauto.co' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://elitecustomauto.co/services' },
      { '@type': 'ListItem', position: 3, name: `${service.shortName} in ${data.city}, LA`, item: url },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="relative bg-primary-dark py-16 md:py-20 lg:py-24 overflow-hidden" aria-label="Page hero">
        <Image
          src={service.heroImage}
          alt={service.heroAlt ?? `${service.fullName} for ${data.city}, ${data.parish} drivers at Elite Custom Automotive in Lockport, LA`}
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/80 to-primary-dark/30" />
        <div className="relative container-wide">
          <p className="section-label mb-4 flex items-center gap-2">
            <span className="inline-block w-8 h-px shrink-0 bg-accent" />
            {data.city}, Louisiana • {data.parish}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-chrome uppercase leading-tight max-w-4xl">
            {service.shortName} <br />
            <span className="text-accent-text">in {data.city}, LA</span>
          </h1>
          <p className="mt-7 text-lg md:text-xl text-chrome-dark max-w-3xl leading-relaxed">
            {data.cityIntro}
          </p>
          <div className="mt-10 cta-actions">
            <Link href="/contact" className="btn-accent text-base">
              Get a Free Quote
            </Link>
            <a href="tel:+19852583831" className="btn-outline text-base">
              Call (985) 258-3831
            </a>
            <ScheduleButton />
          </div>
          {data.sections && (
            <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2 text-sm">
              {data.sections.map((sec) => (
                <a key={sec.id} href={`#${sec.id}`} className="inline-flex min-h-11 items-center border border-chrome-dark/40 bg-primary-dark/80 px-3 py-2 text-chrome hover:border-accent-text hover:text-accent-text transition-colors">
                  {sec.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </section>

      {!data.sections && (
        <>
      {/* ── WHY CHOOSE US ───────────────────────────────────────── */}
      <section className="section-standard bg-primary" aria-labelledby="why-heading">
        <div className="container-wide">
          <div className="text-center mb-8 md:mb-10 max-w-3xl mx-auto">
            <p className="section-label">Why Elite</p>
            <h2 id="why-heading" className="text-section md:text-section-lg text-chrome mt-3">
              Why {data.city} {service.audience ?? 'Truck Owners'} <span className="text-accent-text">Choose Elite</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {service.whyChoose.map((reason, i) => (
              <article key={reason.title} className="border-t border-chrome-dark/40 py-6">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 text-accent-text font-display text-2xl">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-chrome text-xl mb-2">{reason.title}</h3>
                    <p className="text-chrome-dark text-base leading-relaxed">{reason.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCAL CONTEXT — UNIQUE PER-CITY COPY ───────────────── */}
      <section className="section-standard bg-primary-dark" aria-labelledby="local-heading">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <p className="section-label">For {data.city} Drivers</p>
            <h2 id="local-heading" className="text-section md:text-section-lg text-chrome mt-3 mb-8 leading-tight">
              Why {data.city} Drivers Choose Elite for <span className="text-accent-text">{service.shortName}</span>
            </h2>
            <div className="max-w-reading space-y-5 text-chrome-dark text-base md:text-lg leading-relaxed">
              {(data.localContext?.split(/(?<=[.!?])(?=\s)/) ?? [data.localContext ?? ''])
                .reduce<string[]>((paragraphs, sentence, index) => {
                  const group = Math.floor(index / 2)
                  paragraphs[group] = (paragraphs[group] ?? '') + sentence
                  return paragraphs
                }, [])
                .map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* ── SHOP-SERVICE SECTIONS (tires, auto repair, engine, transmission) ── */}
      {data.sections?.map((sec, i) => {
        const heading = (
          <>
            <p className="section-label flex items-center gap-3">
              <span aria-hidden="true" className="tracking-normal border-r border-accent-text/40 pr-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              {sec.label}
            </p>
            <h2 id={`${sec.id}-heading`} className="text-section md:text-section-lg lg:text-section text-chrome-light mt-4 leading-tight">
              {sec.heading}
            </h2>
          </>
        )
        const paragraphs = (
          <div className="space-y-5">
            {sec.paragraphs.map((para) => (
              <p key={para} className="text-chrome text-base lg:text-lg leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        )
        const links = sec.links && (
          <div className="mt-7 flex flex-col items-start gap-3">
            {sec.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex min-h-11 items-center justify-between gap-5 border-b border-accent-text/50 py-3 text-accent-text hover:text-chrome-light hover:border-chrome-light font-display uppercase tracking-wider text-sm transition-colors"
              >
                {l.label}
                <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            ))}
          </div>
        )
        const bullets = sec.bullets && (
          <>
          <ul className="divide-y divide-chrome-dark/25 border-y border-chrome-dark/25">
            {sec.bullets.map((b) => (
              <li key={b} className="flex items-start gap-4 py-4 lg:py-5">
                <svg className="w-5 h-5 text-accent-text shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-chrome text-base leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
          {sec.note && (
            <p role="note" className="mt-5 border-l-2 border-accent pl-4 text-chrome-light text-base leading-relaxed font-medium">
              {sec.note}
            </p>
          )}
          </>
        )

        return (
          <section
            key={sec.id}
            id={sec.id}
            tabIndex={-1}
            className={`py-14 lg:py-20 scroll-mt-28 border-t border-primary-light ${i % 2 === 0 ? 'bg-primary' : 'bg-primary-dark'}`}
            aria-labelledby={`${sec.id}-heading`}
          >
            <div className="container-wide">
              {sec.image ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                  <div className={`min-w-0 lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    {heading}
                    <div className="mt-6">{paragraphs}</div>
                    {sec.bullets && <div className="mt-7">{bullets}</div>}
                    {links}
                  </div>
                  <figure className={`min-w-0 w-full max-w-lg mx-auto lg:max-w-none lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="relative aspect-square overflow-hidden bg-primary-light border border-chrome-dark/25">
                      <Image
                        src={sec.image.src}
                        alt={sec.image.alt}
                        fill
                        sizes="(min-width: 1280px) 470px, (min-width: 1024px) 38vw, (min-width: 640px) 512px, calc(100vw - 32px)"
                        loading="lazy"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 border-l-2 border-accent pl-3 text-chrome-dark text-base leading-relaxed">
                      {sec.image.alt}
                    </figcaption>
                  </figure>
                </div>
              ) : sec.bullets ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                  <div className="min-w-0 lg:col-span-5">
                    {heading}
                    <div className="mt-6">{paragraphs}</div>
                    {links}
                  </div>
                  <div className="min-w-0 lg:col-span-7">{bullets}</div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
                  <div className="min-w-0 lg:col-span-4">{heading}</div>
                  <div className="min-w-0 lg:col-span-8 lg:border-l lg:border-chrome-dark/25 lg:pl-10">
                    {paragraphs}
                    {links}
                  </div>
                </div>
              )}
            </div>
          </section>
        )
      })}

      {/* ── REAL GOOGLE REVIEWS (only on pages that list them) ──── */}
      {data.reviews && data.reviews.length > 0 && (
        <section className="section-standard bg-primary" aria-labelledby="reviews-heading">
          <div className="container-wide">
            <div className="text-center mb-8 md:mb-10 max-w-3xl mx-auto">
              <p className="section-label">From Google Reviews</p>
              <h2 id="reviews-heading" className="text-section md:text-section-lg text-chrome mt-3">
                What Customers Say About <span className="text-accent-text">the Work</span>
              </h2>
              <p className="mt-4 text-chrome-dark leading-relaxed">
                Word for word from customers who brought their vehicles to the Lockport shop.
              </p>
            </div>
            <div
              className={`grid grid-cols-1 gap-6 ${
                data.reviews.length === 1 ? 'max-w-2xl mx-auto' : data.reviews.length === 2 ? 'lg:grid-cols-2 max-w-5xl mx-auto' : 'lg:grid-cols-3'
              }`}
            >
              {data.reviews.map((r) => (
                <figure key={r.name} className="bg-primary-light border border-primary-light rounded-sm p-7 flex flex-col">
                  <p className="text-accent-text text-xs font-semibold uppercase tracking-widest mb-4">{r.service}</p>
                  <blockquote className="text-chrome text-base leading-relaxed flex-1">&ldquo;{r.body}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-chrome-dark text-xs font-display uppercase tracking-wider">{r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {!data.sections && (
      <>
      {/* ── WHAT'S INCLUDED ─────────────────────────────────────── */}
      <section className="section-standard pt-0 md:pt-0 bg-primary-dark" aria-labelledby="included-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <p className="section-label">What We Do</p>
              <h2 id="included-heading" className="text-section md:text-section-lg text-chrome mt-3 mb-6">
                {service.shortName} <span className="text-accent-text">Services</span>
              </h2>
              <p className="text-chrome-dark leading-relaxed mb-8">
                Every {service.shortName.toLowerCase()} job at Elite Custom Automotive is built to last
                and quoted honestly upfront. Here&apos;s what we handle in-shop:
              </p>
              <Link href="/contact" className="btn-accent">
                Request a Quote
              </Link>
            </div>

            <div className="lg:col-span-2">
              <ul className="divide-y divide-chrome-dark/40 border-y border-chrome-dark/40">
                {service.whatsIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-4">
                    <svg className="w-5 h-5 text-accent-text shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-chrome text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      </>
      )}

      {/* ── SERVICE AREA CALLOUT ────────────────────────────────── */}
      <section className="section-compact bg-primary" aria-labelledby="area-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-left">
              <p className="section-label">Service Area</p>
              <h2 id="area-heading" className="text-section md:text-section-lg text-chrome mt-3">
                Serving {data.city} <span className="text-accent-text">& Surrounding Areas</span>
              </h2>
              <p className="text-chrome-dark mt-4 max-w-2xl leading-relaxed">
                {cityInfo.drivingNote}
              </p>
            </div>

            <ul className="city-list">
              {cityInfo.nearbyCities.map((city) => (
                <li key={city}>
                  {city}, LA
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ — UNIQUE PER-CITY Q&As + FAQPage SCHEMA ────────── */}
      <section className="section-standard bg-primary-dark" aria-labelledby="faq-heading">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <p className="section-label text-center">Common Questions</p>
            <h2 id="faq-heading" className="text-section md:text-section-lg text-chrome mt-3 mb-10 text-center leading-tight">
              {data.city} <span className="text-accent-text">FAQs</span>
            </h2>
            <div className="space-y-4">
              {data.faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group bg-primary border border-primary-light rounded-sm overflow-hidden open:border-accent/50 transition-colors"
                >
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 p-6 hover:bg-primary-light/30">
                    <h3 className="text-chrome font-sans uppercase tracking-normal text-base leading-relaxed">
                      {faq.q}
                    </h3>
                    <svg
                      className="w-5 h-5 text-accent-text shrink-0 mt-0.5 transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="px-6 pb-6 text-chrome-dark text-base leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES ────────────────────────────────────── */}
      <section className="section-standard pt-0 md:pt-0 bg-primary-dark" aria-labelledby="related-heading">
        <div className="container-wide">
          <div className="text-center mb-10">
            <p className="section-label">Also See</p>
            <h2 id="related-heading" className="text-section md:text-section-lg text-chrome mt-3">
              More Services in <span className="text-accent-text">{data.city}</span>
            </h2>
            <p className="mt-4 text-chrome-dark max-w-2xl mx-auto leading-relaxed">Other work we do for drivers in {data.city}, all out of our shop at 5609 Hwy 1 in Lockport.</p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-5 mx-auto ${
              service.relatedServices.length > 2 ? 'lg:grid-cols-3 max-w-5xl' : 'max-w-3xl'
            }`}
          >
            {service.relatedServices.map((rel) => {
              // Use this city's version of the related service when one exists. Tires and
              // auto repair only have a Lockport page, so those links stay on Lockport.
              const localized = rel.href.replace('-lockport-la', `-${data.city.toLowerCase()}-la`)
              const target =
                pageContent.find((p) => `/services/${p.slug}` === localized) ??
                pageContent.find((p) => `/services/${p.slug}` === rel.href)
              const cityHref = target ? `/services/${target.slug}` : rel.href
              const linkCity = target?.city ?? 'Lockport'
              return (
                <Link
                  key={rel.label}
                  href={cityHref}
                  className="group bg-primary border border-primary-light hover:border-accent rounded-sm p-6 flex items-center justify-between transition-colors"
                >
                  <span className="text-chrome font-display uppercase tracking-wider text-sm">
                    {rel.label} <span className="text-chrome-dark">in {linkCity}</span>
                  </span>
                  <svg className="w-5 h-5 text-accent-text group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="closing-cta text-center" aria-labelledby="cta-heading">
        <div className="container-wide closing-layout">
          <h2 id="cta-heading" className="text-section md:text-section-lg text-chrome mb-5">
            Ready for {service.shortName} <span className="text-accent-text">in {data.city}?</span>
          </h2>
          <p className="text-chrome-dark text-lg max-w-xl mx-auto mb-10">
            Call Colin and the Elite team for a free quote. Honest pricing, quality work, no pressure.
          </p>
          <div className="cta-actions justify-center">
            <Link href="/contact" className="btn-accent text-base">
              Get a Free Quote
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
