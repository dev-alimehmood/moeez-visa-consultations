import { Code2, Sparkles, ExternalLink, Globe } from 'lucide-react'

// Simple SVG helper for GitHub & LinkedIn icons
function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export const developers = [
  {
    id: 'dev-1',
    name: 'Lead Developer 1',
    role: 'Senior Full-Stack Engineer & Architect',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    bio: 'Specializing in React, Node.js, and high-performance Web application architectures.',
    tags: ['React', 'Node.js', 'TailwindCSS', 'Full-Stack'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'dev-2',
    name: 'Lead Developer 2',
    role: 'Senior UI/UX & Frontend Specialist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    bio: 'Crafting responsive user interfaces, dynamic 3D web graphics, and modern design systems.',
    tags: ['React', 'Framer Motion', '3D Canvas', 'UI/UX Design'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  },
]

export default function DeveloperTeam() {
  return (
    <section className="relative bg-[linear-gradient(180deg,#fafbfe_0%,#ffffff_100%)] py-20 lg:py-24 overflow-hidden border-t border-slate-200/80">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-sky-200/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ffbf00] bg-[#fffdf0] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0f172a] shadow-[0_2px_10px_rgba(255,191,0,0.25)]">
            <Code2 className="h-4 w-4 text-[#ffbf00]" />
            Development Team
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b132b] tracking-tight">
            Crafted By <span className="font-serif-accent italic text-[#0ea5e9]">Senior Developers</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            Meet the engineering minds behind the design, 3D interactive graphics, and performance optimization of this platform.
          </p>
        </div>

        {/* 2 Developer Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {developers.map((dev) => (
            <div
              key={dev.id}
              data-reveal
              className="group relative flex flex-col sm:flex-row gap-6 items-center rounded-[30px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-[0_20px_50px_rgba(14,165,233,0.16)]"
            >
              {/* Photo */}
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-slate-900 shadow-md">
                <img
                  src={dev.image}
                  alt={dev.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 ring-1 ring-black/10 rounded-2xl pointer-events-none" />
              </div>

              {/* Info Details */}
              <div className="flex-1 flex flex-col justify-between text-center sm:text-left">
                <div>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-[#0ea5e9] uppercase tracking-wider mb-1">
                    <Sparkles className="h-3.5 w-3.5" /> {dev.role}
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-[#0b132b] group-hover:text-[#0ea5e9] transition-colors mb-2">
                    {dev.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {dev.bio}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mb-5">
                    {dev.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#0ea5e9] border border-sky-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center justify-center sm:justify-start gap-3 pt-3 border-t border-slate-100">
                  <a
                    href={dev.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#0ea5e9] hover:text-white transition-colors"
                  >
                    <GithubIcon /> GitHub
                  </a>
                  <a
                    href={dev.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#0ea5e9] hover:text-white transition-colors"
                  >
                    <LinkedinIcon /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
