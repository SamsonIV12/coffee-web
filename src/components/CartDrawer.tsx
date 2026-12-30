import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coffee,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  FulfillmentType,
  OrderRecord,
  PaymentMethod,
} from '../types';
import {
  BRANCH_LOCATIONS,
  DELIVERY_FEE_ETB,
  FREE_DELIVERY_THRESHOLD_ETB,
  VAT_RATE,
  formatETB,
} from '../data/catalog';

interface CartDrawerProps {
  open: boolean;
  initialTab?: 'cart' | 'orders';
  items: CartItem[];
  orders: OrderRecord[];
  selectedBranchId: string;
  onSelectBranch: (branchId: string) => void;
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

const ADDIS_SUBCITIES = [
  'Bole',
  'Arada (Piazza)',
  'Kirkos (Kazanchis)',
  'Yeka',
  'Lideta',
  'Gulele',
  'Nifas Silk-Lafto',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  initialTab = 'cart',
  items,
  orders,
  selectedBranchId,
  onSelectBranch,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
}) => {
  const [activeTab, setActiveTab] = useState<'cart' | 'orders'>(initialTab);
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Telebirr');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+251 9');
  const [subcity, setSubcity] = useState(ADDIS_SUBCITIES[0]);
  const [streetNote, setStreetNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      if (step === 'confirmed' && items.length > 0) {
        setStep('bag');
      }
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee =
    items.length === 0 || fulfillment === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD_ETB
      ? 0
      : DELIVERY_FEE_ETB;
  const vat = Math.round(subtotal * VAT_RATE);
  const total = subtotal + vat + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD_ETB - subtotal);

  const selectedBranch =
    BRANCH_LOCATIONS.find((b) => b.id === selectedBranchId) || BRANCH_LOCATIONS[0];

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Please enter a valid Ethiopian phone number.');
      return;
    }
    if (fulfillment === 'delivery' && !streetNote.trim()) {
      setErrorMsg('Please enter a street landmark or house number for delivery.');
      return;
    }

    setErrorMsg('');
    const orderNumber = `ZB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      orderNumber,
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      fulfillment,
      paymentMethod,
      customerName: customerName.trim(),
      phone: phone.trim(),
      addressOrBranch:
        fulfillment === 'delivery'
          ? `${subcity}, ${streetNote.trim()} (Addis Ababa)`
          : `${selectedBranch.name} — ${selectedBranch.address}`,
      items: items.map((i) => ({ ...i })),
      subtotal,
      deliveryFee,
      vat,
      total,
      status: 'Confirmed',
    };

    onPlaceOrder(newOrder);
    onClearCart();
    setLatestOrder(newOrder);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1c1303]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and online ordering"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#fcf9ef] border-l border-[#a38b3e] h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-[#4b3105] text-[#fdf9ec] px-5 py-4 flex items-center justify-between border-b border-[#766227]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#e2ce73]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold">Your Order</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="p-1.5 text-[#fdf9ec] hover:text-[#e2ce73] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Segmented Tabs: Cart | My Orders */}
        <div className="grid grid-cols-2 border-b border-[#d6c585] bg-[#f4eed8]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('cart');
              if (step === 'confirmed' && items.length > 0) setStep('bag');
            }}
            className={`py-2.5 text-xs font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer ${
              activeTab === 'cart'
                ? 'bg-[#fcf9ef] text-[#2c1d05] border-b-2 border-[#4b3105]'
                : 'text-[#6c501e] hover:text-[#2c1d05]'
            }`}
          >
            Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`py-2.5 text-xs font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#fcf9ef] text-[#2c1d05] border-b-2 border-[#4b3105]'
                : 'text-[#6c501e] hover:text-[#2c1d05]'
            }`}
          >
            My Orders ({orders.length})
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {activeTab === 'orders' ? (
            orders.length === 0 ? (
              <div className="text-center py-12 text-[#5c4318]">
                <Clock className="w-10 h-10 mx-auto mb-3 opacity-60" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-[#2c1d05]">No orders yet</p>
                <p className="text-sm mt-1">
                  Your placed Addis Ababa pickup or delivery orders will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="border border-[#d6c585] bg-white p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-[#2c1d05] tabular-nums">
                        Order {order.orderNumber}
                      </span>
                      <span className="text-xs font-semibold text-[#4b3105]">
                        {order.status} · {order.paymentMethod}
                      </span>
                    </div>
                    <p className="text-xs text-[#6c501e]">
                      {order.createdAt} ·{' '}
                      {order.fulfillment === 'delivery' ? 'Addis Delivery' : 'Café Pickup'}
                    </p>
                    <p className="text-xs text-[#3e2b0a]">{order.addressOrBranch}</p>
                    <ul className="border-t border-[#efe4bb] pt-2 space-y-1 text-xs text-[#2c1d05]">
                      {order.items.map((item) => (
                        <li key={item.cartKey} className="flex justify-between gap-2">
                          <span>
                            {item.quantity}× {item.name}
                          </span>
                          <span className="tabular-nums font-medium">
                            {formatETB(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-[#efe4bb] pt-2 flex justify-between text-sm font-bold text-[#2c1d05]">
                      <span>Total Paid</span>
                      <span className="tabular-nums">{formatETB(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : step === 'confirmed' && latestOrder ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2
                className="w-14 h-14 mx-auto text-[#3d5a1c]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-[#2c1d05]">
                  Order {latestOrder.orderNumber} Confirmed
                </h3>
                <p className="text-sm text-[#5c4318] mt-1">
                  Thank you, {latestOrder.customerName}. Our roasters are preparing your order.
                </p>
              </div>
              <div className="text-left bg-white border border-[#d6c585] p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6c501e]">Fulfillment</span>
                  <span className="font-semibold text-[#2c1d05]">
                    {latestOrder.fulfillment === 'delivery' ? 'Addis Delivery' : 'Branch Pickup'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6c501e] shrink-0">Location</span>
                  <span className="text-right text-[#2c1d05]">{latestOrder.addressOrBranch}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c501e]">Payment</span>
                  <span className="font-semibold text-[#2c1d05]">{latestOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#efe4bb] font-bold text-base">
                  <span>Total</span>
                  <span className="tabular-nums">{formatETB(latestOrder.total)}</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="flex-1 py-2.5 px-4 border border-[#4b3105] text-[#4b3105] text-xs font-semibold uppercase tracking-[0.07em] hover:bg-[#f4eed8] cursor-pointer"
                >
                  View Order History
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('bag');
                    onClose();
                  }}
                  className="flex-1 py-2.5 px-4 bg-[#4b3105] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.07em] hover:bg-[#352203] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 text-[#5c4318]">
              <Coffee className="w-10 h-10 mx-auto mb-3 opacity-60" aria-hidden="true" />
              <p className="font-display text-xl font-semibold text-[#2c1d05]">Your bag is empty</p>
              <p className="text-sm mt-1.5 max-w-xs mx-auto">
                Add roasted Ethiopian coffee tins, traditional jebena service, or warm pastries to
                begin your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-6 py-2.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                Browse Menu &amp; Shop
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              {/* Fulfillment Switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#ede4c2] border border-[#d6c585]">
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2 text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-[#4b3105] text-[#fdf9ec]'
                      : 'text-[#3e2b0a] hover:bg-[#e5d8a8]'
                  }`}
                >
                  Addis Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2 text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-[#4b3105] text-[#fdf9ec]'
                      : 'text-[#3e2b0a] hover:bg-[#e5d8a8]'
                  }`}
                >
                  Café Pickup
                </button>
              </div>

              {fulfillment === 'delivery' && remainingForFreeDelivery > 0 && (
                <p className="text-xs text-[#5c4318] bg-[#f4eed8] border border-[#dfd09a] px-3 py-2">
                  Add <strong className="tabular-nums">{formatETB(remainingForFreeDelivery)}</strong>{' '}
                  more for free Addis Ababa delivery.
                </p>
              )}

              {fulfillment === 'pickup' && (
                <div className="bg-[#f4eed8] border border-[#dfd09a] px-3 py-2.5">
                  <label
                    htmlFor="pickup-branch"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                  >
                    Pickup Location
                  </label>
                  <select
                    id="pickup-branch"
                    value={selectedBranchId}
                    onChange={(e) => onSelectBranch(e.target.value)}
                    className="w-full bg-white border border-[#cbb873] px-2.5 py-2 text-sm text-[#2c1d05]"
                  >
                    {BRANCH_LOCATIONS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.neighborhood})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Cart Items */}
              <ul className="divide-y divide-[#e5d8a8] border-y border-[#e5d8a8]">
                {items.map((item) => {
                  const optionSummary = Object.values(item.selectedOptions).join(' · ');
                  return (
                    <li key={item.cartKey} className="py-3.5 flex gap-3">
                      <div className="w-16 h-16 shrink-0 bg-[#f4eed8] border border-[#d6c585] overflow-hidden flex items-center justify-center">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Coffee className="w-6 h-6 text-[#5c4318]" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#2c1d05] leading-snug">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#7a5d29] hover:text-[#7c1f16] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                        {optionSummary && (
                          <p className="text-xs text-[#6c501e] mt-0.5 truncate">{optionSummary}</p>
                        )}
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#cbb873] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#f4eed8] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#f4eed8] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#2c1d05] tabular-nums">
                            {formatETB(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            /* Checkout Form Step */
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#e5d8a8]">
                <h3 className="font-display text-lg font-bold text-[#2c1d05]">Delivery Details</h3>
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="text-xs font-semibold text-[#5c4318] underline hover:text-[#2c1d05] cursor-pointer"
                >
                  Edit Bag
                </button>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#7c1f16] bg-[#fbe9e7] border border-[#e5a59e] px-3 py-2"
                >
                  {errorMsg}
                </p>
              )}

              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                >
                  Full Name
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Selamawit Tadesse"
                  className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                >
                  Ethiopian Phone Number
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+251 911 234 567"
                  className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05] tabular-nums"
                />
              </div>

              {fulfillment === 'delivery' ? (
                <>
                  <div>
                    <label
                      htmlFor="order-subcity"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                    >
                      Addis Ababa Sub-City
                    </label>
                    <select
                      id="order-subcity"
                      value={subcity}
                      onChange={(e) => setSubcity(e.target.value)}
                      className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05]"
                    >
                      {ADDIS_SUBCITIES.map((sc) => (
                        <option key={sc} value={sc}>
                          {sc}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                    >
                      Street / Landmark / Apt
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      required
                      value={streetNote}
                      onChange={(e) => setStreetNote(e.target.value)}
                      placeholder="Near Bole Brass Hospital, Building B, Floor 2"
                      className="w-full bg-white border border-[#cbb873] px-3 py-2 text-sm text-[#2c1d05] resize-none"
                    />
                  </div>
                </>
              ) : (
                <div className="bg-[#f4eed8] border border-[#d6c585] p-3 text-xs text-[#3e2b0a]">
                  <p className="font-semibold text-[#2c1d05]">Pickup from {selectedBranch.name}</p>
                  <p className="mt-0.5">{selectedBranch.address}</p>
                  <p className="mt-0.5">{selectedBranch.hours}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-2">
                  Payment Method
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {(['Telebirr', 'CBE Birr', 'Cash on Delivery'] as PaymentMethod[]).map(
                    (method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`px-3.5 py-2.5 text-left text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between ${
                          paymentMethod === method
                            ? 'bg-[#4b3105] text-[#fdf9ec] border-[#4b3105]'
                            : 'bg-white text-[#2c1d05] border-[#cbb873] hover:border-[#4b3105]'
                        }`}
                      >
                        <span>{method}</span>
                        <span
                          className={`text-xs ${
                            paymentMethod === method ? 'text-[#e2ce73]' : 'text-[#6c501e]'
                          }`}
                        >
                          {method === 'Cash on Delivery' ? 'Pay on arrival' : 'Instant ETB'}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Totals & Action */}
        {activeTab === 'cart' && items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#c9b468] bg-[#f4eed8] px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-sm text-[#3e2b0a]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatETB(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>VAT (15%)</span>
                <span className="tabular-nums font-medium">{formatETB(vat)}</span>
              </div>
              <div className="flex justify-between">
                <span>{fulfillment === 'pickup' ? 'Café Pickup' : 'Addis Delivery'}</span>
                <span className="tabular-nums font-medium">
                  {deliveryFee === 0 ? 'Free' : formatETB(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#d6c585] text-base font-bold text-[#2c1d05]">
                <span>Total</span>
                <span className="tabular-nums">{formatETB(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
              >
                Place Order · {formatETB(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
