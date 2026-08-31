import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, ShieldCheck, Users, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'
import Hero3DModel from './Hero3DModel'

const trustPoints = [
  { icon: Users, label: 'Experienced Consultants' },
  { icon: ShieldCheck, label: 'Transparent Process' },
  { icon: BriefcaseBusiness, label: 'Personalized Guidance' },
  { icon: CheckCircle2, label: 'High Client Satisfaction' },
]


export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-4">
      <div className="ambient-orb orb-one" />
      <div className="ambient-orb orb-two" />
      <div className="ambient-line" />

      <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div data-reveal className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#c6a87c]/40 bg-[#fffaf0] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b6f3c] shadow-sm ring-1 ring-[#c6a87c]/30">
              <span className="h-2 w-2 rounded-full bg-[#c6a87c]" />
              Trusted immigration support
            </div>

            <h1 className="display-heading max-w-[760px] text-[clamp(4rem,7vw,8.8rem)] font-black leading-[0.8] tracking-[-0.08em] text-[#0b132b]">
              Your Journey Abroad Starts With the Right Guidance
            </h1>

            <p className="mt-6 max-w-xl text-[1.05rem] leading-8 text-slate-600 md:text-lg">
              Professional visa and immigration assistance for study, work, visit, and family visas with a premium, transparent process built around your goals.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/services" className="group">
                <Button size="lg" className="group-hover:translate-y-[-2px]">
                  Explore Visa Services <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/consultation" className="group">
                <Button variant="secondary" size="lg" className="group-hover:translate-y-[-2px]">
                  Book a Consultation
                </Button>
              </Link>
            </div>

          </div>

          <div data-reveal className="relative flex items-center justify-center">
            <div className="absolute left-6 top-10 h-28 w-28 rounded-full bg-[#c6a87c]/25 blur-3xl" />
            <div className="absolute bottom-0 right-4 h-28 w-28 rounded-full bg-[#0b132b]/15 blur-3xl" />

            <Hero3DModel />
          </div>
        </div>
      </div>
    </section>
  )
}
