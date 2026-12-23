// EDIT YOUR MENU HERE.
//  - categories: the tabs on the Menu page (order matters)
//  - items:      one object per dish
//      category : must match a category "id"
//      price    : number (shown in the currency set in site.js)
//      veg      : true = vegetarian, false = contains meat/egg
//      spicy    : 0 (not spicy) to 3 (very hot)
//      image    : a key from site.images, or a full image URL
//      featured : true = shown on the Home page
//      tag      : optional small label, e.g. "Chef's pick"

export const categories = [
  { id: 'momo', name: 'Momo' },
  { id: 'thali', name: 'Thali & Mains' },
  { id: 'newari', name: 'Newari' },
  { id: 'grill', name: 'Grill' },
  { id: 'starters', name: 'Starters' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'desserts', name: 'Desserts' },
]

export const items = [
  // Momo
  { id: 'jhol-momo', category: 'momo', name: 'Jhol Momo', description: 'Steamed chicken dumplings in a warm sesame-tomato broth.', price: 320, veg: false, spicy: 2, image: 'momo', featured: true, tag: "Chef's pick" },
  { id: 'veg-steam-momo', category: 'momo', name: 'Veg Steam Momo', description: 'Cabbage, paneer and ginger dumplings with tomato achar.', price: 260, veg: true, spicy: 1, image: 'momoPlate' },
  { id: 'buff-fried-momo', category: 'momo', name: 'Buff Fried Momo', description: 'Crisp-fried buffalo momo tossed with garlic and chilli.', price: 350, veg: false, spicy: 3, image: 'momo' },
  { id: 'kothey-momo', category: 'momo', name: 'Kothey Momo', description: 'Pan-seared on one side, steamed on the other. Best of both.', price: 340, veg: false, spicy: 1, image: 'momoPlate', featured: true },

  // Thali & mains
  { id: 'dal-bhat-thali', category: 'thali', name: 'Dal Bhat Thali', description: 'Lentils, rice, seasonal greens, pickle and one bold curry.', price: 650, veg: true, spicy: 1, image: 'hero', featured: true, tag: 'Signature' },
  { id: 'non-veg-thali', category: 'thali', name: 'Non-Veg Thali', description: 'Our thali with spiced chicken curry and fried fish.', price: 820, veg: false, spicy: 2, image: 'thali' },
  { id: 'thakali-set', category: 'thali', name: 'Thakali Set', description: 'Mountain-style thali with gundruk, buckwheat and ghee.', price: 900, veg: false, spicy: 1, image: 'curry2' },
  { id: 'paneer-butter', category: 'thali', name: 'Himalayan Paneer', description: 'Paneer simmered in tomato, cream and timur pepper.', price: 540, veg: true, spicy: 1, image: 'curry' },

  // Newari
  { id: 'newari-khaja', category: 'newari', name: 'Newari Khaja Set', description: 'Beaten rice, spiced buffalo, egg and black soybeans.', price: 580, veg: false, spicy: 2, image: 'feast', featured: true },
  { id: 'chatamari', category: 'newari', name: 'Chatamari', description: 'Rice-flour crepe topped with minced meat and egg.', price: 420, veg: false, spicy: 1, image: 'feast' },
  { id: 'bara', category: 'newari', name: 'Wo (Bara)', description: 'Lentil patties pan-fried until crisp, served with pickle.', price: 300, veg: true, spicy: 1, image: 'thali' },
  { id: 'choila', category: 'newari', name: 'Buff Choila', description: 'Smoked buffalo with mustard oil, ginger and fresh chilli.', price: 480, veg: false, spicy: 3, image: 'fire', tag: 'Very hot' },

  // Grill
  { id: 'sekuwa', category: 'grill', name: 'Sekuwa Skewers', description: 'Wood-fire grilled meat with timur pepper and lemon.', price: 460, veg: false, spicy: 2, image: 'grill', featured: true, tag: 'Popular' },
  { id: 'paneer-tikka', category: 'grill', name: 'Smoked Paneer', description: 'Charred paneer and peppers with mint chutney.', price: 400, veg: true, spicy: 2, image: 'grill' },
  { id: 'grill-platter', category: 'grill', name: 'Fire Platter', description: 'A shared board of mixed sekuwa, sausage and roasted veg.', price: 1400, veg: false, spicy: 2, image: 'fire' },

  // Starters
  { id: 'fried-chicken', category: 'starters', name: 'Spiced Fried Chicken', description: 'Crunchy chicken in our house masala, curry-leaf salt.', price: 390, veg: false, spicy: 2, image: 'friedChicken' },
  { id: 'aloo-achar', category: 'starters', name: 'Aloo Sadeko', description: 'Boiled potato tossed with roasted sesame, lime and chilli.', price: 220, veg: true, spicy: 2, image: 'curry2' },
  { id: 'pakora', category: 'starters', name: 'Mixed Pakora', description: 'Seasonal vegetables fried in a light chickpea batter.', price: 240, veg: true, spicy: 1, image: 'friedChicken' },

  // Drinks
  { id: 'masala-chiya', category: 'drinks', name: 'Masala Chiya', description: 'Strong milk tea with cardamom, ginger and cloves.', price: 90, veg: true, spicy: 0, image: 'tea', featured: true },
  { id: 'butter-tea', category: 'drinks', name: 'Himalayan Butter Tea', description: 'Salted tea with butter, served hot.', price: 140, veg: true, spicy: 0, image: 'chiya' },
  { id: 'lassi', category: 'drinks', name: 'Mango Lassi', description: 'Thick yogurt drink with ripe mango.', price: 180, veg: true, spicy: 0, image: 'chiya' },
  { id: 'aila', category: 'drinks', name: 'Aila (house spirit)', description: 'Traditional clear spirit, served neat. 18+ only.', price: 350, veg: true, spicy: 0, image: 'interior' },

  // Desserts
  { id: 'yomari', category: 'desserts', name: 'Yomari', description: 'Steamed rice dumpling filled with molasses and sesame.', price: 200, veg: true, spicy: 0, image: 'sweets', tag: 'Seasonal' },
  { id: 'sel-roti', category: 'desserts', name: 'Sel Roti', description: 'Ring-shaped sweet rice bread, crisp outside, soft inside.', price: 160, veg: true, spicy: 0, image: 'sweetsMarket' },
  { id: 'kheer', category: 'desserts', name: 'Rice Kheer', description: 'Slow-cooked rice pudding with cardamom and nuts.', price: 220, veg: true, spicy: 0, image: 'sweetsMarket' },
]
