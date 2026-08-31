import { CalendarClock } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import ConsultationForm from '../components/forms/ConsultationForm'

export default function Consultation() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Book a consultation"
        title="Schedule a personalised visa consultation"
        description="Tell us about your goals and we will follow up with the most relevant guidance for your profile."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-slate-900">
            <CalendarClock className="h-5 w-5 text-[#d4af37]" />
            <h2 className="text-xl font-semibold">Consultation overview</h2>
          </div>
          <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
            <li>• Profile and route review</li>
            <li>• Initial eligibility guidance</li>
            <li>• Documentation recommendations</li>
            <li>• Follow-up planning and next steps</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <ConsultationForm />
        </div>
      </div>
    </Container>
  )
}
