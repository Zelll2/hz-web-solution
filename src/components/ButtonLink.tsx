import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: Variant
  size?: Size
}

export default function ButtonLink({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  ...props
}: Props) {
  const base =
    'inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-hz-navy/30'
  const sizes = {
    sm: 'h-10 px-4 text-sm',
    md: 'h-11 px-5 text-sm sm:text-base',
  }[size]

  const variants = {
    primary:
      'bg-hz-navy text-white hover:bg-hz-navy/90 active:bg-hz-navy/95 shadow-sm shadow-slate-900/5',
    secondary:
      'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 active:bg-slate-100',
  }[variant]

  return (
    <a className={`${base} ${sizes} ${variants} ${className}`} {...props}>
      {children}
    </a>
  )
}

