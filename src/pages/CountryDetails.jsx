import { CheckCircle2, FileText, Globe2, ListChecks, TimerReset } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import { countries } from '../data/countries'

export default function CountryDetails() {
  const { countryId } = useParams()
  const country = countries.find((item) => item.id === countryId)

  if (!country) {
    return (
      <Container className="py-16 text-center">
        <p className="text-lg font-semibold text-slate-900">Country not found.</p>
        <Link to="/countries" className="mt-4 inline-block text-sm font-medium text-[#0f172a] underline">Back to countries</Link>
      </Container>
    )
  }

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
            Destination overview
          </div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{country.name}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{country.description}</p>
          <p className="mt-5 text-base leading-7 text-slate-600">{country.overview}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {country.visaTypes.map((type) => (
              <span key={type} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700">{type}</span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm">
          <img src={country.image} alt={country.name} className="h-full w-full object-cover" />
        </div>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <FileText className="h-5 w-5 text-[#0f172a]" />
            <h2 className="text-2xl font-semibold text-slate-900">General requirements</h2>
          </div>
          <ul className="space-y-4">
            {country.requirements.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-600">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <ListChecks className="h-5 w-5 text-[#0f172a]" />
            <h2 className="text-2xl font-semibold text-slate-900">Application process</h2>
          </div>
          <ol className="space-y-4">
            {country.process.map((item, index) => (
              <li key={item} className="flex gap-3 text-slate-600">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef4ff] text-sm font-semibold text-slate-900">{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <TimerReset className="h-5 w-5 text-[#0f172a]" />
            <h2 className="text-2xl font-semibold text-slate-900">Estimated processing information</h2>
          </div>
          <p className="text-sm leading-7 text-slate-600">{country.processingInfo}</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <Globe2 className="h-5 w-5 text-[#0f172a]" />
            <h2 className="text-2xl font-semibold text-slate-900">FAQ</h2>
          </div>
          <div className="space-y-4">
            {country.faq.map((item) => (
              <div key={item.question} className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{item.question}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 rounded-4xl bg-[#0f172a] p-8 text-white">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Consultation</p>
            <h3 className="mt-2 text-3xl font-bold">Talk to a consultant about your {country.name} pathway.</h3>
          </div>
          <Link to="/consultation">
            <Button variant="secondary">Book a Consultation</Button>
          </Link>
        </div>
      </div>
    </Container>
  )
}
