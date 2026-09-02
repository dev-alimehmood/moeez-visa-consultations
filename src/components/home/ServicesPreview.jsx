import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ShieldCheck, GraduationCap, BriefcaseBusiness, Plane, Handshake, Users, MapPinned } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'

/* ─── Mobile detection hook ─── */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  )
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

/* ─── BRAND SERVICES DATA ─── */
const BRAND_SERVICES = [
  {
    id: 'study-visa',
    title: 'Study Visa',
    category: 'Education Pathway',
    icon: GraduationCap,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    tagline: 'End-to-end support from university shortlisting and SOP crafting to embassy filing and interview prep.',
    cta: 'Explore Study Visas',
  },
  {
    id: 'work-visa',
    title: 'Work Visa & Skilled Permit',
    category: 'Career Relocation',
    icon: BriefcaseBusiness,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Skilled worker pathways, employer documentation support, and points-based work permits.',
    cta: 'Explore Work Visas',
  },
  {
    id: 'visit-visa',
    title: 'Visit & Tourist Visa',
    category: 'Global Travel',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Seamless travel itineraries, invitation support, and financial proof auditing for high success rates.',
    cta: 'Plan Your Visit',
  },
  {
    id: 'business-visa',
    title: 'Business & Investor Visa',
    category: 'Enterprise & Trade',
    icon: Handshake,
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Assistance for corporate delegations, business expansion meetings, and investor residency options.',
    cta: 'Request Business Support',
  },
  {
    id: 'family-visa',
    title: 'Family Reunification',
    category: 'Spouse & Dependents',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Reunite with spouses, children, and parents through transparent sponsorship file preparation.',
    cta: 'Start Family Application',
  },
  {
    id: 'immigration-pr',
    title: 'Permanent Residency',
    category: 'Long-Term Relocation',
    icon: MapPinned,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Points calculation, Express Entry & PNP guidance, and long-term settlement planning.',
    cta: 'Check PR Eligibility',
  },
]

const N = BRAND_SERVICES.length
const OFFSET = 0.5
const D = 2.0 / (N + 2)

export default function ServicesPreview() {
  const ref = useRef(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    BRAND_SERVICES.forEach((service) => {
      if (!document.querySelector(`link[href="${service.image}"]`)) {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'image'
        link.href = service.image
        document.head.appendChild(link)
      }
    })
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  /* desktop left panel */
  const leftWidth = useTransform(scrollYProgress, [0, D], ['50vw', '0vw'])
  const leftOpacity = useTransform(scrollYProgress, [0, D], [1, 0])
  const leftDisplay = useTransform(scrollYProgress, (p) => (p >= D ? 'none' : 'flex'))

  /* right panel (appears after last image) */
  const start_last = (N - 1) * OFFSET * D
  const localP_last = useTransform(scrollYProgress, (p) => (p - start_last) / D)

  const rightPanelLeft = useTransform(localP_last, (v) => {
    if (v <= 0.5) return '100%'
    const p = (v - 0.5) / 0.5
    return `${100 - p * 50}%`
  })

  const rightPanelWidth = useTransform(localP_last, (v) => {
    if (v <= 0.5) return '0%'
    const p = (v - 0.5) / 0.5
    return `${p * 50}%`
  })

  const rightPanelDisplay = useTransform(localP_last, (v) => (v <= 0.05 ? 'none' : 'flex'))

  /* ══ MOBILE RENDER ══ */
  if (isMobile) {
    return (
      <section id="services" className="relative w-full bg-black text-white">
        {/* Mobile Intro Sticky */}
        <div
          className="sticky top-0 h-screen w-full bg-white flex flex-col items-center justify-center px-6 text-center"
          style={{ zIndex: 10 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0ea5e9] shadow-sm">
            <ShieldCheck className="h-4 w-4 text-[#0ea5e9]" />
            Moeez Visa Consultants
          </div>
          <h2 className="font-heading font-semibold text-black leading-snug tracking-tight max-w-md" style={{ fontSize: 'clamp(1.75rem, 6vw, 2.75rem)' }}>
            Where global goals become{' '}
            <span className="italic inline-block bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] bg-clip-text text-transparent font-serif-accent pr-1">
              visa
            </span>{' '}
            realities.
          </h2>
        </div>

        {/* Mobile Service Cards */}
        {BRAND_SERVICES.map((service, index) => {
          return (
            <div
              key={index}
              className="sticky top-0 h-screen w-full flex flex-col bg-black overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.8)]"
              style={{ zIndex: 20 + index }}
            >
              <div className="w-full h-[55vh] relative overflow-hidden shrink-0 bg-black border-t border-white/10">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <div className="w-full flex-1 bg-black flex flex-col items-center justify-center px-4 py-8 text-center">
                <h3
                  className="text-neutral-200 font-black leading-snug tracking-tight mb-3"
                  style={{ fontSize: 'clamp(2rem, 8vw, 2.5rem)' }}
                >
                  {service.title}
                </h3>
                <p className="font-body text-neutral-400 max-w-md mb-6 text-sm leading-relaxed">
                  {service.tagline}
                </p>
                <Link to={`/services#${service.id}`}>
                  <Button size="md">
                    {service.cta} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          )
        })}
      </section>
    )
  }

  /* ══ DESKTOP RENDER ══ */
  return (
    <section id="services" ref={ref} className="relative bg-black" style={{ height: `${(N + 2) * 140}vh` }}>
      {/* Native DOM Image Preloader */}
      <div className="absolute opacity-0 pointer-events-none w-0 h-0 overflow-hidden" aria-hidden="true">
        {BRAND_SERVICES.map((s, i) => (
          <img key={`preload-${i}`} src={s.image} alt="" />
        ))}
      </div>

      <div className={`sticky top-0 h-screen flex bg-black ${!isMobile ? 'overflow-hidden' : ''}`}>
        {/* LEFT PANEL — desktop only matching reference layout with gold accent */}
        {!isMobile && (
          <motion.div
            style={{
              width: leftWidth,
              opacity: leftOpacity,
              display: leftDisplay,
            }}
            className="shrink-0 bg-white relative flex flex-col items-center justify-center overflow-hidden z-30"
          >
            {/* Corner Badges matching reference */}
            <div className="absolute top-8 left-8 text-xs font-bold uppercase tracking-widest text-[#ffbf00]">Study Visas</div>
            <div className="absolute top-8 right-8 text-xs font-bold uppercase tracking-widest text-[#ffbf00]">Work Permits</div>
            <div className="absolute bottom-8 left-8 text-xs font-bold uppercase tracking-widest text-[#ffbf00]">Visit Pathways</div>
            <div className="absolute bottom-8 right-8 text-xs font-bold uppercase tracking-widest text-[#ffbf00]">Immigration / PR</div>

            {/* Center Content */}
            <div className="w-[50vw] shrink-0 flex flex-col items-center text-center px-8">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#ffbf00] bg-[#fffdf0] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0f172a] shadow-[0_2px_10px_rgba(255,191,0,0.25)]">
                <ShieldCheck className="h-4 w-4 text-[#ffbf00]" />
                Moeez Visa Consultants
              </div>
              <h3
                className="font-heading font-semibold text-black leading-snug tracking-tight max-w-xl mx-auto"
                style={{ fontSize: 'clamp(1.75rem, 2.6vw, 2.75rem)' }}
              >
                Where global goals become{' '}
                <span
                  className="italic inline-block bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] bg-clip-text text-transparent font-serif-accent"
                  style={{ paddingRight: '0.15em', overflow: 'visible' }}
                >
                  visa
                </span>{' '}
                realities.
              </h3>
            </div>
          </motion.div>
        )}

        {/* RIGHT STAGE */}
        <div className={`flex-1 relative bg-black ${!isMobile ? 'overflow-hidden' : ''}`}>
          {/* CARDS */}
          {BRAND_SERVICES.map((service, i) => (
            <CardTrack
              key={i}
              index={i}
              service={service}
              scrollYProgress={scrollYProgress}
              isMobile={isMobile}
            />
          ))}

          {/* RIGHT PANEL */}
          {!isMobile && (
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                height: '100%',
                left: rightPanelLeft,
                width: rightPanelWidth,
                display: rightPanelDisplay,
              }}
              className="bg-black border-l border-white/10 z-40 flex flex-col items-center justify-center overflow-hidden p-8 text-center"
            >
              <div className="max-w-md text-center">
                <span className="text-xs uppercase tracking-widest text-[#0ea5e9] font-semibold">Ready to move forward?</span>
                <h3 className="text-3xl font-extrabold text-white mt-2 mb-4">Book Your Case Assessment</h3>
                <p className="text-sm text-neutral-400 mb-8 leading-relaxed">Connect with senior immigration advisors to evaluate your eligibility and timeline.</p>
                <Link to="/consultation">
                  <Button size="lg" className="w-full justify-center">
                    Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────── */
/* CARD TRACK                                              */
/* ─────────────────────────────────────────────────────── */

function CardTrack({ index, service, scrollYProgress }) {
  // Overlap logic
  const start = index * OFFSET * D

  // Continuous local progress
  const localP = useTransform(scrollYProgress, (p) => (p - start) / D)

  /* ── Desktop position/size transforms (Exact reference math) ── */
  const left = useTransform(localP, (v) => {
    if (v < 0) return index === 0 ? '50%' : '100%'
    if (v <= 0.5) {
      if (index === 0) return '50%'
      const p = v / 0.5
      return `${100 - p * 50}%`
    }
    const p = (v - 0.5) / 0.5
    return `${50 - p * 50}%`
  })

  const top = useTransform(localP, (v) => {
    if (v < 0) return index === 0 ? '10vh' : '45vh'
    if (v <= 0.5) {
      if (index === 0) return '10vh'
      const p = v / 0.5
      return `${45 - p * 35}vh`
    }
    if (v <= 1.0) {
      const p = (v - 0.5) / 0.5
      return `${10 - p * 10}vh`
    }
    return '0px'
  })

  const width = useTransform(localP, (v) => {
    if (v < 0) return index === 0 ? '50%' : '0%'
    if (v <= 0.5) {
      if (index === 0) return '50%'
      const p = v / 0.5
      return `${p * 50}%`
    }
    return '50%'
  })

  /* Height set for rich imagery & crisp text visibility */
  const height = useTransform(localP, (v) => {
    if (v < 0) return index === 0 ? '58vh' : '42vh'
    if (v <= 0.5) {
      if (index === 0) return '58vh'
      const p = v / 0.5
      return `${42 + p * 16}vh`
    }
    return '58vh'
  })

  const opacity = useTransform(localP, (v) => {
    if (index === 0) return 1
    if (v < 0) return 0
    return 1
  })

  const zIndex = useTransform(localP, () => {
    return 10 + index
  })

  /* Text opacity matching reference design */
  const textOpacity = useTransform(localP, (v) => {
    if (index === 0) {
      if (v < 0) return 1
      return 1
    }
    if (v < 0.5) return 0
    if (v >= 0.8) return 1
    return (v - 0.5) / 0.3
  })

  /* ══ DESKTOP CARD ══ */
  return (
    <>
      {/* Full screen border on the right */}
      <motion.div
        style={{ left, width, zIndex, opacity }}
        className="absolute top-0 h-screen pointer-events-none"
      >
        <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-white/20" />
      </motion.div>

      <motion.div
        style={{ left, top, width, height, zIndex, opacity }}
        className="absolute"
      >
        <div className="w-full h-full relative bg-neutral-900 overflow-hidden shadow-2xl">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
          />
        </div>
        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute top-full mt-3.5 left-0 w-full flex flex-col items-center px-4"
        >
          {/* Title */}
          <h3 className="text-neutral-200 mb-3 font-black text-3xl xl:text-4xl tracking-tight text-center w-full">
            {service.title}
          </h3>

          {/* Tagline */}
          <p className="font-body text-neutral-400 text-center max-w-2xl px-4 text-sm xl:text-base leading-relaxed mb-4">
            {service.tagline}
          </p>

          <Link to={`/services#${service.id}`}>
            <Button size="sm" className="shadow-lg px-6 py-2.5 font-bold">
              {service.cta} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </>
  )
}
