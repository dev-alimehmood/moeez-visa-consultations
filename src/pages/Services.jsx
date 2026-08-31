import { Link } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import ServiceCard from '../components/cards/ServiceCard'
import { services } from '../data/services'

export default function Services() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Visa services"
        title="Immigration services built for every stage of your journey"
        description="We help students, professionals, families, and business travellers choose the right visa route and prepare a strong application."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-16 rounded-4xl bg-[#0f172a] p-8 text-white">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Need tailored advice?</p>
            <h3 className="mt-3 text-3xl font-bold">Let’s map out a realistic plan for your visa goals.</h3>
          </div>
          <Link to="/consultation">
            <Button variant="secondary" className="justify-center">Book a Consultation</Button>
          </Link>
        </div>
      </div>
    </Container>
  )
}
