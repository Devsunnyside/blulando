import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'outline-light'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-electric text-white shadow-[0_10px_30px_-10px_rgb(47_107_255/0.7)] hover:bg-[#245cf0] hover:shadow-[0_14px_36px_-10px_rgb(47_107_255/0.85)]',
  secondary: 'bg-white text-ink ring-1 ring-ink/12 hover:ring-ink/30 hover:bg-mist',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'bg-white text-ink hover:bg-lilac',
  'outline-light': 'text-white ring-1 ring-white/30 hover:ring-white/70 hover:bg-white/5',
}
const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-13 px-6 text-[15px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; children: ReactNode }) {
  return (
    <button
      type="button"
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
