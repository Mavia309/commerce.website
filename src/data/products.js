// Product catalogue. Replace with data from your backend/API later.
// Photos live in /public/products: <name>.webp (1000px, product page) and <name>-md.webp (520px, cards).
// The emoji is only used as a fallback if a photo fails to load.

export const imgUrl = (base, size = 'md') => `/products/${base}${size === 'md' ? '-md' : ''}.webp`

export const categories = [
  { name: 'Electronics', image: '/categories/electronics.webp', emoji: '🎧', colors: ['#c7d2fe', '#818cf8'] },
  { name: 'Fashion', image: '/categories/fashion.webp', emoji: '👕', colors: ['#fbcfe8', '#f472b6'] },
  { name: 'Home', image: '/categories/home.webp', emoji: '🏠', colors: ['#fde68a', '#f59e0b'] },
  { name: 'Beauty', image: '/categories/beauty.webp', emoji: '💄', colors: ['#fecdd3', '#fb7185'] },
  { name: 'Sports', image: '/categories/sports.webp', emoji: '⚽', colors: ['#bbf7d0', '#34d399'] },
  { name: 'Books', image: '/categories/books.webp', emoji: '📚', colors: ['#bae6fd', '#38bdf8'] },
]

export const categoryColors = Object.fromEntries(categories.map((c) => [c.name, c.colors]))

export const products = [
  {
    id: 'p1',
    images: ['p1-1'],
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    emoji: '🎧',
    price: 129.99,
    oldPrice: 179.99,
    rating: 4.7,
    reviews: 1284,
    description:
      'Over-ear Bluetooth headphones with active noise cancellation, 40-hour battery life and ultra-soft memory-foam ear cushions for all-day comfort.',
  },
  {
    id: 'p2',
    images: ['p2-1'],
    name: 'Smart Watch Series X',
    category: 'Electronics',
    emoji: '⌚',
    price: 89.0,
    oldPrice: 119.0,
    rating: 4.5,
    reviews: 842,
    description:
      'Track your heart rate, sleep and workouts with a bright AMOLED display, GPS and 7-day battery life. Water resistant up to 50 meters.',
  },
  {
    id: 'p3',
    images: ['p3-1'],
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    emoji: '🔊',
    price: 49.99,
    rating: 4.6,
    reviews: 623,
    description:
      'Compact speaker with rich 360° sound, deep bass and 12 hours of playtime. Splash-proof, so it goes wherever you do.',
  },
  {
    id: 'p4',
    images: ['p4-1', 'p4-2'],
    name: 'Mechanical Gaming Keyboard',
    category: 'Electronics',
    emoji: '⌨️',
    price: 74.5,
    oldPrice: 89.0,
    rating: 4.8,
    reviews: 1510,
    description:
      'Hot-swappable mechanical switches, per-key RGB lighting and an aluminium top plate. Built for fast, satisfying typing and gaming.',
  },
  {
    id: 'p5',
    images: ['p5-1'],
    name: 'Neon Pro Running Shoes',
    category: 'Sports',
    emoji: '🏃',
    price: 99.99,
    oldPrice: 129.99,
    rating: 4.7,
    reviews: 612,
    description:
      'Ultra-light performance runners with a breathable engineered mesh upper and a bouncy, high-rebound foam midsole. Built for race day and daily miles alike.',
  },
  {
    id: 'p6',
    images: ['p6-1'],
    name: 'Everyday Running Sneakers',
    category: 'Fashion',
    emoji: '👟',
    price: 79.99,
    rating: 4.6,
    reviews: 975,
    description:
      'Lightweight breathable mesh upper with responsive cushioning and a grippy outsole. Comfortable for runs and for the whole day.',
  },
  {
    id: 'p7',
    images: ['p7-1'],
    name: 'Leather Crossbody Bag',
    category: 'Fashion',
    emoji: '👜',
    price: 58.0,
    rating: 4.5,
    reviews: 276,
    description:
      'Soft vegan-leather crossbody with an adjustable strap, zip closure and a roomy interior that fits your essentials.',
  },
  {
    id: 'p8',
    images: ['p8-1'],
    name: 'Aviator Sunglasses',
    category: 'Fashion',
    emoji: '🕶️',
    price: 29.99,
    oldPrice: 44.99,
    rating: 4.3,
    reviews: 512,
    description:
      'Polarized UV400 lenses in a lightweight metal frame. A classic look with real eye protection.',
  },
  {
    id: 'p9',
    images: ['p9-1', 'p9-2'],
    name: 'Ceramic Coffee Mug Set (4 pcs)',
    category: 'Home',
    emoji: '☕',
    price: 24.99,
    rating: 4.7,
    reviews: 704,
    description:
      'Set of four glazed stoneware mugs, 350 ml each. Microwave and dishwasher safe, with a comfortable handle.',
  },
  {
    id: 'p10',
    images: ['p10-1', 'p10-2'],
    name: 'Minimalist LED Desk Lamp',
    category: 'Home',
    emoji: '💡',
    price: 39.99,
    oldPrice: 54.99,
    rating: 4.6,
    reviews: 431,
    description:
      'Dimmable desk lamp with three colour temperatures, touch controls and a USB charging port. Easy on the eyes.',
  },
  {
    id: 'p11',
    images: ['p11-1', 'p11-2'],
    name: 'Cozy Knit Throw Blanket',
    category: 'Home',
    emoji: '🛋️',
    price: 34.5,
    rating: 4.8,
    reviews: 918,
    description:
      'Chunky, ultra-soft knit blanket that adds warmth and texture to your sofa or bed. Machine washable.',
  },
  {
    id: 'p12',
    images: ['p12-1', 'p12-2'],
    name: 'Ceramic Plant Pot with Stand',
    category: 'Home',
    emoji: '🪴',
    price: 19.99,
    rating: 4.5,
    reviews: 267,
    description:
      'Matte ceramic planter with drainage hole and a bamboo stand. Perfect for herbs and small indoor plants.',
  },
  {
    id: 'p13',
    images: ['p13-1', 'p13-2'],
    name: 'Vitamin C Face Serum',
    category: 'Beauty',
    emoji: '🧴',
    price: 27.99,
    oldPrice: 36.0,
    rating: 4.6,
    reviews: 1102,
    description:
      'Brightening serum with 15% vitamin C and hyaluronic acid. Helps even out skin tone and keeps skin hydrated.',
  },
  {
    id: 'p14',
    images: ['p14-1', 'p14-2'],
    name: 'Matte Lipstick Collection',
    category: 'Beauty',
    emoji: '💄',
    price: 22.0,
    rating: 4.4,
    reviews: 356,
    description:
      'Six long-wear matte shades in a creamy, non-drying formula. Bold colour that lasts through the day.',
  },
  {
    id: 'p15',
    images: ['p15-1', 'p15-2'],
    name: 'Non-Slip Yoga Mat Pro',
    category: 'Sports',
    emoji: '🧘',
    price: 32.0,
    rating: 4.7,
    reviews: 689,
    description:
      '6 mm cushioned mat with a textured non-slip surface and alignment guides. Includes a carrying strap.',
  },
  {
    id: 'p16',
    images: ['p16-1', 'p16-2'],
    name: 'Insulated Water Bottle 750ml',
    category: 'Sports',
    emoji: '🥤',
    price: 21.99,
    oldPrice: 27.99,
    rating: 4.8,
    reviews: 2043,
    description:
      'Double-wall stainless steel bottle that keeps drinks cold for 24 hours or hot for 12. Leak-proof lid.',
  },
  {
    id: 'p17',
    images: ['p17-1', 'p17-2'],
    name: 'The Productivity Handbook',
    category: 'Books',
    emoji: '📖',
    price: 18.99,
    rating: 4.5,
    reviews: 318,
    description:
      'Practical habits, routines and frameworks to focus better, plan smarter and get more done without burning out.',
  },
  {
    id: 'p18',
    images: ['p18-1', 'p18-2'],
    name: 'Learn React the Practical Way',
    category: 'Books',
    emoji: '📘',
    price: 29.99,
    oldPrice: 39.99,
    rating: 4.9,
    reviews: 764,
    description:
      'A hands-on guide to building modern web apps with React: components, hooks, routing and real-world projects.',
  },
]
