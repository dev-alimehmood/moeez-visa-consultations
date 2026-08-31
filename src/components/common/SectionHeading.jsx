export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <div className="mb-4 inline-flex items-center rounded-full border border-[#d4af37]/50 bg-[#f8f4ea] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0f172a] shadow-sm">
          {eyebrow}
        </div>
      )}
      <h2 className="text-[clamp(2.7rem,4vw,5rem)] font-black leading-[0.9] tracking-[-0.07em] text-slate-900">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">{description}</p>}
    </div>
  )
}
