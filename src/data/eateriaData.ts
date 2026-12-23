export type MenuCategory = 'All' | 'Wok & Noodles' | 'Grill & Skewers' | 'Seafood';

export type OrderMode = 'delivery' | 'dinein' | 'takeaway';

export type SpiceLevel = 'Mild' | 'Medium' | 'Spicy';

export interface DishItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  image: string;
  description: string;
  prepTime: string;
  calories: string;
  defaultSpice: SpiceLevel;
  dietary?: string;
  isCircular?: boolean;
}

export interface CartItem {
  cartId: string;
  dishId: string;
  name: string;
  price: number;
  image: string;
  spice: SpiceLevel;
  notes: string;
  quantity: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  neighborhood: string;
  quote: string;
  rating: number;
  orderedDishId: string;
  orderedDishLabel: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  etaMinutes: number;
  fee: number;
  distance: string;
}

export interface VibeCardConfig {
  id: OrderMode;
  title: string;
  subtitle: string;
  points: string[];
  ctaLabel: string;
  previewImage: string;
  previewLabel: string;
  previewMeta: string;
}

export interface ComboItem {
  id: string;
  name: string;
  subtitle: string;
  serves: string;
  price: number;
  compareAt: number;
  dishIds: string[];
  includes: string[];
  image: string;
  highlight?: boolean;
}

export interface DrinkItem {
  id: string;
  name: string;
  price: number;
  profile: string;
  description: string;
}

export interface KitchenStep {
  number: string;
  title: string;
  time: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FREE_DELIVERY_THRESHOLD = 999;

export const HERO_BOWL_IMAGE = '/assets/images/hero_satay_bowl.webp';

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export const MENU_DISHES: DishItem[] = [
  {
    id: 'grilled-herb-lobster',
    name: 'Grilled Herb Lobster',
    category: 'Seafood',
    price: 1299,
    image: '/assets/images/dish_herb_lobster.webp',
    description:
      'Split tail roasted over hardwood charcoal with garlic-herb butter, charred lime, golden squash, and house cilantro salsa verde.',
    prepTime: '24 mins',
    calories: '580 kcal',
    defaultSpice: 'Mild',
    dietary: 'Chef Signature',
  },
  {
    id: 'signature-satay-bowl',
    name: 'Signature Satay Bowl',
    category: 'Grill & Skewers',
    price: 549,
    image: '/assets/images/hero_satay_bowl.webp',
    description:
      'Our house icon: bamboo-skewered glazed chicken grilled to a smoky char with crisp cucumber, red chilies, shallots, and roasted peanut sauce.',
    prepTime: '18 mins',
    calories: '620 kcal',
    defaultSpice: 'Medium',
    dietary: 'Bestseller',
    isCircular: true,
  },
  {
    id: 'sesame-steak-noodles',
    name: 'Sesame Sear Noodles',
    category: 'Wok & Noodles',
    price: 599,
    image: '/assets/images/dish_steak_noodles.webp',
    description:
      'Springy egg noodles in toasted sesame-chili oil topped with sliced char-seared tenderloin, sweet Thai basil, and crisp red chilies.',
    prepTime: '20 mins',
    calories: '690 kcal',
    defaultSpice: 'Spicy',
    dietary: 'Popular',
  },
  {
    id: 'smoked-chili-stir-fry',
    name: 'Smoked Chili Stir-Fry',
    category: 'Wok & Noodles',
    price: 499,
    image: '/assets/images/dish_chili_stirfry.webp',
    description:
      'High-heat wok-seared chicken with caramelized bell peppers, baby corn, toasted garlic, Thai basil, and glossy black-bean chili glaze.',
    prepTime: '18 mins',
    calories: '610 kcal',
    defaultSpice: 'Medium',
    dietary: 'Chef Pick',
  },
  {
    id: 'lemongrass-skewers',
    name: 'Lemongrass Chicken Skewers',
    category: 'Grill & Skewers',
    price: 449,
    image: '/assets/images/dish_lemongrass_skewers.webp',
    description:
      'Flame-charred marinated skewers threaded with sweet red pepper, finished with lime wedges, sea salt flakes, and whipped herb yogurt.',
    prepTime: '16 mins',
    calories: '480 kcal',
    defaultSpice: 'Mild',
    dietary: 'Gluten-Free',
  },
  {
    id: 'spicy-chili-penne',
    name: 'Spicy Chili Penne',
    category: 'Wok & Noodles',
    price: 429,
    image: '/assets/images/dish_chili_penne.webp',
    description:
      'Al dente penne folded into roasted tomato-chili cream with blistered cherry tomatoes, cracked black pepper, and fresh garden parsley.',
    prepTime: '15 mins',
    calories: '540 kcal',
    defaultSpice: 'Medium',
    dietary: 'Vegetarian',
  },
];

export const VIBE_CARDS: VibeCardConfig[] = [
  {
    id: 'delivery',
    title: 'Order Delivery',
    subtitle: 'Fresh from our Bandra wok to your door in 30 minutes',
    points: ['Free delivery over ₹999', 'Thermal-sealed hot packaging', 'Open late till 2 AM'],
    ctaLabel: 'Order Delivery Now',
    previewImage: '/assets/images/dish_chili_stirfry.webp',
    previewLabel: 'Thermal-Packed & Tracked',
    previewMeta: 'Avg. arrival 30 mins · Till 2 AM',
  },
  {
    id: 'dinein',
    title: 'Dine-In Experience',
    subtitle: 'Low-lit charcoal dining room, vinyl playlists & open grill',
    points: ['Instant booth reservations', 'Full zero-proof bar & coolers', 'Ideal for dates & groups'],
    ctaLabel: 'Reserve Table',
    previewImage: '/assets/images/dish_herb_lobster.webp',
    previewLabel: 'Pali Hill Dining Room',
    previewMeta: 'Booths & Chef Counter · 11 AM–2 AM',
  },
  {
    id: 'takeaway',
    title: 'Quick Takeaway',
    subtitle: 'Order ahead and walk straight to the pickup counter',
    points: ['Zero delivery fees', 'Skip the dinner queue', 'Piping hot in 15 mins'],
    ctaLabel: 'Order Takeaway',
    previewImage: '/assets/images/dish_lemongrass_skewers.webp',
    previewLabel: 'Grab-and-Go Counter',
    previewMeta: 'Ready in 15 mins · No fee',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rohan-deshmukh',
    name: 'Rohan Deshmukh',
    initials: 'RD',
    role: 'Founder & Regular Guest',
    neighborhood: 'Bandra West',
    quote:
      'Their consistency, attention to detail, and commitment to delivering hot, restaurant-grade food exceed our expectations every single time. On every occasion my first choice in Mumbai is Eateria without any doubt.',
    rating: 5,
    orderedDishId: 'signature-satay-bowl',
    orderedDishLabel: 'Signature Satay Bowl',
  },
  {
    id: 'ananya-iyer',
    name: 'Ananya Iyer',
    initials: 'AI',
    role: 'Product Designer',
    neighborhood: 'Lower Parel',
    quote:
      'We ordered the Grilled Herb Lobster and Sesame Sear Noodles past midnight and everything arrived sizzling with the herbs still crisp. Easily the most thoughtful late-night kitchen in the city.',
    rating: 5,
    orderedDishId: 'grilled-herb-lobster',
    orderedDishLabel: 'Grilled Herb Lobster',
  },
  {
    id: 'kabir-malhotra',
    name: 'Kabir Malhotra',
    initials: 'KM',
    role: 'Creative Director',
    neighborhood: 'Juhu',
    quote:
      'Same bold flavor whether we book a Friday booth on Pali Hill or eat straight from the box after a late shoot. The peanut satay skewers and wok-seared noodles never leave our regular rotation.',
    rating: 5,
    orderedDishId: 'sesame-steak-noodles',
    orderedDishLabel: 'Sesame Sear Noodles',
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'bandra-west', name: 'Bandra West', etaMinutes: 22, fee: 39, distance: '1.4 km' },
  { id: 'khar-west', name: 'Khar West', etaMinutes: 24, fee: 39, distance: '1.9 km' },
  { id: 'santacruz', name: 'Santacruz', etaMinutes: 26, fee: 49, distance: '2.8 km' },
  { id: 'lower-parel', name: 'Lower Parel', etaMinutes: 30, fee: 49, distance: '3.6 km' },
  { id: 'worli', name: 'Worli', etaMinutes: 31, fee: 49, distance: '4.2 km' },
  { id: 'juhu', name: 'Juhu', etaMinutes: 34, fee: 59, distance: '4.8 km' },
  { id: 'andheri-west', name: 'Andheri West', etaMinutes: 38, fee: 69, distance: '6.4 km' },
  { id: 'powai', name: 'Powai', etaMinutes: 42, fee: 79, distance: '9.1 km' },
];

export const CRAFT_STATS = [
  { value: '15+', label: 'House-made glazes & chili oils' },
  { value: '600°F', label: 'Hardwood charcoal & wok sear' },
  { value: '2 AM', label: 'Late-night Mumbai kitchen' },
];

export const COMBO_SETS: ComboItem[] = [
  {
    id: 'combo-solo-wok',
    name: 'Solo Wok Box',
    subtitle: 'Weeknight craving sorted',
    serves: 'Serves 1',
    price: 799,
    compareAt: 948,
    dishIds: ['smoked-chili-stir-fry', 'lemongrass-skewers'],
    includes: ['Smoked Chili Stir-Fry', 'Lemongrass Chicken Skewers', 'House Chili Crisp'],
    image: '/assets/images/dish_chili_stirfry.webp',
  },
  {
    id: 'combo-date-night',
    name: 'Midnight Date Duo',
    subtitle: 'Most ordered on Friday nights',
    serves: 'Serves 2',
    price: 1699,
    compareAt: 1898,
    dishIds: ['grilled-herb-lobster', 'sesame-steak-noodles'],
    includes: ['Grilled Herb Lobster', 'Sesame Sear Noodles', 'Two Signature Dipping Sauces'],
    image: '/assets/images/dish_herb_lobster.webp',
    highlight: true,
  },
  {
    id: 'combo-table-feast',
    name: 'Table Feast Set',
    subtitle: 'Built for late-night crews',
    serves: 'Serves 4',
    price: 2299,
    compareAt: 2525,
    dishIds: [
      'signature-satay-bowl',
      'sesame-steak-noodles',
      'smoked-chili-stir-fry',
      'spicy-chili-penne',
      'lemongrass-skewers',
    ],
    includes: [
      'Signature Satay Bowl',
      'Sesame Sear Noodles',
      'Smoked Chili Stir-Fry',
      'Spicy Chili Penne',
      'Lemongrass Chicken Skewers',
    ],
    image: '/assets/images/dish_steak_noodles.webp',
  },
];

export const CRAFT_DRINKS: DrinkItem[] = [
  {
    id: 'drink-lychee-yuzu',
    name: 'Lychee Yuzu Spritz',
    price: 229,
    profile: 'Citrus · Sparkling',
    description: 'Fresh yuzu juice, chilled lychee nectar, cracked ice, and rosemary sprig.',
  },
  {
    id: 'drink-smoked-ginger',
    name: 'Smoked Ginger Highball',
    price: 249,
    profile: 'Warm · Crisp',
    description: 'Pressed ginger root, toasted jaggery syrup, lime wheel, and club soda.',
  },
  {
    id: 'drink-matcha-foam',
    name: 'Matcha Coconut Cloud',
    price: 269,
    profile: 'Creamy · Earthy',
    description: 'Ceremonial matcha layered over tender coconut water with salted sweet cream.',
  },
  {
    id: 'drink-sesame-tonic',
    name: 'Black Sesame Espresso Tonic',
    price: 239,
    profile: 'Bold · Nutty',
    description: 'Double espresso poured over chilled tonic with toasted black sesame reduction.',
  },
  {
    id: 'drink-thai-basil',
    name: 'Thai Basil Limeade',
    price: 189,
    profile: 'Herbal · Bright',
    description: 'Muddled sweet Thai basil, fresh Gondhoraj lime, cane syrup, and crushed ice.',
  },
  {
    id: 'drink-hibiscus-chili',
    name: 'Kokum Chili Cooler',
    price: 219,
    profile: 'Tart · Spiced',
    description: 'Steeped coastal kokum and hibiscus kissed with bird-eye chili honey and orange peel.',
  },
];

export const KITCHEN_STEPS: KitchenStep[] = [
  {
    number: '01',
    title: 'Morning Marinades',
    time: '07:00 AM',
    description:
      'Every skewer rests overnight in lemongrass, crushed garlic, palm jaggery, and toasted coriander before touching flame.',
  },
  {
    number: '02',
    title: '600°F Open Flame',
    time: 'To Order',
    description:
      'Dishes hit hardwood charcoal and seasoned carbon-steel woks only after your ticket prints—never held in warmers.',
  },
  {
    number: '03',
    title: 'Vented Thermal Seal',
    time: '2 Mins',
    description:
      'Crisp herbs and dipping sauces pack separately from hot skewers and noodles so crunch survives Mumbai traffic.',
  },
  {
    number: '04',
    title: 'Direct Rider Handoff',
    time: 'Avg. 30 Min',
    description:
      'Dedicated in-house riders leave straight from Pali Hill with thermal bags so food arrives table-hot until 2 AM.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-hours',
    question: 'How late do you accept delivery and dine-in orders in Mumbai?',
    answer:
      'Our Bandra West dining room and kitchen stay open daily from 11:00 AM to 2:00 AM. Last delivery ticket is fired at 1:45 AM.',
  },
  {
    id: 'faq-hot',
    question: 'How do skewers and noodles stay crisp during delivery?',
    answer:
      'We pack cold cucumber, fresh herbs, lime, and peanut sauce in separate vented containers from the char-grilled skewers and hot wok bowls inside insulated thermal bags.',
  },
  {
    id: 'faq-spice',
    question: 'Can I customize spice levels, Jain, or allergy requests?',
    answer:
      'Yes. Click any dish to pick Mild, Medium, or Spicy and add kitchen notes for nut-free, Jain-friendly (on select bowls), or sauce-on-the-side requests.',
  },
  {
    id: 'faq-free',
    question: 'When does free delivery apply?',
    answer:
      'All delivery orders of ₹999 or more qualify for free delivery across Bandra, Khar, Lower Parel, Juhu, Andheri, Worli, Santacruz, and Powai. Takeaway always has zero fees.',
  },
  {
    id: 'faq-groups',
    question: 'Do you take group reservations or private events?',
    answer:
      'Absolutely. For booths up to 8 guests, book straight through our Reserve Table modal. For house parties, corporate dinners, or late-night film shoots, reach our Mumbai team directly.',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    cartId: 'init-1',
    dishId: 'sesame-steak-noodles',
    name: 'Sesame Sear Noodles',
    price: 599,
    image: '/assets/images/dish_steak_noodles.webp',
    spice: 'Spicy',
    notes: 'Extra toasted sesame',
    quantity: 1,
  },
  {
    cartId: 'init-2',
    dishId: 'lemongrass-skewers',
    name: 'Lemongrass Chicken Skewers',
    price: 449,
    image: '/assets/images/dish_lemongrass_skewers.webp',
    spice: 'Mild',
    notes: '',
    quantity: 2,
  },
];
