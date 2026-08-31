import { ArrowRight, Briefcase, ClipboardCheck, FileText, Plane, Search, ShieldCheck } from 'lucide-react'

const steps = [
  { icon: Search, title: 'Initial Consultation', text: 'We understand your goals, timeline, and visa route preferences.' },
  { icon: ClipboardCheck, title: 'Profile Assessment', text: 'We review your academic, work, and travel profile to identify suitable pathways.' },
  { icon: FileText, title: 'Document Preparation', text: 'We build a document list and help prepare the strongest possible file.' },
  { icon: Briefcase, title: 'Application Submission', text: 'We guide the filing process and help ensure the submission is complete and coherent.' },
  { icon: Plane, title: 'Application Tracking', text: 'We monitor updates and support the next action based on case progress.' },
  { icon: ShieldCheck, title: 'Visa Decision', text: 'We help you prepare for follow-up steps, interviews, and post-approval planning.' },
]

export default function Process() {
  return (
    <section className="bg-[#f3f0eb] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c6a87c]/40 bg-[#fffaf0] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b6f3c] shadow-sm ring-1 ring-[#c6a87c]/30">
            <span className="h-2 w-2 rounded-full bg-[#c6a87c]" />
            Our process
          </div>
          <h2 className="display-heading mx-auto max-w-6xl text-[clamp(2.8rem,5vw,6rem)] font-bold leading-[0.88] tracking-[-0.04em] text-[#0b132b]">
            A structured path from first call to final decision
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              data-reveal
              className="premium-card hover-float group relative rounded-[30px] border border-[#c6a87c]/20 bg-white/70 p-8 shadow-[0_15px_40px_rgba(11,19,43,0.06)] transition-all duration-500 hover:shadow-[0_25px_60px_rgba(11,19,43,0.1)]"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gold-soft)] text-[var(--brand-navy)] ring-1 ring-[#c6a87c]/30 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#c6a87c] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="display-heading text-[2rem] font-bold tracking-[-0.04em] text-[#c6a87c]/40">0{index + 1}</span>
              </div>

              <h3 className="display-heading text-[1.8rem] font-bold leading-tight tracking-[-0.04em] text-[#0b132b]">
                {title}
              </h3>
              <p className="mt-4 max-w-[32ch] text-base leading-7 text-[#3a4b66]">{text}</p>

              <div className="mt-8 flex justify-end">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c6a87c]/30 bg-white/90 text-[#c6a87c] transition-all duration-300 group-hover:bg-[#c6a87c] group-hover:text-white group-hover:scale-110 shadow-sm">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
