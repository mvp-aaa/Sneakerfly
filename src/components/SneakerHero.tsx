import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react'
import { SNEAKER_LINEUP } from '../data/sneakers'
import type { SneakerColorway, SneakerProduct } from '../data/sneakers'
import { CheckIcon, CloseIcon } from '../design-system'
import { InteractiveCloudField } from './InteractiveCloudField'

interface SneakerHeroProps {
  activeIndex: number
  onChangeIndex: (index: number) => void
  onAddToBag: (product: SneakerProduct, colorway: SneakerColorway) => void
  onViewDetails: (product: SneakerProduct, colorway: SneakerColorway) => void
  onOpenDesignSystem: () => void
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t))
}

/**
 * Computes optical focus-plane transforms for any continuous relative offset:
 * 0 = razor-sharp centered hero focus
 * ±1 = softly blurred flanking neighbors inviting swipe/click
 * ±2 = heavily blurred far edge-peeking silhouettes
 * ±3+ = invisible offstage staging
 */
function getOpticalTransform(rel: number, viewportWidth: number) {
  const abs = Math.abs(rel)
  const sign = Math.sign(rel)

  const step1 = Math.min(480, Math.max(240, viewportWidth * 0.335))
  const step2 = Math.min(840, Math.max(430, viewportWidth * 0.565))

  let x = 0
  if (abs <= 1) {
    x = sign * lerp(0, step1, abs)
  } else if (abs <= 2) {
    x = sign * lerp(step1, step2, abs - 1)
  } else {
    x = sign * (step2 + (abs - 2) * 320)
  }

  const scale =
    abs <= 1
      ? lerp(1, 0.56, abs)
      : abs <= 2
        ? lerp(0.56, 0.44, abs - 1)
        : 0.36

  const blur =
    abs <= 1
      ? lerp(0, 4.2, abs)
      : abs <= 2
        ? lerp(4.2, 7.8, abs - 1)
        : 10

  const opacity =
    abs <= 1
      ? lerp(1, 0.48, abs)
      : abs <= 2
        ? lerp(0.48, 0.24, abs - 1)
        : lerp(0.24, 0, Math.min(1, (abs - 2) / 0.65))

  const y = abs <= 1 ? lerp(-4, 14, abs) : 20
  const shadowOpacity = abs <= 1 ? lerp(0.15, 0.04, abs) : 0.015
  const zIndex = abs < 0.5 ? 30 : abs < 1.5 ? 20 : abs < 2.5 ? 10 : 0

  return { x, y, scale, blur, opacity, shadowOpacity, zIndex }
}

export function SneakerHero({
  activeIndex,
  onChangeIndex,
  onAddToBag,
  onViewDetails,
  onOpenDesignSystem,
}: SneakerHeroProps) {
  const total = SNEAKER_LINEUP.length
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  )
  const [selectedColorways, setSelectedColorways] = useState<Record<string, string>>({})
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [justAdded, setJustAdded] = useState(false)
  const [compareV1Open, setCompareV1Open] = useState(false)

  // Drag / swipe interaction state
  const [dragPx, setDragPx] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const pointerStartRef = useRef<{
    x: number
    y: number
    time: number
    pointerId: number
    captured: boolean
  } | null>(null)
  const didDragMoveRef = useRef(false)
  const wheelCooldownRef = useRef(0)
  const prevOffsetsRef = useRef<number[]>(
    SNEAKER_LINEUP.map((_, idx) => getCircularOffset(idx, activeIndex, total)),
  )

  const activeSneaker = SNEAKER_LINEUP[activeIndex]
  const activeColorway =
    activeSneaker.colorways.find((c) => c.id === selectedColorways[activeSneaker.id]) ??
    activeSneaker.colorways[0]

  const stepPrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + total) % total)
  }, [activeIndex, onChangeIndex, total])

  const stepNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % total)
  }, [activeIndex, onChangeIndex, total])

  // Track viewport width for responsive spacing
  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        stepPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        stepNext()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [stepNext, stepPrev])

  // Compute offsets & detect invisible back-stage wraps to avoid cross-screen fly-back
  const currentOffsets = SNEAKER_LINEUP.map((_, idx) => getCircularOffset(idx, activeIndex, total))
  const wrappedIndices = new Set<number>()
  currentOffsets.forEach((offset, idx) => {
    if (Math.abs(offset - (prevOffsetsRef.current[idx] ?? offset)) > 2) {
      wrappedIndices.add(idx)
    }
  })

  useEffect(() => {
    prevOffsetsRef.current = currentOffsets
  })

  const dragStepUnit = Math.min(460, Math.max(240, viewportWidth * 0.33))
  const dragProgress = isDragging ? Math.max(-1.15, Math.min(1.15, dragPx / dragStepUnit)) : 0

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
      pointerId: e.pointerId,
      captured: false,
    }
    didDragMoveRef.current = false
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return
    const dx = e.clientX - pointerStartRef.current.x
    const dy = e.clientY - pointerStartRef.current.y
    if (!pointerStartRef.current.captured) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      // Allow normal vertical page scroll if gesture is predominantly vertical
      if (Math.abs(dy) > Math.abs(dx)) {
        pointerStartRef.current = null
        return
      }
      pointerStartRef.current.captured = true
      didDragMoveRef.current = true
      setIsDragging(true)
      e.currentTarget.setPointerCapture(pointerStartRef.current.pointerId)
    }
    setDragPx(dx)
  }

  const handlePointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return
    const { x, time, pointerId, captured } = pointerStartRef.current
    const dx = e.clientX - x
    const dt = Math.max(1, performance.now() - time)
    const velocity = dx / dt // px per ms

    if (captured && e.currentTarget.hasPointerCapture(pointerId)) {
      e.currentTarget.releasePointerCapture(pointerId)
    }

    pointerStartRef.current = null
    setIsDragging(false)
    setDragPx(0)

    if (!captured) return

    const threshold = Math.min(72, viewportWidth * 0.1)
    if (dx <= -threshold || velocity < -0.45) {
      stepNext()
    } else if (dx >= threshold || velocity > 0.45) {
      stepPrev()
    }
  }

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    // Support horizontal trackpad swipe smoothly
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      const now = performance.now()
      if (now - wheelCooldownRef.current < 480) return
      wheelCooldownRef.current = now
      if (e.deltaX > 0) stepNext()
      else stepPrev()
    }
  }

  const handleAddClick = () => {
    onAddToBag(activeSneaker, activeColorway)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  const formattedIndex = String(activeIndex + 1).padStart(2, '0')
  const formattedTotal = String(total).padStart(2, '0')

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-100px)] w-full flex-col justify-between overflow-x-clip pt-[28px] pb-[32px] sm:pt-[42px] sm:pb-[36px]"
    >
      {/* Interactive Multi-Layer Volumetric Cloud Atmosphere */}
      <InteractiveCloudField activeIndex={activeIndex} dragProgress={dragProgress} />

      {/* Centered Campaign Eyebrow */}
      <div className="relative z-10 px-[24px] text-center">
        <h1 className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#1b1b1b] sm:text-[12.5px]">
          THE LATEST DROP — STEP INTO SOMETHING DIFFERENT.
        </h1>
      </div>

      {/* Center Gallery Stage: Depth-of-Field Interactive Sneaker Carousel */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center py-[12px] sm:py-[20px]">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured sneakers showcase"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onWheel={handleWheel}
          className={`relative flex h-[250px] w-full select-none items-center justify-center touch-pan-y sm:h-[320px] lg:h-[360px] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {SNEAKER_LINEUP.map((sneaker, idx) => {
            const baseOffset = currentOffsets[idx]
            const continuousOffset = baseOffset + dragProgress
            const optical = getOpticalTransform(continuousOffset, viewportWidth)
            const isCenter = baseOffset === 0
            const isNeighbor = Math.abs(baseOffset) === 1
            const isHoveredNeighbor = isNeighbor && hoveredId === sneaker.id && !isDragging
            const skipTransition = isDragging || wrappedIndices.has(idx)

            const itemColorway =
              sneaker.colorways.find((c) => c.id === selectedColorways[sneaker.id]) ??
              sneaker.colorways[0]

            const effectiveBlur = isHoveredNeighbor ? Math.max(1.2, optical.blur - 2.2) : optical.blur
            const effectiveOpacity = isHoveredNeighbor
              ? Math.min(0.78, optical.opacity + 0.22)
              : optical.opacity
            const effectiveScale = isHoveredNeighbor ? optical.scale * 1.04 : optical.scale

            return (
              <div
                key={sneaker.id}
                onMouseEnter={() => isNeighbor && setHoveredId(sneaker.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === sneaker.id ? null : prev))}
                onClick={() => {
                  if (didDragMoveRef.current) return
                  if (!isCenter && Math.abs(baseOffset) <= 2) {
                    onChangeIndex(idx)
                  }
                }}
                aria-hidden={!isCenter && Math.abs(baseOffset) > 2}
                className={`absolute flex w-[300px] flex-col items-center justify-center sm:w-[440px] lg:w-[540px] ${
                  isCenter
                    ? 'cursor-grab active:cursor-grabbing'
                    : Math.abs(baseOffset) <= 2
                      ? 'cursor-pointer'
                      : 'pointer-events-none'
                }`}
                style={{
                  zIndex: optical.zIndex,
                  opacity: effectiveOpacity,
                  transform: `translate3d(${optical.x}px, ${optical.y}px, 0) scale(${effectiveScale})`,
                  filter: `blur(${effectiveBlur.toFixed(2)}px)`,
                  transition: skipTransition
                    ? 'none'
                    : 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms cubic-bezier(0.22, 1, 0.36, 1), filter 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'transform, opacity, filter',
                }}
              >
                <img
                  src={sneaker.image}
                  alt={`${sneaker.brand} ${sneaker.name} — ${itemColorway.name}`}
                  draggable={false}
                  className="pointer-events-none h-auto w-full object-contain mix-blend-multiply transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    filter: itemColorway.filter ?? 'none',
                  }}
                />
                {/* Subtle studio floor contact shadow beneath the sole */}
                <div
                  aria-hidden="true"
                  className="-mt-[26px] h-[16px] w-[72%] rounded-full sm:-mt-[34px] sm:h-[20px]"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(38, 48, 62, 0.16) 0%, rgba(38, 48, 62, 0.04) 48%, rgba(38, 48, 62, 0) 75%)',
                    opacity: optical.shadowOpacity * 5.2,
                    transition: skipTransition
                      ? 'none'
                      : 'opacity 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </div>
            )
          })}

          {/* Minimal Left & Right Flanking Navigation Arrows */}
          <button
            type="button"
            aria-label="Previous sneaker"
            onClick={stepPrev}
            className="group absolute left-[12px] top-1/2 z-40 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full text-[#1b1b1b] transition-colors hover:bg-black/[0.04] sm:left-[calc(50%-255px)] lg:left-[calc(50%-325px)] cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[3px]"
            >
              <path d="M15.5 10H4.5" />
              <path d="M9 5.5L4.5 10L9 14.5" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next sneaker"
            onClick={stepNext}
            className="group absolute right-[12px] top-1/2 z-40 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full text-[#1b1b1b] transition-colors hover:bg-black/[0.04] sm:right-[calc(50%-255px)] lg:right-[calc(50%-325px)] cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
            >
              <path d="M4.5 10H15.5" />
              <path d="M11 5.5L15.5 10L11 14.5" />
            </svg>
          </button>
        </div>

        {/* Centered Active Sneaker Metadata & Conversion Controls */}
        <div
          key={activeSneaker.id}
          className="animate-detail-fade mt-[6px] flex flex-col items-center px-[24px] text-center"
        >
          <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#808080]">
            {activeSneaker.brand}
          </span>

          <h2
            className="mt-[6px] text-[24px] font-medium leading-[1.15] text-[#111111] sm:text-[28px]"
            style={{ fontFamily: 'var(--font-tnt)' }}
          >
            {activeSneaker.name}
          </h2>

          <p className="mt-[4px] text-[12.5px] font-normal text-[#7a7a7a]">
            {activeColorway.name} &middot; {activeSneaker.gender} &middot; {activeSneaker.category}
          </p>

          <div className="mt-[8px] flex items-baseline justify-center gap-[8px]">
            {activeSneaker.salePrice ? (
              <>
                <span className="text-[15px] font-semibold text-[#111111]">
                  ${activeSneaker.salePrice}
                </span>
                <span className="text-[13px] text-[#9a9a9a] line-through">
                  ${activeSneaker.price}
                </span>
              </>
            ) : (
              <span className="text-[15px] font-semibold text-[#111111]">
                ${activeSneaker.price}
              </span>
            )}
          </div>

          {/* Swatches + ADD TO BAG + VIEW DETAILS */}
          <div className="mt-[20px] flex flex-wrap items-center justify-center gap-[16px]">
            {/* Colorway Swatches */}
            <div className="flex items-center gap-[8px]" role="radiogroup" aria-label="Colorways">
              {activeSneaker.colorways.map((cw) => {
                const selected = cw.id === activeColorway.id
                return (
                  <button
                    key={cw.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={cw.name}
                    title={cw.name}
                    onClick={() =>
                      setSelectedColorways((prev) => ({ ...prev, [activeSneaker.id]: cw.id }))
                    }
                    className={`flex h-[22px] w-[22px] items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
                      selected ? 'ring-[1.5px] ring-[#1b1b1b] ring-offset-2' : 'hover:scale-105'
                    }`}
                  >
                    <span
                      className="h-[18px] w-[18px] rounded-full border border-black/15"
                      style={{ backgroundColor: cw.swatch }}
                    />
                  </button>
                )
              })}
            </div>

            {/* Primary CTA: Crisp Lime Accent matching reference */}
            <button
              type="button"
              onClick={handleAddClick}
              className="inline-flex h-[40px] min-w-[138px] items-center justify-center gap-[6px] rounded-[4px] bg-[#8be35b] px-[24px] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141414] transition-[background-color,transform] duration-200 hover:bg-[#7cd84b] active:scale-[0.98] cursor-pointer"
            >
              {justAdded ? (
                <>
                  <CheckIcon size={14} />
                  <span>ADDED</span>
                </>
              ) : (
                <span>ADD TO BAG</span>
              )}
            </button>

            {/* Underlined Secondary Link */}
            <button
              type="button"
              onClick={() => onViewDetails(activeSneaker, activeColorway)}
              className="border-b border-[#1b1b1b] pb-[2px] text-[11px] font-medium uppercase tracking-[0.1em] text-[#1b1b1b] transition-opacity duration-200 hover:opacity-60 cursor-pointer"
            >
              VIEW DETAILS
            </button>
          </div>
        </div>

        {/* Minimal Progress Bar & Counter (01 / 07) */}
        <div className="mt-[26px] flex items-center justify-center gap-[14px] px-[24px]">
          <span className="text-[11px] font-medium tracking-[0.06em] text-[#666666] tabular-nums">
            {formattedIndex} / {formattedTotal}
          </span>
          <div className="flex items-center gap-[6px]" role="tablist" aria-label="Sneaker index">
            {SNEAKER_LINEUP.map((sneaker, idx) => {
              const active = idx === activeIndex
              return (
                <button
                  key={sneaker.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${sneaker.brand} ${sneaker.name}`}
                  onClick={() => onChangeIndex(idx)}
                  className="group flex h-[16px] items-center cursor-pointer"
                >
                  <span
                    className={`block h-[1.5px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? 'w-[28px] bg-[#1b1b1b]'
                        : 'w-[22px] bg-[#dcdcdc] group-hover:bg-[#999999]'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Editorial Anchor Corners */}
      <div className="relative z-10 mx-auto mt-[28px] flex w-full max-w-[1600px] flex-col items-start justify-between gap-[24px] px-[24px] sm:flex-row sm:items-end lg:px-[40px]">
        <div className="max-w-[290px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#1b1b1b]">
            DROP 09 — NEW ARRIVALS
          </p>
          <p className="mt-[6px] text-[12.5px] font-normal leading-[1.55] text-[#7a7a7a]">
            Discover sneakers made for everyday movement, personal style, and everything in between.
          </p>
        </div>

        <div className="flex flex-col items-start gap-[6px] sm:items-end">
          <span className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#1b1b1b]">
            AW 2026
          </span>
          <button
            type="button"
            onClick={stepNext}
            className="border-b border-[#1b1b1b] pb-[1px] text-[11px] font-medium uppercase tracking-[0.11em] text-[#1b1b1b] transition-opacity hover:opacity-60 cursor-pointer"
          >
            SHOP NEW ARRIVALS &rarr;
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(activeSneaker, activeColorway)}
            className="border-b border-[#1b1b1b] pb-[1px] text-[11px] font-medium uppercase tracking-[0.11em] text-[#1b1b1b] transition-opacity hover:opacity-60 cursor-pointer"
          >
            EXPLORE THE COLLECTION &rarr;
          </button>
          <div className="mt-[4px] flex items-center gap-[14px]">
            <button
              type="button"
              onClick={() => setCompareV1Open(true)}
              className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#9a9a9a] transition-colors hover:text-[#1b1b1b] cursor-pointer"
            >
              COMPARE V1 (PNG)
            </button>
            <button
              type="button"
              onClick={onOpenDesignSystem}
              className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#9a9a9a] transition-colors hover:text-[#1b1b1b] cursor-pointer"
            >
              DESIGN SYSTEM
            </button>
          </div>
        </div>
      </div>

      {/* Version 1 PNG Preview & Download Modal */}
      {compareV1Open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Version 1 Design PNG"
          onClick={() => setCompareV1Open(false)}
          className="fixed inset-0 z-[170] flex items-center justify-center bg-black/50 p-[20px] backdrop-blur-[4px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1040px] overflow-hidden rounded-[8px] border border-black/10 bg-white text-[#1b1b1b]"
          >
            <div className="flex items-center justify-between border-b border-black/[0.08] px-[20px] py-[14px]">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1b1b1b]">
                  VERSION 1 — INITIAL DESIGN (2880 &times; 1800 PNG)
                </div>
                <div className="text-[12px] text-[#7a7a7a]">
                  Original Air open-air sky &amp; glass sculpture hero before the depth-of-field cloud gallery redesign
                </div>
              </div>
              <div className="flex items-center gap-[10px]">
                <a
                  href="/exports/version-1-hero.png"
                  download="alto-version-1-hero.png"
                  className="inline-flex h-[36px] items-center justify-center rounded-[4px] bg-[#8be35b] px-[16px] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141414] transition-colors hover:bg-[#7cd84b]"
                >
                  DOWNLOAD PNG
                </a>
                <button
                  type="button"
                  aria-label="Close comparison"
                  onClick={() => setCompareV1Open(false)}
                  className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] text-[#1b1b1b] hover:bg-black/[0.05] cursor-pointer"
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </div>
            <div className="bg-[#f5f5f5] p-[16px]">
              <img
                src="/exports/version-1-hero.png"
                alt="Version 1 initial sneaker store hero design"
                className="h-auto w-full rounded-[4px] border border-black/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
