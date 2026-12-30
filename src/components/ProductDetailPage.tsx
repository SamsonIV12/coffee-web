import React, { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import {
  DELIVERY_FEE_ETB,
  FREE_DELIVERY_THRESHOLD_ETB,
  SHOP_CATALOG_ITEMS,
  formatETB,
} from '../data/catalog';
import { CatalogItem, ShopCategory } from '../types';

interface ProductDetailPageProps {
  product: CatalogItem;
  onBackToShop: (category?: ShopCategory) => void;
  onViewProduct: (item: CatalogItem) => void;
  onAddToCart: (
    item: CatalogItem,
    selectedOptions: Record<string, string>,
    unitPrice: number,
    quantity: number
  ) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBackToShop,
  onViewProduct,
  onAddToCart,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const defaults: Record<string, string> = {};
    product.optionGroups?.forEach((group) => {
      if (group.choices.length > 0) {
        defaults[group.name] = group.choices[0].label;
      }
    });
    setSelectedOptions(defaults);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const deltaTotal = (product.optionGroups || []).reduce((sum, group) => {
    const match = group.choices.find((c) => c.label === selectedOptions[group.name]);
    return sum + (match ? match.priceDelta : 0);
  }, 0);

  const unitPrice = Math.max(0, product.basePrice + deltaTotal);
  const lineTotal = unitPrice * quantity;

  const related = SHOP_CATALOG_ITEMS.filter(
    (i) => i.id !== product.id && i.shopCategory === product.shopCategory
  ).slice(0, 4);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#fdf9ec] bg-[#2c1d05]/80 border border-[#c9a94e]/50 px-4 py-2 w-fit">
          <button
            type="button"
            onClick={() => onBackToShop('All')}
            className="inline-flex items-center gap-1.5 hover:text-[#e2ce73] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Shop</span>
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onBackToShop(product.shopCategory || 'All')}
            className="hover:text-[#e2ce73] cursor-pointer"
          >
            {product.shopCategory || product.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#e2ce73]">{product.name}</span>
        </div>

        {/* Main PDP Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#fcf9ef]/95 border border-[#c5af58] p-5 sm:p-8 shadow-xl">
          <div className="lg:col-span-6">
            <div className="aspect-square w-full bg-[#2c1d05] border border-[#b59d4a] overflow-hidden">
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6c501e]">
                  {product.shopCategory || product.category}
                  {product.origin ? ` · ${product.origin}` : ''}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2c1d05] mt-1 leading-tight">
                  {product.name}
                </h1>
                {product.localName && (
                  <p className="text-sm font-medium text-[#6c501e] mt-1">{product.localName}</p>
                )}
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#4b3105] tabular-nums">
                  {formatETB(unitPrice)}
                </span>
                <span className="text-xs text-[#3d5a1c] font-semibold">In stock · Addis Ababa</span>
              </div>

              <p className="text-sm sm:text-[15px] text-[#3d2b0b] leading-relaxed">
                {product.longDescription || product.description}
              </p>

              {product.roastLevel && (
                <p className="text-xs text-[#5c4318]">
                  <strong className="text-[#2c1d05]">Roast Profile:</strong> {product.roastLevel}
                </p>
              )}

              {/* Option Selectors */}
              {(product.optionGroups || []).map((group) => (
                <div key={group.name} className="pt-4 border-t border-[#e5d8a8]">
                  <p className="text-xs font-semibold uppercase tracking-[0.07em] text-[#5c4318] mb-2">
                    {group.name}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.choices.map((choice) => {
                      const active = selectedOptions[group.name] === choice.label;
                      const delta =
                        choice.priceDelta === 0
                          ? ''
                          : choice.priceDelta > 0
                          ? ` (+${formatETB(choice.priceDelta)})`
                          : ` (${formatETB(choice.priceDelta)})`;
                      return (
                        <button
                          key={choice.label}
                          type="button"
                          onClick={() =>
                            setSelectedOptions((prev) => ({
                              ...prev,
                              [group.name]: choice.label,
                            }))
                          }
                          className={`px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#4b3105] text-[#fdf9ec] border-[#4b3105]'
                              : 'bg-white text-[#2c1d05] border-[#cbb873] hover:border-[#4b3105]'
                          }`}
                        >
                          <span>{choice.label}</span>
                          {delta && (
                            <span
                              className={`block text-xs mt-0.5 tabular-nums ${
                                active ? 'text-[#e2ce73]' : 'text-[#6c501e]'
                              }`}
                            >
                              {delta}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t border-[#e5d8a8]">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between border border-[#cbb873] bg-white sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 flex items-center justify-center hover:bg-[#f4eed8] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(30, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-11 flex items-center justify-center hover:bg-[#f4eed8] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product, selectedOptions, unitPrice, quantity)}
                  className="flex-1 py-3 px-6 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                >
                  Add to Cart · {formatETB(lineTotal)}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#52390e] pt-1">
                <p className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-[#4b3105] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Same-day Addis delivery {formatETB(DELIVERY_FEE_ETB)} (free over{' '}
                    {formatETB(FREE_DELIVERY_THRESHOLD_ETB)}).
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <ShieldCheck
                    className="w-4 h-4 text-[#4b3105] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Pay via Telebirr, CBE Birr, or Cash on Delivery.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#fdf9ec] bg-[#4b3105] border border-[#c9a94e] px-6 py-2 w-fit">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#fcf9ef]/95 border border-[#c9a94e] p-2.5 shadow-md text-center flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onViewProduct(item)}
                    className="w-full aspect-square bg-[#2c1d05] overflow-hidden cursor-pointer border border-[#b59d4a]"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="pt-3 pb-1">
                    <button
                      type="button"
                      onClick={() => onViewProduct(item)}
                      className="font-display text-[15px] font-bold text-[#2c1d05] hover:underline cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <p className="text-sm font-bold text-[#4b3105] mt-0.5 tabular-nums">
                      {item.priceRangeLabel || formatETB(item.basePrice)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
