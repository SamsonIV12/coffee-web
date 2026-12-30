import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Coffee } from 'lucide-react';
import { Header } from './components/Header';
import { HeritagePlaque } from './components/HeritagePlaque';
import { MenuSection } from './components/MenuSection';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import {
  AboutPage,
  CeremonyPage,
  ContactPage,
  FaqPage,
  LocationsPage,
  OrdersPage,
} from './components/InfoPages';
import { ProductOptionsModal } from './components/ProductOptionsModal';
import { CartDrawer } from './components/CartDrawer';
import {
  ALL_CATALOG_ITEMS,
  BRANCH_LOCATIONS,
  FEATURED_PRODUCTS,
  FREE_DELIVERY_THRESHOLD_ETB,
  SHOP_CATEGORY_CARDS,
  formatETB,
} from './data/catalog';
import { CartItem, CatalogItem, OrderRecord, PageRoute, ShopCategory } from './types';

const CART_STORAGE_KEY = 'zemen_buna_cart_v1';
const ORDERS_STORAGE_KEY = 'zemen_buna_orders_v1';

function buildCartKey(itemId: string, options: Record<string, string>): string {
  const entries = Object.entries(options)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
  return entries ? `${itemId}__${entries}` : itemId;
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [shopCategory, setShopCategory] = useState<ShopCategory>('All');
  const [activeProductId, setActiveProductId] = useState<string>(FEATURED_PRODUCTS[0].id);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'cart' | 'orders'>('cart');
  const [optionsItem, setOptionsItem] = useState<CatalogItem | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = (
    route: PageRoute,
    opts?: { shopCategory?: ShopCategory; productId?: string }
  ) => {
    if (opts?.shopCategory) setShopCategory(opts.shopCategory);
    if (opts?.productId) setActiveProductId(opts.productId);
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (item: CatalogItem) => {
    navigate('product', { productId: item.id });
  };

  const handleAddToCart = (
    item: CatalogItem,
    selectedOptions: Record<string, string>,
    unitPrice: number,
    quantity = 1
  ) => {
    const cartKey = buildCartKey(item.id, selectedOptions);
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: Math.min(30, i.quantity + quantity) } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          itemId: item.id,
          name: item.name,
          image: item.image,
          unitPrice,
          quantity,
          selectedOptions,
        },
      ];
    });
    setToastMessage(`Added ${item.name} to cart`);
  };

  const handleQuickAdd = (item: CatalogItem) => {
    const defaultOptions: Record<string, string> = {};
    item.optionGroups?.forEach((group) => {
      if (group.choices.length > 0) {
        defaultOptions[group.name] = group.choices[0].label;
      }
    });
    handleAddToCart(item, defaultOptions, item.basePrice, 1);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setToastMessage(`Order ${order.orderNumber} confirmed`);
  };

  const handleChoosePickupBranch = (branchId: string) => {
    setSelectedBranchId(branchId);
    const branch = BRANCH_LOCATIONS.find((b) => b.id === branchId);
    if (branch) {
      setToastMessage(`Pickup set to ${branch.name}`);
    }
    navigate('menu');
  };

  const activeProduct =
    ALL_CATALOG_ITEMS.find((p) => p.id === activeProductId) || FEATURED_PRODUCTS[0];
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="home" className="min-h-screen flex flex-col">
      <Header
        activeRoute={activeRoute}
        cartCount={totalCartItems}
        onNavigate={navigate}
        onOpenCart={() => {
          setDrawerTab('cart');
          setDrawerOpen(true);
        }}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <>
            {/* Full-Width Welcome Hero Banner — Matches screenshot entry view */}
            <section className="relative w-full overflow-hidden border-b border-[#3e310c]">
              <div className="relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-end">
                <img
                  src="/assets/ethiopian/hero_ceremony_wide.jpg"
                  alt="Traditional Ethiopian coffee ceremony with charcoal-roasted beans, smoking clay jebena, and glowing incense coals"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
                />

                <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 pb-10 sm:pb-14 pt-24">
                  <div className="max-w-3xl space-y-3.5">
                    <h1
                      className="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08] text-[#fdf9ec]"
                      style={{ textWrap: 'balance', textShadow: '0 2px 12px rgba(0, 0, 0, 0.65)' }}
                    >
                      Welcome to Addis Ababa’s Zemen Buna
                    </h1>
                    <p className="inline-block bg-black/75 text-[#fdf9ec] text-sm sm:text-[15px] font-medium px-3.5 py-2 leading-relaxed">
                      From traditional jebena buna to macchiato and roasted kolo, Zemen Buna is an
                      Ethiopian tradition. Bring part of our heritage to your home.
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigate('shop', { shopCategory: 'All' })}
                        className="px-7 py-3 bg-[#4b3105] hover:bg-[#352203] text-[#e2ce73] border border-[#c9a94e] text-xs font-semibold uppercase tracking-[0.1em] rounded-[2px] shadow-md transition-colors cursor-pointer"
                      >
                        Shop Here
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('menu')}
                        className="px-6 py-3 bg-black/60 hover:bg-black/80 text-[#fdf9ec] border border-[#fdf9ec]/40 text-xs font-semibold uppercase tracking-[0.1em] rounded-[2px] transition-colors cursor-pointer"
                      >
                        Café Menu
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slim Olive-Umber Notice Strip — Matches screenshot NOTE bar */}
              <div className="w-full bg-[#5c4b1a] border-t border-[#766227] px-4 py-2.5 text-center">
                <p className="text-xs sm:text-[13px] text-[#fdf9ec] leading-snug">
                  <strong className="font-bold tracking-wide">NOTE:</strong> Same-day Addis Ababa
                  delivery on orders placed before 5:00 PM · Free delivery over{' '}
                  <span className="tabular-nums font-semibold text-[#e2ce73]">
                    {formatETB(FREE_DELIVERY_THRESHOLD_ETB)}
                  </span>{' '}
                  · Telebirr, CBE Birr &amp; Cash on Delivery accepted.
                </p>
              </div>
            </section>

            {/* Featured Heritage Showcase — Mirrors the classic screenshot product grid */}
            <section className="pt-10 pb-12 sm:pt-12 sm:pb-14">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
                <HeritagePlaque title="Traditional Ethiopian Buna & Sini" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
                  {FEATURED_PRODUCTS.map((product) => {
                    const isSelectOptions = product.ctaLabel === 'SELECT OPTIONS';
                    return (
                      <article
                        key={product.id}
                        className="flex flex-col items-center text-center group bg-[#fcf9ef]/95 border border-[#c9a94e] p-2.5 shadow-lg transition-transform duration-200 ease-out hover:-translate-y-0.5"
                      >
                        <button
                          type="button"
                          onClick={() => handleViewProduct(product)}
                          aria-label={`View ${product.name}`}
                          className="w-full aspect-square bg-[#2c1d05] border border-[#b59d4a] overflow-hidden cursor-pointer"
                        >
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.imageAlt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#f4eed8]">
                              <Coffee className="w-12 h-12 text-[#5c4318]" aria-hidden="true" />
                            </div>
                          )}
                        </button>

                        <div className="pt-4 pb-2 px-1 flex-1 flex flex-col items-center justify-between w-full gap-3">
                          <div>
                            <button
                              type="button"
                              onClick={() => handleViewProduct(product)}
                              className="font-display text-[17px] font-bold text-[#2c1d05] leading-snug hover:underline cursor-pointer"
                            >
                              {product.name}
                            </button>
                            {product.localName && (
                              <p className="text-xs font-medium text-[#6c501e] mt-0.5">
                                {product.localName}
                              </p>
                            )}
                            <p className="mt-1.5 text-[17px] font-bold text-[#4b3105] tabular-nums">
                              {product.priceRangeLabel || formatETB(product.basePrice)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              isSelectOptions ? setOptionsItem(product) : handleQuickAdd(product)
                            }
                            className="mt-1 w-full px-5 py-2.5 min-h-[40px] bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-[12px] font-semibold uppercase tracking-[0.09em] rounded-[2px] shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            {product.ctaLabel || 'ADD TO CART'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <p className="text-center text-xs font-medium text-[#fdf9ec] bg-[#2c1d05]/85 border border-[#c9a94e]/60 px-5 py-2 rounded-[2px] shadow-sm">
                    Real Addis Ababa prices (ETB) · Free delivery over{' '}
                    <span className="tabular-nums font-semibold text-[#e2ce73]">
                      {formatETB(FREE_DELIVERY_THRESHOLD_ETB)}
                    </span>{' '}
                    · Telebirr, CBE Birr &amp; COD
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { shopCategory: 'All' })}
                    className="inline-flex items-center gap-2 px-5 py-2 bg-[#4b3105] hover:bg-[#352203] text-[#e2ce73] border border-[#c9a94e] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                  >
                    <span>Browse Full Shop</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>

            {/* Shop by Category — mirrors shop.cafedumonde.com breadth */}
            <section className="py-12 border-t border-[#c9a94e]/50 bg-[#2c1d05]/45">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
                <HeritagePlaque title="Shop by Category" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SHOP_CATEGORY_CARDS.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => navigate('shop', { shopCategory: card.id })}
                      className="text-left group bg-[#fcf9ef]/95 border border-[#c5af58] overflow-hidden shadow-md transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#2c1d05] border-b border-[#b59d4a]">
                        <img
                          src={card.image}
                          alt={card.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-display text-lg font-bold text-[#2c1d05] group-hover:text-[#6c501e]">
                          {card.title}
                        </h3>
                        <p className="text-[11px] font-medium text-[#755720] mt-0.5">
                          {card.localTitle}
                        </p>
                        <p className="text-xs text-[#3d2b0b] mt-2 leading-relaxed">
                          {card.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Heritage Story Teaser linking to full About & Ceremony pages */}
            <section className="py-12 sm:py-14 border-t border-[#c9a94e]/50 bg-[#2c1d05]/30">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#fcf9ef]/95 border border-[#c5af58] p-5 sm:p-8 shadow-xl">
                  <div className="lg:col-span-6 overflow-hidden border border-[#b59d4a] bg-[#2c1d05]">
                    <img
                      src="/assets/ethiopian/ceremony_5.jpg"
                      alt="Traditional Ethiopian black clay jebena pot warming over glowing embers"
                      referrerPolicy="no-referrer"
                      className="w-full h-64 sm:h-80 lg:h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-6 flex flex-col justify-center gap-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#6c501e]">
                      Piazza · Addis Ababa · Est. 1953
                    </p>
                    <h2 className="font-display text-3xl font-bold text-[#2c1d05] leading-tight">
                      More than a coffee shop — a daily Ethiopian ritual.
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#3d2b0b] leading-relaxed">
                      From a 45-birr morning sini poured over fresh green grass to hand-painted
                      holiday gift baskets, explore our full café menu, coffee ceremony guide, and
                      three Addis Ababa coffee houses.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => navigate('menu')}
                        className="px-5 py-2.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                      >
                        View Café Menu
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('ceremony')}
                        className="px-5 py-2.5 border border-[#4b3105] text-[#2c1d05] hover:bg-[#f0e6c4] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                      >
                        The Ceremony Guide
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('about')}
                        className="px-5 py-2.5 border border-[#cbb873] text-[#5c4318] hover:border-[#4b3105] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                      >
                        Our Story
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeRoute === 'shop' && (
          <ShopPage
            selectedCategory={shopCategory}
            onCategoryChange={setShopCategory}
            onViewProduct={handleViewProduct}
            onQuickAdd={handleQuickAdd}
            onSelectOptions={(item) => setOptionsItem(item)}
          />
        )}

        {activeRoute === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            onBackToShop={(cat) => navigate('shop', { shopCategory: cat || 'All' })}
            onViewProduct={handleViewProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeRoute === 'menu' && (
          <MenuSection
            onQuickAdd={handleQuickAdd}
            onSelectOptions={(item) => setOptionsItem(item)}
          />
        )}

        {activeRoute === 'about' && <AboutPage onNavigate={navigate} />}
        {activeRoute === 'ceremony' && <CeremonyPage onNavigate={navigate} />}
        {activeRoute === 'locations' && (
          <LocationsPage
            selectedBranchId={selectedBranchId}
            onChoosePickupBranch={handleChoosePickupBranch}
          />
        )}
        {activeRoute === 'contact' && <ContactPage />}
        {activeRoute === 'faq' && <FaqPage onNavigate={navigate} />}
        {activeRoute === 'orders' && <OrdersPage orders={orders} onNavigate={navigate} />}
      </main>

      {/* Broad Multi-Column Heritage Footer (modeled after shop.cafedumonde.com) */}
      <footer className="bg-[#3d2b0b] text-[#f4eed8] border-t border-[#766227]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <p className="font-display text-2xl font-bold text-[#fdf9ec]">Zemen Buna</p>
              <p className="text-xs text-[#e2ce73] leading-relaxed">
                Traditional Ethiopian coffee house &amp; online roastery on Churchill Avenue,
                Piazza, Addis Ababa. Serving authentic buna since 1953.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#e2ce73] mb-3">
                Shop Online
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { shopCategory: 'Coffee & Beans' })}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Roasted Coffee &amp; Beans
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { shopCategory: 'Jebena & Sini' })}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Jebena &amp; Sini Sets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { shopCategory: 'Pastries & Kolo' })}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Pastries &amp; Kolo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { shopCategory: 'Gift Baskets' })}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Gift Baskets &amp; Sets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { shopCategory: 'Souvenirs & Towels' })}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Glassware &amp; Souvenirs
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#e2ce73] mb-3">
                Explore
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('menu')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Café Menu
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('about')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Our History
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('ceremony')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    The Coffee Ceremony
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('locations')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Addis Locations
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#e2ce73] mb-3">
                Customer Service
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('orders')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    My Orders ({orders.length})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('faq')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('contact')}
                    className="hover:text-[#e2ce73] cursor-pointer"
                  >
                    Contact &amp; Wholesale
                  </button>
                </li>
                <li className="text-[#d9c88c] tabular-nums">+251 11 155 4820</li>
                <li className="text-[#d9c88c]">orders@zemenbuna.et</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#5c451c] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#d9c88c]">
            <p>© {new Date().getFullYear()} Zemen Buna Coffee Roasters. All rights reserved.</p>
            <p>All prices in Ethiopian Birr (ETB) · Telebirr · CBE Birr · Cash on Delivery</p>
          </div>
        </div>
      </footer>

      {/* Options Customization Modal */}
      <ProductOptionsModal
        item={optionsItem}
        onClose={() => setOptionsItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart, Checkout & Order History Drawer */}
      <CartDrawer
        open={drawerOpen}
        initialTab={drawerTab}
        items={cart}
        orders={orders}
        selectedBranchId={selectedBranchId}
        onSelectBranch={setSelectedBranchId}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Non-Blocking Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#2c1d05] text-[#fdf9ec] border border-[#c9a94e] px-4 py-3 shadow-lg text-sm"
        >
          <Check className="w-4 h-4 text-[#e2ce73] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setDrawerTab('cart');
              setDrawerOpen(true);
            }}
            className="ml-2 text-xs font-semibold uppercase tracking-wide text-[#e2ce73] underline cursor-pointer"
          >
            View
          </button>
        </div>
      )}
    </div>
  );
}
