// ONE place to change the restaurant's name, colors, and content.
// Edit the values below and the whole website updates.

const site = {
  name: 'THE FIVE HEART HOTEL',
  shortName: 'Five Heart',
  tagline: 'Modern Himalayan flavours, served with warmth.',
  description:
    'A cozy modern Nepali restaurant serving momo, thali and traditional Newari dishes.',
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

  // Colors are applied as CSS variables (see src/lib/theme.js).
  // Use hex values. Keep text/background contrast high for accessibility.
  colors: {
    light: {
      bg: '#FBF5EA', // warm cream page background
      surface: '#FFFFFF', // cards
      ink: '#2B2623', // deep charcoal text
      muted: '#6B615A', // softer text
      accent: '#B4532A', // terracotta (buttons, links)
      accentHover: '#96431F',
      accentContrast: '#FFFFFF', // text on top of accent
      secondary: '#DCE4D2', // soft sage (tags, highlights)
      line: '#E7DCCB', // borders
    },
    dark: {
      bg: '#1A1613',
      surface: '#26201C',
      ink: '#F4EBDD',
      muted: '#B5A99C',
      accent: '#E07B4C',
      accentHover: '#EA9068',
      accentContrast: '#1A1613',
      secondary: '#2F3A2A',
      line: '#3A312B',
    },
  },
}

export default site
