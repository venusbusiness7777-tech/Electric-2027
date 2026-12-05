'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavDropdown, type NavDropdownItem } from '@/components/nav-dropdown'
import { servicesData } from '@/lib/services-data'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/area-of-work', label: 'Area of Work' },
  { href: '/careers', label: 'Careers' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
]

const aboutItems: NavDropdownItem[] = [
  { href: '/about', label: 'About Us' },
  { href: '/team', label: 'Our Team' },
  { href: '/certifications', label: 'Certifications' },
]

const serviceItems: NavDropdownItem[] = [
  { href: '/services', label: 'All services', emphasis: true },
  ...servicesData.map((service) => ({ href: `/services/${service.slug}`, label: service.title })),
]

const dropdownItemsByHref: Partial<Record<string, NavDropdownItem[]>> = {
  '/about': aboutItems,
  '/services': serviceItems,
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const { body } = document
    const scrollY = window.scrollY
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    }

    Object.assign(body.style, { position: 'fixed', top: `-${scrollY}px`, width: '100%', overflow: 'hidden' })

    return () => {
      Object.assign(body.style, previousStyles)
      window.scrollTo(0, scrollY)
    }
  }, [isOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }

    desktopQuery.addEventListener('change', closeOnDesktop)
    return () => desktopQuery.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="corporate-header relative z-30">
      <nav className="mx-auto flex min-h-[78px] max-w-7xl items-center justify-between gap-6 px-5 pt-2 pb-0.5 md:px-8" aria-label="Main navigation">
        <Link href="/" className="relative z-10 flex shrink-0 items-center" aria-label="Omkar Electricals home">
          <span className="flex rounded-md bg-white px-2 py-1">
            <Image src="/images/omkar-wordmark.png" alt="" width={1755} height={896} priority className="h-11 w-auto" />
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-lg lg:flex">
          {navLinks.map((link) => {
            const dropdownItems = dropdownItemsByHref[link.href]

            if (dropdownItems) {
              return <NavDropdown key={link.href} href={link.href} label={link.label} items={dropdownItems} menuLabel={`${link.label} menu`} />
            }

            return (
              <Link key={link.href} href={link.href} className="corporate-nav-link !text-base">
                {link.label}
              </Link>
            )
          })}
          <Link href="/contact" className="corporate-button corporate-button-green !px-[10px] !py-3 !text-base !font-normal !normal-case">
            Contact us
          </Link>
        </div>

        <button
          type="button"
          className="relative z-10 inline-flex size-10 items-center justify-center rounded-md text-white lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="fixed inset-x-0 top-[88px] bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-white/10 bg-[#171727] px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col items-stretch gap-1">
            {navLinks.map((link) => {
              if (link.href === '/about') {
                return (
                  <div key={link.href}>
                    <button
                      type="button"
                      className="mobile-nav-link flex w-full items-center justify-between text-left"
                      aria-expanded={isMobileAboutOpen}
                      aria-controls="mobile-about-menu"
                      onClick={() => setIsMobileAboutOpen((open) => !open)}
                    >
                      {link.label}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform duration-200 motion-reduce:transition-none ${isMobileAboutOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <div
                      id="mobile-about-menu"
                      inert={!isMobileAboutOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                        isMobileAboutOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="ml-2 flex flex-col gap-0.5 border-l border-lime-500/50 py-1 pl-3">
                          {aboutItems.map((item) => (
                            <Link key={item.href} href={item.href} className="py-2 text-sm text-slate-200 hover:text-lime-400 focus-visible:text-lime-400" onClick={() => setIsOpen(false)}>
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              }

              if (link.label === 'Services') {
                return (
                  <div key={link.href}>
                    <Link href={link.href} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                      Services
                    </Link>
                    <div className="ml-2 flex flex-col gap-0.5 border-l border-lime-500/50 py-1 pl-3">
                      {servicesData.map((service) => (
                        <Link key={service.id} href={`/services/${service.slug}`} className="py-2 text-sm text-slate-200 hover:text-lime-400 focus-visible:text-lime-400" onClick={() => setIsOpen(false)}>
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              }

              return (
                <Link key={link.href} href={link.href} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                  {link.label}
                </Link>
              )
            })}
            <Link href="/contact" className="corporate-button corporate-button-green mt-3 text-center !normal-case !text-sm !font-medium" onClick={() => setIsOpen(false)}>
              Contact Us Today
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
