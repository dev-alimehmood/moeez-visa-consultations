import { ArrowRight, ShieldCheck, Users, BriefcaseBusiness, Award, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'
import Hero3DModel from './Hero3DModel'

const trustHighlights = [
  { icon: Award, label: '98.6% Visa Success' },
  { icon: Users, label: '5,000+ Profiles Assisted' },
  { icon: ShieldCheck, label: '100% Transparent Filing' },
  { icon: BriefcaseBusiness, label: 'Certified Consultants' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-2 sm:pt-4">
      {/* Background Orbs */}
      <div className="ambient-orb orb-one opacity-60 sm:opacity-100" />
      <div className="ambient-orb orb-two opacity-60 sm:opacity-100" />

      <div className="relative mx-auto max-w-[1440px] px-4 pb-8 pt-4 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Left Column Content */}
          <div data-reveal className="flex flex-col justify-center text-left">
            {/* Pill Badge */}
            <div className="mb-4 sm:mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#ffbf00] bg-[#fffdf0] px-3 py-1 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#0f172a] shadow-[0_2px_10px_rgba(255,191,0,0.2)]">
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#ffbf00] shadow-[0_0_8px_#ffbf00] animate-pulse" />
              Trusted Immigration Support
            </div>

            {/* Main Headline */}
            <h1 className="font-heading max-w-[780px] text-[1.75rem] xs:text-3xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold leading-[1.18] sm:leading-[1.12] tracking-[-0.03em] text-[#0b132b] break-words">
              Your Journey Abroad Starts With the{' '}
              <span className="font-serif-accent italic font-medium text-[#0ea5e9] inline-block">
                Right Guidance
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 sm:mt-6 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-600 font-normal">
              Professional visa and immigration assistance for study, work, visit, and family visas with a transparent, personalized process built around your goals.
            </p>

            {/* CTA Buttons - Full width on mobile, inline on tablet/desktop */}
            <div className="mt-7 sm:mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link to="/services" className="w-full sm:w-auto group">
                <Button size="lg" className="w-full sm:w-auto justify-center group-hover:translate-y-[-2px]">
                  Explore Visa Services <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/consultation" className="w-full sm:w-auto group">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto justify-center group-hover:translate-y-[-2px]">
                  Book a Consultation
                </Button>
              </Link>
            </div>

            {/* Trust Badges Bar */}
            <div className="mt-10 pt-6 border-t border-slate-200/70 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-6 text-slate-700">
              {trustHighlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-[#0ea5e9] shrink-0">
                    <Icon className="h-3.5 w-3.5 stroke-[2.5]" />
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Model */}
          <div data-reveal className="relative flex items-center justify-center w-full">
            <div className="absolute left-2 top-4 sm:left-6 sm:top-10 h-24 sm:h-32 w-24 sm:w-32 rounded-full bg-[#0ea5e9]/20 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-2 sm:right-4 h-24 sm:h-32 w-24 sm:w-32 rounded-full bg-[#ffbf00]/20 blur-3xl pointer-events-none" />

            <Hero3DModel />
          </div>
        </div>
      </div>
    </section>
  )
}
