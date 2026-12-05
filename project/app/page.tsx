import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const services = [
  {
    title: 'Electrical Panel Installation',
    description: 'Professional installation and maintenance of electrical distribution panels',
    image: '/electrical-panel-work.png',
  },
  {
    title: 'Circuit Breaker Installation',
    description: 'Expert circuit breaker and safety switch installation and maintenance',
    image: '/circuit-breaker-install.png',
  },
  {
    title: 'Inspection & Compliance',
    description: 'Comprehensive electrical system inspection and compliance verification',
    image: '/electrical-inspection.png',
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-white text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-start gap-8 bg-white px-5 pb-12 pt-20 text-white md:gap-12 md:px-12 md:pb-16 md:pt-[50px]">
            <div className="max-w-5xl">
              <p className="mb-5 text-sm font-semibold tracking-wide text-slate-700 md:text-base">Trusted Since 2001</p>
              <h1 className="max-w-4xl text-4xl !font-semibold leading-[1.08] tracking-tight text-slate-950 md:text-6xl">
                Powering Your World
              </h1>
              <p className="mt-6 max-w-3xl text-justify text-base leading-[1.5] text-slate-700 md:text-lg">
                Delivering reliable electrical contracting solutions across Maharashtra since 2001, serving residential, commercial, industrial, government, and infrastructure sectors. With a strong focus on safety, quality workmanship, technical expertise, and timely project execution, we power projects with dependable electrical solutions built to last.
              </p>
              <p className="mt-3 text-2xl font-medium text-[#76aa3d]">
                Government License Electrical Contractors
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="corporate-button corporate-button-green w-[100px] !font-medium !text-center !text-base !normal-case !px-0">About Us</Link>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 pt-[70px] pb-16 md:px-10 md:pb-[100px]">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:!text-4xl">A trusted local electrical team</h2>
            <p className="mt-5 max-w-5xl text-justify text-[15px] leading-[1.5] text-slate-600 md:text-base">
              Since 2001, Omkar Electricals has delivered safe, reliable electrical solutions for homes, businesses and major infrastructure projects. Our experienced team brings practical expertise, clear communication and a commitment to quality to every job.
              <strong className="text-slate-900"> We put our clients first and offer dependable advice you can trust.</strong>
            </p>
          </div>
        </section>

        <section className="bg-white px-5 py-10 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="overflow-hidden rounded-xl bg-white shadow-sm">
                <img src={service.image} alt="" className="aspect-[1.28] w-full object-cover" />
                <div className="p-6">
                  <h3 className={`text-xl !font-medium leading-7 text-slate-950 ${service.title === 'Inspection & Compliance' ? 'text-left' : ''}`}>{service.title}</h3>
                  <p className={`mt-4 text-[15px] leading-[1.5] text-slate-600 md:text-base ${service.title === 'Inspection & Compliance' ? 'text-left' : ''}`}>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#333741] px-5 py-16 text-white md:px-10 md:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-3xl text-3xl !font-semibold leading-tight md:text-4xl">No job is too big or small when Omkar Electricals comes to call.</h2>
            <Link href="/contact" className="corporate-button corporate-button-green w-fit !px-[11.6px] !text-base !font-medium text-center !capitalize">Talk to our team</Link>
          </div>
        </section>

        <section className="bg-white px-5 py-16 text-center md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:!text-4xl">Complete electrical solutions</h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-slate-600 md:text-base">
              From small repairs to complex installations, our team coordinates every detail to deliver safe and reliable electrical work.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                { icon: '01', title: 'Plan', text: 'Clear recommendations, practical scope and a reliable quote.' },
                { icon: '02', title: 'Deliver', text: 'Skilled contractors and careful coordination on site.' },
                { icon: '03', title: 'Support', text: 'Responsive service to keep your systems working safely.' },
              ].map((item) => (
                <div key={item.icon} className="flex flex-col items-center gap-3">
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-[#8bc34a] text-lg font-bold text-[#7eae41]">{item.icon}</span>
                  <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                  <p className="max-w-xs text-base leading-6 text-slate-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f7f7] px-5 py-12 md:px-10 md:py-16" aria-labelledby="we-care-heading">
          <div className="mx-auto max-w-7xl">
            <h2 id="we-care-heading" className="sr-only">We care</h2>
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dRXoxaNXMH0c17I3pj08efmAVl84zX.png"
              alt="Electrical work collage forming the words We Care, featuring technicians, electrical panels, a transformer, and data cabling."
              className="h-auto w-full rounded-md object-contain"
            />
            <p className="mx-auto mt-8 max-w-7xl text-justify text-base leading-[1.5] text-[lab(35.5623_-1.74978_-15.4316)] [text-align-last:center] md:mt-10">
              We care about keeping your homes and businesses safe with reliable electrical solutions across Kolhapur, Maharashtra. From routine electrical services to complex commercial projects, we prioritize safety, quality, and dependable service. Your trust and satisfaction are always our priority.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
