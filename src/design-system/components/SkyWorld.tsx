import type { AtmosphereMood } from '../tokens'

interface SkyWorldProps {
  mood: AtmosphereMood
}

const MOOD_STYLES: Record<
  AtmosphereMood,
  {
    imageFilter: string
    imageOpacity: string
    atmosphereWash: string
    horizonGlow: string
    vignette: string
  }
> = {
  sunrise: {
    imageFilter: 'saturate(0.88) brightness(1.02) hue-rotate(-14deg)',
    imageOpacity: 'opacity-85',
    atmosphereWash:
      'linear-gradient(180deg, rgba(61, 108, 179, 0.42) 0%, rgba(164, 196, 232, 0.18) 46%, rgba(255, 196, 158, 0.56) 100%)',
    horizonGlow:
      'radial-gradient(75% 48% at 50% 96%, rgba(255, 224, 184, 0.52) 0%, rgba(255, 194, 166, 0.16) 45%, transparent 78%)',
    vignette:
      'radial-gradient(95% 80% at 50% 48%, rgba(19, 57, 106, 0) 42%, rgba(19, 57, 106, 0.24) 100%)',
  },
  day: {
    imageFilter: 'saturate(1.06) brightness(0.98)',
    imageOpacity: 'opacity-95',
    atmosphereWash:
      'linear-gradient(180deg, rgba(19, 57, 106, 0.22) 0%, rgba(34, 118, 214, 0.06) 45%, rgba(196, 228, 255, 0.18) 100%)',
    horizonGlow:
      'radial-gradient(85% 45% at 50% 100%, rgba(226, 243, 255, 0.35) 0%, transparent 72%)',
    vignette:
      'radial-gradient(92% 78% at 50% 48%, rgba(19, 57, 106, 0) 46%, rgba(19, 57, 106, 0.24) 100%)',
  },
  sunset: {
    imageFilter: 'saturate(1.18) brightness(0.78) hue-rotate(15deg) contrast(1.06)',
    imageOpacity: 'opacity-82',
    atmosphereWash:
      'linear-gradient(180deg, rgba(22, 42, 92, 0.62) 0%, rgba(140, 74, 128, 0.32) 52%, rgba(242, 122, 72, 0.56) 100%)',
    horizonGlow:
      'radial-gradient(80% 46% at 52% 96%, rgba(242, 134, 64, 0.48) 0%, rgba(229, 170, 216, 0.2) 48%, transparent 78%)',
    vignette:
      'radial-gradient(90% 78% at 50% 48%, rgba(19, 34, 72, 0) 40%, rgba(12, 24, 56, 0.34) 100%)',
  },
  night: {
    imageFilter: 'saturate(0.75) brightness(0.34) contrast(1.15)',
    imageOpacity: 'opacity-65',
    atmosphereWash:
      'linear-gradient(180deg, rgba(10, 24, 52, 0.78) 0%, rgba(19, 57, 106, 0.62) 54%, rgba(30, 74, 130, 0.52) 100%)',
    horizonGlow:
      'radial-gradient(75% 44% at 50% 96%, rgba(92, 146, 212, 0.28) 0%, transparent 75%)',
    vignette:
      'radial-gradient(90% 78% at 50% 48%, rgba(7, 18, 38, 0) 35%, rgba(7, 18, 38, 0.48) 100%)',
  },
}

const NIGHT_STARS = [
  { left: '12%', top: '18%', size: 2.5, delay: '0s' },
  { left: '24%', top: '12%', size: 2, delay: '1.1s' },
  { left: '38%', top: '22%', size: 1.8, delay: '2.2s' },
  { left: '53%', top: '14%', size: 2.4, delay: '0.6s' },
  { left: '68%', top: '19%', size: 2, delay: '1.8s' },
  { left: '81%', top: '15%', size: 2.6, delay: '0.9s' },
  { left: '88%', top: '28%', size: 1.8, delay: '2.7s' },
  { left: '19%', top: '34%', size: 1.8, delay: '1.5s' },
  { left: '61%', top: '31%', size: 2.2, delay: '2.1s' },
  { left: '75%', top: '40%', size: 1.6, delay: '0.4s' },
]

/**
 * Air Design System Sky World
 * Continuous bright-blue atmospheric canvas over #13396a base, with volumetric edge clouds,
 * clear open center, peripheral vignette, and 4 real scene light moods.
 */
export function SkyWorld({ mood }: SkyWorldProps) {
  const current = MOOD_STYLES[mood]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#13396a]"
    >
      {/* Photographic volumetric sky canvas */}
      <img
        src="/images/sky-world.png"
        alt=""
        className={`animate-cloud-drift h-full w-full object-cover object-center transition-[filter,opacity] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${current.imageOpacity}`}
        style={{ filter: current.imageFilter }}
      />

      {/* Atmospheric light mood grading */}
      <div
        className="absolute inset-0 transition-opacity duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ background: current.atmosphereWash }}
      />

      {/* Horizon luminous scatter */}
      <div
        className="absolute inset-0 transition-opacity duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ background: current.horizonGlow }}
      />

      {/* Peripheral dark vignette preserving the open luminous center */}
      <div className="absolute inset-0" style={{ background: current.vignette }} />

      {/* Soft top vignette tucking fixed navigation into the sky */}
      <div
        className="absolute inset-x-0 top-0 h-[140px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(13, 35, 68, 0.34) 0%, rgba(13, 35, 68, 0.1) 52%, rgba(13, 35, 68, 0) 100%)',
        }}
      />

      {/* Night-sky subtle luminous points */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mood === 'night' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {NIGHT_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.85)',
              animation: `motePulse 4.6s ease-in-out ${star.delay} infinite`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
