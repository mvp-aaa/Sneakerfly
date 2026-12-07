import { useState } from 'react'
import { BagDrawer } from './components/BagDrawer'
import type { BagLineItem } from './components/BagDrawer'
import { DesignSystemDrawer } from './components/DesignSystemDrawer'
import { Navbar } from './components/Navbar'
import { ProductDetailModal } from './components/ProductDetailModal'
import { SneakerHero } from './components/SneakerHero'
import { SNEAKER_LINEUP } from './data/sneakers'
import type { SneakerColorway, SneakerProduct } from './data/sneakers'
import type { AtmosphereMood } from './design-system'

const INITIAL_BAG: BagLineItem[] = [
  {
    uid: 'af1-07-white-US 10',
    product: SNEAKER_LINEUP[0],
    colorway: SNEAKER_LINEUP[0].colorways[0],
    size: 'US 10',
    quantity: 1,
  },
  {
    uid: 'nb-327-sage-US 9.5',
    product: SNEAKER_LINEUP[1],
    colorway: SNEAKER_LINEUP[1].colorways[0],
    size: 'US 9.5',
    quantity: 2,
  },
]

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeRoute, setActiveRoute] = useState('NEW ARRIVALS')
  const [bagItems, setBagItems] = useState<BagLineItem[]>(INITIAL_BAG)
  const [bagOpen, setBagOpen] = useState(false)
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([])
  const [detailState, setDetailState] = useState<{
    product: SneakerProduct
    colorway: SneakerColorway
  } | null>(null)
  const [designSystemOpen, setDesignSystemOpen] = useState(false)
  const [mood, setMood] = useState<AtmosphereMood>('day')

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleAddToBag = (
    product: SneakerProduct,
    colorway: SneakerColorway,
    size = 'US 9.5',
  ) => {
    const uid = `${product.id}-${colorway.id}-${size}`
    setBagItems((prev) => {
      const existing = prev.find((item) => item.uid === uid)
      if (existing) {
        return prev.map((item) =>
          item.uid === uid ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { uid, product, colorway, size, quantity: 1 }]
    })
  }

  const handleRemoveBagItem = (uid: string) => {
    setBagItems((prev) => prev.filter((item) => item.uid !== uid))
  }

  const handleToggleWishlist = (id: string) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleSearchSelect = (query: string) => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return
    const matchIdx = SNEAKER_LINEUP.findIndex(
      (s) =>
        s.brand.toLowerCase().includes(trimmed) ||
        s.name.toLowerCase().includes(trimmed) ||
        s.category.toLowerCase().includes(trimmed),
    )
    if (matchIdx !== -1) {
      setActiveIndex(matchIdx)
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-[#1b1b1b]">
      <Navbar
        activeRoute={activeRoute}
        onSelectRoute={(route) => {
          setActiveRoute(route)
          if (route === 'SALE') setActiveIndex(2)
          else if (route === 'MEN') setActiveIndex(0)
          else if (route === 'UNISEX') setActiveIndex(1)
          else if (route === 'COLLECTIONS') setActiveIndex(3)
        }}
        bagCount={totalBagCount}
        wishlistCount={wishlistedIds.length}
        onOpenBag={() => setBagOpen(true)}
        onSearchSelect={handleSearchSelect}
      />

      <main>
        <SneakerHero
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          onAddToBag={(product, colorway) => handleAddToBag(product, colorway)}
          onViewDetails={(product, colorway) => setDetailState({ product, colorway })}
          onOpenDesignSystem={() => setDesignSystemOpen(true)}
        />
      </main>

      <ProductDetailModal
        key={detailState ? `${detailState.product.id}-${detailState.colorway.id}` : 'closed'}
        product={detailState?.product ?? null}
        initialColorway={detailState?.colorway ?? null}
        isWishlisted={detailState ? wishlistedIds.includes(detailState.product.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onClose={() => setDetailState(null)}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onRemoveItem={handleRemoveBagItem}
      />

      <DesignSystemDrawer
        open={designSystemOpen}
        onClose={() => setDesignSystemOpen(false)}
        mood={mood}
        onMoodChange={setMood}
      />
    </div>
  )
}
