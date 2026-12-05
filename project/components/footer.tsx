import Image from 'next/image'
import Link from 'next/link'
import { servicesData } from '@/lib/services-data'

export function Footer() {
  return (
    <footer className="corporate-footer">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 md:px-8 lg:grid-cols-[1.4fr_1.4fr_1fr_auto]">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label="Omkar Electricals home">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-white p-1">
              <Image src="/images/omkar-stacked-logo.png" alt="" width={475} height={417} className="size-full object-contain" />
            </span>
            <span className="wordmark-main">Omkar Electrical Co.</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
            Reliable electrical services for residential, commercial, industrial, and government projects across Maharashtra since 2001.
          </p>
        </div>

        <div>
          <h2 className="footer-heading">Services</h2>
          <ul className="footer-link-list">
            {servicesData.map((service) => (
              <li key={service.id}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>
            ))}
            <li><Link href="/area-of-work">Area of work</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Our story</h2>
          <ul className="footer-link-list">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/team">Our team</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/privacy-policy">Privacy policy</Link></li>
          </ul>
        </div>

        <div className="lg:justify-self-end">
          <h2 className="footer-heading">Contact</h2>
          <ul className="footer-link-list">
            <li><a href="https://wa.me/919209254245">WhatsApp our team</a></li>
            <li><a href="tel:+917721027474">+91 77210 27474</a></li>
            <li><Link href="/contact">Visit our office</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <span>© Omkar Electricals {new Date().getFullYear()} · All Rights ReseReserved</span>
        <a href="tel:+919607767057" className="footer-bottom-link">Website Developed by Viren Panchal ↗</a>
      </div>
    </footer>
  )
}
