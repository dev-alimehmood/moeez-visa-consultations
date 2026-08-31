import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { faqCategories, faqs } from '../data/faqs'

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [openIndex, setOpenIndex] = useState(0)

  const filteredFaqs = useMemo(() => {
    return faqs.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
      const matchesSearch = item.question.toLowerCase().includes(search.toLowerCase()) || item.answer.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, search])

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="FAQs"
        title="Common questions about immigration and visa services"
        description="Search our most common questions or filter by visa category to find a quick answer."
      />

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search FAQs"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 lg:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {['All', ...faqCategories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${selectedCategory === category ? 'bg-[#0f172a] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            No FAQs match this search or filter.
          </div>
        ) : (
          filteredFaqs.map((item, index) => (
            <div key={item.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{item.category}</p>
                  <p className="mt-2 font-medium text-slate-900">{item.question}</p>
                </div>
                <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === index && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{item.answer}</p>}
            </div>
          ))
        )}
      </div>
    </Container>
  )
}
