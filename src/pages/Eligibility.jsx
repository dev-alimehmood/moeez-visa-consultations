import { ShieldAlert } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import EligibilityForm from '../components/forms/EligibilityForm'

export default function Eligibility() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Eligibility checker"
        title="Check your profile for a likely visa pathway"
        description="This is a front-end assessment using mock logic to help you understand whether a consultation would be useful."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-slate-900">
            <ShieldAlert className="h-5 w-5 text-[#d4af37]" />
            <h2 className="text-xl font-semibold">Preliminary assessment</h2>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            We review general profile indicators such as age, education, employment status, purpose, and destination. This is a mock frontend assessment only and does not confirm visa outcome.
          </p>
        </div>

        <EligibilityForm />
      </div>
    </Container>
  )
}
