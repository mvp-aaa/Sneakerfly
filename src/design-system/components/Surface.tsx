import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  active?: boolean
  children: ReactNode
}

/**
 * Air Design System Transparent Card · Level 1
 * Spec: background rgba(255,255,255,0.1), border 1px solid rgba(255,255,255,0.3),
 * border-radius 12px, box-shadow none. Unselected state uses 10% white border and 0.4 opacity.
 */
export function GlassCard({ active = true, className = '', children, ...props }: GlassCardProps) {
  return (
    <div
      className={`rounded-[12px] border bg-white/10 shadow-none transition-[border-color,opacity] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        active ? 'border-white/30 opacity-100' : 'border-white/10 opacity-45 hover:opacity-75'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Air Design System Category Label (for white product/audience openings & design system docs)
 * Spec: padding 4px 8px, background #000000, color #ffffff, border-radius 0px, type-caption.
 */
export function CategoryLabel({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`type-caption inline-flex items-center rounded-none bg-black px-[8px] py-[4px] text-white ${className}`}
    >
      {children}
    </span>
  )
}

/**
 * Air Design System Text Field
 * Spec: height 48px, padding 10px, background #f5f5f5, border 1px solid rgba(0,0,0,0.1),
 * border-radius 4px, color #1b1b1b, type-control.
 */
export function TextField({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`type-control h-[48px] w-full rounded-[4px] border border-black/10 bg-[#f5f5f5] px-[10px] text-[#1b1b1b] placeholder:text-[#808080] focus:border-[#1b1b1b] focus:outline-none ${className}`}
      {...props}
    />
  )
}
