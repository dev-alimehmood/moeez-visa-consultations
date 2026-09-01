import { Clock3, Mail, MapPin, MessageSquareText, Phone, Send } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import ContactForm from '../components/forms/ContactForm'

export default function Contact() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="Contact us"
        title="Speak with our team about your next visa move"
        description="We are here to help with study, work, visit, and family immigration guidance."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-5 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#0f172a]" />
                <span>18 Harbour Avenue, Suite 401, Dubai, UAE</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#0f172a]" />
                <span>+92 (306) 2666010</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#0f172a]" />
                <span>hello@moeezvisaconsultants.com</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-5 w-5 text-[#0f172a]" />
                <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
              </div>
            </div>

            <a href="https://wa.me/923062666010" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1db954]">
              <MessageSquareText className="h-4 w-4" /> WhatsApp us
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="h-64 w-full bg-[linear-gradient(135deg,#dbeafe,#eef2ff)] p-6 flex items-center justify-center">
              <div className="rounded-2xl border border-white/60 bg-white/60 px-6 py-4 text-center shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Map placeholder</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Dubai, UAE</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-3 text-slate-900">
            <Send className="h-5 w-5 text-[#d4af37]" />
            <h2 className="text-2xl font-semibold">Send us a message</h2>
          </div>
          <ContactForm />
        </div>
      </div>
    </Container>
  )
}
