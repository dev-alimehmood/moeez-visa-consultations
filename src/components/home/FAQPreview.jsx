import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { faqs } from '../../data/faqs'

export default function FAQPreview() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="Straight answers for common visa questions"
          description="A quick overview of the most common concerns applicants ask before starting their application."
          align="center"
        />

        <div className="mt-12 space-y-4">
          {faqs.slice(0, 5).map((item, index) => (
            <div key={item.question} data-reveal className="premium-card overflow-hidden rounded-[24px]">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-200 hover:bg-white/30"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-medium text-slate-900">{item.question}</span>
                <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === index && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
