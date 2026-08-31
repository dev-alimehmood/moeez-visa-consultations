import SectionHeading from '../common/SectionHeading'
import ServiceCard from '../cards/ServiceCard'
import { services } from '../../data/services'

export default function ServicesPreview() {
  return (
    <section className="premium-section py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our services"
          title="Immigration support designed around your goals"
          description="From student pathways to family migration and skilled work routes, we help clients navigate the right visa strategy with clarity and confidence."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
