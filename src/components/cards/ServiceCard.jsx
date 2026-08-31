import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'

export default function ServiceCard({ service }) {
  const Icon = Icons[service.icon] || Icons.Glasses

  return (
    <div data-reveal className="premium-card hover-float group flex h-full flex-col rounded-[30px] p-8">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gold-soft)] text-[var(--brand-navy)] ring-1 ring-[#c6a87c]/30 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#c6a87c] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="display-heading text-[clamp(1.7rem,2vw,2.2rem)] font-bold leading-tight tracking-[-0.04em] text-[#0b132b]">{service.name}</h3>
      <p className="mt-4 flex-1 text-base leading-7 text-[#3a4b66]">{service.shortDescription}</p>
      <Link
        to={`/services/${service.id}`}
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#c6a87c]/30 bg-white/90 px-4 py-2 text-sm font-semibold text-[#c6a87c] transition-all duration-300 group-hover:bg-[#c6a87c] group-hover:text-white group-hover:scale-105 shadow-sm"
      >
        Learn More <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}
