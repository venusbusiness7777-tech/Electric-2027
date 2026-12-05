import Link from 'next/link'

interface ServiceDetailProps {
  title: string
  intro: string
  description: string
  fullDescription: string
  features: string[]
  whyChoose: string[]
  image: string
}

export function ServiceDetail({
  title,
  intro,
  description,
  fullDescription,
  features,
  whyChoose,
  image,
}: ServiceDetailProps) {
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
        <div>
          <h2 className="text-2xl font-semibold leading-7 text-[#76aa3d] md:max-w-sm">Need help with {title.toLowerCase()}?</h2>
          <Link href="/contact" className="service-dark-button mt-6 !normal-case">Submit enquiry or book</Link>
        </div>
        <div className="space-y-4 text-[15px] leading-6 text-slate-600 md:text-base">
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
