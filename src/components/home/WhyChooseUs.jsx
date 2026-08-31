import { CheckCircle2, FileCheck2, Handshake, Map, MessageSquareText, ShieldCheck } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const reasons = [
  { icon: CheckCircle2, title: 'Expert Guidance', text: 'A dedicated team helps you evaluate the most suitable immigration pathway for your profile.' },
  { icon: ShieldCheck, title: 'Transparent Process', text: 'Clear action plans, realistic expectations, and straightforward guidance at every stage.' },
  { icon: MessageSquareText, title: 'Personalized Consultation', text: 'Each client receives tailored recommendations based on goals, profile, and destination priorities.' },
  { icon: FileCheck2, title: 'Document Assistance', text: 'We help assemble, check, and refine the documents needed for stronger applications.' },
  { icon: Handshake, title: 'Application Support', text: 'From eligibility review to file preparation, we support you through the submission stage.' },
  { icon: Map, title: 'Regular Updates', text: 'Transparent progress tracking keeps applicants informed and calm throughout the process.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why clients choose us"
          title="Practical advice that keeps your plans moving forward"
          description="We make the visa journey more structured, transparent, and confidence-building for every applicant."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              data-reveal
              className="premium-card hover-float group rounded-[30px] border border-[#c6a87c]/20 bg-white/70 p-8 shadow-[0_15px_40px_rgba(11,19,43,0.06)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gold-soft)] text-[var(--brand-navy)] ring-1 ring-[#c6a87c]/30 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#c6a87c] group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="display-heading text-[clamp(1.7rem,2vw,2.2rem)] font-bold leading-tight tracking-[-0.04em] text-[#0b132b]">{title}</h3>
              <p className="mt-4 text-base leading-7 text-[#3a4b66]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
