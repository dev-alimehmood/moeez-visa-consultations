import { Star, CheckCircle2 } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  return (
    <article
      data-reveal
      className="group relative flex h-[250px] w-full flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-6 shadow-[0_8px_25px_rgba(15,23,42,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_45px_rgba(14,165,233,0.14)]"
    >
      {/* Top Header: Avatar + Info + Rating */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-3.5">
          {/* Avatar & Client Details */}
          <div className="flex items-center gap-3">
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="h-11 w-11 rounded-full object-cover border-2 border-sky-200 shadow-sm shrink-0"
              loading="lazy"
            />
            <div className="min-w-0">
              <h4 className="font-heading text-sm sm:text-base font-bold text-[#0b132b] group-hover:text-[#0ea5e9] transition-colors leading-snug truncate">
                {testimonial.name}
              </h4>
              <p className="text-xs text-slate-500 font-medium truncate">{testimonial.location}</p>
            </div>
          </div>

          {/* 5-Star Rating */}
          <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
        </div>

        {/* Quote Content - Fixed 3-line clamp for exact uniform text height */}
        <p className="text-xs sm:text-sm leading-relaxed text-slate-700 font-normal line-clamp-3">
          “{testimonial.quote}”
        </p>
      </div>

      {/* Bottom Footer Tags */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
        <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0ea5e9] border border-sky-200/60 truncate max-w-[220px]">
          {testimonial.service} • {testimonial.destination}
        </span>

        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 shrink-0">
          <CheckCircle2 className="h-3.5 w-3.5" /> Verified
        </span>
      </div>
    </article>
  )
}
