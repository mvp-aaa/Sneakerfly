import { useState } from 'react'
import {
  AtmosphereSwitcher,
  Button,
  CategoryLabel,
  CloseIcon,
  GlassCard,
  SegmentedRail,
  TextField,
  tokens,
} from '../design-system'
import type { AtmosphereMood } from '../design-system'

interface DesignSystemDrawerProps {
  open: boolean
  onClose: () => void
  mood: AtmosphereMood
  onMoodChange: (mood: AtmosphereMood) => void
}

export function DesignSystemDrawer({
  open,
  onClose,
  mood,
  onMoodChange,
}: DesignSystemDrawerProps) {
  const [sampleTab, setSampleTab] = useState<'a' | 'b' | 'c'>('a')

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Air Design System Specification"
      className="fixed inset-0 z-[150] flex justify-end bg-[#13396a]/60 backdrop-blur-[4px]"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-[760px] overflow-y-auto bg-white text-[#1b1b1b]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Explanatory Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#d9d9d9] bg-white/95 px-[24px] py-[18px] backdrop-blur-sm sm:px-[40px]">
          <div className="flex items-center gap-[12px]">
            <CategoryLabel>Design System</CategoryLabel>
            <span className="type-control text-[#808080]">Air — Open-Air Wonderland Tokens</span>
          </div>
          <button
            type="button"
            aria-label="Close design system drawer"
            onClick={onClose}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[8px] border border-black/15 text-[#1b1b1b] hover:bg-[#f5f5f5] cursor-pointer"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="space-y-[48px] px-[24px] py-[40px] sm:px-[40px]">
          {/* Intro */}
          <div>
            <h2 className="type-headline text-[#1b1b1b]">
              Open-air craft,{' '}
              <span className="type-headline-emphasis text-[#1b1b1b]">structured.</span>
            </h2>
            <p className="type-body mt-[16px] max-w-[540px] text-[#808080]">
              Built directly from the Air design system guide—mapping atmospheric surfaces, four
              type families, 38px/8px conversion controls, transparent glass layers, and scoped
              editorial variants onto the ALTO sneaker hero.
            </p>
          </div>

          {/* 1. Colors */}
          <section className="space-y-[20px]">
            <h3 className="type-heading text-[#1b1b1b]">01 · Color Tokens</h3>

            <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-3">
              <Swatch
                name="Deep atmospheric base"
                token="--color-canvas"
                hex="#13396a"
                bg="#13396a"
                dark
              />
              <Swatch name="Cloud white" token="--color-white" hex="#ffffff" bg="#ffffff" />
              <Swatch name="Charcoal" token="--color-ink" hex="#1b1b1b" bg="#1b1b1b" dark />
              <Swatch
                name="Secondary ink"
                token="--color-muted-ink"
                hex="#808080"
                bg="#808080"
                dark
              />
              <Swatch name="Field gray" token="--color-field" hex="#f5f5f5" bg="#f5f5f5" />
              <Swatch name="Link blue" token="--color-link" hex="#2b7fff" bg="#2b7fff" dark />
            </div>

            {/* Transparent atmospheric layers preview */}
            <div className="rounded-[12px] bg-[#13396a] p-[20px] text-white">
              <div className="type-caption mb-[12px] text-white/60">
                Transparent White Layers over #13396a Atmospheric Base
              </div>
              <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-4">
                <div className="rounded-[8px] border border-white/10 bg-white/10 p-[12px]">
                  <div className="type-caption text-white">Glass 10%</div>
                  <div className="type-caption text-white/60">#2b4d79</div>
                </div>
                <div className="rounded-[8px] border border-white/20 bg-white/20 p-[12px]">
                  <div className="type-caption text-white">Ghost 20%</div>
                  <div className="type-caption text-white/60">#426188</div>
                </div>
                <div className="rounded-[8px] border border-white/30 bg-white/10 p-[12px]">
                  <div className="type-caption text-white">Edge 30%</div>
                  <div className="type-caption text-white/60">#5a7497</div>
                </div>
                <div className="rounded-[8px] border border-white/15 bg-transparent p-[12px]">
                  <div className="type-caption text-white/60">Muted 60%</div>
                  <div className="type-caption text-white/60">#a1b0c3</div>
                </div>
              </div>
            </div>

            {/* Page-type proof gradient & scoped accents */}
            <div
              className="rounded-[12px] border border-black/10 p-[20px]"
              style={{ background: 'linear-gradient(90deg, #257d64 0%, #b2d08d 52%, #ffffff 100%)' }}
            >
              <div className="type-caption text-white">
                Scoped Proof Band · #257d64 → #b2d08d → #ffffff
              </div>
              <div className="mt-[12px] flex flex-wrap gap-[8px]">
                {Object.values(tokens.colors.variants).map((v) => (
                  <span
                    key={v.token}
                    className="type-caption inline-flex items-center gap-[6px] rounded-[4px] border border-black/10 bg-white px-[8px] py-[4px] text-[#1b1b1b]"
                  >
                    <span
                      className="h-[10px] w-[10px] rounded-[2px] border border-black/15"
                      style={{ backgroundColor: v.value }}
                    />
                    {v.name} ({v.value})
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Typography */}
          <section className="space-y-[20px]">
            <h3 className="type-heading text-[#1b1b1b]">02 · Typography Recipes</h3>
            <div className="overflow-hidden rounded-[12px] border border-[#d9d9d9] bg-[#13396a] p-[24px] text-white">
              <div className="type-caption mb-[8px] text-white/60">
                display · Control Compressed / Anton · 900 · min(18vw, 300px) / 0.85 · uppercase
              </div>
              <div
                className="uppercase leading-[0.85]"
                style={{ fontFamily: 'var(--font-compressed)', fontSize: 'clamp(52px, 8vw, 84px)' }}
              >
                <span className="text-white">WALK ON AIR.</span>{' '}
                <span className="text-white/20">LEAVE THE WEIGHT.</span>
              </div>
            </div>

            <div className="divide-y divide-[#d9d9d9] rounded-[12px] border border-[#d9d9d9]">
              {tokens.typography.recipes.slice(1).map((recipe) => (
                <div
                  key={recipe.name}
                  className="flex flex-col justify-between gap-[8px] p-[16px] sm:flex-row sm:items-baseline"
                >
                  <div className="min-w-0">
                    <div className={recipe.className}>
                      {recipe.name === 'headline-emphasis'
                        ? 'different.'
                        : recipe.name === 'headline'
                          ? 'Step into something'
                          : recipe.name === 'card-heading'
                            ? 'Cloud Cushioning'
                            : recipe.name === 'heading'
                              ? 'Built for everyday motion'
                              : 'Everyday movement, personal style, and everything in between.'}
                    </div>
                  </div>
                  <div className="type-caption shrink-0 text-[#808080]">
                    {recipe.name} · {recipe.size}/{recipe.lineHeight}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Components */}
          <section className="space-y-[20px]">
            <h3 className="type-heading text-[#1b1b1b]">03 · Controls & Surfaces</h3>

            {/* Atmospheric controls preview */}
            <div className="space-y-[20px] rounded-[12px] bg-[#13396a] p-[24px] text-white">
              <div className="type-caption text-white/60">
                Atmospheric Actions (38px high · 8px corners · 16px horizontal padding)
              </div>
              <div className="flex flex-wrap items-center gap-[12px]">
                <Button variant="primary" surface="atmosphere">
                  Shop New Arrivals
                </Button>
                <Button variant="outline" surface="atmosphere">
                  Explore the Collection
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-[20px] pt-[8px]">
                <div className="min-w-[260px] flex-1">
                  <SegmentedRail
                    options={[
                      { id: 'a', label: 'Chalk' },
                      { id: 'b', label: 'Cirrus' },
                      { id: 'c', label: 'Slate' },
                    ]}
                    value={sampleTab}
                    onChange={setSampleTab}
                  />
                </div>
                <AtmosphereSwitcher mood={mood} onChange={onMoodChange} />
              </div>

              <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                <GlassCard active className="p-[20px]">
                  <div className="type-control text-white">Active Glass Card</div>
                  <p className="type-caption mt-[4px] text-white/75">
                    rgba(255,255,255,0.1) · 30% white edge · 12px radius · no shadow
                  </p>
                </GlassCard>
                <GlassCard active={false} className="p-[20px]">
                  <div className="type-control text-white">Subdued Neighbor Card</div>
                  <p className="type-caption mt-[4px] text-white/75">
                    10% white border · subdued opacity until selected
                  </p>
                </GlassCard>
              </div>
            </div>

            {/* Light surface controls & form field */}
            <div className="space-y-[16px] rounded-[12px] border border-[#d9d9d9] p-[24px]">
              <div className="type-caption text-[#808080]">
                White Explanatory Canvas · Buttons & 48px Form Fields (4px radius)
              </div>
              <div className="flex flex-wrap items-center gap-[12px]">
                <Button variant="primary" surface="light">
                  Reserve Drop
                </Button>
                <Button variant="outline" surface="light">
                  Size Guide
                </Button>
                <CategoryLabel>Footwear · SS26</CategoryLabel>
              </div>
              <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                <TextField placeholder="First name" aria-label="First name sample" />
                <TextField placeholder="Email for drop alerts" aria-label="Email sample" />
              </div>
            </div>
          </section>

          {/* 4. Layout & Radii */}
          <section className="space-y-[16px] pb-[20px]">
            <h3 className="type-heading text-[#1b1b1b]">04 · Layout, Radii & Motion</h3>
            <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-4">
              {Object.entries(tokens.radii).map(([k, v]) => (
                <div key={k} className="rounded-[8px] border border-[#d9d9d9] p-[12px]">
                  <div className="type-caption text-[#808080]">{k}</div>
                  <div className="type-control mt-[2px] text-[#1b1b1b]">{v}</div>
                </div>
              ))}
            </div>
            <div className="rounded-[8px] bg-[#f5f5f5] p-[16px]">
              <div className="type-caption text-[#808080]">Containers & Motion</div>
              <p className="type-control mt-[4px] text-[#1b1b1b]">
                Content 1150px · Utility 1600px · Split 539px · Gutter 24px · Reveal 1s
                cubic-bezier(0.22, 1, 0.36, 1)
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function Swatch({
  name,
  token,
  hex,
  bg,
  dark = false,
}: {
  name: string
  token: string
  hex: string
  bg: string
  dark?: boolean
}) {
  return (
    <div className="overflow-hidden rounded-[8px] border border-[#d9d9d9]">
      <div
        className="flex h-[56px] items-end p-[10px]"
        style={{ backgroundColor: bg, color: dark ? '#ffffff' : '#1b1b1b' }}
      >
        <span className="type-caption">{hex}</span>
      </div>
      <div className="bg-white p-[10px]">
        <div className="type-caption text-[#1b1b1b]">{name}</div>
        <div className="type-caption text-[#808080]">{token}</div>
      </div>
    </div>
  )
}
