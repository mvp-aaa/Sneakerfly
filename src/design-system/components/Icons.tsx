import type { SVGProps } from 'react'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
}

function BaseIcon({ size = 16, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="7.2" cy="7.2" r="4.7" />
      <path d="M10.8 10.8L14 14" />
    </BaseIcon>
  )
}

export function AccountIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="8" cy="5.2" r="2.6" />
      <path d="M3 13.5c.6-2.4 2.5-3.8 5-3.8s4.4 1.4 5 3.8" />
    </BaseIcon>
  )
}

export function WishlistIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <BaseIcon {...props}>
      <path
        d="M8 13.4s-4.8-3.1-5.6-6.2C1.9 5.2 3.3 3.4 5.2 3.4c1.2 0 2.2.7 2.8 1.6.6-.9 1.6-1.6 2.8-1.6 1.9 0 3.3 1.8 2.8 3.8-.8 3.1-5.6 6.2-5.6 6.2Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </BaseIcon>
  )
}

export function ShoppingBagIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3.2 5.8h9.6l-.8 7.8a1 1 0 0 1-1 .9H5a1 1 0 0 1-1-.9l-.8-7.8Z" />
      <path d="M5.6 5.8V4.6a2.4 2.4 0 0 1 4.8 0v1.2" />
    </BaseIcon>
  )
}

export function SunriseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.2 11.8h11.6" />
      <path d="M4.8 11.8a3.2 3.2 0 0 1 6.4 0" />
      <path d="M8 3.2v2.4" />
      <path d="M6.3 4.8L8 3.2l1.7 1.6" />
      <path d="M3.4 7.6l1.1 1.1" />
      <path d="M12.6 7.6l-1.1 1.1" />
    </BaseIcon>
  )
}

export function SunIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="8" cy="8" r="2.8" />
      <path d="M8 2.2v1.3" />
      <path d="M8 12.5v1.3" />
      <path d="M2.2 8h1.3" />
      <path d="M12.5 8h1.3" />
      <path d="M3.9 3.9l.9.9" />
      <path d="M11.2 11.2l.9.9" />
      <path d="M12.1 3.9l-.9.9" />
      <path d="M4.8 11.2l-.9.9" />
    </BaseIcon>
  )
}

export function SunsetIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.2 11.8h11.6" />
      <path d="M4.8 11.8a3.2 3.2 0 0 1 6.4 0" />
      <path d="M8 5.6V3.2" />
      <path d="M6.3 4.1L8 5.7l1.7-1.6" />
      <path d="M3.4 7.6l1.1 1.1" />
      <path d="M12.6 7.6l-1.1 1.1" />
    </BaseIcon>
  )
}

export function MoonIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12.7 9.9A4.9 4.9 0 0 1 6.1 3.3a5.1 5.1 0 1 0 6.6 6.6Z" />
    </BaseIcon>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.8 11.2L11.2 4.8" />
      <path d="M6.2 4.8h5v5" />
    </BaseIcon>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 3.5v9" />
      <path d="M3.5 8h9" />
    </BaseIcon>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3.4 8.3l3 3 6.2-6.6" />
    </BaseIcon>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.5 5h11" />
      <path d="M2.5 8h11" />
      <path d="M2.5 11h11" />
    </BaseIcon>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 4l8 8" />
      <path d="M12 4l-8 8" />
    </BaseIcon>
  )
}

export function LayersIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 2.6 13.6 5.8 8 9 2.4 5.8 8 2.6Z" />
      <path d="M2.4 8.6 8 11.8l5.6-3.2" />
      <path d="M2.4 11.2 8 14.4l5.6-3.2" />
    </BaseIcon>
  )
}
