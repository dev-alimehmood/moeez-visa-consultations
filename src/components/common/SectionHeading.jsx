export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#ffbf00] bg-[#fffdf0] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0f172a] shadow-[0_2px_10px_rgba(255,191,0,0.25)]">
          <span className="h-2 w-2 rounded-full bg-[#ffbf00] shadow-[0_0_8px_#ffbf00] animate-pulse" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0b132b]">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg font-normal">{description}</p>}
    </div>
  )
}
