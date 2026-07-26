const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'Sabun Cuci Piring Ekstra Lemon 5 Liter',
    category: 'sabun-cuci-piring',
    price: 35000,
    originalPrice: 45000,
    discount: 22,
    image: 'img/sabun-cuci-piring.png',
    description: 'Sabun cuci piring dengan ekstrak jeruk nipis murni. Efektif mengangkat lemak membandel dan menghilangkan bau amis. Lembut di tangan.',
    stock: 50,
    rating: 4.8,
    sold: 1250,
    isFlashSale: true
  },
  {
    id: 'p2',
    name: 'Deterjen Cair Anti Bakteri Premium 1L',
    category: 'deterjen-cair',
    price: 25000,
    originalPrice: 30000,
    discount: 16,
    image: 'img/deterjen-cair.png',
    description: 'Deterjen cair diformulasikan khusus untuk mesin cuci. Menghilangkan noda membandel sekaligus membunuh kuman penyebab bau apek.',
    stock: 35,
    rating: 4.9,
    sold: 840,
    isFlashSale: true
  },
  {
    id: 'p3',
    name: 'Sabun Lantai Wangi Sereh Anti Nyamuk',
    category: 'sabun-lantai',
    price: 12000,
    originalPrice: 15000,
    discount: 20,
    image: 'img/sabun-lantai.png',
    description: 'Cairan pembersih lantai dengan keharuman sereh alami. Terbukti ampuh mengusir serangga dan nyamuk, serta membuat lantai bersih mengkilap.',
    stock: 100,
    rating: 4.7,
    sold: 3100,
    isFlashSale: true
  },
  {
    id: 'p4',
    name: 'Hand Soap Strawberry 500ml',
    category: 'hand-soap',
    price: 18000,
    originalPrice: null,
    discount: 0,
    image: 'img/hand-soap.png',
    description: 'Sabun cuci tangan dengan aroma strawberry yang manis dan menyegarkan. Mengandung pelembap agar kulit tangan tidak kering meskipun sering mencuci tangan.',
    stock: 45,
    rating: 4.5,
    sold: 230,
    isFlashSale: false
  },
  {
    id: 'p5',
    name: 'Shampoo Motor Rontok Busa Salju',
    category: 'shampoo-motor',
    price: 20000,
    originalPrice: 25000,
    discount: 20,
    image: 'img/shampoo-motor.png',
    description: 'Shampoo motor busa salju, merontokkan kotoran dan debu jalanan tanpa merusak cat motor. Memberikan kilau perlindungan.',
    stock: 60,
    rating: 4.6,
    sold: 450,
    isFlashSale: true
  },
  {
    id: 'p6',
    name: 'Pengkilat Motor (STP) Silicon Spray',
    category: 'pengkilat',
    price: 35000,
    originalPrice: null,
    discount: 0,
    image: 'img/pengkilat-motor.png',
    description: 'Semprotan pengkilat body motor berbahan dasar silicon. Melindungi cat dari sinar UV dan memberikan efek daun talas sehingga air tidak mudah menempel.',
    stock: 20,
    rating: 4.9,
    sold: 89,
    isFlashSale: false
  },
  {
    id: 'p7',
    name: 'Jerigen 5 Liter Kosong Transparan',
    category: 'botol-jerigen',
    price: 8000,
    originalPrice: null,
    discount: 0,
    image: 'img/jerigen-5l.png',
    description: 'Jerigen plastik tebal ukuran 5 Liter. Cocok untuk isi ulang bahan deterjen atau sabun cuci piring. Tersedia warna putih transparan.',
    stock: 150,
    rating: 4.4,
    sold: 2100,
    isFlashSale: false
  },
  {
    id: 'p8',
    name: 'Bahan Racikan Sabun Cuci Piring (Paket Hemat 15L)',
    category: 'bahan-sabun',
    price: 55000,
    originalPrice: 75000,
    discount: 26,
    image: 'img/bahan-racikan.png',
    description: 'Paket bahan mentah siap racik untuk membuat 15-20 Liter sabun cuci piring kualitas premium. Dilengkapi dengan petunjuk cara pembuatan.',
    stock: 10,
    rating: 4.9,
    sold: 56,
    isFlashSale: true
  }
];

localStorage.setItem('rwa_products', JSON.stringify(MOCK_PRODUCTS));

const MOCK_CATEGORIES = [
  { id: 'sabun-cuci-piring', name: 'Sabun Cuci Piring', icon: 'fa-pump-soap', image: 'img/sabun-cuci-piring.png', color: '#10b981', bg: '#ecfdf5' },
  { id: 'deterjen-cair', name: 'Deterjen Cair', icon: 'fa-shirt', image: 'img/deterjen-cair.png', color: '#3b82f6', bg: '#eff6ff' },
  { id: 'sabun-lantai', name: 'Sabun Lantai', icon: 'fa-broom', image: 'img/sabun-lantai.png', color: '#06b6d4', bg: '#ecfeff' },
  { id: 'hand-soap', name: 'Hand Soap', icon: 'fa-hands-bubbles', image: 'img/hand-soap.png', color: '#ec4899', bg: '#fdf2f8' },
  { id: 'shampoo-motor', name: 'Shampoo Motor', icon: 'fa-motorcycle', image: 'img/shampoo-motor.png', color: '#8b5cf6', bg: '#f5f3ff' },
  { id: 'pengkilat', name: 'Pengkilat (STP)', icon: 'fa-spray-can-sparkles', image: 'img/pengkilat-motor.png', color: '#f59e0b', bg: '#fef3c7' },
  { id: 'botol-jerigen', name: 'Botol & Jerigen', icon: 'fa-bottle-water', image: 'img/jerigen-5l.png', color: '#6366f1', bg: '#eef2ff' },
  { id: 'bahan-sabun', name: 'Bahan Sabun', icon: 'fa-flask-vial', image: 'img/bahan-racikan.png', color: '#d97706', bg: '#fffbeb' }
];
localStorage.setItem('rwa_categories', JSON.stringify(MOCK_CATEGORIES));
