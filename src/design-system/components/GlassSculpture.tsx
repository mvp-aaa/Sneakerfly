import type { AtmosphereMood } from '../tokens'

interface GlassSculptureProps {
  mood: AtmosphereMood
  className?: string
}

/**
 * Air Design System — Glass Identity Sculpture
 * Built strictly with the multi-stroke translucent SVG tube recipe:
 * - Broad translucent white body stroke (0.12 alpha)
 * - Narrower pale-cyan refractive stroke (0.2 alpha)
 * - Thin crisp white outer edge (0.7 alpha)
 * - Offset soft white highlight (0.3 alpha)
 * - Curved internal specular refraction highlights so sky stays visible through the tube
 * Renders oversized continuous cursive "alto" extending past viewport edges.
 */
export function GlassSculpture({ mood, className = '' }: GlassSculptureProps) {
  const cyanStroke =
    mood === 'sunset'
      ? 'rgba(255, 214, 198, 0.24)'
      : mood === 'sunrise'
        ? 'rgba(220, 240, 255, 0.24)'
        : 'rgba(186, 238, 255, 0.22)'

  // Continuous cursive "alto" path rendered with monumental inflated glass tubing
  const mainTubePath =
    'M -60 455 C 10 430, 82 325, 168 258 C 238 205, 316 218, 326 286 C 336 355, 252 446, 178 446 C 110 446, 86 382, 134 316 C 184 248, 286 248, 336 332 C 362 378, 378 432, 424 432 C 482 432, 578 242, 622 108 C 646 36, 616 14, 574 52 C 520 100, 464 252, 474 364 C 482 448, 558 460, 626 392 C 690 328, 766 196, 826 98 C 804 188, 764 314, 774 394 C 782 456, 858 456, 922 390 C 986 324, 1052 246, 1138 246 C 1222 246, 1266 312, 1244 388 C 1222 462, 1126 472, 1072 418 C 1020 366, 1038 274, 1118 248 C 1196 222, 1286 276, 1368 272 C 1434 268, 1492 224, 1550 184'

  // Crossbar flourish on the "t"
  const crossbarPath = 'M 716 202 C 778 182, 856 170, 934 166'

  // Curved internal refraction specular paths following tube crests
  const refractionPathA =
    'M 122 332 C 166 266, 246 232, 294 264 M 508 264 C 522 178, 566 96, 604 62'
  const refractionPathB =
    'M 792 276 C 808 206, 826 144, 840 112 M 1068 352 C 1078 286, 1146 254, 1204 282'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1480 540"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="animate-glass-float h-full w-full"
      >
        <defs>
          <filter id="glassSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="glassSpecBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <linearGradient id="tubeSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.78)" />
            <stop offset="48%" stopColor="rgba(204,244,255,0.42)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.72)" />
          </linearGradient>
        </defs>

        {/* Layer 1: Refracted deep atmospheric under-shadow */}
        <g transform="translate(0, 14)" opacity="0.24" filter="url(#glassSoftBlur)">
          <path
            d={mainTubePath}
            stroke="#0e2c57"
            strokeWidth="76"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={crossbarPath}
            stroke="#0e2c57"
            strokeWidth="46"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Layer 2: Broad translucent white glass volume (0.12 alpha) */}
        <path
          d={mainTubePath}
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="82"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={crossbarPath}
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="48"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Layer 3: Narrower pale-cyan refractive core (0.20 alpha) */}
        <path
          d={mainTubePath}
          stroke={cyanStroke}
          strokeWidth="62"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={crossbarPath}
          stroke={cyanStroke}
          strokeWidth="36"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Layer 4: Offset soft milky white highlight (0.30 alpha) */}
        <g transform="translate(-5, -9)" filter="url(#glassSpecBlur)">
          <path
            d={mainTubePath}
            stroke="rgba(255, 255, 255, 0.30)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={crossbarPath}
            stroke="rgba(255, 255, 255, 0.30)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Layer 5: Thin crisp white tubular rim (0.70 alpha) */}
        <g transform="translate(-3, -6)">
          <path
            d={mainTubePath}
            stroke="url(#tubeSheen)"
            strokeWidth="4.2"
            strokeOpacity="0.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={crossbarPath}
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Layer 6: Lower opposing rim refraction */}
        <g transform="translate(8, 12)">
          <path
            d={mainTubePath}
            stroke="rgba(210, 244, 255, 0.34)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Layer 7: Internal curved specular highlight arcs */}
        <path
          d={refractionPathA}
          stroke="rgba(255, 255, 255, 0.62)"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#glassSpecBlur)"
        />
        <path
          d={refractionPathB}
          stroke="rgba(255, 255, 255, 0.56)"
          strokeWidth="4.5"
          strokeLinecap="round"
          filter="url(#glassSpecBlur)"
        />

        {/* Suspended light points for atmospheric scale */}
        <g fill="rgba(255,255,255,0.85)">
          <circle cx="242" cy="186" r="3" opacity="0.7" />
          <circle cx="518" cy="112" r="2.2" opacity="0.65" />
          <circle cx="892" cy="138" r="2.8" opacity="0.72" />
          <circle cx="1182" cy="204" r="2.4" opacity="0.68" />
          <circle cx="672" cy="422" r="2" opacity="0.55" />
        </g>
      </svg>
    </div>
  )
}

/**
 * Centered handwritten cursive identity mark for the 72px Fixed Navigation
 */
export function AltoWordmark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline gap-1 select-none ${className}`}
      aria-label="Alto Footwear"
    >
      <span
        style={{
          fontFamily: 'var(--font-cursive)',
          fontSize: '26px',
          lineHeight: 1,
          fontStyle: 'italic',
          transform: 'skewX(-6deg)',
          display: 'inline-block',
        }}
      >
        alto
      </span>
    </span>
  )
}
