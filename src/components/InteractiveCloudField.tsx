import { useEffect, useRef } from 'react'

interface InteractiveCloudFieldProps {
  activeIndex: number
  dragProgress: number
}

interface CloudPuff {
  x: number
  y: number
  baseY: number
  vx: number
  vy: number
  driftVx: number
  radius: number
  depth: number // 0.35 (far) to 1.0 (near)
  alpha: number
  spriteIndex: number
  phase: number
  scaleX: number
  scaleY: number
}

/**
 * Pre-renders an organic multi-lobe volumetric cumulus puff sprite offscreen
 * so 60fps rendering uses fast GPU-composited drawImage calls.
 */
function createCloudSprite(variant: number): HTMLCanvasElement {
  const size = 256
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return c

  const lobes =
    variant === 0
      ? [
          { x: 128, y: 126, r: 86, tone: 'white', a: 0.72 },
          { x: 84, y: 138, r: 64, tone: 'white', a: 0.62 },
          { x: 172, y: 138, r: 66, tone: 'white', a: 0.62 },
          { x: 112, y: 100, r: 58, tone: 'bright', a: 0.68 },
          { x: 152, y: 106, r: 54, tone: 'bright', a: 0.62 },
          { x: 128, y: 156, r: 74, tone: 'pearl', a: 0.36 },
        ]
      : variant === 1
        ? [
            { x: 126, y: 130, r: 80, tone: 'white', a: 0.68 },
            { x: 76, y: 134, r: 56, tone: 'bright', a: 0.58 },
            { x: 176, y: 132, r: 60, tone: 'white', a: 0.58 },
            { x: 134, y: 98, r: 56, tone: 'bright', a: 0.66 },
            { x: 122, y: 158, r: 70, tone: 'warm', a: 0.34 },
          ]
        : [
            { x: 128, y: 128, r: 92, tone: 'white', a: 0.56 },
            { x: 90, y: 124, r: 64, tone: 'bright', a: 0.52 },
            { x: 168, y: 130, r: 62, tone: 'white', a: 0.52 },
            { x: 128, y: 152, r: 72, tone: 'pearl', a: 0.28 },
          ]

  for (const lobe of lobes) {
    const grad = ctx.createRadialGradient(lobe.x, lobe.y, 0, lobe.x, lobe.y, lobe.r)
    if (lobe.tone === 'bright') {
      grad.addColorStop(0, `rgba(255, 255, 255, ${lobe.a})`)
      grad.addColorStop(0.55, `rgba(252, 253, 255, ${lobe.a * 0.52})`)
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
    } else if (lobe.tone === 'pearl') {
      grad.addColorStop(0, `rgba(226, 232, 240, ${lobe.a})`)
      grad.addColorStop(0.6, `rgba(236, 240, 246, ${lobe.a * 0.45})`)
      grad.addColorStop(1, 'rgba(236, 240, 246, 0)')
    } else if (lobe.tone === 'warm') {
      grad.addColorStop(0, `rgba(241, 236, 230, ${lobe.a})`)
      grad.addColorStop(0.6, `rgba(246, 243, 239, ${lobe.a * 0.45})`)
      grad.addColorStop(1, 'rgba(246, 243, 239, 0)')
    } else {
      grad.addColorStop(0, `rgba(255, 255, 255, ${lobe.a})`)
      grad.addColorStop(0.58, `rgba(247, 249, 252, ${lobe.a * 0.48})`)
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
    }
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(lobe.x, lobe.y, lobe.r, 0, Math.PI * 2)
    ctx.fill()
  }

  return c
}

/**
 * Multi-layer interactive cloud atmosphere:
 * - High-key sculptural cumulus photograph with damped cursor & swipe parallax
 * - 60fps interactive HTML5 canvas cloud puffs that part, swirl, and drift with cursor wake & sneaker swipes
 * - Luminous center mist cushion so floating sneakers stay razor-sharp and seamless
 */
export function InteractiveCloudField({
  activeIndex,
  dragProgress,
}: InteractiveCloudFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const backdropRef = useRef<HTMLDivElement | null>(null)
  const activeIndexRef = useRef(activeIndex)
  const prevIndexRef = useRef(activeIndex)
  const dragProgressRef = useRef(dragProgress)
  const windImpulseRef = useRef(0)

  // Keep live index & drag progress accessible inside the rAF loop without restarting it
  activeIndexRef.current = activeIndex
  dragProgressRef.current = dragProgress

  // Trigger a gentle atmospheric wind gust when switching sneakers
  useEffect(() => {
    const prev = prevIndexRef.current
    if (prev !== activeIndex) {
      let delta = activeIndex - prev
      if (delta > 3) delta -= 7
      if (delta < -3) delta += 7
      windImpulseRef.current += -Math.sign(delta) * 5.2
      prevIndexRef.current = activeIndex
    }
  }, [activeIndex])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprites = [createCloudSprite(0), createCloudSprite(1), createCloudSprite(2)]

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Seed cloud puffs framed around lower clouds, left/right edges, and soft upper wisps
    const puffs: CloudPuff[] = []
    const count = 28
    for (let i = 0; i < count; i++) {
      const depth = 0.35 + (i / count) * 0.65
      const band = i % 3
      // Concentrate richer cloud volume in lower half and flanking sides, lighter in upper sky
      const baseY =
        band === 0
          ? height * (0.56 + Math.random() * 0.42)
          : band === 1
            ? height * (0.28 + Math.random() * 0.48)
            : height * (0.08 + Math.random() * 0.36)

      puffs.push({
        x: Math.random() * (width + 400) - 200,
        y: baseY,
        baseY,
        vx: 0,
        vy: 0,
        driftVx: (0.14 + Math.random() * 0.24) * depth * (i % 4 === 0 ? -0.6 : 1),
        radius: (150 + Math.random() * 190) * (0.75 + depth * 0.45),
        depth,
        alpha: (band === 0 ? 0.56 : band === 1 ? 0.4 : 0.28) * (0.75 + depth * 0.25),
        spriteIndex: i % sprites.length,
        phase: Math.random() * Math.PI * 2,
        scaleX: 1.25 + Math.random() * 0.55,
        scaleY: 0.78 + Math.random() * 0.34,
      })
    }

    // Pointer tracking with smoothed velocity for interactive cloud parting & parallax
    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      vx: 0,
      vy: 0,
      active: false,
      normX: 0,
      normY: 0,
      smoothNormX: 0,
      smoothNormY: 0,
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX
      const ny = e.clientY
      if (pointer.active) {
        pointer.vx = Math.max(-36, Math.min(36, nx - pointer.x))
        pointer.vy = Math.max(-36, Math.min(36, ny - pointer.y))
      }
      pointer.x = nx
      pointer.y = ny
      pointer.active = true
      pointer.normX = (nx / Math.max(1, width) - 0.5) * 2
      pointer.normY = (ny / Math.max(1, height) - 0.5) * 2
    }

    const handlePointerLeave = () => {
      pointer.active = false
      pointer.normX = 0
      pointer.normY = 0
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)

    let rafId = 0
    let t = 0
    let smoothParallaxX = 0

    const renderFrame = () => {
      t += 0.008

      // Decay pointer velocity & wind impulse smoothly
      pointer.vx *= 0.88
      pointer.vy *= 0.88
      windImpulseRef.current *= 0.93

      pointer.smoothNormX += (pointer.normX - pointer.smoothNormX) * 0.055
      pointer.smoothNormY += (pointer.normY - pointer.smoothNormY) * 0.055

      // Smooth horizontal parallax for the photographic cloudscape (cursor + swipe + index)
      const targetIndexOffset =
        ((activeIndexRef.current % 7) - 3) * -10 + dragProgressRef.current * 44
      smoothParallaxX += (targetIndexOffset - smoothParallaxX) * 0.08

      if (backdropRef.current) {
        const bx = -pointer.smoothNormX * 22 + smoothParallaxX
        const by = -pointer.smoothNormY * 14
        backdropRef.current.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0) scale(1.1)`
      }

      ctx.clearRect(0, 0, width, height)

      const dragWind = dragProgressRef.current * 2.2

      for (const puff of puffs) {
        if (!reducedMotion) {
          // Ambient drift + sneaker swipe wind gust
          puff.x += puff.driftVx + (windImpulseRef.current + dragWind) * puff.depth

          // Gentle vertical buoyancy breathing
          const targetY = puff.baseY + Math.sin(t * 0.9 + puff.phase) * (10 * puff.depth)
          puff.vy += (targetY - puff.y) * 0.006

          // Interactive cursor parting & wake swirl
          if (pointer.active) {
            const dx = puff.x - pointer.x
            const dy = puff.y - pointer.y
            const distSq = dx * dx + dy * dy
            const influenceRadius = 260 + puff.radius * 0.45
            if (distSq < influenceRadius * influenceRadius && distSq > 1) {
              const dist = Math.sqrt(distSq)
              const falloff = 1 - dist / influenceRadius
              const pushStrength = falloff * falloff * 1.45 * puff.depth
              // Repel radially away from cursor (parting the clouds)
              puff.vx += (dx / dist) * pushStrength + pointer.vx * falloff * 0.075 * puff.depth
              puff.vy += (dy / dist) * pushStrength * 0.75 + pointer.vy * falloff * 0.06 * puff.depth
            }
          }

          // Apply velocity with airy damping
          puff.x += puff.vx
          puff.y += puff.vy
          puff.vx *= 0.92
          puff.vy *= 0.9

          // Seamless horizontal wrap
          const margin = puff.radius * puff.scaleX
          if (puff.x - margin > width + 80) puff.x = -margin - 40
          if (puff.x + margin < -80) puff.x = width + margin + 40
        }

        const sprite = sprites[puff.spriteIndex]
        const drawW = puff.radius * 2 * puff.scaleX
        const drawH = puff.radius * 2 * puff.scaleY
        const px = puff.x - pointer.smoothNormX * 36 * puff.depth
        const py = puff.y - pointer.smoothNormY * 22 * puff.depth

        ctx.globalAlpha = puff.alpha
        ctx.drawImage(sprite, px - drawW / 2, py - drawH / 2, drawW, drawH)
      }

      ctx.globalAlpha = 1
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f4f6f9]"
    >
      {/* Layer 1: High-key sculptural white cumulus cloudscape with damped parallax */}
      <div
        ref={backdropRef}
        className="absolute inset-[-6%] will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.1)' }}
      >
        <img
          src="/images/cloud-scape.png"
          alt=""
          className="h-full w-full object-cover object-center opacity-90 brightness-[1.03] contrast-[0.96]"
        />
      </div>

      {/* Layer 2: Soft pale alabaster-sky atmospheric wash matching reference tone */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(238, 243, 248, 0.62) 0%, rgba(255, 255, 255, 0.36) 44%, rgba(255, 255, 255, 0.14) 100%)',
        }}
      />

      {/* Layer 3: 60fps interactive volumetric cloud puffs reacting to cursor wake & swipes */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 4: Luminous pure-white center mist halo so the hero sneaker floats crisply with zero box edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 36% at 50% 45%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.34) 55%, rgba(255, 255, 255, 0) 100%)',
        }}
      />
    </div>
  )
}
