const variantStyles = {
  primary: 'bg-gradient-to-r from-[#c6a87c] to-[#b39362] text-[#0b132b] shadow-[0_12px_30px_rgba(198,168,124,0.3)] hover:shadow-[0_20px_50px_rgba(198,168,124,0.5)] hover:-translate-y-1 hover:scale-[1.03] hover:brightness-110 border border-[#d4af37]/50',
  secondary: 'bg-[#0b132b] text-[#c6a87c] border border-[#c6a87c]/30 shadow-[0_12px_22px_rgba(11,19,43,0.15)] hover:bg-[#131d3b] hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_20px_45px_rgba(11,19,43,0.3)] hover:border-[#c6a87c]/60',
  ghost: 'bg-transparent text-[#0b132b] hover:bg-[#c6a87c]/15 hover:-translate-y-0.5 hover:scale-[1.02]',
  outline: 'border border-[#c6a87c]/50 bg-transparent text-[#0b132b] hover:bg-[#c6a87c] hover:text-[#0b132b] hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg',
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
