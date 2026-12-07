export interface SneakerColorway {
  id: string
  name: string
  swatch: string
  ring?: boolean
  filter?: string
}

export interface SneakerProduct {
  id: string
  brand: string
  name: string
  category: string
  gender: string
  price: number
  salePrice?: number
  image: string
  description: string
  materials: string
  sku: string
  colorways: SneakerColorway[]
}

export const SNEAKER_LINEUP: SneakerProduct[] = [
  {
    id: 'af1-07',
    brand: 'NIKE',
    name: "Air Force 1 '07",
    category: 'Lifestyle',
    gender: 'Men',
    price: 115,
    image: '/images/sneakers/01-af1.png',
    description:
      'Crisp tumbled leather, clean stitched overlays, and encapsulated air cushioning refined for everyday wear.',
    materials: 'Full-grain leather upper · Perforated toe box · Non-marking rubber cupsole',
    sku: 'CW2288-111',
    colorways: [
      { id: 'white', name: 'White', swatch: '#f5f5f5' },
      { id: 'black', name: 'Triple Obsidian', swatch: '#1b1b1b', filter: 'brightness(0.84) contrast(1.16)' },
    ],
  },
  {
    id: 'nb-327',
    brand: 'NEW BALANCE',
    name: '327 Sea Salt',
    category: 'Lifestyle',
    gender: 'Unisex',
    price: 100,
    image: '/images/sneakers/02-nb327.png',
    description:
      'A sculpted 1970s archival runner reimagined with angular suede panelling, airy nylon mesh, and a wraparound lug outsole.',
    materials: 'Suede & breathable nylon upper · Flared EVA midsole · Gum traction outsole',
    sku: 'MS327-SG2',
    colorways: [
      { id: 'sage', name: 'Sea Salt / Sage', swatch: '#a7b8a3' },
      { id: 'cream', name: 'Warm Cream', swatch: '#ebe6dc', filter: 'saturate(0.35) brightness(1.03)' },
    ],
  },
  {
    id: 'adidas-ultraboost',
    brand: 'ADIDAS',
    name: 'Ultraboost Light',
    category: 'Running',
    gender: 'Men',
    price: 190,
    salePrice: 165,
    image: '/images/sneakers/03-ultraboost.png',
    description:
      'Engineered adaptive knit hugs the foot while responsive lightweight cushioning returns energy on every stride.',
    materials: 'Adaptive knit upper · Responsive Light Boost midsole · Stretchweb rubber outsole',
    sku: 'HQ6351-TC',
    colorways: [
      { id: 'terracotta', name: 'Chalk / Terracotta', swatch: '#c5775d' },
      { id: 'stone', name: 'Warm Stone', swatch: '#b7b3ab', filter: 'saturate(0.2) contrast(1.04)' },
    ],
  },
  {
    id: 'salomon-xt6',
    brand: 'SALOMON',
    name: 'XT-6 Minimal',
    category: 'Trail',
    gender: 'Unisex',
    price: 200,
    image: '/images/sneakers/04-xt6.png',
    description:
      'Technical mountain heritage pared back into a monochrome architectural silhouette with quick-lace precision.',
    materials: 'Abrasion-resistant TPU & mesh · Agile Chassis System · Contagrip lug outsole',
    sku: 'L410866-LR',
    colorways: [
      { id: 'lunar', name: 'Lunar Rock / Silver', swatch: '#c9ccd0' },
      { id: 'pewter', name: 'Graphite Mist', swatch: '#6d7177', filter: 'brightness(0.88) contrast(1.12)' },
    ],
  },
  {
    id: 'asics-gel-nyc',
    brand: 'ASICS',
    name: 'GEL-NYC Cloud',
    category: 'Streetwear',
    gender: 'Unisex',
    price: 130,
    image: '/images/sneakers/05-gelnyc.png',
    description:
      'Heritage runner tooling paired with layered open-cell mesh and brushed suede overlays for all-day urban utility.',
    materials: 'Open mesh & suede overlays · Rearfoot & forefoot GEL cushioning · Trusstic shank',
    sku: '1201A789-020',
    colorways: [
      { id: 'oyster', name: 'Cream / Oyster Grey', swatch: '#dfd8cc' },
      { id: 'silver', name: 'Cool Silver', swatch: '#b6bec6', filter: 'saturate(0.45) hue-rotate(150deg)' },
    ],
  },
  {
    id: 'vans-old-skool',
    brand: 'VANS',
    name: 'Old Skool LX',
    category: 'Skate',
    gender: 'Unisex',
    price: 85,
    image: '/images/sneakers/06-oldskool.png',
    description:
      'Heavyweight washed charcoal suede and 10oz canvas finished with a crisp off-white leather sidestripe and vulcanized foxing.',
    materials: 'Brushed suede & canvas upper · Padded collar · Signature waffle rubber outsole',
    sku: 'VN000D3H-Y28',
    colorways: [
      { id: 'charcoal', name: 'Charcoal / Bone', swatch: '#2c2d2e' },
      { id: 'ash', name: 'Washed Ash', swatch: '#707274', filter: 'brightness(1.12) contrast(0.92)' },
    ],
  },
  {
    id: 'converse-chuck-70',
    brand: 'CONVERSE',
    name: 'Chuck 70 Low',
    category: 'Classic',
    gender: 'Unisex',
    price: 90,
    image: '/images/sneakers/07-chuck70.png',
    description:
      'Crafted in heavy parchment organic canvas with archival glossy egret foxing, winged tongue stitching, and OrthoLite cushioning.',
    materials: '12oz organic canvas · Glossy egret rubber foxing · OrthoLite cushioned insole',
    sku: '162062C-PC',
    colorways: [
      { id: 'parchment', name: 'Parchment / Obsidian', swatch: '#ece6d8' },
      { id: 'chalk', name: 'Optic Chalk', swatch: '#f7f7f5', filter: 'saturate(0.25) brightness(1.04)' },
    ],
  },
]

export const AVAILABLE_SIZES = [
  'US 6',
  'US 7',
  'US 7.5',
  'US 8',
  'US 8.5',
  'US 9',
  'US 9.5',
  'US 10',
  'US 10.5',
  'US 11',
  'US 12',
  'US 13',
]
