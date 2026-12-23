// ONE place to change the restaurant's name, colors, photos, and content.
// Edit the values below and the whole website updates.
// (The menu itself lives in src/data/menu.js.)

const site = {
  name: 'THE FIVE HEART HOTEL',
  shortName: 'Five Heart',
  tagline: 'Modern Himalayan flavours, served with fire.',
  description:
    'A modern Nepali kitchen serving momo, thali and traditional Newari dishes.',
  currency: { code: 'NPR', symbol: 'Rs' },
  // Change this to your real domain before deploying (used for SEO links).
  url: 'https://example.com',

  contact: {
    phone: '+977 1 0000000',
    email: 'hello@example.com',
    // WhatsApp number: country code + number, digits only (no + or spaces).
    whatsapp: '9779800000000',
    address: 'Thamel, Kathmandu, Nepal',
    mapQuery: 'Thamel, Kathmandu, Nepal',
  },

  hours: [
    { days: 'Sun - Fri', time: '10:00 AM - 10:00 PM' },
    { days: 'Saturday', time: '9:00 AM - 11:00 PM' },
  ],

  socials: {
    Facebook: 'https://facebook.com',
    Instagram: 'https://instagram.com',
  },

  nav: [
    { label: 'Home', to: '/' },
    { label: 'Menu', to: '/menu' },
    { label: 'About', to: '/about' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ],

  // Table reservation options.
  reservation: {
    maxGuests: 12,
    slots: [
      '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '17:00', '17:30',
      '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
    ],
  },

  // Photos. Replace any URL with your own (a full link or a file in /public).
  // Unsplash links get their size added automatically (see lib/images.js).
  images: {
    hero: 'https://images.unsplash.com/photo-1588644525273-f37b60d78512',
    momo: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb',
    momoPlate: 'https://images.unsplash.com/photo-1694923450868-b432a8ee52aa',
    thali: 'https://images.unsplash.com/photo-1742281258189-3b933879867a',
    feast: 'https://images.unsplash.com/photo-1682862279256-b2a9e4f3d22c',
    interior: 'https://images.unsplash.com/photo-1583354608715-177553a4035e',
    grill: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
    fire: 'https://images.unsplash.com/photo-1632158929962-a929c9e87570',
    curry: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
    curry2: 'https://images.unsplash.com/photo-1710091691771-96b2e6d17dac',
    tea: 'https://images.unsplash.com/photo-1683533698664-12ee473e8c9d',
    chiya: 'https://images.unsplash.com/photo-1619581073186-5b4ae1b0caad',
    sweets: 'https://images.unsplash.com/photo-1635952346904-95f2ccfcd029',
    sweetsMarket: 'https://images.unsplash.com/photo-1646578515903-67873a5398f9',
    friedChicken: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec',
  },

  // Gallery photos: [image key, alt text, aspect ratio class]
  gallery: [
    ['hero', 'A full Nepali thali with rice, curries and pickles', 'aspect-[4/5]'],
    ['momo', 'Steamed and pan-fried momo in rustic bowls', 'aspect-square'],
    ['interior', 'Moody dining room with blue booth seating', 'aspect-[4/3]'],
    ['grill', 'Mixed sekuwa grill board with sauces', 'aspect-[4/5]'],
    ['tea', 'Two glasses of masala tea with toast', 'aspect-square'],
    ['curry', 'Steel bowls of curry and rice', 'aspect-[4/3]'],
    ['fire', 'Skewers grilling over open flame', 'aspect-[3/4]'],
    ['sweets', 'Fried sweet balls on a brass plate', 'aspect-[4/3]'],
    ['chiya', 'Clay cups of milk tea', 'aspect-[4/5]'],
    ['feast', 'A table covered with shared dishes', 'aspect-square'],
    ['thali', 'Steel thali with small bowls of curry', 'aspect-[4/5]'],
    ['sweetsMarket', 'A colourful sweets market stall', 'aspect-[4/3]'],
  ],

  // Words that scroll in the marquee strip.
  marquee: ['Momo', 'Thali', 'Newari Khaja', 'Sekuwa', 'Chatamari', 'Yomari', 'Dal Bhat'],

  why: [
    { title: 'Fire & spice', text: 'Wood-fire grills and hand-ground masalas, never shortcuts.' },
    { title: 'Local farms', text: 'Vegetables, buffalo and rice from growers in the Kathmandu valley.' },
    { title: 'Made to order', text: 'Every momo is folded and steamed when you order it.' },
    { title: 'Warm welcome', text: 'A cozy room, a long table, and staff who treat you like family.' },
  ],

  testimonials: [
    { quote: 'The jhol momo alone is worth the trip. I came back three nights in a row.', name: 'Anisha Rai', role: 'Food blogger' },
    { quote: 'Finally a place that treats Newari food with respect and a bit of swagger.', name: 'Prabin Shrestha', role: 'Regular guest' },
    { quote: 'Great light, loud flavour, and the best thali in Thamel. Book ahead.', name: 'Sarah M.', role: 'Visiting from London' },
  ],

  about: {
    story: [
      'The Five Heart Hotel began as a tiny momo counter and grew into a kitchen that cooks the food we grew up on, with a modern eye.',
      'We still fold every dumpling by hand and grind our own spices. The recipes come from five family kitchens across the valley - that is where the name comes from.',
    ],
    values: [
      { title: 'Honest food', text: 'Simple ingredients, cooked properly, seasoned boldly.' },
      { title: 'Shared tables', text: 'Meals are better when plates are passed around.' },
      { title: 'Respect for roots', text: 'Traditional Newari and Himalayan techniques lead every dish.' },
    ],
    team: [
      { name: 'Sunita Maharjan', role: 'Head Chef' },
      { name: 'Bikash Tamang', role: 'Grill Master' },
      { name: 'Rojina Karki', role: 'Restaurant Manager' },
    ],
  },

  // Colors become CSS variables (see src/lib/theme.js). Use hex values.
  // "Midnight Ember" - dark is the default theme.
  colors: {
    dark: {
      bg: '#0B0B0F', // page background
      surface: '#16161D', // panels / inputs
      ink: '#F4F1EA', // main text
      muted: '#A3A1AB', // softer text
      accent: '#FF5A36', // ember orange (buttons, highlights)
      accentHover: '#FF7A5C',
      accentContrast: '#0B0B0F', // text on top of accent
      secondary: '#FFC857', // amber (small highlights)
      secondaryContrast: '#0B0B0F',
      line: '#2A2A33', // borders
    },
    light: {
      bg: '#F4F4F1',
      surface: '#FFFFFF',
      ink: '#0B0B0F',
      muted: '#5A5A64',
      accent: '#D43515', // slightly deeper so white text stays readable
      accentHover: '#B22A0E',
      accentContrast: '#FFFFFF',
      secondary: '#FFC857',
      secondaryContrast: '#0B0B0F',
      line: '#D9D9D3',
    },
  },
}

export default site
