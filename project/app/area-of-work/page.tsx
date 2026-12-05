import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SuccessPieChart } from '@/components/success-pie-chart'

export const metadata = {
  title: 'Areas of Work | Omkar Electricals',
  description: 'Discover the sectors served by Omkar Electricals, from institutions and banks to developers and government projects across Maharashtra.',
}

export default function AreaOfWork() {
  const sectors = [
    {
      name: 'Institutional',
      description: 'We have successfully executed electrical projects for educational institutions, delivering safe, reliable, and energy-efficient electrical systems for schools, colleges, universities, and training campuses. Our solutions ensure uninterrupted power supply, modern infrastructure, and compliance with the highest safety standards, creating secure and efficient learning environments.',
      logos: [
        {
          name: 'Kolhapur Institute of Technology',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2821%29-4uP2W6bSzWpCGfAknnUTN6o4Y9YIbz.png',
        },
        {
          name: 'Vivekanand College',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2832%29-ubHyOh913adHHmtcq1K0q5Ey3LqEKc.png',
        },
        {
          name: 'Podar International School',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2834%29-FwmxX1ST5SmqjTHJelYRwI9HRxih1T.png',
        },
      ],
    },
    {
      name: 'Banking',
      description: 'We have successfully executed electrical projects for leading banks and financial institutions, delivering reliable power distribution systems, backup power solutions, and energy-efficient electrical infrastructure. Our services ensure uninterrupted operations, enhanced safety, and compliance with the highest industry standards.',
      logos: [
        {
          name: 'Bank of Baroda',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2823%29-d4Jp0nG8Lpf2J3hO8uJg1kK3mWKpcI.png',
        },
        {
          name: 'Bank of Maharashtra',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2824%29-xeit5BiZjj01v51F48nwfJx5HBVwBd.png',
        },
        {
          name: 'Union Bank of India',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2826%29-Tb4JNnVM4F8aqaut3v1G2QuALkf9fN.png',
        },
        {
          name: 'Bank of India',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2828%29-XbAFaMBbMP8wPo5eERZOGiRJDLkJyB.png',
        },
        {
          name: 'Central Bank of India',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2827%29-Ip8oDfL2oE33qFwF1H69k6DThcm0vc.png',
        },
      ],
    },
    {
      name: 'Developers & Real Estate',
      description: 'We collaborate with leading builders and developers to provide turnkey electrical solutions for residential, commercial, and integrated township projects. From electrical planning and installation to testing and commissioning, we deliver reliable, energy-efficient, and future-ready infrastructure tailored to every development.',
      logos: [
        {
          name: 'SAI Developers & Builders',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2825%29-3Npfhmrv3PIgxWsDNxSqAM5QsTPEjS.png',
        },
        {
          name: 'Vishwakarma Builders',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qgAgLq2NjnU3kgzl58fBWvIfBFJOSx.png',
        },
        {
          name: 'SD Associates',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2829%29-4MJKNcCWO7nAmUaS4Mbss8RW9MXWBO.png',
        },
        {
          name: 'DR Construction',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2831%29-jln2gvMWnjEGGroJROxiqmcJrKkOIT.png',
        },
        {
          name: 'VGA Construction',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2830%29-bSHjECfTDu2DYmsFOEfMJVT6URiwVu.png',
        },
      ],
    },
    {
      name: 'Utility & Government Projects',
      description: 'We provide end-to-end power distribution infrastructure solutions for utilities, government bodies, industrial facilities, and commercial developments. Our expertise includes installation, testing, commissioning, and maintenance of LT/HT electrical networks, transformers, switchgear, substations, and underground/overhead cable systems. Every project is executed in accordance with Indian electrical standards, ensuring reliable, safe, and efficient power distribution.',
      logos: [
        {
          name: 'MAHAVITARAN',
          url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2833%29-2WyXF2fXORcIuAPjL3vokKSRMkLmyV.png',
        },
      ],
    },
  ]

  return (
    <div className="overflow-x-clip">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="service-detail-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgb(18 19 35 / 85%), rgb(18 19 35 / 45%)), url("/contractor-working.jpeg")' }}>
          <div className="mx-auto flex min-h-[310px] max-w-7xl flex-col items-start justify-center px-5 py-14 text-white md:px-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">Omkar Electricals · Maharashtra</p>
            <h1 className="max-w-4xl text-3xl font-medium leading-tight md:text-[42px]">Electrical expertise across every sector</h1>
            <p className="mt-4 max-w-3xl text-base leading-normal text-white/90 md:text-lg">From institutions and banks to developments and public infrastructure, we deliver dependable electrical solutions built around every project.</p>
            <Link href="/contact" className="service-green-button mt-6 !text-base !font-medium">Get in touch</Link>
          </div>
        </section>

        {/* Sectors Section */}
        <section className="bg-white px-5 py-14 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Area of work</p>
                <h2 className="mt-3 max-w-sm text-2xl font-semibold leading-tight text-[#76aa3d] md:text-3xl">Supporting the places where people live and work</h2>
              </div>
              <p className="max-w-3xl text-left text-[15px] leading-normal text-slate-600 md:text-base">Our experience spans industrial facilities, commercial buildings, residential developments, hospitals, educational institutions and more. Across every sector, we focus on safe, reliable workmanship and electrical systems made to last.</p>
            </div>

            <div className="mt-14 border-t border-slate-200">
              {sectors.map((sector, index) => (
                <article key={sector.name} className="grid gap-7 border-b border-slate-200 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-14">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-slate-400">{String(index + 1).padStart(2, '0')} / 04</p>
                    <h3 className="mt-3 text-xl font-semibold leading-7 text-[#76aa3d] md:text-2xl">{sector.name}</h3>
                  </div>
                  <div>
                    <p className="max-w-3xl text-left text-[15px] leading-normal text-slate-600 md:text-base">{sector.description}</p>
                    <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Organizations we have worked with</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {sector.logos.map((logo) => (
                        <div key={logo.name} className="flex h-24 w-36 items-center justify-center border border-slate-200 bg-white p-4 sm:w-40">
                          <img src={logo.url} alt={logo.name} className="max-h-full max-w-full object-contain" />
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Success Pie Chart Section */}
        <section className="bg-[#f8f8f8] px-5 py-14 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Our reach</p>
            <h2 className="mt-3 text-2xl font-semibold text-[#76aa3d] md:text-3xl">Proudly serving diverse sectors</h2>
            <p className="mt-3 text-[18.3px] leading-6 text-slate-600">A look at the organizations we serve, as of July 2026.</p>
            <SuccessPieChart />
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-white px-5 py-14 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-2xl font-semibold text-[#76aa3d] md:text-3xl">Experience you can count on</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200 pt-8 text-center md:grid-cols-4">
              {[
                { value: '700+', label: 'Happy clients' },
                { value: '255+', label: 'Locations' },
                { value: '970+', label: 'Projects' },
                { value: '45+', label: 'Professionals' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-medium text-slate-900 md:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-600 md:text-base">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="service-emergency-band px-5 py-12 text-white md:px-10 md:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">Ready to work with us?</h2>
              <p className="mt-3 max-w-3xl leading-7 text-white/85">Talk to our team about dependable electrical solutions for your next project.</p>
            </div>
            <Link href="/contact" className="service-green-button w-fit !text-base !font-medium">Get in touch</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
