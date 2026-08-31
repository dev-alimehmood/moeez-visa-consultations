import { useMemo } from 'react'
import { ArrowRight, CheckCircle2, CircleArrowRight, FileText, ListChecks } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { services } from '../data/services'

export default function ServiceDetails() {
  const { serviceId } = useParams()
  const service = useMemo(() => services.find((item) => item.id === serviceId), [serviceId])

  if (!service) {
    return (
      <Container className="py-16 text-center">
        <p className="text-lg font-semibold text-slate-900">Service not found.</p>
        <Link to="/services" className="mt-4 inline-block text-sm font-medium text-[#0f172a] underline">Back to services</Link>
      </Container>
    )
  }

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
            {service.name}
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{service.name}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{service.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/consultation"><Button>Book Consultation</Button></Link>
            <Link to="/services"><Button variant="secondary">Explore Other Services</Button></Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm">
          <img src={service.image} alt={service.name} className="h-full w-full object-cover" />
        </div>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3 text-slate-900">
            <ListChecks className="h-5 w-5 text-[#0f172a]" />
            <h2 className="text-2xl font-semibold">Benefits</h2>
          </div>
          <ul className="space-y-4">
            {service.benefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-600">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3 text-slate-900">
            <FileText className="h-5 w-5 text-[#0f172a]" />
            <h2 className="text-2xl font-semibold">Required documents</h2>
          </div>
          <ul className="space-y-4">
            {service.documents.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-600">
                <CircleArrowRight className="mt-0.5 h-5 w-5 text-[#d4af37]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <SectionHeading eyebrow="Process" title="How we support your application" description="A structured path keeps the process transparent and easier to manage." />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {service.process.map((step) => (
            <div key={step} className="rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">FAQs</h2>
        <div className="mt-6 space-y-5">
          {service.faqs.map((item) => (
            <div key={item.question} className="rounded-2xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-900">{item.question}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 rounded-4xl bg-[#0f172a] p-8 text-white">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Next step</p>
            <h3 className="mt-2 text-3xl font-bold">{service.cta}</h3>
          </div>
          <Link to="/consultation">
            <Button variant="secondary" className="justify-center">Request a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Link>
        </div>
      </div>
    </Container>
  )
}
