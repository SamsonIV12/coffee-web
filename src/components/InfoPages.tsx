import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  COFFEE_ORIGINS,
  DELIVERY_FEE_ETB,
  FREE_DELIVERY_THRESHOLD_ETB,
  formatETB,
} from '../data/catalog';
import { OrderRecord, PageRoute, ShopCategory } from '../types';
import { HeritagePlaque } from './HeritagePlaque';

interface AboutPageProps {
  onNavigate: (route: PageRoute, opts?: { shopCategory?: ShopCategory }) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => (
  <section className="py-10 sm:py-14">
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
      <HeritagePlaque
        title="Our Addis Ababa Heritage"
        subtitle="Serving traditional clay-pot jebena coffee and small-batch highland roasts on Churchill Avenue since 1953."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 overflow-hidden border border-[#c9a94e] bg-[#2c1d05] shadow-md">
          <img
            src="/assets/ethiopian/ceremony_5.jpg"
            alt="Traditional Ethiopian black clay jebena pot warming over glowing embers"
            referrerPolicy="no-referrer"
            className="w-full h-72 sm:h-96 lg:h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 bg-[#fcf9ef]/95 border border-[#c5af58] p-6 sm:p-8 shadow-md flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#6c501e]">
              Est. 1953 · Piazza, Addis Ababa
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2c1d05]">
              Three generations of roasting in Ethiopia.
            </h3>
            <p className="text-sm sm:text-[15px] text-[#3d2b0b] leading-relaxed">
              Zemen Buna began as a modest corner coffee counter in Piazza, where neighborhood
              elders, travelers, and merchants gathered each morning for a 45-birr cup of strong
              jebena buna and toasted barley kolo. Today, our family roastery sources directly from
              smallholder washing stations across Yirgacheffe, Harar, Sidama, and Kafa—keeping local
              Ethiopian prices fair while celebrating timeless ceremony.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('ceremony')}
              className="px-5 py-2.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
            >
              Explore the Ceremony
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop', { shopCategory: 'Coffee & Beans' })}
              className="px-5 py-2.5 border border-[#4b3105] text-[#2c1d05] hover:bg-[#f0e6c4] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
            >
              Shop Roasted Beans
            </button>
          </div>
        </div>
      </div>

      {/* Ethiopian Origin Regions Table */}
      <div className="bg-[#fcf9ef]/95 border border-[#c5af58] p-6 sm:p-8 shadow-md">
        <h3 className="font-display text-2xl font-bold text-[#2c1d05] mb-5">
          Our Ethiopian Coffee Origins
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#c5af58] text-xs uppercase tracking-[0.07em] text-[#5c4318]">
                <th className="py-3 pr-4">Region</th>
                <th className="py-3 pr-4">Altitude</th>
                <th className="py-3 pr-4">Process</th>
                <th className="py-3">Tasting Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5d8a8] text-[#2c1d05]">
              {COFFEE_ORIGINS.map((origin) => (
                <tr key={origin.region}>
                  <td className="py-3.5 pr-4 font-semibold">{origin.region}</td>
                  <td className="py-3.5 pr-4 tabular-nums">{origin.altitude}</td>
                  <td className="py-3.5 pr-4">{origin.process}</td>
                  <td className="py-3.5 text-[#3d2b0b]">{origin.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
);

export const CeremonyPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const steps = [
    {
      num: '01',
      title: 'Washing & Pan Roasting',
      desc: 'Fresh green arabica beans are rinsed clean, scattered over a flat metal pan above glowing acacia charcoal, and stirred steadily until glossy dark brown.',
    },
    {
      num: '02',
      title: 'Frankincense & Grinding',
      desc: 'Aromatic white etan incense perfumes the room as warm beans are passed for guests to inhale, then crushed finely in a traditional wooden mukecha mortar.',
    },
    {
      num: '03',
      title: 'Abol, Tona & Baraka',
      desc: 'Brewed inside the clay jebena and poured high into porcelain sini cups across three rounds: Abol (bold first pull), Tona (balanced second), and Baraka (blessing third).',
    },
  ];

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <HeritagePlaque
          title="The Ethiopian Coffee Ceremony"
          subtitle="Buna is hospitality, conversation, and blessing — shared across three unhurried pours."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <article
              key={step.num}
              className="bg-[#fcf9ef]/95 border border-[#c5af58] p-6 shadow-md space-y-3"
            >
              <span className="font-display text-2xl font-bold text-[#6c501e] tabular-nums">
                {step.num}.
              </span>
              <h3 className="font-display text-xl font-bold text-[#2c1d05]">{step.title}</h3>
              <p className="text-sm text-[#3d2b0b] leading-relaxed">{step.desc}</p>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="overflow-hidden border border-[#c9a94e] bg-[#2c1d05] shadow-md">
            <img
              src="/assets/ethiopian/ceremony_3.jpg"
              alt="Traditional Ethiopian coffee beans roasting beside a clay jebena"
              referrerPolicy="no-referrer"
              className="w-full h-72 sm:h-80 object-cover"
            />
          </div>
          <div className="bg-[#fcf9ef]/95 border border-[#c5af58] p-6 sm:p-8 shadow-md flex flex-col justify-center gap-4">
            <h3 className="font-display text-2xl font-bold text-[#2c1d05]">
              Host the Ceremony at Home
            </h3>
            <p className="text-sm text-[#3d2b0b] leading-relaxed">
              Order a complete clay jebena pot, matching sini cup set, raw green Kafa coffee beans,
              and woven kolo basket delivered right to your door in Addis Ababa.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('shop', { shopCategory: 'Jebena & Sini' })}
                className="px-5 py-2.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                Shop Jebena &amp; Sini Sets
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="px-5 py-2.5 border border-[#4b3105] text-[#2c1d05] hover:bg-[#f0e6c4] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                Order Café Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface LocationsPageProps {
  selectedBranchId: string;
  onChoosePickupBranch: (branchId: string) => void;
}

export const LocationsPage: React.FC<LocationsPageProps> = ({
  selectedBranchId,
  onChoosePickupBranch,
}) => (
  <section className="py-10 sm:py-14">
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
      <HeritagePlaque
        title="Visit Our Addis Ababa Houses"
        subtitle={`Order online for express pickup at any branch or local courier delivery (${formatETB(DELIVERY_FEE_ETB)}, free over ${formatETB(FREE_DELIVERY_THRESHOLD_ETB)}).`}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BRANCH_LOCATIONS.map((branch) => {
          const isSelected = branch.id === selectedBranchId;
          return (
            <article
              key={branch.id}
              className={`bg-[#fcf9ef]/95 border p-6 shadow-md flex flex-col justify-between gap-5 ${
                isSelected ? 'border-[#4b3105] ring-2 ring-[#e2ce73]' : 'border-[#c5af58]'
              }`}
            >
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.07em] text-[#6c501e]">
                    {branch.neighborhood}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#2c1d05] mt-1">
                    {branch.name}
                  </h3>
                </div>
                <p className="text-sm text-[#3d2b0b] leading-relaxed">{branch.specialty}</p>
                <div className="space-y-1.5 text-xs text-[#52390e] pt-1">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#4b3105]" aria-hidden="true" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0 text-[#4b3105]" aria-hidden="true" />
                    <span>{branch.hours}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="w-4 h-4 shrink-0 text-[#4b3105]" aria-hidden="true" />
                    <span>{branch.phone}</span>
                  </p>
                </div>
                <p className="text-[11px] text-[#6c501e] pt-2 border-t border-[#e5d8a8]">
                  <strong className="text-[#2c1d05]">Delivery Zone:</strong> {branch.deliveryZone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChoosePickupBranch(branch.id)}
                className="w-full py-2.5 px-4 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                {isSelected ? 'Selected for Pickup' : 'Order for Pickup Here'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailOrPhone.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmailOrPhone('');
    setMessage('');
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <HeritagePlaque
          title="Contact & Wholesale Orders"
          subtitle="Questions about online orders, office coffee supply, holiday gift baskets, or custom jebena sets? We are happy to help."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#fcf9ef]/95 border border-[#c5af58] p-6 sm:p-8 shadow-md">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 mx-auto text-[#3d5a1c]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#2c1d05]">Message Sent</h3>
                <p className="text-sm text-[#3d2b0b] max-w-md mx-auto">
                  Thank you for reaching out to Zemen Buna. Our Piazza team will respond within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-5 py-2.5 bg-[#4b3105] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#2c1d05] mb-2">
                  Send Us a Message
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dawit Kebede"
                      className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="contact-phone"
                      type="text"
                      required
                      value={emailOrPhone}
                      onChange={(e) => setEmailOrPhone(e.target.value)}
                      placeholder="+251 911 234 567"
                      className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05]"
                  >
                    <option>General Inquiry</option>
                    <option>Order &amp; Delivery Question</option>
                    <option>Wholesale Office Coffee Supply</option>
                    <option>Holiday Gift Baskets &amp; Events</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#5c4318] mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="w-full bg-white border border-[#cbb873] px-3 py-2.5 text-sm text-[#2c1d05]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#fcf9ef]/95 border border-[#c5af58] p-6 sm:p-8 shadow-md space-y-6">
            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-[#2c1d05]">Customer Care</h3>
              <p className="flex items-center gap-2 text-sm text-[#3d2b0b] tabular-nums">
                <Phone className="w-4 h-4 text-[#4b3105]" aria-hidden="true" />
                <span>+251 11 155 4820</span>
              </p>
              <p className="flex items-center gap-2 text-sm text-[#3d2b0b]">
                <Mail className="w-4 h-4 text-[#4b3105]" aria-hidden="true" />
                <span>orders@zemenbuna.et</span>
              </p>
              <p className="flex items-start gap-2 text-sm text-[#3d2b0b]">
                <MapPin className="w-4 h-4 text-[#4b3105] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Churchill Avenue, Piazza, Addis Ababa, Ethiopia</span>
              </p>
            </div>

            <div className="pt-5 border-t border-[#e5d8a8] space-y-3 text-xs text-[#3d2b0b]">
              <h4 className="font-display text-base font-bold text-[#2c1d05]">
                Shipping &amp; Payment FAQ
              </h4>
              <p>
                <strong>Delivery Fee:</strong> {formatETB(DELIVERY_FEE_ETB)} flat rate across Addis
                Ababa. Free delivery on orders over {formatETB(FREE_DELIVERY_THRESHOLD_ETB)}.
              </p>
              <p>
                <strong>Payment Methods:</strong> Telebirr, CBE Birr, or Cash on Delivery upon
                arrival.
              </p>
              <p>
                <strong>Custom Grinding:</strong> Every bag of Yirgacheffe or Harar can be ground
                fresh for jebena, moka pot, or espresso at no extra charge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface OrdersPageProps {
  orders: OrderRecord[];
  onNavigate: (route: PageRoute, opts?: { shopCategory?: ShopCategory }) => void;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({ orders, onNavigate }) => (
  <section className="py-10 sm:py-14">
    <div className="mx-auto max-w-[960px] px-4 sm:px-6 space-y-8">
      <HeritagePlaque
        title="My Order History"
        subtitle="Track all Zemen Buna online orders placed from this device."
      />

      {orders.length === 0 ? (
        <div className="bg-[#fcf9ef]/95 border border-[#c5af58] p-12 text-center shadow-md space-y-4">
          <Clock className="w-10 h-10 mx-auto text-[#6c501e]" aria-hidden="true" />
          <p className="font-display text-xl font-bold text-[#2c1d05]">No orders yet</p>
          <p className="text-sm text-[#5c4318]">
            Browse our shop or café menu to place your first Addis Ababa order.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop', { shopCategory: 'All' })}
            className="px-6 py-2.5 bg-[#4b3105] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.orderNumber}
              className="bg-[#fcf9ef]/95 border border-[#c5af58] p-6 shadow-md space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#2c1d05] tabular-nums">
                  Order {order.orderNumber}
                </h3>
                <span className="text-xs font-semibold text-[#4b3105]">
                  {order.status} · {order.paymentMethod}
                </span>
              </div>
              <p className="text-xs text-[#6c501e]">
                {order.createdAt} ·{' '}
                {order.fulfillment === 'delivery' ? 'Addis Delivery' : 'Café Pickup'} ·{' '}
                {order.addressOrBranch}
              </p>
              <ul className="divide-y divide-[#e5d8a8] border-y border-[#e5d8a8] text-sm">
                {order.items.map((item) => (
                  <li key={item.cartKey} className="py-2 flex justify-between gap-4">
                    <span>
                      {item.quantity}× {item.name}
                    </span>
                    <span className="tabular-nums font-semibold">
                      {formatETB(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between text-base font-bold text-[#2c1d05]">
                <span>Total (incl. VAT &amp; delivery)</span>
                <span className="tabular-nums">{formatETB(order.total)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  </section>
);

type FaqCategory = 'All' | 'Ordering & Delivery' | 'Payments' | 'Coffee & Brewing' | 'Gifts & Care';

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Ordering & Delivery',
  'Payments',
  'Coffee & Brewing',
  'Gifts & Care',
];

const FAQ_ITEMS: {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}[] = [
  {
    id: 'delivery-areas',
    category: 'Ordering & Delivery',
    question: 'Which areas of Addis Ababa do you deliver to, and how much does delivery cost?',
    answer: `We deliver same-day across Bole, Arada (Piazza), Kirkos (Kazanchis), Yeka, Lideta, Gulele, and Nifas Silk-Lafto. Standard delivery is ${formatETB(DELIVERY_FEE_ETB)} flat rate, and orders of ${formatETB(FREE_DELIVERY_THRESHOLD_ETB)} or more qualify for free Addis Ababa delivery.`,
  },
  {
    id: 'pickup-speed',
    category: 'Ordering & Delivery',
    question: 'How fast is Café Pickup ready after I place an online order?',
    answer:
      'Drinks and fresh pastries are typically ready within 15–20 minutes at our Piazza Heritage House, Bole Medhanialem Roastery, or Kazanchis Garden Stand. Roasted bean bags and jebena sets are packed right away and held for up to 48 hours.',
  },
  {
    id: 'delivery-time',
    category: 'Ordering & Delivery',
    question: 'When are deliveries dispatched?',
    answer:
      'Orders placed before 5:00 PM are delivered the same day, usually within 45–90 minutes depending on traffic. Orders placed after 5:00 PM are dispatched first thing the following morning starting at 8:00 AM.',
  },
  {
    id: 'payment-methods',
    category: 'Payments',
    question: 'Which payment methods do you accept?',
    answer:
      'You can pay seamlessly in Ethiopian Birr (ETB) using Telebirr, CBE Birr, or Cash on Delivery when your order arrives at your home or office.',
  },
  {
    id: 'vat-receipt',
    category: 'Payments',
    question: 'Are prices inclusive of VAT, and do you provide receipts?',
    answer:
      'Every order summary shows your exact subtotal, 15% VAT, and delivery fee in ETB before you confirm checkout. Printed VAT receipts are available for both retail and corporate office orders upon request.',
  },
  {
    id: 'local-pricing',
    category: 'Payments',
    question: 'Why are your prices lower than some hotel cafés?',
    answer:
      'We roast directly in Addis Ababa and source green beans from Ethiopian highland washing stations without middlemen. Our menu reflects everyday local Addis rates—from ETB 45 for a traditional sini cup to ETB 1,550–1,650 per kg for freshly roasted beans.',
  },
  {
    id: 'grind-options',
    category: 'Coffee & Brewing',
    question: 'Can you grind my coffee beans for a jebena or moka pot?',
    answer:
      'Yes! On every roasted coffee bag you can select Whole Bean, Jebena Fine, or Espresso / Moka grind at no additional cost. Beans are ground just before dispatch to lock in aroma.',
  },
  {
    id: 'green-beans',
    category: 'Coffee & Brewing',
    question: 'Do you sell unroasted green beans for home pan roasting?',
    answer:
      'Yes. Our Kafa Raw Green Coffee is available in 1kg and 2kg household packs, cleaned and hand-sorted so you can roast them fresh over charcoal at home for holidays or daily buna.',
  },
  {
    id: 'fasting-options',
    category: 'Coffee & Brewing',
    question: 'Do you offer fasting (ye tsom) options?',
    answer:
      'Absolutely. Our Addis Macchiato can be made with soy milk, Tef Chechebsa can be prepared with berbere and olive oil instead of butter, and our traditional buna, spris, qeshir, and roasted kolo are naturally dairy-free.',
  },
  {
    id: 'jebena-care',
    category: 'Gifts & Care',
    question: 'How should I season and care for a new clay jebena pot?',
    answer:
      'Before first use, rinse your jebena with warm water and simmer water with a spoon of coffee grounds or crushed garlic once to seal the clay pores. Always let it cool completely before rinsing, and never use harsh dish soap inside clay pots.',
  },
  {
    id: 'gift-baskets',
    category: 'Gifts & Care',
    question: 'Can I customize a holiday gift basket for Enkutatash, weddings, or offices?',
    answer:
      'Yes! Choose your preferred cup set size and coffee origin directly on the Painted Jebena & Sini Set or Holiday Buna Gift Basket, or reach out via our Contact page for custom corporate branding and bulk quantities.',
  },
  {
    id: 'wholesale',
    category: 'Gifts & Care',
    question: 'Do you supply offices, restaurants, and events in Addis Ababa?',
    answer:
      'Yes. We offer recurring weekly roasted bean deliveries, bulk kolo packs, and traditional ceremony catering for offices and gatherings. Message us through the Contact page for wholesale pricing.',
  },
];

export const FaqPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 space-y-8">
        <HeritagePlaque
          title="Frequently Asked Questions"
          subtitle="Quick answers on Addis Ababa delivery, ETB payments, coffee grinding, jebena care, and gift baskets."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {FAQ_CATEGORIES.map((category) => {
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

        {/* Accessible Accordion List */}
        <div className="bg-[#fcf9ef]/95 border border-[#c5af58] shadow-xl divide-y divide-[#e5d8a8]">
          {visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="transition-colors">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#f7f1dc] transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[11px] font-medium text-[#755720] mb-0.5">{faq.category}</p>
                    <span className="font-display text-base sm:text-lg font-bold text-[#2c1d05] leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-[#4b3105] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#3d2b0b] leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Helpful CTA Box */}
        <div className="bg-[#fcf9ef]/95 border border-[#c5af58] p-6 sm:p-7 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-[#2c1d05]">
              Still have a question?
            </h3>
            <p className="text-sm text-[#3d2b0b] mt-1">
              Call our Piazza counter at <span className="tabular-nums font-medium">+251 11 155 4820</span> or send us a message.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 bg-[#4b3105] hover:bg-[#352203] text-[#fdf9ec] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer whitespace-nowrap shrink-0"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};
