// ONE place to change the restaurant's name, colors, photos, and content.
// Edit the values below and the whole website updates.

const site = {
  name: 'THE FIVE HEART HOTEL',
  shortName: 'Five Heart',
  tagline: 'Modern Himalayan flavours, served with fire.',
  description:
    'A modern Nepali kitchen serving momo, thali and traditional Newari dishes.',
  currency: { code: 'NPR', symbol: 'Rs' },

  contact: {
    phone: '+977 1 0000000',
    email: 'hello@example.com',
    address: 'Thamel, Kathmandu, Nepal',
  },

  hours: [
    { days: 'Sun - Fri', time: '10:00 AM - 10:00 PM' },
    { days: 'Saturday', time: '9:00 AM - 11:00 PM' },
  ],

  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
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
  },

  // Words that scroll in the marquee strip.
  marquee: ['Momo', 'Thali', 'Newari Khaja', 'Sekuwa', 'Chatamari', 'Yomari', 'Dal Bhat'],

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
