/**
 * ============================================================
 *  LITTLE BLOOM BY OSHI — EASY PRODUCT & SHOP DATABASE
 * ============================================================
 *  You don't need a paid database! Just edit this file on
 *  GitHub.com to add/remove products, change prices, or add
 *  new stickers. Save the file and your site updates in ~1 min.
 */

const SHOP_CONFIG = {
  shopName: "Little Bloom By Oshi",
  tagline: "Custom Tote Bags, T-Shirts & Pouches — Designed by You",
  whatsappNumber: "94769626321", // Sri Lanka format without '+' (0769626321 -> 94769626321)
  currency: "Rs.",
  deliveryFee: 350,
  freeDeliveryOver: 5000,
  instagramUrl: "https://instagram.com/",
  bankDetails: {
    bankName: "Commercial Bank (Sample)",
    accountName: "Little Bloom By Oshi",
    accountNumber: "8000-1234-5678",
    branch: "Colombo"
  }
};

/**
 * PRODUCTS LIST
 * Categories: "tote-bags", "t-shirts", "pouches", "custom-printing"
 */
const PRODUCTS = [
  {
    id: "tote-classic-canvas",
    name: "Classic Canvas Tote Bag",
    category: "tote-bags",
    price: 1650,
    badge: "Best Seller",
    description: "Thick 100% cotton canvas tote bag, perfect for daily use, classes, or custom prints.",
    colors: ["Cream", "Black", "Dusty Rose"],
    sizes: ["Standard (14×16 in)"],
    mockupType: "tote",
    defaultColorHex: "#F3E8DC",
    customizable: true
  },
  {
    id: "tote-custom-print",
    name: "Custom Printed Tote Bag",
    category: "custom-printing",
    price: 2150,
    badge: "Custom",
    description: "Pick any sticker from our studio or upload your own artwork — printed with vibrant, long-lasting ink.",
    colors: ["Cream", "White", "Black", "Dusty Rose"],
    sizes: ["Standard (14×16 in)", "Large (16×18 in)"],
    mockupType: "tote",
    defaultColorHex: "#231F20",
    customizable: true
  },
  {
    id: "tshirt-oversized",
    name: "Aesthetic Oversized T-Shirt",
    category: "t-shirts",
    price: 2450,
    badge: "Popular",
    description: "Soft 220 GSM breathable cotton oversized tee. Comfortable fit for everyday streetwear.",
    colors: ["Black", "White", "Cocoa", "Dusty Rose"],
    sizes: ["S", "M", "L", "XL"],
    mockupType: "tshirt",
    defaultColorHex: "#1E1B1D",
    customizable: true
  },
  {
    id: "tshirt-custom-print",
    name: "Custom Printed T-Shirt",
    category: "custom-printing",
    price: 2850,
    badge: "Custom",
    description: "Your design, your vibe! Preview your favorite sticker or custom photo on our premium cotton tee.",
    colors: ["White", "Black", "Cream", "Sage"],
    sizes: ["S", "M", "L", "XL"],
    mockupType: "tshirt",
    defaultColorHex: "#F7F4F0",
    customizable: true
  },
  {
    id: "pouch-zipper",
    name: "Bloom Zipper Makeup Pouch",
    category: "pouches",
    price: 1150,
    badge: "Cute",
    description: "Compact canvas zipper pouch for makeup, stationery, cables, and daily essentials.",
    colors: ["Cream", "Dusty Rose", "Black"],
    sizes: ["One Size (8×5 in)"],
    mockupType: "pouch",
    defaultColorHex: "#D9A7B0",
    customizable: true
  },
  {
    id: "pouch-custom-print",
    name: "Custom Printed Pouch",
    category: "custom-printing",
    price: 1450,
    badge: "Gift Idea",
    description: "Personalize a canvas pouch with a cute sticker or name — ideal for birthday gifts & favors.",
    colors: ["Cream", "White", "Dusty Rose", "Black"],
    sizes: ["One Size (8×5 in)"],
    mockupType: "pouch",
    defaultColorHex: "#F3E8DC",
    customizable: true
  }
];

/**
 * CUSTOMIZER BASE PRODUCTS & PRICES
 */
const CUSTOMIZER_BASES = {
  tote: {
    label: "Tote Bag",
    basePrice: 2150,
    sizes: ["Standard (14×16 in)", "Large (16×18 in)"]
  },
  tshirt: {
    label: "T-Shirt",
    basePrice: 2850,
    sizes: ["S", "M", "L", "XL"]
  },
  pouch: {
    label: "Pouch",
    basePrice: 1450,
    sizes: ["One Size (8×5 in)"]
  }
};

const FABRIC_COLORS = [
  { name: "Cream", hex: "#F3E8DC" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#1F1B1D" },
  { name: "Dusty Rose", hex: "#C98A96" },
  { name: "Cocoa", hex: "#5C3D38" },
  { name: "Sage", hex: "#9CAF9E" }
];

/**
 * BUILT-IN STICKERS (Crisp SVG data URIs — works 100% offline & on GitHub Pages!)
 * You can also add your own PNG stickers like:
 * { id: "my-sticker", name: "Cute Bear", price: 0, src: "assets/stickers/bear.png" }
 */
const STICKERS = [
  {
    id: "fine-line-rose",
    name: "Botanical Rose",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140">
      <g fill="none" stroke="#241519" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M60 128 C60 95, 62 72, 60 52"/>
        <path d="M60 98 C44 92, 34 80, 38 72 C48 74, 56 84, 60 94"/>
        <path d="M61 86 C77 80, 86 68, 82 60 C72 62, 65 72, 61 82"/>
        <path d="M60 52 C42 50, 36 30, 48 20 C56 14, 68 16, 74 24 C84 36, 74 52, 60 52 Z"/>
        <path d="M52 28 C58 22, 68 26, 66 35 C64 42, 53 42, 51 34 C50 29, 56 26, 60 30"/>
      </g>
    </svg>`
  },
  {
    id: "editorial-bloom",
    name: "Bloom Editorial",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 110">
      <rect x="6" y="6" width="168" height="98" rx="4" fill="none" stroke="#241519" stroke-width="1.6"/>
      <text x="90" y="34" text-anchor="middle" font-family="sans-serif" font-size="9" letter-spacing="4" fill="#6E3240">EST. 2026</text>
      <text x="90" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-style="italic" fill="#241519">Little Bloom</text>
      <line x1="46" y1="78" x2="134" y2="78" stroke="#9E475C" stroke-width="1"/>
      <text x="90" y="92" text-anchor="middle" font-family="sans-serif" font-size="8.5" letter-spacing="3.5" fill="#241519">SLOW LIVING STUDIO</text>
    </svg>`
  },
  {
    id: "minimal-bow",
    name: "Fine-Line Bow",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120">
      <g fill="none" stroke="#241519" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M70 50 C42 22, 16 32, 24 54 C30 70, 54 62, 70 54"/>
        <path d="M70 50 C98 22, 124 32, 116 54 C110 70, 86 62, 70 54"/>
        <path d="M66 56 C58 76, 48 92, 42 106"/>
        <path d="M74 56 C82 76, 92 92, 98 106"/>
        <circle cx="70" cy="52" r="5" fill="#9E475C" stroke="#241519" stroke-width="2"/>
      </g>
    </svg>`
  },
  {
    id: "coffee-club",
    name: "Coffee Club",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
      <circle cx="75" cy="75" r="64" fill="none" stroke="#241519" stroke-width="2"/>
      <circle cx="75" cy="75" r="56" fill="none" stroke="#9E475C" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="75" y="54" text-anchor="middle" font-family="sans-serif" font-size="9" letter-spacing="3" fill="#6E3240">MORNING RITUAL</text>
      <text x="75" y="84" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#241519">ICED</text>
      <text x="75" y="106" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-style="italic" fill="#9E475C">coffee club</text>
    </svg>`
  },
  {
    id: "celestial-line",
    name: "Celestial Moon",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g fill="none" stroke="#241519" stroke-width="2.2" stroke-linecap="round">
        <path d="M72 22 A36 36 0 1 0 96 82 A28 28 0 1 1 72 22 Z"/>
        <path d="M84 34 L86 42 L94 44 L86 46 L84 54 L82 46 L74 44 L82 42 Z" fill="#9E475C" stroke="none"/>
        <circle cx="96" cy="64" r="2.5" fill="#241519" stroke="none"/>
      </g>
    </svg>`
  },
  {
    id: "wildflower-stem",
    name: "Wildflower Trio",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140">
      <g fill="none" stroke="#241519" stroke-width="2" stroke-linecap="round">
        <path d="M60 128 Q58 84 60 36"/>
        <path d="M60 128 Q44 96 34 62"/>
        <path d="M60 128 Q76 96 86 64"/>
        <circle cx="60" cy="30" r="8" fill="#D98296" stroke="#241519"/>
        <circle cx="32" cy="56" r="6.5" fill="#E8C097" stroke="#241519"/>
        <circle cx="88" cy="58" r="6.5" fill="#E8C097" stroke="#241519"/>
      </g>
    </svg>`
  },
  {
    id: "minimal-butterfly",
    name: "Line Butterfly",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 110">
      <g fill="none" stroke="#241519" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M65 52 C48 18, 14 20, 20 50 C24 68, 48 64, 65 58"/>
        <path d="M65 52 C82 18, 116 20, 110 50 C106 68, 82 64, 65 58"/>
        <path d="M65 58 C46 64, 34 82, 46 92 C56 100, 63 82, 65 68"/>
        <path d="M65 58 C84 64, 96 82, 84 92 C74 100, 67 82, 65 68"/>
        <line x1="65" y1="40" x2="65" y2="78"/>
      </g>
    </svg>`
  },
  {
    id: "bonjour-script",
    name: "Minimal Script",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 80">
      <text x="90" y="46" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-style="italic" fill="#241519">stay golden</text>
      <text x="90" y="66" text-anchor="middle" font-family="sans-serif" font-size="9" letter-spacing="4" fill="#9E475C">BY OSHI</text>
    </svg>`
  }
];
