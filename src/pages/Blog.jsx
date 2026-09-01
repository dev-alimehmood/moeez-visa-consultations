import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import BlogCard from '../components/cards/BlogCard'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { blogCategories, blogs } from '../data/blogs'

const PAGE_SIZE = 6

export default function Blog() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [page, setPage] = useState(1)

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [search, selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE))
  const visibleBlogs = filteredBlogs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const featuredArticle = visibleBlogs[0]

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Insights & Guides"
        title="Immigration Articles & Visa Guidance"
        description="Your essential guide to study, work, and relocation planning with reliable, practical updates."
      />

      {/* Search and Category Filter Bar */}
      <div className="mt-10 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Search immigration articles..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#0ea5e9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 transition-all lg:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {['All', ...blogCategories].map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category)
                    setPage(1)
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0ea5e9] text-white shadow-md shadow-[#0ea5e9]/25 scale-105'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Blog Listing Grid */}
      {visibleBlogs.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-600 font-medium">
          No articles match your search or filter criteria.
        </div>
      ) : (
        <>
          {/* Featured Article Card */}
          {featuredArticle && page === 1 && (
            <div className="mt-12 group overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-500 hover:border-sky-300 hover:shadow-[0_20px_50px_rgba(14,165,233,0.15)]">
              <div className="grid gap-0 lg:grid-cols-12 items-stretch">
                <div className="relative lg:col-span-7 h-72 sm:h-80 lg:h-full min-h-[300px] overflow-hidden bg-slate-900">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="eager"
                    decoding="sync"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80'
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0ea5e9] shadow-md border border-white/60">
                      Featured • {featuredArticle.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-[#0ea5e9]" /> {featuredArticle.publishedAt}
                      </span>
                      {featuredArticle.readTime && (
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-slate-400" /> {featuredArticle.readTime}
                        </span>
                      )}
                    </div>

                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0b132b] tracking-tight group-hover:text-[#0ea5e9] transition-colors leading-snug mb-3">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-6">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={`/blog/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0ea5e9] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0284c7] hover:scale-105"
                    >
                      Read Full Guide <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid of Remaining Articles */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(page === 1 ? visibleBlogs.slice(1) : visibleBlogs).map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-sky-300 hover:text-[#0ea5e9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm font-semibold text-slate-600 px-2">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            disabled={page === totalPages}
            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-sky-300 hover:text-[#0ea5e9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </Container>
  )
}
