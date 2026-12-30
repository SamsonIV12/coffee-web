import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { SHOP_CATALOG_ITEMS, SHOP_CATEGORIES, formatETB } from '../data/catalog';
import { CatalogItem, ShopCategory } from '../types';
import { HeritagePlaque } from './HeritagePlaque';

interface ShopPageProps {
  selectedCategory: ShopCategory;
  onCategoryChange: (cat: ShopCategory) => void;
  onViewProduct: (item: CatalogItem) => void;
  onQuickAdd: (item: CatalogItem) => void;
  onSelectOptions: (item: CatalogItem) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const ShopPage: React.FC<ShopPageProps> = ({
  selectedCategory,
  onCategoryChange,
  onViewProduct,
  onQuickAdd,
  onSelectOptions,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = SHOP_CATALOG_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.shopCategory === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.localName || '').toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <HeritagePlaque
          title={selectedCategory === 'All' ? 'Zemen Buna Online Shop' : selectedCategory}
          subtitle="Authentic Ethiopian roasted beans, traditional clay jebena pots, sini cup sets, fresh pastries, and gift baskets — priced at real Addis Ababa market rates (ETB)."
        />

        {/* Toolbar: Search + Category Filter + Sort */}
        <div className="bg-[#fcf9ef]/95 border border-[#c5af58] p-4 mb-8 shadow-md space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#6c501e] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search beans, jebena, kolo, sini..."
                aria-label="Search shop products"
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#cbb873] text-sm text-[#2c1d05]"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3">
              <span className="text-xs font-medium text-[#5c4318] tabular-nums whitespace-nowrap">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="px-3 py-2 bg-white border border-[#cbb873] text-xs font-semibold text-[#2c1d05]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A – Z</option>
              </select>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Shop categories"
            className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#e5d8a8]"
          >
            {SHOP_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#4b3105] text-[#fdf9ec] border-[#4b3105]'
                      : 'bg-white text-[#2c1d05] border-[#cbb873] hover:border-[#4b3105]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#fcf9ef]/95 border border-[#c5af58] p-12 text-center shadow-sm">
            <p className="font-display text-xl font-bold text-[#2c1d05]">No matching products</p>
            <p className="text-sm text-[#5c4318] mt-1">
              Try clearing your search term or selecting All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('All');
              }}
              className="mt-4 px-5 py-2 bg-[#4b3105] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const hasOptions = Boolean(product.optionGroups && product.optionGroups.length > 0);
              return (
                <article
                  key={product.id}
                  className="flex flex-col items-center text-center group bg-[#fcf9ef]/95 border border-[#c9a94e] p-2.5 shadow-lg transition-transform duration-200 ease-out hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onViewProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="w-full aspect-square bg-[#2c1d05] border border-[#b59d4a] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="pt-3.5 pb-1.5 px-1 flex-1 flex flex-col items-center justify-between w-full gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-[#755720]">
                        {product.shopCategory}
                      </p>
                      <button
                        type="button"
                        onClick={() => onViewProduct(product)}
                        className="font-display text-[16px] font-bold text-[#2c1d05] leading-snug hover:text-[#6c501e] hover:underline cursor-pointer mt-0.5"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 text-[16px] font-bold text-[#4b3105] tabular-nums">
                        {product.priceRangeLabel || formatETB(product.basePrice)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        hasOptions ? onSelectOptions(product) : onQuickAdd(product)
                      }
                      className="w-full px-4 py-2.5 min-h-[40px] bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-[12px] font-semibold uppercase tracking-[0.08em] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {product.ctaLabel || (hasOptions ? 'SELECT OPTIONS' : 'ADD TO CART')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
