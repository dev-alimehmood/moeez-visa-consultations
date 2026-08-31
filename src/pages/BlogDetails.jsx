import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import { blogs } from '../data/blogs'

export default function BlogDetails() {
  const { slug } = useParams()
  const blog = useMemo(() => blogs.find((item) => item.slug === slug), [slug])

  if (!blog) {
    return (
      <Container className="py-16 text-center">
        <p className="text-lg font-semibold text-slate-900">Article not found.</p>
        <Link to="/blog" className="mt-4 inline-block text-sm font-medium text-[#0f172a] underline">Back to blog</Link>
      </Container>
    )
  }

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <article className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm">
          <img src={blog.image} alt={blog.title} className="h-72 w-full object-cover md:h-105" />
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            <span>{blog.category}</span>
            <span>{blog.publishedAt}</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{blog.title}</h1>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
            {blog.content.split('\n\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-4xl bg-[#0f172a] p-8 text-white">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Need guidance?</p>
              <h3 className="mt-2 text-3xl font-bold">Book a consultation for a clear next step.</h3>
            </div>
            <Link to="/consultation">
              <Button variant="secondary">Book a Consultation</Button>
            </Link>
          </div>
        </div>
      </article>
    </Container>
  )
}
