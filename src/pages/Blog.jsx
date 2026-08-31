import { useMemo, useState } from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import BlogCard from '../components/cards/BlogCard'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { blogCategories, blogs } from '../data/blogs'

const PAGE_SIZE = 3

export default function Blog() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [page, setPage] = useState(1)

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase()) || blog.excerpt.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [search, selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE))
  const visibleBlogs = filteredBlogs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Insights"
        title="Immigration articles, guides, and practical advice"
        description="Your weekly guide to study, work, and relocation planning with current, practical information."
      />

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search articles"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 lg:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {['All', ...blogCategories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category)
                  setPage(1)
                }}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${selectedCategory === category ? 'bg-[#0f172a] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {visibleBlogs.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No articles match this search or category.
        </div>
      ) : (
        <>
          <div className="mt-12 overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm">
            <img src={visibleBlogs[0].image} alt={visibleBlogs[0].title} className="h-72 w-full object-cover md:h-80" />
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                <span>{visibleBlogs[0].category}</span>
                <span>{visibleBlogs[0].publishedAt}</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900 md:text-3xl">{visibleBlogs[0].title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{visibleBlogs[0].excerpt}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleBlogs.slice(1).map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </>
      )}

      <div className="mt-12 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          disabled={page === 1}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-sm text-slate-600">Page {page} of {totalPages}</span>
        <button
          type="button"
          onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          disabled={page === totalPages}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </Container>
  )
}
