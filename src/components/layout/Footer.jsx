import { Globe, Mail, MapPin, MessageSquare, Phone, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#1c2541] bg-[linear-gradient(180deg,#0b132b_0%,#050914_100%)] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#c6a87c] to-[#a68656] font-bold text-[#0b132b] shadow-[0_12px_24px_rgba(198,168,124,0.35)]">M</div>
              <div>
                <div className="display-heading text-2xl font-bold tracking-tight text-white">Moeez</div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c6a87c]">Visa Consultants</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
              Professional guidance for study, work, family, and investment migration goals with a personalized and transparent process.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Globe, MessageSquare, MapPin].map((Icon, index) => (
                <a key={index} href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4af37] hover:text-[#d4af37]" aria-label="Social media link">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Company</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/countries" className="hover:text-white">Countries</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {['Study Visa', 'Work Visa', 'Visit Visa', 'Business Visa', 'Family Visa'].map((item) => (
                <li key={item}><Link to="/services" className="hover:text-white">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Resources</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
              <li><Link to="/eligibility" className="hover:text-white">Eligibility Checker</Link></li>
            </ul>
          </div>
        </div>

        <div className="  pt-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#d4af37]" /> +1 (555) 029-4821</div>
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#d4af37]" /> hello@moeezvisaconsultants.com</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#d4af37]" /> 18 Harbour Avenue, Suite 401, Dubai, UAE</div>
            </div>
            <div className="flex flex-wrap items-center justify-start gap-5 text-sm text-slate-300 lg:justify-end">
              {/* <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms & Conditions</Link> */}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Moeez Visa Consultants. All rights reserved.</p>
          <div className="inline-flex items-center gap-2 text-slate-400">
            <ChevronRight className="h-4 w-4 text-[#d4af37]" />
            <span>Professional immigration guidance</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
