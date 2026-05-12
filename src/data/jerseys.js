import utdHome from '../assets/products/man-utd-home.jpg';
import utdThird from '../assets/products/man-utd-third.jpg';
import madridSet from '../assets/products/real-madrid-set.jpg';
import chelseaSet from '../assets/products/chelsea-set.jpg';
import madridHanging from '../assets/products/real-madrid-hanging.jpg';

export const sports = ['all', 'football', 'basketball', 'training'];

const commonFeatures = ['Moisture-wicking fabric', 'Premium embroidery', 'Standard athletic fit', '100% Recycled Polyester'];
const commonSizes = ['S', 'M', 'L', 'XL', 'XXL'];

export const jerseys = [
  {
    id: 1,
    name: 'Manchester United 24/25 Home Kit',
    price: 24500,
    image: utdHome,
    sport: 'football',
    rating: 4.9,
    reviews: 128,
    badge: 'Popular',
    inStock: true,
    colors: ['#c0392b', '#ffffff'],
    sizes: commonSizes,
    features: ['Official team crest', 'V-neck collar', ...commonFeatures],
    description: 'The iconic red devils home kit for the 24/25 season. Features advanced moisture-wicking technology and premium embroidery.',
  },
  {
    id: 2,
    name: 'Real Madrid 24/25 Elite Collection',
    price: 26500,
    image: madridHanging,
    sport: 'football',
    rating: 5.0,
    reviews: 156,
    badge: 'Exclusive',
    inStock: true,
    colors: ['#ffffff', '#FF6B6B'],
    sizes: commonSizes,
    features: ['Elite player edition', 'Slim fit design', ...commonFeatures],
    description: 'The pinnacle of club football. This Real Madrid elite kit represents the heritage of the kings of Europe.',
  },
  {
    id: 3,
    name: 'Manchester United 24/25 Third Kit',
    price: 26000,
    image: utdThird,
    sport: 'football',
    rating: 4.8,
    reviews: 95,
    badge: 'New Drop',
    inStock: true,
    colors: ['#1a1a1a', '#FF6B6B', '#00D4FF'],
    sizes: commonSizes,
    features: ['Snapdragon sponsor', 'Retro lifestyle vibe', ...commonFeatures],
    description: 'A masterpiece in black. The 24/25 third kit features the Snapdragon sponsor and unique embossed patterns.',
  },
  {
    id: 4,
    name: 'Real Madrid Away & Training Set',
    price: 25500,
    image: madridSet,
    sport: 'football',
    rating: 4.9,
    reviews: 210,
    badge: 'Best Seller',
    inStock: true,
    colors: ['#ffffff', '#1a1a2e', '#00D4FF'],
    sizes: commonSizes,
    features: ['Full training kit set', 'Dynamic graphics', ...commonFeatures],
    description: 'The complete Real Madrid 24/25 set. From the classic white home kit to the elegant navy away gear.',
  },
  {
    id: 5,
    name: 'Chelsea FC 24/25 Special Edition',
    price: 23500,
    image: chelseaSet,
    sport: 'football',
    rating: 4.7,
    reviews: 82,
    badge: 'Limited',
    inStock: true,
    colors: ['#003366', '#ffffff', '#1a1a1a'],
    sizes: commonSizes,
    features: ['Custom side paneling', 'Nod to 90s design', ...commonFeatures],
    description: 'The Blues pride. 24/25 collection featuring the latest Nike Dri-FIT ADV technology.',
  },
];

export const colorNames = {
  '#1a1a2e': 'Midnight Navy',
  '#16213e': 'Deep Sea',
  '#0f3460': 'Royal Blue',
  '#e94560': 'Crimson',
  '#c0392b': 'Classic Red',
  '#e67e22': 'Amber',
  '#FFD700': 'Golden',
  '#f1c40f': 'Sunlight',
  '#2ecc71': 'Emerald',
  '#2d6a4f': 'Forest',
  '#00D4FF': 'Electric Blue',
  '#0099cc': 'Azure',
  '#9b59b6': 'Royal Purple',
  '#ffffff': 'Pure White',
  '#888888': 'Slate Grey',
  '#0a0a0a': 'Carbon Black',
  '#FF6B6B': 'Kadesh Red',
};
