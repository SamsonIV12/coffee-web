import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Home, Menu, ShoppingBag, X } from 'lucide-react';
import { SHOP_CATEGORIES } from '../data/catalog';
import { PageRoute, ShopCategory } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  cartCount: number;
  onNavigate: (route: PageRoute, opts?: { shopCategory?: ShopCategory; productId?: string }) => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  cartCount,
  onNavigate,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'shop' | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const go = (route: PageRoute, opts?: { shopCategory?: ShopCategory }) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(route, opts);
  };

  const linkClass = (isActive: boolean) =>
    `text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-[#e2ce73] ${
      isActive ? 'text-[#e2ce73] underline underline-offset-4' : 'text-[#fdf9ec]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#5c4b1a] border-b border-[#3e310c] shadow-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-2.5">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className="font-display text-2xl sm:text-[29px] font-bold tracking-tight text-[#fdf9ec] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
          style={{ textShadow: '0 1px 0 rgba(44, 29, 5, 0.7)' }}
        >
          Zemen Buna
        </button>

        {/* Zone 2: Framed Recessed Multi-Page Navigation (matches shop.cafedumonde.com) */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 px-5 py-2 bg-[#483910] border border-[#766227] rounded-[2px] relative"
        >
          <button
            type="button"
            onClick={() => go('home')}
            aria-label="Home"
            className={`inline-flex items-center cursor-pointer transition-colors hover:text-[#e2ce73] ${
              activeRoute === 'home' ? 'text-[#e2ce73]' : 'text-[#fdf9ec]'
            }`}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* About Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((d) => (d === 'about' ? null : 'about'))}
              aria-expanded={openDropdown === 'about'}
              className={`inline-flex items-center gap-1 ${linkClass(
                activeRoute === 'about' || activeRoute === 'ceremony' || activeRoute === 'faq'
              )}`}
            >
              <span>About</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full mt-2 w-52 bg-[#fcf9ef] border border-[#b59d4a] shadow-xl py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#2c1d05] hover:bg-[#f0e6c4] cursor-pointer"
                >
                  Our History (Est. 1953)
                </button>
                <button
                  type="button"
                  onClick={() => go('ceremony')}
                  className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#2c1d05] hover:bg-[#f0e6c4] cursor-pointer"
                >
                  The Coffee Ceremony
                </button>
                <button
                  type="button"
                  onClick={() => go('faq')}
                  className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#2c1d05] hover:bg-[#f0e6c4] cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
                <button
                  type="button"
                  onClick={() => go('orders')}
                  className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#2c1d05] hover:bg-[#f0e6c4] cursor-pointer"
                >
                  Order History
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('menu')}
            className={linkClass(activeRoute === 'menu')}
          >
            Menu
          </button>

          {/* Shop Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((d) => (d === 'shop' ? null : 'shop'))}
              aria-expanded={openDropdown === 'shop'}
              className={`inline-flex items-center gap-1 ${linkClass(
                activeRoute === 'shop' || activeRoute === 'product'
              )}`}
            >
              <span>Shop</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {openDropdown === 'shop' && (
              <div className="absolute left-0 top-full mt-2 w-56 bg-[#fcf9ef] border border-[#b59d4a] shadow-xl py-1.5 z-50">
                {SHOP_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => go('shop', { shopCategory: cat })}
                    className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#2c1d05] hover:bg-[#f0e6c4] cursor-pointer"
                  >
                    {cat === 'All' ? 'All Products' : cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('locations')}
            className={linkClass(activeRoute === 'locations')}
          >
            Locations
          </button>

          <button
            type="button"
            onClick={() => go('contact')}
            className={linkClass(activeRoute === 'contact')}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Cart Action + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-[#483910] hover:bg-[#35290a] text-[#fdf9ec] border border-[#c9a94e] rounded-[2px] text-[13px] font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#e2ce73]" aria-hidden="true" />
            <span className="tabular-nums">Cart ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 bg-[#483910] text-[#fdf9ec] border border-[#766227] rounded-[2px] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#766227] bg-[#483910] px-4 py-3 max-h-[75vh] overflow-y-auto"
        >
          <div className="flex flex-col divide-y divide-[#5c4b1a]">
            <button
              type="button"
              onClick={() => go('home')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => go('shop', { shopCategory: 'All' })}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              Shop All Products
            </button>
            <button
              type="button"
              onClick={() => go('menu')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              Café Menu
            </button>
            <button
              type="button"
              onClick={() => go('ceremony')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              Coffee Ceremony
            </button>
            <button
              type="button"
              onClick={() => go('about')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              About Our Heritage
            </button>
            <button
              type="button"
              onClick={() => go('locations')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              Locations
            </button>
            <button
              type="button"
              onClick={() => go('contact')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              Contact &amp; Wholesale
            </button>
            <button
              type="button"
              onClick={() => go('faq')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#fdf9ec]"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => go('orders')}
              className="py-3 text-left text-sm font-semibold uppercase tracking-[0.06em] text-[#e2ce73]"
            >
              My Orders
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
