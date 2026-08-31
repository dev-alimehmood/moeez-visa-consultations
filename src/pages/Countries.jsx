import { useMemo, useState } from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import CountryCard from '../components/cards/CountryCard'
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

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Destinations"
        title="Explore visa-friendly destinations"
        description="Browse popular countries and compare the visa routes that best fit your profile."
      />

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search country"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 lg:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {['All', ...countryCategories].map((category) => (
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

      <div className="mt-10">
        {filteredCountries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            No countries match this search or filter.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {filteredCountries.map((country) => (
              <CountryCard key={country.id} country={country} />
            ))}
          </div>
        )}
      </div>
    </Container>
  )
}
