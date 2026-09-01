const variantStyles = {
  primary: 'bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white shadow-[0_10px_25px_rgba(14,165,233,0.35)] hover:shadow-[0_16px_35px_rgba(14,165,233,0.5)] hover:-translate-y-0.5 hover:scale-[1.02] border border-sky-400/40',
  gold: 'bg-gradient-to-r from-[#ffbf00] via-[#f5b800] to-[#e6ab00] text-[#0b132b] font-bold shadow-[0_8px_24px_rgba(255,191,0,0.3)] hover:shadow-[0_12px_32px_rgba(255,191,0,0.48)] hover:-translate-y-0.5 hover:scale-[1.02] border border-[#ffe066]/60',
  secondary: 'bg-[#0f172a] text-white border border-slate-700 shadow-[0_10px_22px_rgba(15,23,42,0.15)] hover:bg-[#1e293b] hover:-translate-y-0.5 hover:scale-[1.02]',
  ghost: 'bg-transparent text-[#0f172a] hover:bg-sky-50 hover:text-[#0ea5e9] hover:-translate-y-0.5',
  outline: 'border border-[#0ea5e9] bg-transparent text-[#0ea5e9] hover:bg-[#0ea5e9] hover:text-white hover:-translate-y-0.5 hover:shadow-lg',
}

const sizeStyles = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-base',
}

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-full font-semibold tracking-[0.02em] transition-all duration-300 transform-gpu focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
