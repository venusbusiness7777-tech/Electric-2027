import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { EnquiryForm } from '@/components/enquiry-form'

export const metadata = {
  title: 'Contact Omkar Electricals | Electrical Contractor Maharashtra',
  description: 'Contact Omkar Electricals for residential, commercial, industrial and government electrical projects.',
}

const projectImages = [
  { src: '/electrical-panel-work.png', alt: 'Electrical panel installation' },
  { src: '/electrical-inspection.png', alt: 'Electrical site inspection' },
  { src: '/contractor-working.jpeg', alt: 'Electrical contractor at work' },
  { src: '/circuit-breaker-install.png', alt: 'Circuit installation work' },
  { src: '/electrical-work.png', alt: 'Electrical project work' },
]

export default function Contact() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-image-waiting min-h-[330px] md:min-h-[390px]">
          <div className="mx-auto flex min-h-[330px] max-w-7xl flex-col justify-center px-5 pb-[30px] pt-[30px] text-white md:min-h-[390px] md:px-12">
            <h1 className="text-4xl font-medium leading-tight md:text-[44px]">Get in touch with our team</h1>
            <p className="mt-5 max-w-5xl text-base leading-7 text-white/90 md:text-lg">
              We&apos;re here to help with your electrical project. Talk to our team about your requirements and we&apos;ll help you find the right next step.
            </p>
          </div>
        </section>

        <section className="bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:gap-20">
            <div>
              <h2 className="section-title-green text-2xl !font-medium md:text-3xl">Have questions about your electrical needs?</h2>
              <p className="mt-7 text-xl font-semibold text-slate-900 md:text-2xl">
                Call <a href="tel:+917721027474" className="underline decoration-2 underline-offset-4">+91 77210 27474</a>
              </p>
              <p className="mt-7 max-w-xl text-base leading-7 text-slate-600">
                For project enquiries and service requests, call our office or WhatsApp our team. We&apos;ll get back to you as soon as possible.
              </p>
              <div className="mt-8 border-l-2 border-[#8bc34a] pl-4 text-sm leading-6 text-slate-600">
                <p className="font-bold text-slate-800">Head office</p>
                <p>Janwadkar Complex, lower ground LG-2, beside Panchaganga Hospital, 2116 D ward, Shukrawar Peth, Kolhapur (416002), Maharashtra</p>
                <a className="text-[#6f9f37] underline underline-offset-4" href="tel:+917721027474">+91 77210 27474</a>
              </div>
            </div>

            <div>
              <h2 className="section-title-green text-2xl !font-medium md:text-3xl">Contact us online</h2>
              <div className="mt-8 flex flex-col items-start gap-4">
                <a href="https://wa.me/919209254245" className="rounded-md bg-[#171727] px-7 py-4 font-medium text-white transition hover:bg-[#2a2a3c]">WhatsApp our team</a>
                <a href="tel:+917721027474" className="rounded-md bg-[#171727] px-7 py-4 font-medium text-white transition hover:bg-[#2a2a3c]">Call or enquire</a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 pb-12 md:px-10 md:pb-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-medium md:text-3xl">Send us an electrical enquiry</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Tell us a little about your project and which service you need. Our team will review your enquiry and contact you shortly.
            </p>
            <EnquiryForm />
          </div>
        </section>

        <section className="bg-white px-5 pb-12 md:px-8 md:pb-16">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 overflow-hidden border-t border-slate-300 pt-8 sm:grid-cols-3 lg:grid-cols-5">
            {projectImages.map((image) => (
              <div key={image.src} className="h-36 overflow-hidden sm:h-44 md:h-64">
                <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
