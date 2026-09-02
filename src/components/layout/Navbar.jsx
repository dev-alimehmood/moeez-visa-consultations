import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import Button from '../common/Button'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Countries', to: '/countries' },
  { label: 'Eligibility', to: '/eligibility' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const headerClass = isHomePage
    ? 'relative z-50 w-full bg-white border-b border-slate-200/80 py-3 sm:py-4 transition-all duration-300'
    : `sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'pt-2 bg-white border-b border-slate-200 shadow-md py-2.5'
          : 'pt-4 bg-white border-b border-slate-200/60 py-3'
      }`

  return (
    <header className={headerClass}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300`}>
          <Link to="/" className="flex items-center gap-3 hover-lift" aria-label="Moeez Visa Consultants home">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ffbf00] to-[#e6ab00] text-base font-black text-[#0b132b] shadow-md ring-2 ring-[#ffbf00]/40">M</div>
            <div>
              <div className="font-heading text-xl font-bold tracking-tight text-[#0f172a]">Moeez</div>
              <div className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#ffbf00]">Visa Consultants</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-sm font-semibold transition-all duration-200 ${isActive ? 'text-[#0ea5e9]' : 'text-slate-700 hover:text-[#0ea5e9]'}`
                }
              >
                {({ isActive }) => (
                  <span className="relative pb-1">
                    {item.label}
                    <span className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#0ea5e9] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="gold" size="sm" onClick={() => window.location.assign('/consultation')}>
              Book Consultation
            </Button>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/80 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button
              variant="primary"
              className="justify-center"
              onClick={() => {
                setMobileOpen(false)
                window.location.assign('/consultation')
              }}
            >
              Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
