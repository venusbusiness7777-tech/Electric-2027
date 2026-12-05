import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ServiceDetail } from '@/components/service-detail'
import { servicesData, getServiceBySlug } from '@/lib/services-data'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found',
      description: 'The requested service could not be found.',
    }
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        {/* Service detail page using the shared residential-style layout */}
        <ServiceDetail
          slug={service.slug}
          title={service.title}
          intro={service.intro}
          description={service.description}
          fullDescription={service.fullDescription}
          features={service.features}
          whyChoose={service.whyChoose}
          image={service.image}
        />
      </main>
      <Footer />
    </>
  )
}
