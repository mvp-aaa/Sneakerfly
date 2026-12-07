import { useState } from 'react'
import {
  AccountIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  ShoppingBagIcon,
  WishlistIcon,
} from '../design-system'

const NAV_ROUTES = ['NEW ARRIVALS', 'MEN', 'WOMEN', 'UNISEX', 'COLLECTIONS', 'SALE'] as const

interface NavbarProps {
  activeRoute: string
  onSelectRoute: (route: string) => void
  bagCount: number
  wishlistCount: number
  onOpenBag: () => void
  onSearchSelect?: (query: string) => void
}

export function Navbar({
  activeRoute,
  onSelectRoute,
  bagCount,
  wishlistCount,
  onOpenBag,
  onSearchSelect,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-[100] w-full bg-white/75 backdrop-blur-md">
      {/* Slim Announcement Bar */}
      <div className="flex h-[32px] w-full items-center justify-center border-b border-black/[0.06] px-[24px]">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#4d4d4d]">
          NEW SEASON ARRIVALS ARE HERE
        </p>
      </div>

      {/* Main Editorial Navigation Bar */}
      <div className="h-[68px] w-full border-b border-black/[0.08] px-[24px] lg:px-[40px]">
        <div className="relative mx-auto flex h-full w-full max-w-[1600px] items-center justify-between">
          {/* Left: Mobile menu toggle OR Desktop routes */}
          <div className="flex items-center">
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex h-[38px] w-[38px] items-center justify-center rounded-[8px] text-[#1b1b1b] transition-colors hover:bg-black/[0.04] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
            </button>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-[20px] xl:gap-[26px] lg:flex"
            >
              {NAV_ROUTES.map((route) => {
                const isActive = activeRoute === route
                const isSale = route === 'SALE'
                return (
                  <button
                    key={route}
                    type="button"
                    onClick={() => onSelectRoute(route)}
                    className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.11em] transition-colors duration-200 cursor-pointer ${
                      isSale
                        ? 'text-[#b83227] hover:text-[#91231a]'
                        : isActive
                          ? 'text-[#1b1b1b]'
                          : 'text-[#555555] hover:text-[#1b1b1b]'
                    }`}
                  >
                    {route}
                    <span
                      className={`absolute inset-x-0 -bottom-[2px] h-[1px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isSale ? 'bg-[#b83227]' : 'bg-[#1b1b1b]'
                      } ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Center: Bold Editorial Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              onSelectRoute('NEW ARRIVALS')
            }}
            className="absolute left-1/2 -translate-x-1/2 select-none text-[18px] font-bold uppercase tracking-[0.06em] text-[#111111] transition-opacity duration-200 hover:opacity-75"
            style={{ fontFamily: 'var(--font-tnt)' }}
          >
            ALTO
          </a>

          {/* Right: Minimal Outline Utility Icons + Lime Bag Counter Badge */}
          <div className="flex items-center gap-[4px] sm:gap-[8px]">
            {searchOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  onSearchSelect?.(searchQuery)
                }}
                className="hidden items-center overflow-hidden rounded-[6px] border border-black/15 bg-[#f7f7f7] md:flex"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    onSearchSelect?.(e.target.value)
                  }}
                  placeholder="Search Nike, NB, Salomon..."
                  aria-label="Search sneakers"
                  autoFocus
                  className="h-[34px] w-[180px] bg-transparent px-3 text-[12px] text-[#1b1b1b] placeholder:text-[#808080] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    setSearchOpen(false)
                    setSearchQuery('')
                    onSearchSelect?.('')
                  }}
                  className="flex h-[34px] w-[30px] items-center justify-center text-[#666666] hover:text-[#1b1b1b] cursor-pointer"
                >
                  <CloseIcon size={13} />
                </button>
              </form>
            )}

            <button
              type="button"
              aria-label="Search catalog"
              onClick={() => setSearchOpen((v) => !v)}
              className="hidden h-[36px] w-[36px] items-center justify-center rounded-[8px] text-[#1b1b1b] transition-colors hover:bg-black/[0.04] md:inline-flex cursor-pointer"
            >
              <SearchIcon size={17} />
            </button>

            <button
              type="button"
              aria-label="Account"
              className="hidden h-[36px] w-[36px] items-center justify-center rounded-[8px] text-[#1b1b1b] transition-colors hover:bg-black/[0.04] md:inline-flex cursor-pointer"
            >
              <AccountIcon size={17} />
            </button>

            <button
              type="button"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative hidden h-[36px] w-[36px] items-center justify-center rounded-[8px] text-[#1b1b1b] transition-colors hover:bg-black/[0.04] md:inline-flex cursor-pointer"
            >
              <WishlistIcon size={17} filled={wishlistCount > 0} />
              {wishlistCount > 0 && (
                <span className="absolute right-[6px] top-[6px] h-[6px] w-[6px] rounded-full bg-[#1b1b1b]" />
              )}
            </button>

            <button
              type="button"
              aria-label={`Shopping bag (${bagCount} items)`}
              onClick={onOpenBag}
              className="relative inline-flex h-[36px] w-[36px] items-center justify-center rounded-[8px] text-[#1b1b1b] transition-colors hover:bg-black/[0.04] cursor-pointer"
            >
              <ShoppingBagIcon size={17} />
              {bagCount > 0 && (
                <span className="absolute -right-[1px] top-[2px] flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#8be35b] px-[4px] text-[10px] font-semibold leading-none text-[#1b1b1b] tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile simplified dropdown menu */}
      {mobileMenuOpen && (
        <div className="border-b border-black/10 bg-white px-[24px] py-[16px] lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-[4px]">
            {NAV_ROUTES.map((route) => {
              const isActive = activeRoute === route
              const isSale = route === 'SALE'
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => {
                    onSelectRoute(route)
                    setMobileMenuOpen(false)
                  }}
                  className={`flex h-[40px] items-center justify-between rounded-[6px] px-3 text-left text-[11.5px] font-medium uppercase tracking-[0.1em] cursor-pointer ${
                    isActive
                      ? 'bg-[#f5f5f5] text-[#1b1b1b]'
                      : isSale
                        ? 'text-[#b83227]'
                        : 'text-[#555555] hover:bg-[#fafafa]'
                  }`}
                >
                  <span>{route}</span>
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
