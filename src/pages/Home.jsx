import Hero from '../components/home/Hero'
import ServicesPreview from '../components/home/ServicesPreview'
import CountriesPreview from '../components/home/CountriesPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Process from '../components/home/Process'
import Testimonials from '../components/home/Testimonials'
import FAQPreview from '../components/home/FAQPreview'
import DeveloperTeam from '../components/common/DeveloperTeam'
import CTASection from '../components/home/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <CountriesPreview />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <FAQPreview />
      <CTASection />
    </>
  )
}
