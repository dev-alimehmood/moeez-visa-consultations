import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BlogCard({ blog }) {
  return (
    <article data-reveal className="premium-card hover-float overflow-hidden rounded-[28px]">
      <img src={blog.image} alt={blog.title} className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105" />
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
          <span>{blog.category}</span>
          <span>{blog.publishedAt}</span>
        </div>
        <h3 className="text-xl font-semibold text-slate-900">{blog.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{blog.excerpt}</p>
        <Link to={`/blog/${blog.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] transition-all duration-200 hover:text-[#1d4ed8]">
          Read article <ArrowRight className="h-4 w-4 transition-transform duration-200 hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}
