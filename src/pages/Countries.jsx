import { useMemo, useState } from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import CountryCard, { HorizontalCountryCard } from '../components/cards/CountryCard'
import { countries, countryCategories } from '../data/countries'

export default function Countries() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = country.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || country.visaTypes.includes(selectedCategory)
      return matchesSearch && matchesCategory
    })
  }, [search, selectedCategory])

  // Split filtered list into Bento chunks of 6 items for asymmetric Bento Grid layout
  const bentoGroups = useMemo(() => {
    const groups = []
    for (let i = 0; i < filteredCountries.length; i += 6) {
      groups.push(filteredCountries.slice(i, i + 6))
    }
    return groups
  }, [filteredCountries])

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Destinations"
        title="Explore Visa-Friendly Global Destinations"
        description="Browse popular countries and compare the visa routes that best fit your profile and immigration goals."
      />

      {/* Search and Category Filters */}
      <div className="mt-10 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search destination country..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#0ea5e9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 transition-all lg:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {['All', ...countryCategories].map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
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

      {/* Countries Bento Grid Showcase */}
      <div className="mt-12">
        {filteredCountries.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-600 font-medium">
            No destination matches your current search or filter criteria.
          </div>
        ) : (
          <div className="space-y-12">
            {bentoGroups.map((group, groupIdx) => {
              const c1 = group[0]
              const c2 = group[1]
              const c3 = group[2]
              const c4 = group[3]
              const c5 = group[4]
              const c6 = group[5]

              return (
                <div key={groupIdx} className="space-y-8">
                  {/* Tier 1 (Top 3 countries in Bento Group) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Block: 2 Horizontal Cards */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                      {c1 && <HorizontalCountryCard country={c1} reverse={false} />}
                      {c2 && <HorizontalCountryCard country={c2} reverse={true} />}
                    </div>

                    {/* Right Block: 1 Tall Vertical Card */}
                    <div className="lg:col-span-5 h-full">
                      {c3 ? (
                        <CountryCard country={c3} />
                      ) : (
                        c1 && !c2 && <div aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  {/* Tier 2 (Bottom 3 countries in Bento Group, if present) */}
                  {(c4 || c5 || c6) && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                      {/* Left Block: 1 Tall Vertical Card */}
                      <div className="lg:col-span-5 h-full">
                        {c4 && <CountryCard country={c4} />}
                      </div>

                      {/* Right Block: 2 Horizontal Cards */}
                      <div className="lg:col-span-7 flex flex-col gap-6">
                        {c5 && <HorizontalCountryCard country={c5} reverse={false} />}
                        {c6 && <HorizontalCountryCard country={c6} reverse={true} />}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </Container>
  )
}
