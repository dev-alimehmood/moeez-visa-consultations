import { BarChart3, BriefcaseBusiness, Globe2, ShieldCheck, Target, Users } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import DeveloperTeam from '../components/common/DeveloperTeam'

const values = [
  { icon: Target, title: 'Mission', text: 'To make migration planning clearer, more humane, and more focused on long-term goals.' },
  { icon: Globe2, title: 'Vision', text: 'To become a trusted partner for ambitious individuals and families navigating global opportunities.' },
  { icon: ShieldCheck, title: 'Why clients trust us', text: 'We combine practical expertise, transparent communication, and careful case management.' },
  { icon: BriefcaseBusiness, title: 'Our approach', text: 'Every case gets thoughtful review, realistic planning, and a streamlined process from start to finish.' },
]

const team = [
  { name: 'Ayesha Khan', role: 'Senior Immigration Consultant', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80' },
  { name: 'James Carter', role: 'Study Visa Advisor', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80' },
  { name: 'Sarah Ali', role: 'Client Success Manager', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80' },
]

const stats = [
  { value: '500+', label: 'Clients Assisted' },
  { value: '20+', label: 'Countries' },
  { value: '95%', label: 'Client Satisfaction' },
  { value: '5+', label: 'Years Experience' },
]

export default function About() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb />
      <SectionHeading
        eyebrow="About us"
        title="We help people move forward with confidence and clarity"
        description="Moeez Visa Consultants provides modern, reliable immigration guidance for students, professionals, families, and travellers."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-lg leading-8 text-slate-600">
            We support clients who want professional guidance for study destinations, work permits, family migration, and long-term relocation planning. Our aim is to simplify a complex process by making the information practical, realistic, and easy to navigate.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Each case is approached with careful review, strong documentation standards, and a focus on individual goals.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="Consultants discussing visa options" className="h-full w-full object-cover" />
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef4ff] text-[#0f172a]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="Our team"
          title="Dedicated advisors who keep the process human and organized"
          description="We believe clear communication and personal attention make the biggest difference during major life decisions."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img src={member.image} alt={member.name} className="h-72 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Developer Team Section */}
      <div className="mt-20">
        <DeveloperTeam />
      </div>

      <div className="mt-20 rounded-4xl bg-[#0f172a] p-8 text-white md:p-12">
        <div className="flex items-center gap-3 text-[#ffbf00]">
          <BarChart3 className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-[0.22em]">Agency Statistics</span>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="rounded-2xl border border-slate-700 bg-slate-900/60 p-5 text-center">
              <p className="text-3xl font-bold text-white">{value}</p>
              <p className="mt-2 text-sm text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  )
}
