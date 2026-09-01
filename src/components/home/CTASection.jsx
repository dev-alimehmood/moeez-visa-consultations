import { Link } from 'react-router-dom'
import Button from '../common/Button'

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="rounded-[34px] bg-[linear-gradient(135deg,#0f172a,#111827_52%,#1e293b)] px-6 py-12 text-white shadow-[0_30px_70px_rgba(15,23,42,0.18)] ring-1 ring-white/10 md:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">Start your application</p>
              <h2 className="font-heading mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white">
                Need a Clear Visa Strategy for <span className="font-serif-accent italic font-medium text-[#38bdf8]">Your Next Move?</span>
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/consultation">
                <Button variant="secondary" className="shadow-[0_18px_30px_rgba(255,255,255,0.12)]">Book a Consultation</Button>
              </Link>
              <Link to="/eligibility">
                <Button variant="outline" className="border-white/40 text-white hover:bg-white hover:text-slate-900">Check Eligibility</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
