import { BranchLocation, CatalogItem, MenuCategory, ShopCategory } from '../types';

export const DELIVERY_FEE_ETB = 100;
export const FREE_DELIVERY_THRESHOLD_ETB = 1200;
export const VAT_RATE = 0.15;

export function formatETB(amount: number): string {
  return `ETB ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Traditional Jebena',
  'Hot Coffee',
  'Pastries & Treats',
];

export const SHOP_CATEGORIES: ShopCategory[] = [
  'All',
  'Coffee & Beans',
  'Jebena & Sini',
  'Pastries & Kolo',
  'Gift Baskets',
  'Souvenirs & Towels',
];

export const SHOP_CATEGORY_CARDS: {
  id: Exclude<ShopCategory, 'All'>;
  title: string;
  localTitle: string;
  subtitle: string;
  image: string;
}[] = [
  {
    id: 'Coffee & Beans',
    title: 'Coffee & Beans',
    localTitle: 'የተቆላ ቡና',
    subtitle: 'Yirgacheffe, Harar, Sidama & Kafa — from ETB 420 / 250g',
    image: '/assets/ethiopian/menu_beans.jpg',
  },
  {
    id: 'Jebena & Sini',
    title: 'Jebena & Sini',
    localTitle: 'ጀበና እና ሲኒ',
    subtitle: 'Handcrafted clay pots & traditional cup sets — from ETB 350',
    image: '/assets/ethiopian/ceremony_4.jpg',
  },
  {
    id: 'Pastries & Kolo',
    title: 'Pastries & Kolo',
    localTitle: 'ቆሎ እና አምባሻ',
    subtitle: 'Roasted barley kolo, spiced ambasha & bombolino — from ETB 75',
    image: '/assets/ethiopian/ceremony_2.jpg',
  },
  {
    id: 'Gift Baskets',
    title: 'Gift Baskets & Sets',
    localTitle: 'የስጦታ ስብስብ',
    subtitle: 'Curated woven ceremony baskets & home kits — from ETB 1,150',
    image: '/assets/ethiopian/ceremony_3.jpg',
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'piazza',
    name: 'Piazza Heritage House',
    neighborhood: 'Arada · Piazza',
    address: 'Churchill Avenue, Opposite Taitu Square, Addis Ababa',
    hours: 'Daily · 6:30 AM – 8:30 PM',
    phone: '+251 11 155 4820',
    specialty: 'Original coal-roasted jebena bar & retail bean counter',
    deliveryZone: 'Arada, Piazza, Merkato, Sidist Kilo',
  },
  {
    id: 'bole',
    name: 'Bole Medhanialem Roastery',
    neighborhood: 'Bole',
    address: 'Cameroon Street, Next to Edna Mall Courtyard, Addis Ababa',
    hours: 'Daily · 7:00 AM – 9:30 PM',
    phone: '+251 11 662 3914',
    specialty: 'Small-batch Yirgacheffe & Harar drum roasting',
    deliveryZone: 'Bole, Gerji, CMC, Ayat',
  },
  {
    id: 'kazanchis',
    name: 'Kazanchis Garden Stand',
    neighborhood: 'Kirkos · Kazanchis',
    address: 'Tito Street, Near ECA Gate 2, Addis Ababa',
    hours: 'Mon – Sat · 7:00 AM – 7:30 PM',
    phone: '+251 11 515 7402',
    specialty: 'Express macchiato window & warm morning pastries',
    deliveryZone: 'Kazanchis, Kirkos, Sarbet, Old Airport',
  },
];

export const COFFEE_ORIGINS = [
  {
    region: 'Yirgacheffe (Gedeb)',
    altitude: '1,900 – 2,200 m',
    process: 'Washed',
    notes: 'Jasmine, bergamot, honeyed lemon',
  },
  {
    region: 'Harar (Eastern Highlands)',
    altitude: '1,700 – 2,000 m',
    process: 'Sun-Dried Natural',
    notes: 'Wild blueberry, dark cocoa, warm spice',
  },
  {
    region: 'Sidama (Bensa)',
    altitude: '1,800 – 2,150 m',
    process: 'Washed & Natural',
    notes: 'Ripe peach, brown sugar, smooth body',
  },
  {
    region: 'Kafa Forest',
    altitude: '1,650 – 1,950 m',
    process: 'Wild Shade-Grown',
    notes: 'Roasted almond, dried fig, herbal finish',
  },
];

/**
 * All prices reflect real 2025/2026 local Addis Ababa market rates (ETB):
 * - Street/local jebena buna cup: 30–60 ETB -> 45 ETB
 * - Café macchiato: 180–220 ETB -> 180 ETB
 * - Café espresso: 130–160 ETB -> 130 ETB
 * - Local bakery bombolino: 70–85 ETB -> 75 ETB
 * - Ambasha medium loaf: 115–240 ETB -> 140 ETB
 * - Chechebsa breakfast: 330–450 ETB -> 330 ETB
 * - Kolo (restaurant dish): 80 ETB | 1 kg packaged: 350–500 ETB -> 450 ETB
 * - Raw/local roasted coffee beans per kg: 1,100–1,700 ETB -> 1,550 ETB (250g: 420 ETB)
 * - Clay jebena pot (Merkato/local): 150–500 ETB -> 350 ETB
 */

export const FEATURED_PRODUCTS: CatalogItem[] = [
  {
    id: 'buna-tenadam-sini',
    name: 'Traditional Buna & Sini',
    localName: 'ቡና በጤናዳም',
    category: 'Traditional Jebena',
    menuCategory: 'Traditional Jebena',
    shopCategory: 'Jebena & Sini',
    description:
      'Freshly brewed Ethiopian buna poured into a classic floral porcelain sini cup with fragrant tenadam (rue leaf).',
    longDescription:
      'Our house signature cup brewed slowly in a burnished black clay jebena over glowing charcoal. Served piping hot in a traditional handleless porcelain sini with a sprig of fresh green tenadam (ruta chalepensis) for an unmistakable Addis aroma.',
    basePrice: 45,
    image: '/assets/ethiopian/ceremony_1.jpg',
    imageAlt: 'Traditional Ethiopian coffee served in a patterned porcelain sini cup garnished with fresh tenadam rue leaf',
    featured: true,
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'painted-jebena-set',
    name: 'Painted Jebena & Sini Set',
    localName: 'የተቀባ ጀበና እና ሲኒ',
    category: 'Jebena & Sini',
    shopCategory: 'Jebena & Sini',
    description:
      'Hand-painted clay jebena coffee pot with matching geometric sini cups, saucers, and woven mesob serving tray.',
    longDescription:
      'Handcrafted by local pottery artisans near Shiro Meda and painted in heritage geometric bands. Ideal for daily household buna or gifting during holidays such as Enkutatash, Meskel, and Genna. Choose 4 or 6 matching sini cups with saucers.',
    basePrice: 1150,
    priceRangeLabel: 'ETB 1,150 – ETB 1,550',
    image: '/assets/ethiopian/ceremony_4.jpg',
    imageAlt: 'Hand-painted traditional Ethiopian clay jebena with four matching geometric coffee cups on a woven grass tray',
    featured: true,
    inStock: true,
    ctaLabel: 'SELECT OPTIONS',
    optionGroups: [
      {
        name: 'Set Size',
        choices: [
          { label: 'Jebena + 4 Painted Sini Cups', priceDelta: 0 },
          { label: 'Jebena + 6 Painted Sini Cups', priceDelta: 400 },
        ],
      },
      {
        name: 'Pattern Style',
        choices: [
          { label: 'Classic Geometric Heritage', priceDelta: 0 },
          { label: 'Highland Terracotta Motif', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'charcoal-ceremony-service',
    name: 'Jebena Ceremony Tray',
    localName: 'የጀበና ቡና ሥነ-ሥርዓት',
    category: 'Traditional Jebena',
    menuCategory: 'Traditional Jebena',
    shopCategory: 'Gift Baskets',
    description:
      'Pan-roasted highland beans over charcoal with clay jebena, frankincense burner, and warm roasted snacks.',
    longDescription:
      'Experience all three traditional rounds—Abol, Tona, and Baraka. Our tray includes freshly washed green arabica roasted on a flat metal pan, fragrant white etan frankincense, woven grass base, and generous servings of toasted barley kolo.',
    basePrice: 220,
    image: '/assets/ethiopian/ceremony_3.jpg',
    imageAlt: 'Traditional Ethiopian coffee ceremony with charcoal-roasted coffee beans, pan, and clay jebena pot',
    featured: true,
    inStock: true,
    ctaLabel: 'ADD TO CART',
    optionGroups: [
      {
        name: 'Service Size',
        choices: [
          { label: 'Ceremony for 2', priceDelta: 0 },
          { label: 'Ceremony for 4', priceDelta: 160 },
          { label: 'Group Table for 6', priceDelta: 300 },
        ],
      },
      {
        name: 'Coffee Origin',
        choices: [
          { label: 'Local House Blend', priceDelta: 0 },
          { label: 'Yirgacheffe Washed', priceDelta: 40 },
          { label: 'Harar Sun-Dried', priceDelta: 50 },
        ],
      },
    ],
  },
  {
    id: 'woven-basket-kolo',
    name: 'Traditional Kolo Basket',
    localName: 'ቆሎ በሙዳይ',
    category: 'Pastries & Kolo',
    menuCategory: 'Pastries & Treats',
    shopCategory: 'Pastries & Kolo',
    description:
      'Golden pan-toasted Ethiopian barley, peanuts, and roasted chickpeas packed fresh in a colorful reed basket.',
    longDescription:
      'Lightly salted and slow-toasted in cast-iron pans every morning so every crunch pairs naturally with dark jebena coffee. Available in everyday bags or woven muday reed gift baskets.',
    basePrice: 160,
    image: '/assets/ethiopian/ceremony_2.jpg',
    imageAlt: 'Traditional Ethiopian roasted barley and peanut kolo served in a red, green, and black woven reed basket',
    featured: true,
    inStock: true,
    ctaLabel: 'ADD TO CART',
    optionGroups: [
      {
        name: 'Portion Size',
        choices: [
          { label: '250g Basket', priceDelta: 0 },
          { label: '500g Basket', priceDelta: 120 },
          { label: '1kg Family Pack', priceDelta: 290 },
        ],
      },
      {
        name: 'Flavor',
        choices: [
          { label: 'Classic Salted Barley & Peanut', priceDelta: 0 },
          { label: 'Lightly Spiced Berbere Blend', priceDelta: 25 },
        ],
      },
    ],
  },
];

export const CAFE_MENU_ITEMS: CatalogItem[] = [
  {
    id: 'jebena-ceremony-pot',
    name: 'Traditional Jebena Buna',
    localName: 'የጀበና ቡና',
    category: 'Traditional Jebena',
    menuCategory: 'Traditional Jebena',
    description:
      'Clay-pot brewed Abol first pull served piping hot with fresh-cut grass aromatics and warm kolo.',
    longDescription:
      'Brewed in small earthenware pots directly over acacia charcoal for deep smoky sweetness without bitterness.',
    basePrice: 180,
    image: '/assets/ethiopian/ceremony_1.jpg',
    imageAlt: 'Traditional Ethiopian coffee served in a porcelain sini cup with fresh tenadam',
    inStock: true,
    optionGroups: [
      {
        name: 'Service Size',
        choices: [
          { label: 'Single Sini Cup', priceDelta: -135 },
          { label: 'Jebena for 2', priceDelta: 0 },
          { label: 'Full Ceremony for 4', priceDelta: 140 },
        ],
      },
      {
        name: 'Spice Infusion',
        choices: [
          { label: 'Classic Pure', priceDelta: 0 },
          { label: 'Tenadam (Rue Leaf)', priceDelta: 10 },
          { label: 'Cardamom & Clove', priceDelta: 20 },
        ],
      },
    ],
  },
  {
    id: 'addis-macchiato',
    name: 'Addis Macchiato',
    localName: 'ማኪያቶ',
    category: 'Hot Coffee',
    menuCategory: 'Hot Coffee',
    description:
      'Rich highland espresso topped generously with velvety steamed farm milk in a classic glass cup.',
    basePrice: 180,
    image: '/assets/ethiopian/menu_macchiato.jpg',
    imageAlt: 'Addis Macchiato espresso layered with steamed milk in a clear glass cup',
    inStock: true,
    optionGroups: [
      {
        name: 'Size',
        choices: [
          { label: 'Single Shot', priceDelta: 0 },
          { label: 'Double Shot', priceDelta: 40 },
        ],
      },
      {
        name: 'Milk Choice',
        choices: [
          { label: 'Fresh Whole Milk', priceDelta: 0 },
          { label: 'Fasting (Soy Milk)', priceDelta: 50 },
        ],
      },
    ],
  },
  {
    id: 'spris-layered',
    name: 'Spris (Coffee & Tea)',
    localName: 'ስፕሪስ',
    category: 'Hot Coffee',
    menuCategory: 'Hot Coffee',
    description:
      'Classic Addis blend: half spiced black Ethiopian tea, half bold espresso poured neatly in a glass.',
    basePrice: 75,
    image: '/assets/ethiopian/menu_spris.jpg',
    imageAlt: 'Spiced black tea and coffee served in a patterned glass cup',
    inStock: true,
  },
  {
    id: 'spiced-buna-qeshir',
    name: 'Qeshir Ginger Coffee',
    localName: 'ቅሽር ቡና',
    category: 'Traditional Jebena',
    menuCategory: 'Traditional Jebena',
    description:
      'Warming infusion of dried coffee husks simmered with crushed fresh ginger root and spices.',
    basePrice: 90,
    image: '/assets/ethiopian/menu_qeshir.jpg',
    imageAlt: 'Hot ginger herbal infusion served in a clear glass with fresh ginger slices',
    inStock: true,
    optionGroups: [
      {
        name: 'Sweetness',
        choices: [
          { label: 'Raw Cane Sugar', priceDelta: 0 },
          { label: 'Wild Highland Honey', priceDelta: 40 },
          { label: 'No Sugar', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'sidama-pour-over',
    name: 'Sidama Hand Pour-Over',
    localName: 'ሲዳማ ቡና',
    category: 'Hot Coffee',
    menuCategory: 'Hot Coffee',
    description:
      'Slow-dripped Bensa highland single origin highlighting peach, cacao nibs, and caramel sweetness.',
    basePrice: 220,
    image: '/assets/ethiopian/menu_pourover.jpg',
    imageAlt: 'Glass pour-over coffee carafe beside a ceramic cup',
    inStock: true,
    optionGroups: [
      {
        name: 'Serving',
        choices: [
          { label: 'Hot Carafe (300ml)', priceDelta: 0 },
          { label: 'Iced Over Ice', priceDelta: 25 },
        ],
      },
    ],
  },
  {
    id: 'tenadam-espresso',
    name: 'Piazza Espresso',
    localName: 'ኤስፕሬሶ',
    category: 'Hot Coffee',
    menuCategory: 'Hot Coffee',
    description:
      'Thick, dark-roasted Ethiopian blend pulled with syrupy crema and served with a glass of water.',
    basePrice: 130,
    image: '/assets/ethiopian/menu_espresso.jpg',
    imageAlt: 'Fresh espresso shot with rich golden crema swirls',
    inStock: true,
    optionGroups: [
      {
        name: 'Shots',
        choices: [
          { label: 'Single Espresso', priceDelta: 0 },
          { label: 'Double Espresso', priceDelta: 40 },
        ],
      },
    ],
  },
  {
    id: 'warm-bombolino',
    name: 'Fresh Bombolino',
    localName: 'ቦምቦሊኖ',
    category: 'Pastries & Treats',
    menuCategory: 'Pastries & Treats',
    description:
      'Soft Addis morning doughnut fried golden and dusted in warm cane sugar — baked fresh every hour.',
    basePrice: 75,
    image: '/assets/ethiopian/menu_bombolino.jpg',
    imageAlt: 'Warm golden bombolino pastries dusted in sugar with custard cream',
    inStock: true,
    optionGroups: [
      {
        name: 'Pack Size',
        choices: [
          { label: 'Single Piece', priceDelta: 0 },
          { label: 'Box of 3', priceDelta: 135 },
          { label: 'Box of 6', priceDelta: 325 },
        ],
      },
      {
        name: 'Filling',
        choices: [
          { label: 'Classic Sugar Dust', priceDelta: 0 },
          { label: 'Cardamom Custard', priceDelta: 30 },
        ],
      },
    ],
  },
  {
    id: 'ambasha-honey',
    name: 'Spiced Ambasha Loaf',
    localName: 'አምባሻ',
    category: 'Pastries & Treats',
    menuCategory: 'Pastries & Treats',
    description:
      'Wheel-scored traditional Ethiopian cardamom bread sliced warm with honey or plain for tea.',
    basePrice: 140,
    image: '/assets/ethiopian/menu_ambasha.jpg',
    imageAlt: 'Golden traditional Ethiopian ambasha flatbread ready to slice',
    inStock: true,
  },
  {
    id: 'chechebsa-breakfast',
    name: 'Tef Chechebsa',
    localName: 'ጨጨብሳ',
    category: 'Pastries & Treats',
    menuCategory: 'Pastries & Treats',
    description:
      'Warm torn flatbread tossed in berbere spiced niter kibbeh, topped with fresh ergo yogurt or honey.',
    basePrice: 330,
    image: '/assets/ethiopian/menu_chechebsa.png',
    imageAlt: 'Ethiopian chechebsa flatbread tossed with berbere spiced butter and fresh yogurt',
    inStock: true,
    optionGroups: [
      {
        name: 'Style',
        choices: [
          { label: 'Traditional Honey & Berbere', priceDelta: 0 },
          { label: 'Fasting (Oil & Berbere)', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'kolo-tasting-tray',
    name: 'Roasted Kolo Dish',
    localName: 'ቆሎ እና ፈንዲሻ',
    category: 'Pastries & Treats',
    menuCategory: 'Pastries & Treats',
    description:
      'Crisp café plate of house-toasted barley, peanuts, and salted chickpeas beside warm popcorn.',
    basePrice: 80,
    image: '/assets/ethiopian/ceremony_2.jpg',
    imageAlt: 'Traditional toasted Ethiopian barley and peanut kolo in a handwoven basket',
    inStock: true,
  },
];

export const SHOP_CATALOG_ITEMS: CatalogItem[] = [
  ...FEATURED_PRODUCTS,
  {
    id: 'yirgacheffe-roasted-beans',
    name: 'Yirgacheffe Roasted Beans',
    localName: 'ይርጋጨፌ የተቆላ ቡና',
    category: 'Coffee & Beans',
    shopCategory: 'Coffee & Beans',
    origin: 'Gedeb, Yirgacheffe',
    roastLevel: 'Medium Light',
    description:
      'Floral washed heirloom beans with jasmine, bergamot, and clean honeyed citrus notes.',
    longDescription:
      'Sourced directly from smallholder washing stations in Gedeb at 2,000 meters. Roasted fresh each morning in Addis Ababa for bright jebena or pour-over cups.',
    basePrice: 440,
    priceRangeLabel: 'ETB 440 – ETB 1,650',
    image: '/assets/ethiopian/menu_beans.jpg',
    imageAlt: 'Freshly roasted whole Yirgacheffe Ethiopian arabica coffee beans',
    inStock: true,
    ctaLabel: 'SELECT OPTIONS',
    optionGroups: [
      {
        name: 'Weight',
        choices: [
          { label: '250g Fresh Bag', priceDelta: 0 },
          { label: '500g Bag', priceDelta: 410 },
          { label: '1kg Roaster Bag', priceDelta: 1210 },
        ],
      },
      {
        name: 'Grind',
        choices: [
          { label: 'Whole Bean', priceDelta: 0 },
          { label: 'Jebena Fine', priceDelta: 0 },
          { label: 'Espresso / Moka', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'harar-sun-dried-beans',
    name: 'Harar Dark Roast Beans',
    localName: 'ሐረር ጠቆር ቡና',
    category: 'Coffee & Beans',
    shopCategory: 'Coffee & Beans',
    origin: 'Eastern Highlands, Harar',
    roastLevel: 'Medium Dark',
    description:
      'Sun-dried eastern highland beans with deep chocolate body, wild berry aroma, and warm spice.',
    longDescription:
      'Slow-dried on raised beds in the crisp Harar breeze and drum-roasted dark for classic thick Ethiopian macchiatos and bold morning jebena pulls.',
    basePrice: 420,
    priceRangeLabel: 'ETB 420 – ETB 1,550',
    image: '/assets/ethiopian/ceremony_3.jpg',
    imageAlt: 'Freshly roasted Harar dark roast coffee beans beside a clay jebena',
    inStock: true,
    ctaLabel: 'SELECT OPTIONS',
    optionGroups: [
      {
        name: 'Weight',
        choices: [
          { label: '250g Fresh Bag', priceDelta: 0 },
          { label: '500g Bag', priceDelta: 380 },
          { label: '1kg Roaster Bag', priceDelta: 1130 },
        ],
      },
      {
        name: 'Grind',
        choices: [
          { label: 'Whole Bean', priceDelta: 0 },
          { label: 'Jebena Fine', priceDelta: 0 },
          { label: 'Espresso / Moka', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'kafa-green-beans',
    name: 'Kafa Raw Green Coffee (1kg)',
    localName: 'ያልተቆላ አረንጓዴ ቡና',
    category: 'Coffee & Beans',
    shopCategory: 'Coffee & Beans',
    origin: 'Kafa Forest',
    roastLevel: 'Unroasted Green',
    description:
      'Cleaned heirloom green arabica beans ready for traditional home pan-roasting over charcoal.',
    longDescription:
      'Hand-sorted green coffee straight from Ethiopia’s southwestern forest birthplace of arabica. Ideal for households that roast fresh every afternoon for guests and holidays.',
    basePrice: 1250,
    image: '/assets/ethiopian/ceremony_5.jpg',
    imageAlt: 'Raw green Ethiopian coffee beans beside a traditional clay jebena pot',
    inStock: true,
    ctaLabel: 'ADD TO CART',
    optionGroups: [
      {
        name: 'Weight',
        choices: [
          { label: '1kg Pack', priceDelta: 0 },
          { label: '2kg Household Pack', priceDelta: 1150 },
        ],
      },
    ],
  },
  {
    id: 'single-clay-jebena',
    name: 'Classic Clay Jebena Pot',
    localName: 'የሸክላ ጀበና',
    category: 'Jebena & Sini',
    shopCategory: 'Jebena & Sini',
    description:
      'Authentic hand-molded black earthenware Ethiopian jebena pot with woven ring stand.',
    longDescription:
      'Molded locally using traditional highland clay and slow-fired for even heat retention directly over glowing charcoal embers.',
    basePrice: 350,
    image: '/assets/ethiopian/ceremony_5.jpg',
    imageAlt: 'Traditional black clay Ethiopian jebena pot warming over glowing embers',
    inStock: true,
    ctaLabel: 'SELECT OPTIONS',
    optionGroups: [
      {
        name: 'Size',
        choices: [
          { label: 'Medium (4–6 Sini)', priceDelta: 0 },
          { label: 'Large Holiday (8–12 Sini)', priceDelta: 150 },
        ],
      },
    ],
  },
  {
    id: 'sini-cup-set-6',
    name: 'Porcelain Sini Cup Set (6 pcs)',
    localName: 'ባህላዊ የቡና ሲኒ (6)',
    category: 'Jebena & Sini',
    shopCategory: 'Jebena & Sini',
    description:
      'Six classic handleless floral Ethiopian porcelain sini cups and matching saucers for serving buna.',
    basePrice: 480,
    image: '/assets/ethiopian/ceremony_1.jpg',
    imageAlt: 'Patterned porcelain Ethiopian sini cup and saucer with fresh tenadam',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'ambasha-bakery-loaf',
    name: 'Fresh Spiced Ambasha Loaf',
    localName: 'አምባሻ',
    category: 'Pastries & Kolo',
    shopCategory: 'Pastries & Kolo',
    description:
      'Golden scored cardamom flatbread baked fresh each morning — perfect for coffee and honey.',
    basePrice: 140,
    image: '/assets/ethiopian/menu_ambasha.jpg',
    imageAlt: 'Golden traditional Ethiopian ambasha flatbread ready to slice',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'bombolino-box-6',
    name: 'Bombolino Box (6 pcs)',
    localName: 'የቦምቦሊኖ ሳጥን (6)',
    category: 'Pastries & Kolo',
    shopCategory: 'Pastries & Kolo',
    description:
      'Six soft golden Addis doughnuts dusted in cane sugar — ideal for office tea breaks and gatherings.',
    basePrice: 400,
    image: '/assets/ethiopian/menu_bombolino.jpg',
    imageAlt: 'Freshly baked bombolino pastries dusted in powdered sugar',
    inStock: true,
    ctaLabel: 'SELECT OPTIONS',
    optionGroups: [
      {
        name: 'Filling',
        choices: [
          { label: 'Classic Sugar Dust', priceDelta: 0 },
          { label: 'Mixed Custard & Sugar', priceDelta: 90 },
        ],
      },
    ],
  },
  {
    id: 'holiday-buna-gift-basket',
    name: 'Holiday Buna Gift Basket',
    localName: 'የበዓል ቡና ስጦታ',
    category: 'Gift Baskets',
    shopCategory: 'Gift Baskets',
    description:
      'Complete woven gift set with 500g roasted Yirgacheffe, 250g kolo, clay jebena, and 4 sini cups.',
    longDescription:
      'Thoughtfully packed for Ethiopian New Year, weddings, housewarmings, and corporate gifting in Addis Ababa. Includes a handwritten greeting card on request.',
    basePrice: 1950,
    image: '/assets/ethiopian/ceremony_4.jpg',
    imageAlt: 'Complete Ethiopian holiday coffee gift set with painted jebena and sini cups',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'pour-over-carafe-kit',
    name: 'Glass Pour-Over Carafe',
    localName: 'የቡና ማጥለያ',
    category: 'Souvenirs & Towels',
    shopCategory: 'Souvenirs & Towels',
    description:
      'Heat-resistant wood-collar glass pour-over carafe for brewing bright Ethiopian single origins at home.',
    basePrice: 1650,
    image: '/assets/ethiopian/menu_pourover.jpg',
    imageAlt: 'Glass pour-over coffee carafe with wooden collar',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'piazza-glass-cups-pair',
    name: 'Heritage Macchiato Glass Pair',
    localName: 'የማኪያቶ ብርጭቆ (2)',
    category: 'Souvenirs & Towels',
    shopCategory: 'Souvenirs & Towels',
    description:
      'Two classic fluted Addis café glass cups with saucers for authentic layered macchiato and spris.',
    basePrice: 460,
    image: '/assets/ethiopian/menu_macchiato.jpg',
    imageAlt: 'Classic fluted glass macchiato cup and saucer',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'handwoven-kolo-tray-souvenir',
    name: 'Handwoven Mesob Snack Bowl',
    localName: 'ባህላዊ የቆሎ ሙዳይ',
    category: 'Souvenirs & Towels',
    shopCategory: 'Souvenirs & Towels',
    description:
      'Colorful artisan-woven grass serving bowl dyed in traditional red, emerald, and black motifs.',
    basePrice: 390,
    image: '/assets/ethiopian/ceremony_2.jpg',
    imageAlt: 'Colorful red green and black handwoven Ethiopian reed snack bowl',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
  {
    id: 'spris-patterned-glass',
    name: 'Patterned Tea & Spris Glass',
    localName: 'የስፕሪስ ብርጭቆ',
    category: 'Souvenirs & Towels',
    shopCategory: 'Souvenirs & Towels',
    description:
      'Gold-rimmed traditional glass tea cup and painted saucer inspired by Piazza coffeehouses.',
    basePrice: 280,
    image: '/assets/ethiopian/menu_spris.jpg',
    imageAlt: 'Gold-rimmed tea glass on a patterned porcelain saucer',
    inStock: true,
    ctaLabel: 'ADD TO CART',
  },
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...SHOP_CATALOG_ITEMS,
  ...CAFE_MENU_ITEMS.filter((m) => !SHOP_CATALOG_ITEMS.some((s) => s.id === m.id)),
];
