/**
 * Pricing data — All packages extracted from client materials.
 */

export const allOn4Packages = [
  {
    id: 'bilim-aon4',
    brand: 'Bilim',
    origin: 'Türkiye',
    flag: '🇹🇷',
    treatment: 'All-on-4',
    price: 5000,
    currency: '€',
    badge: null,
    description: 'Reliable Turkish-made implant system with proven results.',
  },
  {
    id: 'megagen-aon4',
    brand: 'MegaGen',
    origin: 'South Korea',
    flag: '🇰🇷',
    treatment: 'All-on-4',
    price: 6000,
    currency: '€',
    badge: 'Popular',
    description: 'Advanced Korean implant technology with excellent osseointegration.',
  },
  {
    id: 'medentika-aon4',
    brand: 'Medentika',
    origin: 'Germany',
    flag: '🇩🇪',
    treatment: 'All-on-4',
    price: 7000,
    currency: '€',
    badge: null,
    description: 'German precision engineering for superior quality and durability.',
  },
  {
    id: 'straumann-aon4',
    brand: 'Straumann',
    origin: 'Switzerland',
    flag: '🇨🇭',
    treatment: 'All-on-4',
    price: 10000,
    currency: '€',
    badge: 'Premium',
    description: 'World\'s #1 premium implant brand with highest success rates.',
  },
];

export const allOn6Packages = [
  {
    id: 'bilim-aon6',
    brand: 'Bilim',
    origin: 'Türkiye',
    flag: '🇹🇷',
    treatment: 'All-on-6',
    price: 7000,
    currency: '€',
    badge: null,
    description: 'Full-arch restoration with 6 implants for maximum stability.',
  },
  {
    id: 'megagen-aon6',
    brand: 'MegaGen',
    origin: 'South Korea',
    flag: '🇰🇷',
    treatment: 'All-on-6',
    price: 8000,
    currency: '€',
    badge: 'Popular',
    description: 'Enhanced stability with 6 premium Korean implants.',
  },
  {
    id: 'medentika-aon6',
    brand: 'Medentika',
    origin: 'Germany',
    flag: '🇩🇪',
    treatment: 'All-on-6',
    price: 9000,
    currency: '€',
    badge: null,
    description: 'German-engineered 6-implant solution for lasting results.',
  },
  {
    id: 'straumann-aon6',
    brand: 'Straumann',
    origin: 'Switzerland',
    flag: '🇨🇭',
    treatment: 'All-on-6',
    price: 12500,
    currency: '€',
    badge: 'Premium',
    description: 'The gold standard in full-arch implant dentistry.',
  },
];

export const hollywoodSmilePackages = [
  {
    id: 'ivoclar',
    material: 'Ivoclar',
    type: 'Premium E-max veneers by Ivoclar',
    crowns: 24,
    price: 3000,
    currency: '€',
    badge: 'Best Value',
    description: 'Premium lithium disilicate veneers with exceptional aesthetics and translucency.',
  },
  {
    id: 'zolid-bion',
    material: 'Zolid Bion',
    type: 'High strength, natural aesthetic',
    crowns: 24,
    price: 3200,
    currency: '€',
    badge: null,
    description: 'Ultra-strong zirconia with a natural appearance and superior durability.',
  },
  {
    id: 'nexxzr',
    material: 'NexxZr+',
    type: 'High translucency zirconia',
    crowns: 24,
    price: 3800,
    currency: '€',
    badge: 'Popular',
    description: 'High-translucency zirconia that mimics natural tooth enamel perfectly.',
  },
  {
    id: 'katana',
    material: 'Katana',
    type: 'Advanced zirconia for natural look',
    crowns: 24,
    price: 4000,
    currency: '€',
    badge: 'Premium',
    description: 'Advanced multi-layered zirconia for the most natural, lifelike results.',
  },
];

// Airport Transfer Pricing
export const transferPricing = {
  istanbul: {
    name: 'İstanbul Airport',
    code: 'IST',
    airportToHotel: 50,
    hotelToAirport: 60,
    currency: '€',
    note: '+€5 for return trip',
  },
  sabiha: {
    name: 'Sabiha Gökçen Airport',
    code: 'SAW',
    airportToHotel: 65,
    hotelToAirport: 70,
    currency: '€',
    note: '+€5 for return trip',
  },
};

export const transferFeatures = [
  { icon: '🤝', title: 'Meet & Greet Service' },
  { icon: '🚐', title: 'Luxury & Spacious Vito Vehicle' },
  { icon: '👨‍✈️', title: 'Professional Drivers' },
  { icon: '🚪', title: 'Door to Door Service' },
  { icon: '✅', title: 'Safe, Reliable & Comfortable' },
  { icon: '💰', title: 'No Hidden Fees' },
];

// Hotel Accommodation Pricing
export const hotelPackages = [
  {
    stars: 3,
    label: '3-Star Hotel',
    singleRoom: 50,
    doubleRoom: 60,
    currency: '€',
    perNight: true,
    includes: 'Breakfast Included',
    image: '/images/hotel/3-star.jpg',
  },
  {
    stars: 4,
    label: '4-Star Hotel',
    singleRoom: 70,
    doubleRoom: 80,
    currency: '€',
    perNight: true,
    includes: 'Breakfast Included',
    image: '/images/hotel/4-star.jpg',
  },
  {
    stars: 5,
    label: '5-Star Hotel',
    singleRoom: 80,
    doubleRoom: 100,
    currency: '€',
    perNight: true,
    includes: 'Breakfast Included',
    image: '/images/hotel/5-star.jpg',
  },
];

export const hotelFeatures = [
  { icon: '🛏️', title: 'Comfortable Rooms' },
  { icon: '🍳', title: 'Breakfast Included' },
  { icon: '📍', title: 'Prime Location' },
  { icon: '🏥', title: 'Close to the Clinic' },
  { icon: '🌍', title: 'Ideal for International Patients' },
];
