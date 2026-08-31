import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CountryCard({ country }) {
  return (
    <article data-reveal className="premium-card hover-float group overflow-hidden rounded-[28px]">
      <div className="overflow-hidden border-b border-[#c6a87c]/20">
        <img src={country.image} alt={country.name} className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="p-8">
        <h3 className="display-heading text-2xl font-bold text-[#0b132b]">{country.name}</h3>
        <p className="mt-2 text-sm text-[#3a4b66] font-medium">{country.visaTypes.slice(0, 3).join(' • ')}</p>
        <div className="mt-6 flex items-center justify-between gap-3 pt-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b6f3c]">Popular routes</span>
          <Link to={`/countries/${country.id}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c6a87c]/30 bg-white/90 text-[#c6a87c] transition-all duration-300 group-hover:bg-[#c6a87c] group-hover:text-white group-hover:scale-110 shadow-sm">
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
