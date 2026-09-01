import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BlogCard({ blog }) {
  return (
    <article
      data-reveal
      className="group flex flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_8px_25px_rgba(15,23,42,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-[0_20px_45px_rgba(14,165,233,0.15)]"
    >
      {/* Blog Featured Image */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-900 shrink-0">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback image if network fails
            e.currentTarget.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80'
          }}
        />
        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4">
          <span className="inline-block rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0ea5e9] shadow-md border border-white/60">
            {blog.category}
          </span>
        </div>
      </div>

      {/* Blog Details Body */}
      <div className="flex flex-1 flex-col justify-between p-6 bg-white">
        <div>
          {/* Metadata Row */}
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mb-3">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#0ea5e9]" /> {blog.publishedAt}
            </span>
            {blog.readTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" /> {blog.readTime}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-heading text-xl font-bold text-[#0b132b] tracking-tight group-hover:text-[#0ea5e9] transition-colors leading-snug mb-2 line-clamp-2">
            {blog.title}
          </h3>

          {/* Excerpt */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-2 mb-4">
            {blog.excerpt}
          </p>
        </div>

        {/* Read Article Link */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <Link
            to={`/blog/${blog.slug}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0ea5e9] group-hover:text-[#0284c7] transition-all"
          >
            Read Article <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}
