import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import { ogImage } from '@/lib/site'
import ScheduleButton from '@/components/ScheduleButton'

export const metadata: Metadata = {
  title: { absolute: 'Contact Elite Custom Automotive | Lockport, LA' },
  description:
    'Contact Elite Custom Automotive in Lockport, LA for a free quote on lift kits, engine rebuilds, wheels, and auto repair. Call (985) 258-3831 or message us.',
  openGraph: {
    title: 'Contact Elite Custom Automotive | Lockport, LA',
    description: 'Get a free quote from Elite Custom Automotive. Call (985) 258-3831 or fill out our contact form.',
    url: 'https://elitecustomauto.co/contact',
    images: [ogImage],
  },
  alternates: { canonical: 'https://elitecustomauto.co/contact' },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Elite Custom Automotive',
  url: 'https://elitecustomauto.co/contact',
  description: 'Contact page for Elite Custom Automotive in Lockport, LA. Request a free quote.',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'Elite Custom Automotive LLC',
    telephone: '+1-985-258-3831',
    email: 'elitecustomautollc@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5609 Hwy 1',
      addressLocality: 'Lockport',
      addressRegion: 'LA',
      postalCode: '70374',
      addressCountry: 'US',
    },
    sameAs: ['https://www.facebook.com/profile.php?id=61573142575763'],
  },
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="bg-primary-dark py-8 md:py-16 text-chrome" aria-label="Contact hero">
        <div className="container-wide text-left">
          <p className="section-label">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-display uppercase mt-3 mb-5 max-w-4xl text-balance">
            Contact <span className="text-accent-text">Elite</span> in Lockport, LA
          </h1>
          <p className="text-chrome-dark text-lg max-w-xl leading-relaxed">
            Ready to build something? Reach out for a free quote. Colin and the team will get back to you fast.
          </p>
        </div>
      </section>

      {/* ── CONTACT GRID ────────────────────────────────────────── */}
      <section className="section-compact bg-primary" aria-labelledby="contact-form-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-3 min-w-0">
              <div className="flex items-center justify-between gap-3 border-b border-chrome-dark/40 pb-5 mb-7">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-accent-text font-display uppercase tracking-widest text-xs mb-1">Phone</p>
                    <a href="tel:+19852583831" className="text-chrome hover:text-accent-text transition-colors text-lg sm:text-xl font-display tracking-wide min-h-11 inline-flex items-center">
                      (985) 258-3831
                    </a>
                  </div>
                </div>
                <ScheduleButton className="btn-tertiary">Schedule Service</ScheduleButton>
              </div>
              <h2 id="contact-form-heading" className="text-section md:text-section-lg text-chrome mb-7">
                Send Us a <span className="text-accent-text">Message</span>
              </h2>
              <div className="bg-primary-light border border-primary-light rounded-sm p-5 sm:p-8">
                <ContactForm />
              </div>
            </div>

            {/* Contact Info */}
            <div className="contact-details lg:col-span-2 min-w-0 border-t border-chrome-dark/40 pt-8 lg:border-t-0 lg:pt-0">
              <h2 className="text-section md:text-section-lg text-chrome mb-7">
                Reach Out <span className="text-accent-text">Directly</span>
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-accent-text font-display uppercase tracking-widest text-xs mb-1">Email</p>
                    <a href="mailto:elitecustomautollc@gmail.com" className="text-chrome hover:text-accent-text transition-colors break-all">
                      elitecustomautollc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-accent-text font-display uppercase tracking-widest text-xs mb-1">Shop Location</p>
                    <p className="text-chrome">5609 Hwy 1, Lockport, LA 70374</p>
                    <p className="text-chrome-dark text-sm mt-1">Serving Lafourche &amp; Terrebonne Parish</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-accent-text font-display uppercase tracking-widest text-xs mb-1">Hours</p>
                    <p className="text-chrome">Monday – Friday</p>
                    <p className="text-chrome">7:30 AM – 5:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent-text" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-accent-text font-display uppercase tracking-widest text-xs mb-1">Facebook</p>
                    <a
                      href="https://www.facebook.com/profile.php?id=61573142575763"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-chrome hover:text-accent-text transition-colors"
                    >
                      Elite Custom Automotive, LLC
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-primary-light border border-accent/40 rounded-sm p-6">
                <h3 className="text-chrome font-display uppercase tracking-wider text-base mb-2">Book Online</h3>
                <p className="text-chrome-dark text-base leading-relaxed">
                  Know what you need? Pick a time and schedule your service online.
                </p>
              </div>

              <div className="mt-6 bg-primary-light border border-primary-light rounded-sm p-6">
                <h3 className="text-chrome font-display uppercase tracking-wider text-base mb-2">Free Quotes</h3>
                <p className="text-chrome-dark text-base leading-relaxed">
                  Every quote is free and honest. Colin walks through your truck or vehicle, listens to what you want,
                  and gives you a real price with no upsell pressure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
