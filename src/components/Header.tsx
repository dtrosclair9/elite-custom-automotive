'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type MenuService = {
  title: string
  description: string
  href: string
  cities?: { city: string; href: string }[]
}

const serviceMenu: MenuService[] = [
  {
    title: 'Lift Kits & Suspension',
    description: 'Leveling kits to big lifts',
    href: '/services/lift-kits-suspension-lockport-la',
    cities: [
      { city: 'Houma', href: '/services/lift-kits-suspension-houma-la' },
      { city: 'Thibodaux', href: '/services/lift-kits-suspension-thibodaux-la' },
    ],
  },
  {
    title: 'Tires & Rims',
    description: 'Tires and rims, sold and installed',
    href: '/services/tires-rims-lockport-la',
  },
  {
    title: 'Auto Repair',
    description: 'Oil changes, brakes, AC, check engine lights',
    href: '/services/auto-repair-lockport-la',
  },
  {
    title: 'Engine Rebuilds & Swaps',
    description: 'Rebuilds and engine swaps',
    href: '/services/engine-rebuild-lockport-la',
  },
  {
    title: 'Transmission Replacement',
    description: 'Full replacement units',
    href: '/services/transmission-replacement-lockport-la',
  },
]

const serviceFocus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const servicesRef = useRef<HTMLDivElement>(null)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)
  const servicesOpenedByHover = useRef(false)
  const mobileServicesButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (window.matchMedia('(min-width: 1024px)').matches && servicesOpen) {
        event.preventDefault()
        setServicesOpen(false)
        servicesButtonRef.current?.focus()
      } else if (menuOpen && mobileServicesOpen) {
        event.preventDefault()
        setMobileServicesOpen(false)
        mobileServicesButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [servicesOpen, menuOpen, mobileServicesOpen])

  return (
    <header
      className={`bg-primary-dark/95 backdrop-blur-sm sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? 'border-accent/40 shadow-lg shadow-black/40' : 'border-primary-light'
      }`}
    >
      <div className="container-wide">
        <div className="flex items-center justify-between h-24">
          {/* Logo: the real badge (vector-traced 2026-11-18), large enough to read on a phone */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Elite Custom Automotive home">
            <Image
              src="/images/logo-badge.png"
              alt="Elite Custom Automotive, Lockport, LA"
              width={600}
              height={499}
              sizes="(min-width: 1024px) 101px, 92px"
              priority
              className="h-[76px] w-auto lg:h-[84px]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            <Link
              href="/"
              className={`inline-flex min-h-11 items-center text-sm font-display uppercase tracking-wider transition-colors ${
                pathname === '/' ? 'text-accent-text' : 'text-chrome hover:text-accent-text'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown: the padded wrapper bridges the pointer gap. */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseLeave={() => {
                if (!servicesRef.current?.contains(document.activeElement)) setServicesOpen(false)
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setServicesOpen(false)
              }}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                onClick={(event) => {
                  // The first pointer click keeps a hover-open panel open; the next closes it.
                  const keepOpen = event.detail > 0 && servicesOpenedByHover.current
                  servicesOpenedByHover.current = false
                  setServicesOpen((open) => keepOpen || !open)
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse' && !servicesOpen) {
                    servicesOpenedByHover.current = true
                    setServicesOpen(true)
                  }
                }}
                className={`min-h-11 text-sm font-display uppercase tracking-wider flex items-center gap-1 ${serviceFocus} ${
                  servicesOpen || pathname.startsWith('/services') ? 'text-accent-text' : 'text-chrome hover:text-accent-text'
                }`}
                aria-expanded={servicesOpen}
                aria-controls="desktop-services"
              >
                Services
                <svg className={`w-3 h-3 ${servicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                id="desktop-services"
                hidden={!servicesOpen}
                className="absolute top-full -right-64 w-[760px] pt-6"
              >
                <div className="max-h-[calc(100dvh-104px)] overflow-y-auto overscroll-contain border border-primary-light border-t-2 border-t-accent bg-primary-dark shadow-2xl font-sans">
                  <ul className="grid grid-cols-6 gap-px bg-primary-light">
                    {serviceMenu.map((service, index) => (
                      <li key={service.href} className={`bg-primary-dark p-5 ${index < 3 ? 'col-span-2' : 'col-span-3'}`}>
                        <Link
                          href={service.href}
                          onClick={() => setServicesOpen(false)}
                          className={`flex min-h-11 items-start justify-between gap-3 text-chrome-light hover:text-accent-text ${serviceFocus}`}
                        >
                          <span>
                            <span className={`block font-display text-xl uppercase leading-snug ${index < 3 ? 'min-h-[50px]' : ''}`}>{service.title}</span>
                            <span className="mt-2 block text-xs leading-relaxed text-chrome">{service.description}</span>
                          </span>
                          <span aria-hidden="true" className="shrink-0 text-lg text-accent-text">→</span>
                        </Link>
                        {service.cities && (
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 text-xs text-chrome-dark">
                            {service.cities.map((city) => (
                              <Link
                                key={city.href}
                                href={city.href}
                                onClick={() => setServicesOpen(false)}
                                aria-label={`${service.title} in ${city.city}`}
                                className={`inline-flex min-h-11 items-center underline decoration-chrome-dark/50 underline-offset-4 hover:text-accent-text ${serviceFocus}`}
                              >
                                {city.city}
                              </Link>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between gap-4 border-t border-primary-light px-6 py-2">
                    <p className="text-xs text-chrome-dark">Mon–Fri 7:30–5 · 5609 Hwy 1, Lockport</p>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className={`inline-flex min-h-11 items-center gap-3 font-display text-sm uppercase tracking-wider text-chrome-light hover:text-accent-text ${serviceFocus}`}
                    >
                      View all services <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className={`inline-flex min-h-11 items-center text-sm font-display uppercase tracking-wider transition-colors ${
                pathname === '/about' ? 'text-accent-text' : 'text-chrome hover:text-accent-text'
              }`}
            >
              About
            </Link>

            <Link
              href="/contact"
              className={`inline-flex min-h-11 items-center text-sm font-display uppercase tracking-wider transition-colors ${
                pathname === '/contact' ? 'text-accent-text' : 'text-chrome hover:text-accent-text'
              }`}
            >
              Contact
            </Link>

            <a
              href="tel:+19852583831"
              className="btn-accent text-sm !py-2.5 !px-5 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (985) 258-3831
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-chrome h-11 w-11 inline-flex items-center justify-center rounded"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav id="mobile-nav" className="lg:hidden max-h-[calc(100dvh-97px)] overflow-y-auto overscroll-contain border-t border-primary-light pb-6 pt-4" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
              <Link href="/" className="px-3 py-3 text-sm font-display uppercase tracking-wider text-chrome hover:text-accent-text">
                Home
              </Link>

              <div>
                <button
                  ref={mobileServicesButtonRef}
                  type="button"
                  onClick={() => setMobileServicesOpen((open) => !open)}
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services"
                  className={`flex min-h-11 w-full items-center justify-between px-3 py-3 text-sm font-display uppercase tracking-wider text-accent-text ${serviceFocus}`}
                >
                  Services
                  <svg className={`h-4 w-4 ${mobileServicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div id="mobile-services" hidden={!mobileServicesOpen} className="mx-3 mb-2 border-l-2 border-accent bg-primary px-4 py-3 font-sans">
                  <ul className="divide-y divide-primary-light">
                    {serviceMenu.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          onClick={() => setMenuOpen(false)}
                          className={`flex min-h-[48px] items-center justify-between gap-3 py-3 font-display text-lg uppercase leading-snug text-chrome-light hover:text-accent-text ${serviceFocus}`}
                        >
                          {service.title}<span aria-hidden="true" className="shrink-0 text-accent-text">→</span>
                        </Link>
                        {service.cities && (
                          <div className="flex flex-wrap gap-x-5 pb-2 text-xs text-chrome-dark">
                            {service.cities.map((city) => (
                              <Link
                                key={city.href}
                                href={city.href}
                                onClick={() => setMenuOpen(false)}
                                aria-label={`${service.title} in ${city.city}`}
                                className={`inline-flex min-h-11 items-center underline decoration-chrome-dark/50 underline-offset-4 hover:text-accent-text ${serviceFocus}`}
                              >
                                {city.city}
                              </Link>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 border-t border-primary-light pt-1">
                    <Link
                      href="/services"
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-11 items-center justify-between gap-3 font-display text-sm uppercase tracking-wider text-accent-text ${serviceFocus}`}
                    >
                      View all services <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/about" className="px-3 py-3 text-sm font-display uppercase tracking-wider text-chrome hover:text-accent-text">
                About
              </Link>
              <Link href="/contact" className="px-3 py-3 text-sm font-display uppercase tracking-wider text-chrome hover:text-accent-text">
                Contact
              </Link>
              <a
                href="tel:+19852583831"
                className="btn-accent text-sm text-center mt-3 mx-3 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (985) 258-3831
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
