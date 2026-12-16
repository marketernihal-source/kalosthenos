// KALOSTHENOS concept store — demo data (HOBS concept, not live)
const IMG = (id, w = 900, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}&fit=crop` : ''}&q=80&auto=format`;

const PRODUCTS = [
  { id: 'aura-legging', name: 'Aura Sculpt Legging', cat: 'women', act: 'Train', tag: 'Bestseller', aed: 245, inr: 3490, img: '1706550632280-208bde7a1a6e', img2: '1706550632308-ff070f4e47e3', colors: ['#2f6f6a', '#151515', '#8a6f86'], rating: 4.9, reviews: 312 },
  { id: 'ember-set', name: 'Ember Longline Set', cat: 'women', act: 'Train', tag: 'New', aed: 365, inr: 5290, img: '1606902965551-dce093cda6e7', colors: ['#9b5a5e', '#151515'], rating: 4.8, reviews: 128 },
  { id: 'dune-seamless', name: 'Dune Seamless Set', cat: 'women', act: 'Lounge', tag: 'Limited', aed: 395, inr: 5690, img: '1768929035644-6e146b35acd8', colors: ['#efe9df', '#c9b79c'], rating: 4.9, reviews: 86 },
  { id: 'still-tank', name: 'Still Seamless Tank', cat: 'women', act: 'Yoga', aed: 159, inr: 2190, img: '1574406280735-351fc1a7c5e0', colors: ['#151515', '#1f2a4d'], rating: 4.7, reviews: 64 },
  { id: 'flow-bra', name: 'Flow Support Bra', cat: 'women', act: 'Yoga', aed: 169, inr: 2390, img: '1764971590992-6cb000c079ac', colors: ['#151515', '#efe9df', '#2f6f6a'], rating: 4.8, reviews: 207 },
  { id: 'pivot-tee', name: 'Pivot Rib Tee', cat: 'women', act: 'Lounge', aed: 139, inr: 1890, img: '1762337384113-31eedcfa2e89', colors: ['#b3261e', '#151515', '#efe9df'], rating: 4.6, reviews: 91 },
  { id: 'velo-short', name: 'Velo Bike Short 6"', cat: 'women', act: 'Train', tag: 'New', aed: 149, inr: 1990, img: '1776460003755-c3d5ff2afc0c', colors: ['#9cc3e6', '#151515'], rating: 4.7, reviews: 58 },
  { id: 'asana-legging', name: 'Asana 7/8 Legging', cat: 'women', act: 'Yoga', aed: 229, inr: 3290, img: '1645318800735-737d3a422de6', colors: ['#c8a9c4', '#151515'], rating: 4.8, reviews: 143 },
  { id: 'stride-tank', name: 'Stride Muscle Tank', cat: 'men', act: 'Train', tag: 'Bestseller', aed: 129, inr: 1690, img: '1785355146243-6a944d173298', colors: ['#151515', '#6d7466', '#efe9df'], rating: 4.8, reviews: 276 },
  { id: 'forge-tee', name: 'Forge Training Tee', cat: 'men', act: 'Train', aed: 149, inr: 1990, img: '1668260948546-e5ba33085688', colors: ['#151515', '#4a4f57'], rating: 4.7, reviews: 119 },
  { id: 'nocturne-hoodie', name: 'Nocturne Hoodie', cat: 'men', act: 'Lounge', tag: 'New', aed: 319, inr: 4490, img: '1648748571466-5822299fe9c6', colors: ['#151515', '#5b5248'], rating: 4.9, reviews: 74 },
  { id: 'pace-short', name: 'Pace 5" Run Short', cat: 'men', act: 'Run', aed: 175, inr: 2490, img: '1758506971986-b0d0edebd8d5', colors: ['#151515', '#2f6f6a'], rating: 4.7, reviews: 96 },
  { id: 'kinetic-short', name: 'Kinetic 7" Short', cat: 'men', act: 'Train', aed: 165, inr: 2290, img: '1668361920298-e3ebb0798819', colors: ['#151515', '#6d7466'], rating: 4.6, reviews: 52 },
  { id: 'tempo-tee', name: 'Tempo Run Tee', cat: 'men', act: 'Run', aed: 139, inr: 1890, img: '1554139844-af2fc8ad3a3a', colors: ['#151515', '#efe9df'], rating: 4.7, reviews: 88 },
];

const REGIONS = {
  AE: { code: 'AE', label: 'UAE', cur: 'AED', flag: 'AE', free: 200, fmt: n => `AED ${n.toLocaleString('en-AE')}` },
  IN: { code: 'IN', label: 'India', cur: 'INR', flag: 'IN', free: 2999, fmt: n => `₹${n.toLocaleString('en-IN')}` },
};
