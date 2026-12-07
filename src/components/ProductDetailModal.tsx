import { useState } from 'react'
import { AVAILABLE_SIZES } from '../data/sneakers'
import type { SneakerColorway, SneakerProduct } from '../data/sneakers'
import { CheckIcon, CloseIcon, WishlistIcon } from '../design-system'

interface ProductDetailModalProps {
  product: SneakerProduct | null
  initialColorway: SneakerColorway | null
  isWishlisted: boolean
  onToggleWishlist: (id: string) => void
  onAddToBag: (product: SneakerProduct, colorway: SneakerColorway, size: string) => void
  onClose: () => void
}

export function ProductDetailModal({
  product,
  initialColorway,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onClose,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState('US 9.5')
  const [selectedColorwayId, setSelectedColorwayId] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  if (!product) return null

  const colorway =
    product.colorways.find((c) => c.id === selectedColorwayId) ??
    initialColorway ??
    product.colorways[0]

  const handleAdd = () => {
    onAddToBag(product, colorway, selectedSize)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.brand} ${product.name} details`}
      onClick={onClose}
      className="fixed inset-0 z-[160] flex items-center justify-center bg-black/35 p-[20px] backdrop-blur-[3px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-[840px] grid-cols-1 overflow-hidden rounded-[8px] border border-black/10 bg-white text-[#1b1b1b] md:grid-cols-12"
      >
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="absolute right-[16px] top-[16px] z-10 flex h-[36px] w-[36px] items-center justify-center rounded-[6px] text-[#1b1b1b] hover:bg-black/[0.05] cursor-pointer"
        >
          <CloseIcon size={16} />
        </button>

        {/* Left Studio Visual */}
        <div className="flex flex-col items-center justify-center bg-[#fafafa] p-[32px] md:col-span-6">
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className="h-auto w-full max-w-[340px] object-contain mix-blend-multiply transition-[filter] duration-300"
            style={{ filter: colorway.filter ?? 'none' }}
          />
          <span className="mt-[20px] text-[10.5px] uppercase tracking-[0.12em] text-[#8a8a8a]">
            SKU · {product.sku}
          </span>
        </div>

        {/* Right Details & Size Picker */}
        <div className="flex flex-col justify-between p-[28px] sm:p-[36px] md:col-span-6">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#808080]">
              {product.brand} · {product.gender} · {product.category}
            </div>
            <h3
              className="mt-[6px] text-[28px] font-medium leading-[1.1] text-[#111111]"
              style={{ fontFamily: 'var(--font-tnt)' }}
            >
              {product.name}
            </h3>
            <div className="mt-[10px] flex items-baseline gap-[8px]">
              {product.salePrice ? (
                <>
                  <span className="text-[17px] font-semibold text-[#111111]">
                    ${product.salePrice}
                  </span>
                  <span className="text-[14px] text-[#9a9a9a] line-through">${product.price}</span>
                </>
              ) : (
                <span className="text-[17px] font-semibold text-[#111111]">${product.price}</span>
              )}
            </div>

            <p className="mt-[16px] text-[13.5px] font-normal leading-[1.6] text-[#666666]">
              {product.description}
            </p>
            <p className="mt-[10px] text-[11.5px] text-[#8a8a8a]">{product.materials}</p>

            {/* Colorway Picker */}
            <div className="mt-[20px]">
              <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#808080]">
                Colorway — <span className="text-[#1b1b1b]">{colorway.name}</span>
              </div>
              <div className="mt-[10px] flex items-center gap-[10px]">
                {product.colorways.map((cw) => {
                  const active = cw.id === colorway.id
                  return (
                    <button
                      key={cw.id}
                      type="button"
                      onClick={() => setSelectedColorwayId(cw.id)}
                      className={`flex h-[24px] w-[24px] items-center justify-center rounded-full cursor-pointer ${
                        active ? 'ring-[1.5px] ring-[#1b1b1b] ring-offset-2' : ''
                      }`}
                    >
                      <span
                        className="h-[20px] w-[20px] rounded-full border border-black/15"
                        style={{ backgroundColor: cw.swatch }}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-[20px]">
              <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#808080]">
                Select Size
              </div>
              <div className="mt-[8px] grid grid-cols-4 gap-[6px]">
                {AVAILABLE_SIZES.map((size) => {
                  const active = size === selectedSize
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-[34px] rounded-[4px] border text-[11.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1b1b1b] bg-[#1b1b1b] text-white'
                          : 'border-black/12 bg-white text-[#1b1b1b] hover:border-black/35'
                      }`}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-[24px] flex items-center gap-[10px]">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-[42px] flex-1 items-center justify-center gap-[6px] rounded-[4px] bg-[#8be35b] px-[20px] text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#141414] transition-colors hover:bg-[#7cd84b] cursor-pointer"
            >
              {added ? (
                <>
                  <CheckIcon size={15} />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <span>ADD TO BAG — ${product.salePrice ?? product.price}</span>
              )}
            </button>

            <button
              type="button"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => onToggleWishlist(product.id)}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-[4px] border border-black/15 text-[#1b1b1b] hover:bg-[#f5f5f5] cursor-pointer"
            >
              <WishlistIcon size={17} filled={isWishlisted} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
