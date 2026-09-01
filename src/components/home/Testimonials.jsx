import SectionHeading from '../common/SectionHeading'
import TestimonialCard from '../cards/TestimonialCard'
import { testimonials } from '../../data/testimonials'

// Duplicate dataset for a 100% seamless infinite loop
const doubleTestimonials = [...testimonials, ...testimonials]

export default function Testimonials() {
  return (
    <section className="relative bg-[linear-gradient(180deg,#ffffff_0%,#fafbfe_100%)] py-20 lg:py-28 overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-sky-200/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Client Stories"
          title="Real Stories From Applicants Who Trusted Our Guidance"
          description="Read authentic experiences from students, professionals, and families who achieved their global relocation goals."
          align="center"
        />

        {/* ══ CONTINUOUS INFINITE MARQUEE STRIP (PAUSES 100% ON HOVER, EQUAL SIZED CARDS) ══ */}
        <div className="mt-14 relative w-full overflow-hidden marquee-container">
          {/* Gradient Vignette Mask on Left & Right Edge */}
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#ffffff] to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#fafbfe] to-transparent z-20 pointer-events-none" />

          {/* Marquee Track: Seamless Infinite Horizontal Motion */}
          <div className="flex gap-6 w-max animate-marquee py-3">
            {doubleTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="w-[300px] sm:w-[360px] h-[250px] shrink-0"
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
