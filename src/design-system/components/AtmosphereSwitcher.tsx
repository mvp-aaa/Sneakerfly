import type { AtmosphereMood } from '../tokens'
import { MoonIcon, SunIcon, SunriseIcon, SunsetIcon } from './Icons'

interface AtmosphereSwitcherProps {
  mood: AtmosphereMood
  onChange: (mood: AtmosphereMood) => void
  className?: string
}

const ITEMS: { id: AtmosphereMood; label: string; Icon: typeof SunIcon }[] = [
  { id: 'sunrise', label: 'Sunrise atmosphere', Icon: SunriseIcon },
  { id: 'day', label: 'Day atmosphere', Icon: SunIcon },
  { id: 'sunset', label: 'Sunset atmosphere', Icon: SunsetIcon },
  { id: 'night', label: 'Night atmosphere', Icon: MoonIcon },
]

/**
 * Air Design System Atmosphere Switcher
 * Spec: width 36px, height 128px, padding 4px, background rgba(255,255,255,0.1),
 * border-radius 10px, backdrop-filter blur(4px), white active tile.
 */
export function AtmosphereSwitcher({ mood, onChange, className = '' }: AtmosphereSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Sky atmosphere mood"
      className={`flex h-[128px] w-[36px] flex-col items-center justify-between rounded-[10px] border border-white/15 bg-white/10 p-[4px] backdrop-blur-[4px] ${className}`}
    >
      {ITEMS.map(({ id, label, Icon }) => {
        const active = mood === id
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => onChange(id)}
            className={`flex h-[28px] w-[28px] items-center justify-center rounded-[6px] cursor-pointer transition-[background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active
                ? 'bg-white text-[#1b1b1b]'
                : 'bg-transparent text-white/75 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon size={15} />
          </button>
        )
      })}
    </div>
  )
}
