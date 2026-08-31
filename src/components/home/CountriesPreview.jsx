import SectionHeading from '../common/SectionHeading'
import CountryCard from '../cards/CountryCard'
import { countries } from '../../data/countries'

export default function CountriesPreview() {
  return (
    <section className="premium-section bg-[linear-gradient(180deg,rgba(248,250,252,0.9),rgba(255,255,255,0.9))] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Popular destinations"
          title="Explore popular destinations for study, work, and settlement"
          description="Choose a country that matches your goals, budget, and long-term migration plans."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {countries.slice(0, 8).map((country) => (
            <CountryCard key={country.id} country={country} />
          ))}
        </div>
      </div>
    </section>
  )
}
