import { Star } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  return (
    <div data-reveal className="premium-card hover-float rounded-[28px] p-8">
      <div className="mb-4 flex items-center gap-1 text-[#c6a87c]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="text-base leading-7 text-[#3a4b66]">“{testimonial.quote}”</p>
      <div className="mt-6 border-t border-[#c6a87c]/20 pt-4">
        <h4 className="display-heading text-xl font-bold text-[#0b132b]">{testimonial.name}</h4>
        <p className="text-sm text-[#3a4b66]">{testimonial.location}</p>
        <span className="mt-3 inline-block rounded-full bg-[#fffaf0] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b6f3c] ring-1 ring-[#c6a87c]/30 shadow-sm">
          {testimonial.service}
        </span>
      </div>
    </div>
  )
}
