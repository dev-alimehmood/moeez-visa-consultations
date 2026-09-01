import { Search, ClipboardCheck, FileText, Send, Plane, ShieldCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Initial Consultation',
    text: 'We understand your goals, timeline, and visa route preferences in detail.',
    type: 'valley', // Wave Valley (Y = 150px)
  },
  {
    number: '02',
    icon: ClipboardCheck,
    title: 'Profile Assessment',
    text: 'We evaluate your academic, work, and financial profile for high approval odds.',
    type: 'peak', // Wave Peak (Y = 30px)
  },
  {
    number: '03',
    icon: FileText,
    title: 'Document Preparation',
    text: 'We assemble, check, and refine all mandatory and supporting file documents.',
    type: 'valley',
  },
  {
    number: '04',
    icon: Send,
    title: 'Application Filing',
    text: 'We guide official submission, portal verification, and fee processing.',
    type: 'peak',
  },
  {
    number: '05',
    icon: Plane,
    title: 'Progress Tracking',
    text: 'We monitor updates and manage timely responses to embassy queries.',
    type: 'valley',
  },
  {
    number: '06',
    icon: ShieldCheck,
    title: 'Visa Decision',
    text: 'Follow-up support for interview prep, post-approval, and relocation.',
    type: 'peak',
  },
]

export default function Process() {
  return (
    <section className="relative bg-[#fafbfe] py-20 lg:py-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[#0ea5e9]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-20 text-center">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#ffbf00] bg-[#fffdf0] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0f172a] shadow-[0_2px_10px_rgba(255,191,0,0.25)]">
            <span className="h-2 w-2 rounded-full bg-[#ffbf00] shadow-[0_0_8px_#ffbf00] animate-pulse" />
            Our Process
          </div>
          <h2 className="font-heading mx-auto max-w-4xl text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0b132b]">
            A Structured Path From <span className="font-serif-accent italic font-medium text-[#0ea5e9]">First Call</span> to Final Decision
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal">
            Step-by-step transparency designed to make your visa journey clear, confident, and stress-free.
          </p>
        </div>

        {/* ══ DESKTOP 6-STEP SINE-WAVE TIMELINE (PERFECT ON-LINE ICON ALIGNMENT) ══ */}
        <div className="hidden lg:block relative w-full h-[520px]">
          {/* Continuous Rhythmic 6-Point Bezier SVG Wave Line */}
          <svg
            className="absolute top-[180px] left-0 w-full h-[180px] pointer-events-none overflow-visible"
            viewBox="0 0 1200 180"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="wave6Gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>

            {/* Backdrop Soft Glow Wave */}
            <path
              d="M 20 90 C 60 165, 140 165, 200 90 C 260 15, 340 15, 400 90 C 460 165, 540 165, 600 90 C 660 15, 740 15, 800 90 C 860 165, 940 165, 1000 90 C 1060 15, 1140 15, 1180 90"
              stroke="#0ea5e9"
              strokeWidth="10"
              strokeOpacity="0.15"
              fill="none"
            />

            {/* Primary Sharp Line */}
            <path
              d="M 20 90 C 60 165, 140 165, 200 90 C 260 15, 340 15, 400 90 C 460 165, 540 165, 600 90 C 660 15, 740 15, 800 90 C 860 165, 940 165, 1000 90 C 1060 15, 1140 15, 1180 90"
              stroke="url(#wave6Gradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          {/* 6 Step Columns */}
          <div className="grid grid-cols-6 gap-2 w-full h-full relative z-10">
            {steps.map((step) => {
              const Icon = step.icon
              const isValley = step.type === 'valley'

              return (
                <div key={step.number} data-reveal className="relative h-full w-full group">
                  {/* ICON NODE POSITIONED EXACTLY ON THE WAVE LINE */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 z-20 transition-all duration-300 ${
                      isValley ? 'top-[315px]' : 'top-[165px]'
                    }`}
                  >
                    <div className="relative flex h-14 w-14 xl:h-16 xl:w-16 items-center justify-center rounded-2xl bg-white border border-sky-200 shadow-[0_10px_25px_rgba(14,165,233,0.22)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_15px_35px_rgba(14,165,233,0.4)] group-hover:border-[#0ea5e9]">
                      <div className="flex h-10 w-10 xl:h-12 xl:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-sky-100 text-[#0ea5e9] transition-all group-hover:bg-[#0ea5e9] group-hover:text-white">
                        <Icon className="h-5 w-5 xl:h-6 xl:w-6 stroke-[2.2]" />
                      </div>
                      {/* Pulse Ring */}
                      <div className="absolute inset-0 rounded-2xl ring-2 ring-[#0ea5e9]/0 transition-all group-hover:ring-[#0ea5e9]/30 group-hover:scale-125 pointer-events-none" />
                    </div>
                  </div>

                  {/* TEXT CONTENT BLOCK POSITIONED ABOVE OR BELOW ICON */}
                  <div
                    className={`absolute left-0 right-0 px-2 text-center flex flex-col items-center ${
                      isValley
                        ? 'bottom-[235px] justify-end' // For Valleys (1, 3, 5): Text sits ABOVE the icon
                        : 'top-[255px] justify-start'  // For Peaks (2, 4, 6): Text sits BELOW the icon
                    }`}
                  >
                    {/* Watermark Number behind text */}
                    <div className="relative w-full">
                      <span className="text-5xl xl:text-6xl font-black text-slate-200/60 block pointer-events-none select-none tracking-tighter leading-none mb-1.5">
                        {step.number}
                      </span>
                      <h3 className="font-heading text-base xl:text-lg font-bold text-[#0b132b] tracking-tight group-hover:text-[#0ea5e9] transition-colors leading-snug mb-1">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal max-w-[200px]">
                      {step.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ══ TABLET & MOBILE RESPONSIVE S-CURVE VERTICAL FLOW ══ */}
        <div className="lg:hidden relative pl-6 space-y-10 border-l-2 border-sky-300/60 ml-4 my-4">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.number} data-reveal className="relative pl-6 sm:pl-8 group">
                {/* Node icon anchored directly on the left vertical line */}
                <div className="absolute -left-[27px] top-0 flex h-13 w-13 items-center justify-center rounded-xl bg-white border border-sky-300/90 text-[#0ea5e9] shadow-md transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5 stroke-[2.2]" />
                </div>
                <div className="relative">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-heading text-lg font-bold text-[#0b132b]">
                      {step.title}
                    </h3>
                    <span className="text-2xl font-black text-slate-300/80 pointer-events-none select-none">
                      {step.number}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {step.text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
