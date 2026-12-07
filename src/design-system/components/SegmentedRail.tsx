export interface SegmentedOption<T extends string> {
  id: T
  label: string
}

interface SegmentedRailProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
  showProgressBar?: boolean
}

/**
 * Air Design System Segmented Demo Rail
 * Spec: height 44px, padding 4px, background rgba(255,255,255,0.1), border-radius 10px,
 * 36px-high options, white active indicator carrying #1b1b1b text, type-tab (12px/1.1, 500).
 */
export function SegmentedRail<T extends string>({
  options,
  value,
  onChange,
  className = '',
  showProgressBar = true,
}: SegmentedRailProps<T>) {
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  )

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div
        role="tablist"
        aria-label="Hero sneaker editions"
        className="relative inline-flex h-[44px] w-full items-center rounded-[10px] border border-white/15 bg-white/10 p-[4px] backdrop-blur-[4px]"
      >
        {options.map((option) => {
          const active = option.id === value
          return (
            <button
              key={option.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onChange(option.id)}
              className={`type-tab relative z-10 flex h-[36px] flex-1 items-center justify-center rounded-[7px] px-3 whitespace-nowrap cursor-pointer transition-[background-color,color,opacity] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active
                  ? 'bg-white text-[#1b1b1b]'
                  : 'bg-transparent text-white/85 hover:text-white'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      {showProgressBar && (
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-white transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${100 / options.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
        </div>
      )}
    </div>
  )
}
