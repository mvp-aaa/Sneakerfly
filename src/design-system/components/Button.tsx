import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline'
  surface?: 'atmosphere' | 'light'
  children: ReactNode
}

/**
 * Air Design System Conversion Button
 * Spec: height 38px, padding 0 16px, border 1px solid, border-radius 8px, type-control (14px/1.5, 500)
 */
export function Button({
  variant = 'primary',
  surface = 'atmosphere',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'type-control inline-flex h-[38px] items-center justify-center gap-2 rounded-[8px] border px-[16px] whitespace-nowrap select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80 disabled:opacity-50 disabled:pointer-events-none'

  const styles = {
    atmosphere: {
      primary:
        'border-white bg-white text-[#1b1b1b] transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/90 hover:-translate-y-[1px] active:translate-y-0',
      outline:
        'border-white bg-transparent text-white transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/15 active:bg-white/20',
    },
    light: {
      primary:
        'border-[#1b1b1b] bg-[#1b1b1b] text-white [background-image:radial-gradient(120%_120%_at_50%_0%,rgba(255,255,255,0.16),transparent_65%)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-92 hover:-translate-y-[1px] active:translate-y-0',
      outline:
        'border-[#1b1b1b] bg-transparent text-[#1b1b1b] transition-colors duration-200 hover:bg-[#1b1b1b]/5',
    },
  }[surface][variant]

  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  )
}
