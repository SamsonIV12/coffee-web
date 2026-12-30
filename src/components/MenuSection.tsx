import React, { useState } from 'react';
import { Coffee } from 'lucide-react';
import { CAFE_MENU_ITEMS, MENU_CATEGORIES, formatETB } from '../data/catalog';
import { CatalogItem, MenuCategory } from '../types';
import { HeritagePlaque } from './HeritagePlaque';

interface MenuSectionProps {
  onQuickAdd: (item: CatalogItem) => void;
  onSelectOptions: (item: CatalogItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onQuickAdd,
  onSelectOptions,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? CAFE_MENU_ITEMS
      : CAFE_MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="py-14 sm:py-16 border-t border-[#c9a94e]/50 bg-[#2c1d05]/45"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <HeritagePlaque
          title="Café Menu & Daily Roasts"
          subtitle="Freshly pulled espresso, clay-pot jebena service, and warm Addis pastries — order online for pickup or delivery across Addis Ababa."
        />

        {/* Category Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#4b3105] text-[#fdf9ec] border-[#e2ce73]'
                    : 'bg-[#fcf9ef]/95 text-[#2c1d05] border-[#c5af58] hover:border-[#4b3105]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Classic Two-Column Café Menu Ledger with Realistic Photos */}
        <div className="bg-[#fcf9ef]/95 border border-[#c5af58] shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e5d8a8]">
            {[0, 1].map((colIndex) => {
              const colItems = filteredItems.filter((_, idx) => idx % 2 === colIndex);
              return (
                <div key={colIndex} className="divide-y divide-[#e5d8a8]">
                  {colItems.map((item) => {
                    const hasOptions = Boolean(item.optionGroups && item.optionGroups.length > 0);
                    return (
                      <article
                        key={item.id}
                        className="p-4 sm:p-5 flex gap-4 hover:bg-[#f7f1dc] transition-colors"
                      >
                        {/* Uniform Square Menu Item Photograph */}
                        <button
                          type="button"
                          onClick={() => (hasOptions ? onSelectOptions(item) : onQuickAdd(item))}
                          aria-label={`View ${item.name}`}
                          className="w-22 h-22 sm:w-28 sm:h-28 shrink-0 bg-[#2c1d05] border border-[#b59d4a] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b3105]"
                        >
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.04]"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#f4eed8]">
                              <Coffee className="w-7 h-7 text-[#5c4318]" aria-hidden="true" />
                            </div>
                          )}
                        </button>

                        {/* Menu Item Copy, Price & Action */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="font-display text-base sm:text-[17px] font-bold text-[#2c1d05] leading-snug">
                                {item.name}
                              </h3>
                              <p className="text-[11px] font-medium text-[#755720] mt-0.5">
                                {item.localName ? `${item.localName} · ${item.category}` : item.category}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="block text-sm sm:text-[15px] font-bold text-[#2c1d05] tabular-nums whitespace-nowrap">
                                {formatETB(item.basePrice)}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs sm:text-[13px] text-[#3d2b0b] leading-relaxed line-clamp-2">
                            {item.description}
                          </p>

                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <span className="text-[11px] text-[#6c501e]">
                              {hasOptions ? 'Options available' : 'Ready to serve'}
                            </span>
                            {hasOptions ? (
                              <button
                                type="button"
                                onClick={() => onSelectOptions(item)}
                                className="px-3.5 py-1.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-[11px] font-semibold uppercase tracking-[0.07em] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                              >
                                Select Options
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onQuickAdd(item)}
                                className="px-3.5 py-1.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-[11px] font-semibold uppercase tracking-[0.07em] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                              >
                                Add to Order
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
