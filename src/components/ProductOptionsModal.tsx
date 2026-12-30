import React, { useEffect, useState } from 'react';
import { Coffee, Minus, Plus, X } from 'lucide-react';
import { CatalogItem } from '../types';
import { formatETB } from '../data/catalog';

interface ProductOptionsModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  onAddToCart: (
    item: CatalogItem,
    selectedOptions: Record<string, string>,
    unitPrice: number,
    quantity: number
  ) => void;
}

export const ProductOptionsModal: React.FC<ProductOptionsModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    const defaults: Record<string, string> = {};
    item.optionGroups?.forEach((group) => {
      if (group.choices.length > 0) {
        defaults[group.name] = group.choices[0].label;
      }
    });
    setSelectedOptions(defaults);
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const deltaTotal = (item.optionGroups || []).reduce((sum, group) => {
    const chosenLabel = selectedOptions[group.name];
    const match = group.choices.find((c) => c.label === chosenLabel);
    return sum + (match ? match.priceDelta : 0);
  }, 0);

  const unitPrice = Math.max(0, item.basePrice + deltaTotal);
  const lineTotal = unitPrice * quantity;

  const handleConfirm = () => {
    onAddToCart(item, selectedOptions, unitPrice, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1303]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#fcf9ef] border border-[#b79d4b] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 bg-[#4b3105] px-6 py-4 text-[#fdf9ec]">
          <div>
            <h3 id="product-modal-title" className="font-display text-xl font-bold leading-snug">
              {item.name}
            </h3>
            {item.localName && (
              <p className="text-xs text-[#e2ce73] mt-0.5 tracking-wide">{item.localName}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close options dialog"
            className="p-1.5 text-[#fdf9ec] hover:text-[#e2ce73] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 shrink-0 bg-[#f4eed8] border border-[#d6c585] overflow-hidden flex items-center justify-center">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Coffee className="w-8 h-8 text-[#5c4318]" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-[#3e2b0a] leading-relaxed">{item.description}</p>
              <p className="mt-2 text-lg font-bold text-[#2c1d05] tabular-nums">
                {formatETB(unitPrice)}
              </p>
            </div>
          </div>

          {(item.optionGroups || []).map((group) => (
            <div key={group.name} className="pt-4 border-t border-[#e5d8a8]">
              <p className="text-xs font-semibold uppercase tracking-[0.07em] text-[#5c4318] mb-2.5">
                {group.name}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {group.choices.map((choice) => {
                  const isActive = selectedOptions[group.name] === choice.label;
                  const deltaLabel =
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
                      className={`px-3.5 py-2.5 text-left text-sm font-medium border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#4b3105] text-[#fdf9ec] border-[#4b3105]'
                          : 'bg-white text-[#2c1d05] border-[#cbb873] hover:border-[#4b3105]'
                      }`}
                    >
                      <span>{choice.label}</span>
                      {deltaLabel && (
                        <span
                          className={`block text-xs mt-0.5 tabular-nums ${
                            isActive ? 'text-[#e2ce73]' : 'text-[#6c501e]'
                          }`}
                        >
                          {deltaLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-[#e5d8a8] flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.07em] text-[#5c4318]">
              Quantity
            </span>
            <div className="inline-flex items-center border border-[#cbb873] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center text-[#2c1d05] hover:bg-[#f4eed8] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#2c1d05]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center text-[#2c1d05] hover:bg-[#f4eed8] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#d6c585] bg-[#f4eed8] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#5c4318]">Item Total</p>
            <p className="text-lg font-bold text-[#2c1d05] tabular-nums">{formatETB(lineTotal)}</p>
          </div>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-6 py-3 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
