import Link from 'next/link'

interface ServiceDetailProps {
  slug: string
  title: string
  intro: string
  description: string
  fullDescription: string
  features: string[]
  whyChoose: string[]
  image: string
}

const serviceContentImages: Record<string, { src: string; alt: string }> = {
  'residential-wiring': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fmkvPqk9mHHt8UMI6vvBmSOpUGgXT9.png',
    alt: 'Electrician testing a wall socket with a multimeter during residential wiring work',
  },
  'commercial-installation': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ytdrNjJmMvM11LrAnDqLgUza3Xr61I.png',
    alt: 'Commercial switchboard panels with circuit breakers and indicator lights, with a power analyser on the floor',
  },
  'industrial-electrical-work': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fcml0XAAGSMi3OKpOo3rISjDgUA4Gr.png',
    alt: 'Linemen working on high-voltage poles beside a transformer at an industrial site',
  },
  'maintenance-repair': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-30vTOwOyjOJR6mFxkWvX8JjtqDb8By.png',
    alt: 'Electrician in a hard hat testing circuits with a multimeter during electrical maintenance',
  },
  'turnkey-projects': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8WtnK6nnMHQXAsqOREd96X8VmTiQ2i.png',
    alt: 'Control panel with circuit breakers, controllers and network switches mounted on DIN rails',
  },
  'safety-compliance': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ibFwLIXQI8IAzmlKm9HdVjWywC8CuJ.png',
    alt: 'Technician using a thermal camera to inspect PLC equipment and control panel wiring',
  },
  'earthing-lightning-protection': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rC32bKYlpIEdtXGBQekU7VWR20Agrw.png',
    alt: 'Technician assembling an earthing and lightning protection mast on a rooftop with solar panels',
  },
  'fire-protection-services': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lstbnZYiv63Sg9OLvTzN8En4hdaotd.png',
    alt: 'Technician fitting a sprinkler head to red fire sprinkler piping beside a fire sprinkler system sign',
  },
  'data-cabling': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-maG8a4e9Xbj5EhzRmlqV80vVPLZskP.png',
    alt: 'Server rack with neatly routed blue network cables and patch panels',
  },
  'lt-cable-laying': {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zRKR54gyHXuVE6GjqeZyhfSkMA0qM1.png',
    alt: 'Orange and yellow power cables laid in a trench by a worker at a site',
  },
}

export function ServiceDetail({
  slug,
  title,
  intro,
  description,
  fullDescription,
  features,
  whyChoose,
  image,
}: ServiceDetailProps) {
  const contentImage = serviceContentImages[slug]

  return (
    <>
      <section className="service-detail-hero" style={{ backgroundImage: `linear-gradient(90deg, rgb(18 19 35 / 78%), rgb(18 19 35 / 36%)), url("/contractor-working.jpeg")` }}>
        <div className="mx-auto flex min-h-[310px] max-w-7xl flex-col items-start justify-center px-5 py-14 text-white md:px-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">Omkar Electricals · Maharashtra</p>
          <h1 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">{title} you can rely on</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/90 md:text-lg">{intro}</p>
          <Link href="/contact" className="service-green-button mt-6">Get in touch</Link>
        </div>
      </section>

      <section className="service-content-row mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:px-10 md:py-16">
        <div className="contents md:block">
          {contentImage ? (
            <img
              src={contentImage.src}
              alt={contentImage.alt}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-lg"
            />
          ) : (
            <h2 className="text-2xl font-semibold leading-7 text-[#76aa3d] md:max-w-sm">Need help with {title.toLowerCase()}?</h2>
          )}
          <Link href="/contact" className="service-dark-button order-3 mt-0 w-fit justify-self-start !normal-case md:mt-6">Submit enquiry or Book</Link>
        </div>
        <div className="order-2 space-y-4 text-[15px] leading-6 text-slate-600 md:text-base">
          <p>{description}</p>
          <p>{fullDescription}</p>
        </div>
      </section>

      <section className="service-content-row mx-auto grid max-w-7xl gap-8 border-t border-slate-400/70 px-5 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:px-10 md:py-20">
        <div>
          <h2 className="text-xl font-semibold leading-7 text-[#76aa3d] md:max-w-sm">Our {title.toLowerCase()} services</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">Practical, safe and reliable work tailored to your property and project requirements.</p>
        </div>
        <ul className="service-feature-list self-center">
          {features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </section>

      <section className="service-content-row mx-auto grid max-w-7xl gap-8 border-t border-slate-400/70 px-5 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:px-10 md:py-20">
        <div>
          <h2 className="text-xl font-semibold leading-7 text-[#76aa3d] md:max-w-sm">A qualified team focused on quality and safety</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">From the initial assessment to final testing, our licensed team keeps your project clear and well coordinated.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {whyChoose.map((reason) => <p key={reason} className="border-l-2 border-[#8bc34a] pl-4 text-[15px] leading-6 text-slate-600">{reason}</p>)}
        </div>
      </section>

      <section className="service-emergency-band px-5 py-12 text-white md:px-10 md:py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-semibold md:text-3xl">Looking for a trusted electrical contractor?</h2>
          <p className="mt-4 max-w-4xl leading-7 text-white/85">Talk with Omkar Electricals about {title.toLowerCase()} for your home, business or project. We will help you plan the right next step.</p>
          <Link href="/contact" className="service-green-button mt-6">Request a quote</Link>
        </div>
      </section>
    </>
  )
}
