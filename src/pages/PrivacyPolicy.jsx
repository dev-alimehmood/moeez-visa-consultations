import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'

export default function PrivacyPolicy() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Privacy policy"
        title="How we handle information and client communication"
        description="This is a demo website, and the content below is illustrative only."
      />

      <div className="mt-10 space-y-6 rounded-3xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">
        <p>We collect contact details only to respond to enquiries and support visa consultation requests in a professional manner.</p>
        <p>Information may be used to prepare consultation summaries, respond to queries, and maintain communication throughout the advisory process.</p>
        <p>We do not sell user data or share personal information with third-party services for marketing purposes without consent.</p>
        <p>For frontend demonstration purposes, no real data is stored or transmitted to a live backend system.</p>
      </div>
    </Container>
  )
}
