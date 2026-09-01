import { ArrowRight, Compass, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

/* ─────────────────────────────────────────────────────────── */
/* STANDARD / VERTICAL BENTO COUNTRY CARD                      */
/* ─────────────────────────────────────────────────────────── */
export default function CountryCard({ country }) {
  return (
    <article
      data-reveal
      className="group relative flex flex-col justify-between h-full min-h-[464px] md:h-[464px] overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_8px_25px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_45px_rgba(14,165,233,0.16)]"
    >
      {/* Top Image Showcase */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900 shrink-0">
        <img
          src={country.image}
          alt={country.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Floating Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0ea5e9] shadow-md border border-white/60">
            <Compass className="h-3 w-3 stroke-[2.5]" /> Top Destination
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-md">
            <CheckCircle2 className="h-3 w-3" /> Fast Processing
          </span>
        </div>

        {/* Overlay Title */}
        <div className="absolute bottom-3.5 left-5 right-5">
          <h3 className="font-heading text-2xl font-extrabold text-white tracking-tight drop-shadow-md group-hover:text-sky-300 transition-colors">
            {country.name}
          </h3>
        </div>
      </div>

      {/* Details Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-white">
        <div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
            {country.description}
          </p>

          {/* Visa Type Chips */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {country.visaTypes.map((type) => (
              <span
                key={type}
                className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0ea5e9] border border-sky-200/60"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTA Action Bar */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Embassy Filing Ready</span>
          <Link
            to={`/countries/${country.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0ea5e9] transition-all duration-300 group-hover:text-[#0284c7] group-hover:translate-x-1"
          >
            Explore <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────────────────── */
/* HORIZONTAL BENTO COUNTRY CARD                               */
/* ─────────────────────────────────────────────────────────── */
export function HorizontalCountryCard({ country, reverse = false }) {
  return (
    <article
      data-reveal
      className={`group relative flex flex-col ${
        reverse ? 'md:flex-row-reverse' : 'md:flex-row'
      } h-full min-h-[220px] md:h-[220px] overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_8px_25px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_45px_rgba(14,165,233,0.16)]`}
    >
      {/* Image Container (50% width on md+) */}
      <div className="relative w-full md:w-1/2 h-44 md:h-full overflow-hidden bg-slate-900 shrink-0">
        <img
          src={country.image}
          alt={country.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent md:hidden" />

        {/* Floating Top Badge */}
        <div className="absolute top-3.5 left-3.5 pointer-events-none">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0ea5e9] shadow-md border border-white/60">
            <Compass className="h-3 w-3 stroke-[2.5]" /> Popular Route
          </span>
        </div>
      </div>

      {/* Details Container (50% width on md+) */}
      <div className="flex w-full md:w-1/2 flex-col justify-between p-5 sm:p-6 bg-white">
        <div>
          <h3 className="font-heading text-xl font-extrabold text-[#0b132b] tracking-tight group-hover:text-[#0ea5e9] transition-colors mb-1.5">
            {country.name}
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed font-normal line-clamp-2 mb-3">
            {country.description}
          </p>

          {/* Visa Type Chips */}
          <div className="flex flex-wrap gap-1 mb-3">
            {country.visaTypes.slice(0, 3).map((type) => (
              <span
                key={type}
                className="inline-block rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-[#0ea5e9] border border-sky-200/60"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 inline-flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" /> High Approval Rate
          </span>
          <Link
            to={`/countries/${country.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0ea5e9] group-hover:text-[#0284c7] transition-all"
          >
            Explore <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}
