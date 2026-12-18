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
    id: "daisy-bloom",
    name: "Cream Daisy",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g transform="translate(60,60)">
        <ellipse cx="0" cy="-30" rx="14" ry="24" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="0" cy="30" rx="14" ry="24" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="-30" cy="0" rx="24" ry="14" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="30" cy="0" rx="24" ry="14" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="-21" cy="-21" rx="14" ry="22" transform="rotate(-45 -21 -21)" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="21" cy="-21" rx="14" ry="22" transform="rotate(45 21 -21)" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="-21" cy="21" rx="14" ry="22" transform="rotate(45 -21 21)" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <ellipse cx="21" cy="21" rx="14" ry="22" transform="rotate(-45 21 21)" fill="#FFF7D6" stroke="#D9B98B" stroke-width="2"/>
        <circle cx="0" cy="0" r="16" fill="#F6C86E" stroke="#D99B38" stroke-width="2"/>
      </g>
    </svg>`
  },
  {
    id: "coquette-bow",
    name: "Coquette Bow",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <path d="M60 56 C35 28, 12 36, 18 58 C23 76, 46 68, 60 60 Z" fill="#F29EB0" stroke="#7A3245" stroke-width="3" stroke-linejoin="round"/>
      <path d="M60 56 C85 28, 108 36, 102 58 C97 76, 74 68, 60 60 Z" fill="#F29EB0" stroke="#7A3245" stroke-width="3" stroke-linejoin="round"/>
      <path d="M55 62 C44 82, 34 95, 28 104 L42 100 L58 66 Z" fill="#E68398" stroke="#7A3245" stroke-width="3" stroke-linejoin="round"/>
      <path d="M65 62 C76 82, 86 95, 92 104 L78 100 L62 66 Z" fill="#E68398" stroke="#7A3245" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="58" r="9" fill="#FAD2DC" stroke="#7A3245" stroke-width="3"/>
    </svg>`
  },
  {
    id: "butterfly-dream",
    name: "Rose Butterfly",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <path d="M60 55 C45 20, 10 22, 16 52 C20 70, 44 68, 58 62 Z" fill="#E895A8" stroke="#5E2334" stroke-width="2.5"/>
      <path d="M60 55 C75 20, 110 22, 104 52 C100 70, 76 68, 62 62 Z" fill="#E895A8" stroke="#5E2334" stroke-width="2.5"/>
      <path d="M58 64 C38 66, 22 84, 34 96 C46 106, 56 88, 59 74 Z" fill="#F7C2CE" stroke="#5E2334" stroke-width="2.5"/>
      <path d="M62 64 C82 66, 98 84, 86 96 C74 106, 64 88, 61 74 Z" fill="#F7C2CE" stroke="#5E2334" stroke-width="2.5"/>
      <ellipse cx="60" cy="64" rx="4.5" ry="18" fill="#4A242D"/>
      <path d="M58 46 Q50 32 44 34" fill="none" stroke="#4A242D" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M62 46 Q70 32 76 34" fill="none" stroke="#4A242D" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "sweet-cherries",
    name: "Sweet Cherries",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <path d="M40 72 Q56 32 70 22 Q72 48 82 74" fill="none" stroke="#4E7A51" stroke-width="4" stroke-linecap="round"/>
      <path d="M70 22 Q92 18 96 34 Q78 38 70 22 Z" fill="#74A876" stroke="#3F6642" stroke-width="2"/>
      <circle cx="38" cy="82" r="20" fill="#C93B52" stroke="#6E1827" stroke-width="3"/>
      <circle cx="82" cy="84" r="20" fill="#D94860" stroke="#6E1827" stroke-width="3"/>
      <ellipse cx="31" cy="75" rx="5" ry="3" transform="rotate(-30 31 75)" fill="#FFD5DC" opacity="0.8"/>
      <ellipse cx="75" cy="77" rx="5" ry="3" transform="rotate(-30 75 77)" fill="#FFD5DC" opacity="0.8"/>
    </svg>`
  },
  {
    id: "sparkle-heart",
    name: "Bloom Heart",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <path d="M60 100 C22 76, 14 48, 28 32 C40 18, 56 26, 60 38 C64 26, 80 18, 92 32 C106 48, 98 76, 60 100 Z" fill="#E38B9E" stroke="#6E283A" stroke-width="3"/>
      <path d="M96 16 L99 24 L107 27 L99 30 L96 38 L93 30 L85 27 L93 24 Z" fill="#FFE08A"/>
      <path d="M20 74 L22 80 L28 82 L22 84 L20 90 L18 84 L12 82 L18 80 Z" fill="#FFE08A"/>
    </svg>`
  },
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <line x1="66" y1="12" x2="58" y2="42" stroke="#E5A998" stroke-width="5" stroke-linecap="round"/>
      <path d="M34 42 L86 42 L78 104 L42 104 Z" fill="#D9B391" stroke="#4D2F27" stroke-width="3" stroke-linejoin="round"/>
      <path d="M37 64 L83 64 L78 104 L42 104 Z" fill="#8C5A44"/>
      <rect x="30" y="36" width="60" height="9" rx="4" fill="#FFF7F2" stroke="#4D2F27" stroke-width="3"/>
      <rect x="44" y="49" width="12" height="12" rx="2" fill="#FFF7F2" opacity="0.7"/>
      <rect x="62" y="52" width="11" height="11" rx="2" fill="#FFF7F2" opacity="0.7"/>
    </svg>`
  },
  {
    id: "bloom-quote",
    name: "Bloom Quote",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90">
      <rect x="6" y="6" width="148" height="78" rx="18" fill="#2A171C" stroke="#E8A6B4" stroke-width="3"/>
      <text x="80" y="42" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FCE4E8">stay soft</text>
      <text x="80" y="66" text-anchor="middle" font-family="sans-serif" font-size="11" letter-spacing="3" fill="#F2C2A8">&amp; BLOOM</text>
    </svg>`
  },
  {
    id: "moon-stars",
    name: "Crescent Moon",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <path d="M72 22 A38 38 0 1 0 98 84 A28 28 0 1 1 72 22 Z" fill="#F7D98C" stroke="#8A6427" stroke-width="2.5"/>
      <path d="M84 30 L87 38 L95 41 L87 44 L84 52 L81 44 L73 41 L81 38 Z" fill="#F7D98C"/>
      <circle cx="96" cy="60" r="3.5" fill="#F7C2CE"/>
    </svg>`
  }
];
