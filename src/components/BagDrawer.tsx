import type { SneakerColorway, SneakerProduct } from '../data/sneakers'
import { CloseIcon } from '../design-system'

export interface BagLineItem {
  uid: string
  product: SneakerProduct
  colorway: SneakerColorway
  size: string
  quantity: number
}

interface BagDrawerProps {
  open: boolean
  items: BagLineItem[]
  onClose: () => void
  onRemoveItem: (uid: string) => void
}

export function BagDrawer({ open, items, onClose, onRemoveItem }: BagDrawerProps) {
  if (!open) return null

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.salePrice ?? item.product.price) * item.quantity,
    0,
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
      className="fixed inset-0 z-[155] flex justify-end bg-black/30 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[420px] flex-col bg-white text-[#1b1b1b]"
      >
        <div className="flex items-center justify-between border-b border-black/[0.08] px-[24px] py-[20px]">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em]">
            SHOPPING BAG ({items.reduce((acc, i) => acc + i.quantity, 0)})
          </span>
          <button
            type="button"
            aria-label="Close bag"
            onClick={onClose}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-[6px] hover:bg-black/[0.04] cursor-pointer"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-[24px] py-[20px]">
          {items.length === 0 ? (
            <p className="py-[48px] text-center text-[13px] text-[#808080]">
              Your bag is empty. Select a pair from the drop to add it.
            </p>
          ) : (
            <div className="divide-y divide-black/[0.07]">
              {items.map((item) => (
                <div key={item.uid} className="flex items-center gap-[16px] py-[16px]">
                  <div className="flex h-[72px] w-[88px] shrink-0 items-center justify-center rounded-[6px] bg-[#f7f7f7] p-[8px]">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-contain mix-blend-multiply"
                      style={{ filter: item.colorway.filter ?? 'none' }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] uppercase tracking-[0.12em] text-[#808080]">
                      {item.product.brand}
                    </div>
                    <div className="truncate text-[14px] font-medium text-[#1b1b1b]">
                      {item.product.name}
                    </div>
                    <div className="mt-[2px] text-[12px] text-[#7a7a7a]">
                      {item.colorway.name} · {item.size} · Qty {item.quantity}
                    </div>
                    <div className="mt-[6px] flex items-center justify-between">
                      <span className="text-[13px] font-semibold">
                        ${(item.product.salePrice ?? item.product.price) * item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.uid)}
                        className="text-[11px] uppercase tracking-[0.08em] text-[#8a8a8a] underline hover:text-[#1b1b1b] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-black/[0.08] px-[24px] py-[20px]">
          <div className="flex items-center justify-between text-[13px]">
            <span className="uppercase tracking-[0.08em] text-[#7a7a7a]">Subtotal</span>
            <span className="text-[15px] font-semibold text-[#111111]">${subtotal}</span>
          </div>
          <p className="mt-[6px] text-[11.5px] text-[#808080]">
            {subtotal >= 150
              ? 'Complimentary express shipping unlocked.'
              : `Add $${150 - subtotal} more for complimentary express delivery.`}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-[16px] flex h-[42px] w-full items-center justify-center rounded-[4px] bg-[#8be35b] text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#141414] transition-colors hover:bg-[#7cd84b] cursor-pointer"
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  )
}
