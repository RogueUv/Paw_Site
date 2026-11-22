export type VisualId =
  | 'station-top'
  | 'station-angle'
  | 'activity-scent'
  | 'activity-rotate'
  | 'activity-slide'
  | 'activity-treat'
  | 'snack-pouch'
  | 'spare-tray'
  | 'duo-bundle'

export type Difficulty = 'Beginner' | 'Explorer' | 'Expert'

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  name: string
  shortName: string
  category: 'station' | 'accessory' | 'bundle'
  price: number
  compareAtPrice?: number
  visual: VisualId
  gallery: VisualId[]
  tagline: string
  description: string
  colors: ProductColor[]
  difficulties?: Difficulty[]
  highlights: string[]
  specs: { label: string; value: string }[]
  materials: string[]
  safety: string[]
  deliveryNote: string
  badge?: string
  inStock: boolean
  related: string[]
  searchTags: string[]
}

export const SHIPPING_FEE = 99
export const FREE_SHIPPING_THRESHOLD = 2000

export const PRODUCTS: Product[] = [
  {
    id: 'pawquest-station',
    name: 'PawQuest Interactive Enrichment Station',
    shortName: 'PawQuest Station',
    category: 'station',
    price: 2499,
    compareAtPrice: 2999,
    visual: 'station-top',
    gallery: ['station-top', 'station-angle', 'activity-scent', 'activity-rotate', 'activity-slide', 'activity-treat'],
    tagline: 'Four activities. Three difficulty levels. Zero batteries.',
    description:
      'PawQuest turns everyday feeding into an adventure. Dogs sniff out hidden treats, rotate rings to uncover compartments, slide panels open and follow an enclosed track that releases rewards gradually — all from one refillable station built for daily use.',
    colors: [
      { name: 'Teal', hex: '#0e9384' },
      { name: 'Cream', hex: '#efe6d5' },
      { name: 'Charcoal', hex: '#242a2e' },
    ],
    difficulties: ['Beginner', 'Explorer', 'Expert'],
    highlights: [
      'Four distinct activities in one station',
      'Three difficulty levels: Beginner, Explorer, Expert',
      'Refillable food compartment',
      'Removable, washable tray',
      'Mechanical design — no batteries, no app',
      'Non-slip base for steady play',
    ],
    specs: [
      { label: 'Product type', value: 'Interactive enrichment station (proposed)' },
      { label: 'Activities', value: '4 — Scent Hunt, Paw & Rotate, Slide & Solve, Treat Escape' },
      { label: 'Difficulty levels', value: '3 — Beginner, Explorer, Expert' },
      { label: 'Power', value: 'Mechanical — no batteries or charging required' },
      { label: 'Connectivity', value: 'None — no app or account needed' },
      { label: 'Food storage', value: 'Refillable compartment (proposed capacity: approx. 250 g kibble)' },
      { label: 'Tray', value: 'Removable and washable (proposed)' },
      { label: 'Base', value: 'Non-slip (proposed)' },
      { label: 'Colour options', value: 'Teal, Cream, Charcoal' },
      { label: 'Overall size', value: 'Approx. 32 cm diameter × 7 cm height (proposed)' },
      { label: 'Weight', value: 'Approx. 1.1 kg (proposed)' },
    ],
    materials: [
      'Food-contact grade ABS and polypropylene body (proposed)',
      'Silicone non-slip base ring (proposed)',
      'Wipe-clean surfaces; tray is removable and hand washable',
      'Warm water and mild soap recommended; do not dishwasher unless stated on final packaging',
    ],
    safety: [
      'Supervise your dog during first use and until you are confident they use it safely',
      'Assess whether PawQuest suits your dog’s size, chewing style and temperament',
      'Inspect regularly for wear or damage and retire the product if parts break',
      'Use only with suitable kibble or treats; do not fill with liquids',
      'Not a chew toy — keep packaging and small parts away from pets',
    ],
    deliveryNote: 'Proposed dispatch: 3–5 working days across India.',
    badge: 'Launch price',
    inStock: true,
    related: ['pawquest-snack-blend', 'pawquest-spare-tray', 'pawquest-duo-bundle'],
    searchTags: ['pawquest', 'station', 'puzzle', 'enrichment', 'dog', 'feeding', 'interactive'],
  },
  {
    id: 'pawquest-snack-blend',
    name: 'PawQuest Snack Blend — Refill Pouch',
    shortName: 'Snack Blend',
    category: 'accessory',
    price: 349,
    visual: 'snack-pouch',
    gallery: ['snack-pouch'],
    tagline: 'Small, dry rewards sized for every compartment.',
    description:
      'A light, dry treat blend designed to sit in PawQuest compartments and tracks without crumbling. Sized for scent trails and gradual release through the Treat Escape track.',
    colors: [{ name: 'Standard', hex: '#d99544' }],
    highlights: [
      'Sized for compartments and enclosed tracks',
      'Resealable pouch (proposed)',
      'Sold as a proposed launch accessory',
    ],
    specs: [
      { label: 'Net weight', value: '150 g (proposed)' },
      { label: 'Packaging', value: 'Resealable pouch (proposed)' },
      { label: 'Best before', value: 'To be printed on final packaging' },
    ],
    materials: ['Ingredients list will appear on final packaging', 'Store in a cool, dry place'],
    safety: [
      'Treats are supplementary food — not a complete diet',
      'Check ingredients for allergies before use',
      'Supervise treat time and provide fresh water',
    ],
    deliveryNote: 'Proposed dispatch: 3–5 working days across India.',
    inStock: true,
    related: ['pawquest-station', 'pawquest-spare-tray'],
    searchTags: ['treats', 'refill', 'snack', 'kibble', 'accessory'],
  },
  {
    id: 'pawquest-spare-tray',
    name: 'PawQuest Washable Spare Tray',
    shortName: 'Spare Tray',
    category: 'accessory',
    price: 499,
    visual: 'spare-tray',
    gallery: ['spare-tray'],
    tagline: 'Swap, wash, repeat.',
    description:
      'A second removable tray so one can dry while the other is in use. Fits the proposed PawQuest station footprint and lifts out without tools.',
    colors: [{ name: 'Cream', hex: '#efe6d5' }],
    highlights: [
      'Removable, washable design',
      'Lift-out fit — no tools needed',
      'Proposed launch accessory',
    ],
    specs: [
      { label: 'Fit', value: 'PawQuest Interactive Enrichment Station (proposed)' },
      { label: 'Care', value: 'Hand wash, air dry' },
      { label: 'Finish', value: 'Matte cream (proposed)' },
    ],
    materials: ['Polypropylene tray (proposed)', 'BPA-free food-contact grade (proposed)'],
    safety: ['Inspect for cracks before each use', 'Not a chew toy'],
    deliveryNote: 'Proposed dispatch: 3–5 working days across India.',
    inStock: true,
    related: ['pawquest-station', 'pawquest-snack-blend'],
    searchTags: ['tray', 'spare', 'washable', 'replacement', 'accessory'],
  },
  {
    id: 'pawquest-duo-bundle',
    name: 'PawQuest Duo Bundle',
    shortName: 'Duo Bundle',
    category: 'bundle',
    price: 4799,
    compareAtPrice: 5347,
    visual: 'duo-bundle',
    gallery: ['duo-bundle', 'station-top'],
    tagline: 'Two stations plus a Snack Blend refill.',
    description:
      'Two PawQuest Interactive Enrichment Stations and one Snack Blend refill pouch — for multi-dog homes or households that want a spare station in rotation while one is being washed.',
    colors: [
      { name: 'Teal', hex: '#0e9384' },
      { name: 'Cream', hex: '#efe6d5' },
      { name: 'Charcoal', hex: '#242a2e' },
    ],
    difficulties: ['Beginner', 'Explorer', 'Expert'],
    highlights: [
      '2× PawQuest Interactive Enrichment Station',
      '1× Snack Blend refill pouch',
      'Proposed bundle saving against single prices',
    ],
    specs: [
      { label: 'Bundle contents', value: '2 stations + 1 snack blend pouch (proposed)' },
      { label: 'Activity count', value: '4 activities per station' },
      { label: 'Power', value: 'Mechanical — no batteries' },
    ],
    materials: ['As per individual station and snack blend listings'],
    safety: ['Supervise initial use of each station', 'Assess suitability per dog'],
    deliveryNote: 'Proposed dispatch: 3–5 working days across India.',
    badge: 'Bundle saving',
    inStock: true,
    related: ['pawquest-station', 'pawquest-snack-blend'],
    searchTags: ['bundle', 'duo', 'multi dog', 'value', 'station'],
  },
]

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function relatedProducts(product: Product): Product[] {
  return product.related.map(getProduct).filter((p): p is Product => Boolean(p))
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return PRODUCTS.filter((p) => {
    const haystack = [p.name, p.shortName, p.tagline, p.description, ...p.searchTags].join(' ').toLowerCase()
    return haystack.includes(q)
  })
}

export interface Activity {
  id: 'scent' | 'rotate' | 'slide' | 'treat'
  title: string
  visual: VisualId
  blurb: string
  detail: string
}

export const ACTIVITIES: Activity[] = [
  {
    id: 'scent',
    title: 'Scent Hunt',
    visual: 'activity-scent',
    blurb: 'Dogs sniff around different openings to discover hidden treats.',
    detail:
      'Several openings sit under a low hood, each holding a small reward. Your dog works the area with their nose, moving from opening to opening until the scent leads them to the right one. Rotate where you hide treats to keep the trail fresh every time.',
  },
  {
    id: 'rotate',
    title: 'Paw & Rotate',
    visual: 'activity-rotate',
    blurb: 'A rotating ring helps dogs uncover food compartments.',
    detail:
      'A raised ring turns under paw pressure, carrying sealed compartments around the station. Dogs learn that a nudge moves the reward closer — and that the lid on top is the last step before the treat is theirs.',
  },
  {
    id: 'slide',
    title: 'Slide & Solve',
    visual: 'activity-slide',
    blurb: 'Dogs move built-in sliders to reveal hidden rewards.',
    detail:
      'Flush sliders travel along a short track, covering and revealing reward wells beneath. The motion is deliberate and quiet — a puzzle that rewards patience rather than speed.',
  },
  {
    id: 'treat',
    title: 'Treat Escape',
    visual: 'activity-treat',
    blurb: 'Treats move through an enclosed track and are released gradually.',
    detail:
      'Treats drop into an enclosed perimeter track where they travel through a gentle maze before releasing at the exit. Rewards arrive one at a time, extending the session instead of emptying it in seconds.',
  },
]

export const FEATURES: { title: string; body: string; icon: string }[] = [
  { title: 'Adjustable difficulty', body: 'Beginner, Explorer and Expert setups change how many rewards are revealed and how hard they are to reach.', icon: 'sliders' },
  { title: 'Four activities in one', body: 'Sniffing, rotating, sliding and tracking — variety built into a single station.', icon: 'layers' },
  { title: 'Easy to clean', body: 'The tray lifts out for washing, and every surface is wipe-clean.', icon: 'droplets' },
  { title: 'Refillable storage', body: 'A built-in compartment holds kibble or treats ready for the next session.', icon: 'package' },
  { title: 'No batteries, no app', body: 'Purely mechanical design — nothing to charge, update or connect.', icon: 'battery' },
  { title: 'Non-slip base', body: 'A grippy base keeps the station steady while paws get to work.', icon: 'grip' },
]

export const STEPS: { title: string; body: string }[] = [
  {
    title: 'Fill it up',
    body: 'Add suitable kibble or treats to the refillable compartment and scatter a few into the compartments you want to start with.',
  },
  {
    title: 'Choose a level',
    body: 'Set up Beginner, Explorer or Expert — deciding how many rewards are hidden and how much work stands between your dog and them.',
  },
  {
    title: 'Let them explore',
    body: 'Set PawQuest down and let your dog sniff, nudge and slide at their own pace. Supervise early sessions and judge what suits them.',
  },
]

export interface Faq {
  q: string
  a: string
}

export const HOME_FAQS: Faq[] = [
  {
    q: 'What exactly is PawQuest?',
    a: 'PawQuest is a proposed interactive enrichment station for dogs. It makes ordinary feeding more interesting by turning rewards into four kinds of challenge: a scent hunt, a rotating ring, sliding panels and an enclosed treat track.',
  },
  {
    q: 'Does it need batteries or an app?',
    a: 'No. PawQuest is designed as a purely mechanical product — no batteries, no charging, no app and no account. You set it up by hand and your dog does the rest.',
  },
  {
    q: 'Which difficulty level should I start with?',
    a: 'Start on Beginner while your dog learns the four activities, then move to Explorer and Expert as they get quicker. Every dog works at their own pace, so there is no rush to move up.',
  },
  {
    q: 'How do I clean it?',
    a: 'The tray is removable and washable, and the station surfaces are wipe-clean with warm water and mild soap. Let everything dry fully before refilling.',
  },
  {
    q: 'Is PawQuest suitable for every dog?',
    a: 'Supervise initial use and assess whether the product suits your dog’s size, chewing style and temperament. It is a puzzle feeder, not a chew toy — retire it if any part breaks.',
  },
  {
    q: 'Is this a real product I can order today?',
    a: 'PawQuest is a proposed launch concept shown as a demo store. Orders placed here are demonstration orders only, and prices and specifications are proposed until verified at launch.',
  },
]

export const PRODUCT_FAQS: Faq[] = [
  {
    q: 'What comes in the box?',
    a: 'Proposed retail package: the PawQuest station, one removable tray, a quick-start guide and a sample Snack Blend pouch. Final contents will be confirmed before launch.',
  },
  {
    q: 'How much food does it hold?',
    a: 'The refillable compartment is proposed to hold around 250 g of dry kibble, with smaller wells for individual rewards. Final capacity will be confirmed during verification.',
  },
  {
    q: 'How long does a session last?',
    a: 'It depends on the difficulty level and how many rewards you load. Gradual release through the Treat Escape track is designed to extend sessions rather than end them in seconds.',
  },
  {
    q: 'My dog destroys toys quickly — will this last?',
    a: 'PawQuest is designed as a station rather than a chew toy. Supervise use, inspect it regularly and retire it if any part breaks. Assess suitability for powerful chewers before use.',
  },
  {
    q: 'Do you ship across India?',
    a: 'The proposed launch plan covers delivery across India with dispatch within 3–5 working days. This demo store does not process real shipments.',
  },
]
