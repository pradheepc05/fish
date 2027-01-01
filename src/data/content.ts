export const BRAND = 'FRESH CATCH';
export const BRAND_TAGLINE = 'SEAFOOD EXPRESS';

/* top bar and phone menu share the same links */
export const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Buy Now', href: '#flash-sale' },
  { label: 'Categories', href: '#categories' },
  { label: 'Orders', href: '#' },
  { label: 'About Us', href: '#' },
  { label: 'Contact Us', href: '#' },
];

export const PLAN = { label: 'Sign In / Register', href: '#' };
export const SEARCH_PLACEHOLDER = 'Search Seer Fish, Tiger Prawns, Mud Crabs...';
export const ANNOUNCEMENT = 'Daily Morning Harbor Catch · 90 Mins Delivery';
export const DELIVERY_FROM = 'Delivering from: Parangipettai Fishing Port Hub (608502)';
export const PHONE = '+91 91280 12005';
export const LANGUAGE = 'தமிழ் (Tamil)';
export const WISHLIST_COUNT = 2;

/* headline: the middle line uses the mint accent */
export const HEADLINE = ['From Ocean Boats', 'Directly To Your', 'Kitchen!'];
export const HEADLINE_ACCENT = 'Directly To Your';
export const LEDE =
  '100% wild-caught Seer Fish, Tiger Prawns, and Live Mud Crabs sourced daily at 04:30 AM from Parangipettai Harbour. Cleaned, sliced, and express delivered in insulated cold bags.';
export const HERO_BADGE = 'PARANGIPETTAI MORNING HARBOR CATCH · 0% CHEMICALS';

export const PRIMARY = { label: "Order Today's Fresh Catch", href: '#catalog' };
export const WATCH = { label: 'Browse Categories', href: '#categories' };

export const FEATURES = [
  { label: '0–4°C Cold Chain', icon: 'snowflake' },
  { label: 'Formalin Free', icon: 'shield' },
  { label: '90 Mins Express', icon: 'truck' },
] as const;
export const SIDE_WORDS = ['Wild Caught', 'Seer Fish', 'Tiger Prawns', 'Mud Crabs'];

export const BOTTOM_NOTE = { label: 'Fresh catch', value: 'From 04:30 AM', href: '#fresh-catch', linkLabel: "Order today's catch" };
export const MENU_NOTE = 'Daily morning harbor catch · 90 mins delivery.';

/* the background film: plays muted on a seamless loop */
export const FILM = { src: new URL('../../asset/client_hero.mp4', import.meta.url).href };
export const LOGO_SRC = new URL('../../asset/fresh-catch-logo.webp', import.meta.url).href;

/* seafood categories & harbor flash sale section */
export const CATEGORIES_SECTION = {
  eyebrow: 'FRESH SELECTION',
  title: 'Seafood Categories',
  viewAllLabel: 'View All',
  viewAllHref: '#categories',
};

export interface SeafoodCategory {
  name: string;
  count: number;
  image: string;
  href: string;
}

export const SEAFOOD_CATEGORIES: SeafoodCategory[] = [
  { name: 'Fish', count: 7, image: '/media/category-fish.jpg', href: '#category-fish' },
  { name: 'Prawns', count: 2, image: '/media/category-prawns.jpg', href: '#category-prawns' },
  { name: 'Crab', count: 1, image: '/media/category-crab.jpg', href: '#category-crab' },
  { name: 'Lobster', count: 1, image: '/media/category-lobster.jpg', href: '#category-lobster' },
  { name: 'Shellfish', count: 0, image: '/media/category-shellfish.jpg', href: '#category-shellfish' },
  { name: 'Dry Fish', count: 1, image: '/media/category-dry-fish.jpg', href: '#category-dry-fish' },
];

export const FLASH_SALE = {
  badge: "TODAY'S HARBOR FLASH SALE",
  title: 'Fresh Seer Fish & Jumbo Tiger Prawns Up To 25% OFF!',
  subtitle: 'Direct morning catch from Parangipettai Harbour. Price increases once daily quota sells out.',
  initialSeconds: 1 * 3600 + 59 * 60 + 32,
};

/* fresh catch today section */
export const FRESH_CATCH_SECTION = {
  eyebrow: 'DIRECT FROM PARANGIPETTAI HARBOUR',
  title: 'Fresh Catch Today',
  subtitle: 'Morning boat harvest stored at 0–4°C and tested 100% chemical-free',
  exploreLabel: 'Explore Catalog',
  exploreHref: '#categories',
};

export interface WeightOption {
  label: string;
  price: number;
  mrp: number;
}

export interface SeafoodProduct {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  discountLabel: string;
  rating: string;
  reviews: number;
  badge: string;
  defaultWishlisted?: boolean;
  weights: WeightOption[];
}

export const FRESH_CATCH_PRODUCTS: SeafoodProduct[] = [
  {
    id: 'seer-fish-steaks',
    category: 'FISH',
    title: 'Fresh Seer Fish / Surmai (Steaks)',
    description: 'Premium wild-caught Seer Fish sliced into perfect thick curry/fry steaks. Delivered fresh.',
    image: '/media/category-fish.jpg',
    discountLabel: '12% OFF',
    rating: '4.9',
    reviews: 128,
    badge: 'Fresh Catch Today',
    defaultWishlisted: true,
    weights: [
      { label: '500g', price: 579, mrp: 660 },
      { label: '1 kg', price: 1099, mrp: 1250 },
      { label: '2 kg', price: 2149, mrp: 2500 },
    ],
  },
  {
    id: 'jumbo-tiger-prawns',
    category: 'PRAWNS',
    title: 'Jumbo Black Tiger Prawns (Cleaned & Deveined)',
    description: 'Juicy, large size deveined tiger prawns ready for grilling, butter garlic fry, or coastal curries.',
    image: '/media/category-prawns.jpg',
    discountLabel: '12% OFF',
    rating: '4.8',
    reviews: 95,
    badge: 'Fresh Catch Today',
    defaultWishlisted: true,
    weights: [
      { label: '500g', price: 399, mrp: 455 },
      { label: '1 kg', price: 749, mrp: 850 },
      { label: '2 kg', price: 1449, mrp: 1700 },
    ],
  },
  {
    id: 'live-mud-crab',
    category: 'CRAB',
    title: 'Live Mud Crab (Medium 400g–600g)',
    description: 'High-meat density live mud crabs sourced directly from coastal estuaries. Extremely sweet.',
    image: '/media/category-crab.jpg',
    discountLabel: '11% OFF',
    rating: '4.7',
    reviews: 64,
    badge: 'Fresh Catch Today',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 649, mrp: 730 },
      { label: '1 kg', price: 1249, mrp: 1400 },
      { label: '2 kg', price: 2429, mrp: 2800 },
    ],
  },
  {
    id: 'family-seafood-combo',
    category: 'PRAWNS',
    title: 'Fresh Catch Ultimate Family Seafood Combo',
    description: 'Includes 1kg Seer Fish Steaks, 500g Tiger Prawns, and 500g White Pomfret. Save 20% on market.',
    image: '/media/category-shellfish.jpg',
    discountLabel: '20% OFF',
    rating: '5',
    reviews: 184,
    badge: 'Fresh Catch Today',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 1349, mrp: 1690 },
      { label: '1 kg', price: 2599, mrp: 3250 },
      { label: '2 kg', price: 4999, mrp: 6500 },
    ],
  },
];

/* most ordered seafood section */
export const MOST_ORDERED_SECTION = {
  eyebrow: 'POPULAR & TOP RATED',
  title: 'Most Ordered Seafood',
  subtitle: 'Customer favorites, bestseller steaks and jumbo prawns',
  exploreLabel: 'View All',
  exploreHref: '#categories',
};

export const MOST_ORDERED_PRODUCTS: SeafoodProduct[] = [
  {
    id: 'white-pomfret-whole',
    category: 'FISH',
    title: 'White Pomfret Whole (Cleaned)',
    description: 'Delicate and mild white pomfret. Whole fish neatly cleaned and gutted for fry or curry.',
    image: '/media/category-shellfish.jpg',
    discountLabel: '13% OFF',
    rating: '4.9',
    reviews: 110,
    badge: 'Chilled 0–4°C',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 729, mrp: 840 },
      { label: '1 kg', price: 1399, mrp: 1600 },
      { label: '2 kg', price: 2719, mrp: 3200 },
    ],
  },
  {
    id: 'atlantic-salmon-fillet',
    category: 'FISH',
    title: 'Atlantic Salmon Fillet (Skin-On / Boneless)',
    description: 'Premium salmon fillets with natural oils and rich taste. Ideal for grilling, pan-searing, or baking.',
    image: '/media/category-fish.jpg',
    discountLabel: '14% OFF',
    rating: '4.9',
    reviews: 88,
    badge: 'Chilled 0–4°C',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 499, mrp: 580 },
      { label: '1 kg', price: 949, mrp: 1100 },
      { label: '2 kg', price: 1849, mrp: 2200 },
    ],
  },
  {
    id: 'fresh-basa-fillet',
    category: 'FISH',
    title: 'Fresh Basa Fillet (100% Boneless)',
    description: 'Soft, smooth white fish fillets with zero bones. Ideal for fish fingers, sizzlers, and Asian garlic.',
    image: '/media/category-shellfish.jpg',
    discountLabel: '17% OFF',
    rating: '4.6',
    reviews: 98,
    badge: 'Chilled 0–4°C',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 269, mrp: 325 },
      { label: '1 kg', price: 499, mrp: 600 },
      { label: '2 kg', price: 949, mrp: 1200 },
    ],
  },
  FRESH_CATCH_PRODUCTS[0],
];

/* our fresh seafood guarantee section */
export const FRESH_GUARANTEE = {
  eyebrow: 'PARANGIPETTAI HARBOUR DIRECT',
  title: 'Our Fresh Seafood Guarantee',
  subtitle: 'Direct morning boats, 0% chemicals, ₹10/km express delivery',
  ctaLabel: 'Shop Seafood Now',
  ctaHref: '#fresh-catch',
  steps: [
    {
      num: '01',
      title: '04:30 AM Morning Boat Catch',
      description: 'Sourced live every morning directly from Parangipettai fishermen boats with zero middleman delays.',
    },
    {
      num: '02',
      title: 'Formalin & Chemical Free',
      description: 'Strict quality testing ensures 100% natural seafood stored exclusively in insulated gel ice containers.',
    },
    {
      num: '03',
      title: '₹10/KM Express Delivery',
      description: 'Calculated transparently at ₹10 per km directly from the Parangipettai harbor hub to your doorstep.',
    },
  ],
};

/* site footer */
export const SITE_FOOTER = {
  brand: 'Fresh Catch',
  eyebrow: 'PARANGIPETTAI HARBOR',
  description:
    'Wild-caught ocean fish, tiger prawns, and live mud crabs brought ashore daily at Parangipettai Fishing Port — cleaned to order and delivered chilled to your doorstep.',
  address: 'Parangipettai Fishing Port, Cuddalore, Tamil Nadu 608502',
  phone: '+91 91280 12005',
  email: 'freshcatchseafood@gmail.com',
  copyright: '© 2026 Fresh Catch Private Limited. All Rights Reserved.',
  features: [
    {
      icon: 'snowflake',
      title: '0°C – 4°C Cold Chain',
      description: 'Packed fresh at the harbor with insulated gel ice packs.',
    },
    {
      icon: 'shield',
      title: 'Zero Formalin & Chemicals',
      description: '100% natural, preservative-free wild ocean catch.',
    },
    {
      icon: 'truck',
      title: '90-Min Express Dispatch',
      description: 'From dawn harbor boats straight to your kitchen door.',
    },
    {
      icon: 'award',
      title: 'Artisan Custom Cuts',
      description: 'Scaled, cleaned, curry cut, or boneless fillets ready to cook.',
    },
  ] as const,
};

/* buy now seafood catalog */
export const CATALOG_CATEGORIES = ['All Categories', 'Fish', 'Prawns', 'Crab', 'Lobster', 'Shellfish', 'Dry Fish'] as const;

export const CATEGORIES_PAGE = {
  eyebrow: 'EXPLORE BY TYPE',
  title: 'Seafood Categories',
  subtitle: 'Select a coastal category to browse wild-caught ocean delicacies landed daily at Parangipettai Harbour.',
  items: [
    {
      name: 'Fish',
      count: 7,
      image: '/media/category-fish.jpg',
      subtitle: 'Sea Fish • Freshwater Fish • Fillets & Boneless • Steaks',
    },
    {
      name: 'Prawns',
      count: 2,
      image: '/media/category-prawns.jpg',
      subtitle: 'Tiger Prawns • White Prawns • Cleaned & Deveined',
    },
    {
      name: 'Crab',
      count: 1,
      image: '/media/category-crab.jpg',
      subtitle: 'Sea Crab • Live Mud Crab • Crab Meat Claws',
    },
    {
      name: 'Lobster',
      count: 1,
      image: '/media/category-lobster.jpg',
      subtitle: 'Rock Lobster • Spiny Lobster • Lobster Tails',
    },
    {
      name: 'Shellfish',
      count: 0,
      image: '/media/category-shellfish.jpg',
      subtitle: 'Squid & Calamari • Clams • Mussels • Octopus',
    },
    {
      name: 'Dry Fish',
      count: 1,
      image: '/media/category-dry-fish.jpg',
      subtitle: 'Salted Dry Fish • Dry Prawns • Unsalted Oven Dried',
    },
  ],
};

export const FRESHNESS_FILTERS = ['All', 'Fresh Catch Today', 'Chilled 0–4°C', 'Frozen -18°C', 'Sun Dried'] as const;

export const CATALOG_PRODUCTS: SeafoodProduct[] = [
  FRESH_CATCH_PRODUCTS[0], // Fresh Seer Fish / Surmai (Steaks)
  FRESH_CATCH_PRODUCTS[1], // Jumbo Black Tiger Prawns
  FRESH_CATCH_PRODUCTS[2], // Live Mud Crab
  {
    id: 'malabar-fish-cubes',
    category: 'FISH',
    title: 'Malabar Fish Cubes (Marinated)',
    description: 'Fresh boneless fish cubes marinated in rich Malabar spices and yogurt. Just pan-sear or air fry.',
    image: '/media/category-shellfish.jpg',
    discountLabel: '14% OFF',
    rating: '4.7',
    reviews: 52,
    badge: 'Chilled 0–4°C',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 229, mrp: 270 },
      { label: '1 kg', price: 429, mrp: 499 },
      { label: '2 kg', price: 829, mrp: 998 },
    ],
  },
  FRESH_CATCH_PRODUCTS[3], // Fresh Catch Ultimate Family Seafood Combo
  MOST_ORDERED_PRODUCTS[1], // Atlantic Salmon Fillet
  {
    id: 'red-snapper-whole',
    category: 'FISH',
    title: 'Red Snapper / Sankara Whole (Cleaned)',
    description: 'Juicy, sweet tasting Red Snapper cleaned, descaled, and gutted. Excellent for whole fish fry.',
    image: '/media/category-shellfish.jpg',
    discountLabel: '16% OFF',
    rating: '4.8',
    reviews: 72,
    badge: 'Fresh Catch Today',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 429, mrp: 510 },
      { label: '1 kg', price: 799, mrp: 950 },
      { label: '2 kg', price: 1549, mrp: 1900 },
    ],
  },
  {
    id: 'black-kingfish-sheela',
    category: 'FISH',
    title: 'Black Kingfish / Sheela (Curry Cut)',
    description: 'Fresh wild-caught Black Kingfish neatly cut for traditional spicy fish curry. Firm white meat.',
    image: '/media/category-fish.jpg',
    discountLabel: '14% OFF',
    rating: '4.7',
    reviews: 54,
    badge: 'Fresh Catch Today',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 389, mrp: 455 },
      { label: '1 kg', price: 729, mrp: 850 },
      { label: '2 kg', price: 1419, mrp: 1700 },
    ],
  },
  MOST_ORDERED_PRODUCTS[2], // Fresh Basa Fillet
  MOST_ORDERED_PRODUCTS[0], // White Pomfret Whole
  {
    id: 'spiny-lobster-jumbo',
    category: 'LOBSTER',
    title: 'Whole Spiny Lobster (Jumbo Catch)',
    description: 'Wild-caught Parangipettai spiny lobster packed chilled on crushed ice. Rich, sweet tail meat.',
    image: '/media/category-lobster.jpg',
    discountLabel: '15% OFF',
    rating: '4.9',
    reviews: 41,
    badge: 'Fresh Catch Today',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 1149, mrp: 1350 },
      { label: '1 kg', price: 2199, mrp: 2599 },
      { label: '2 kg', price: 4299, mrp: 5198 },
    ],
  },
  {
    id: 'sun-dried-karuvadu',
    category: 'DRY FISH',
    title: 'Traditional Sun-Dried Karuvadu Mix',
    description: 'Coastal sun-dried anchovies and ribbonfish prepared hygienically without excess salt or chemicals.',
    image: '/media/category-dry-fish.jpg',
    discountLabel: '17% OFF',
    rating: '4.8',
    reviews: 63,
    badge: 'Sun Dried',
    defaultWishlisted: false,
    weights: [
      { label: '500g', price: 189, mrp: 230 },
      { label: '1 kg', price: 349, mrp: 420 },
      { label: '2 kg', price: 669, mrp: 840 },
    ],
  },
];

/* about us page */
export const ABOUT_PAGE = {
  eyebrow: 'OUR OCEAN LEGACY',
  title: 'The Story Behind Fresh Catch',
  description:
    'Built on generations of deep-sea fishing heritage at Parangipettai Harbour. Our mission is to eliminate artificial preservatives and middleman delays, delivering unadulterated wild ocean seafood directly to every household.',
  image: '/media/category-fish.jpg',
  pillars: [
    {
      icon: 'anchor',
      title: '04:30 AM Daily Boats',
      description:
        'Our daily morning boats return directly to Parangipettai harbour at dawn. The catch is inspected, graded, and sorted within minutes.',
    },
    {
      icon: 'shield',
      title: '100% Chemical Free',
      description:
        'We strictly test for Formalin, Ammonia, and heavy metals. We use only food-grade crushed ice and natural cold storage.',
    },
    {
      icon: 'snowflake',
      title: 'Insulated Cold Chain',
      description:
        'From harbour sorting tables to rider delivery boxes, temperature is maintained between 0°C and 4°C at all times.',
    },
  ] as const,
};

/* contact us page */
export const CONTACT_PAGE = {
  eyebrow: '24/7 HARBOR SUPPORT',
  title: 'Contact Fresh Catch',
  subtitle:
    'Have a question about daily harbor catches, custom cuts, or cold-chain delivery? Our team is here to help.',
  hotline: '+91 91280 12005',
  hours: 'Mon – Sun (05:00 AM – 10:00 PM)',
  address: 'Parangipettai Fishing Port, Parangipettai, Cuddalore, Tamil Nadu 608502',
  email: 'freshcatchseafood@gmail.com',
  whatsappHref: 'https://wa.me/919128012005',
};
