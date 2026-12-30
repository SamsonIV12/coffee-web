export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'menu'
  | 'about'
  | 'ceremony'
  | 'locations'
  | 'contact'
  | 'faq'
  | 'orders';

export type MenuCategory =
  | 'All'
  | 'Traditional Jebena'
  | 'Hot Coffee'
  | 'Pastries & Treats';

export type ShopCategory =
  | 'All'
  | 'Coffee & Beans'
  | 'Jebena & Sini'
  | 'Pastries & Kolo'
  | 'Gift Baskets'
  | 'Souvenirs & Towels';

export interface OptionChoice {
  label: string;
  priceDelta: number;
}

export interface OptionGroup {
  name: string;
  choices: OptionChoice[];
}

export interface CatalogItem {
  id: string;
  name: string;
  localName?: string;
  category: Exclude<MenuCategory, 'All'> | Exclude<ShopCategory, 'All'>;
  shopCategory?: Exclude<ShopCategory, 'All'>;
  menuCategory?: Exclude<MenuCategory, 'All'>;
  origin?: string;
  roastLevel?: string;
  description: string;
  longDescription?: string;
  basePrice: number;
  priceRangeLabel?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  ctaLabel?: 'ADD TO CART' | 'SELECT OPTIONS';
  inStock?: boolean;
  optionGroups?: OptionGroup[];
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  image?: string;
  unitPrice: number;
  quantity: number;
  selectedOptions: Record<string, string>;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'Telebirr' | 'CBE Birr' | 'Cash on Delivery';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  fulfillment: FulfillmentType;
  paymentMethod: PaymentMethod;
  customerName: string;
  phone: string;
  addressOrBranch: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  vat: number;
  total: number;
  status: 'Confirmed' | 'Roasting & Preparing' | 'Ready';
}

export interface BranchLocation {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  hours: string;
  phone: string;
  specialty: string;
  deliveryZone: string;
}
