import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'

export default function Terms() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Terms & conditions"
        title="Website usage, support, and advisory scope"
        description="This is an illustrative frontend sample and not a legal agreement for a real consultancy service."
      />

      <div className="mt-10 space-y-6 rounded-3xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">
        <p>All content on this site is presented for demonstration and educational purposes only and should not be interpreted as legal, immigration, or financial advice.</p>
        <p>We provide informational guidance designed to showcase a realistic visa agency workflow, not a formal client-service agreement.</p>
        <p>Any consultation request submitted through this frontend is simulated and does not create a real application, legal obligation, or official government filing.</p>
      </div>
    </Container>
  )
}
