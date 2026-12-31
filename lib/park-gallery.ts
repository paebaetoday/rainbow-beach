export type ParkPhoto = {
  src: string
  filename: string
  alt: string
  description: string
}

/** All 9 park photos for the lightbox (order: grid first, then extras). */
export const parkPhotos: ParkPhoto[] = [
  {
    filename: "aerial.jpg",
    src: "/images/park/aerial.jpg",
    alt: "Aerial view of a holiday park with sage-green cabins beside a sandy estuary with moored boats and tree-lined islands",
    description:
      "Oblique aerial view along the shoreline of a holiday park with sage-green roofed cabins among trees, beside a sandy estuary with moored boats and tree-covered islands, in soft morning light.",
  },
  {
    filename: "amenities.jpg",
    src: "/images/park/amenities.jpg",
    alt: "Amenities block with timber access ramp and covered veranda among gum trees at a coastal holiday park",
    description:
      "Side three-quarter view of a sandy-beige weatherboard amenities block with a timber ramp and covered veranda, among gum trees in late-afternoon light.",
  },
  {
    filename: "cabin-bedroom.jpg",
    src: "/images/park/cabin-bedroom.jpg",
    alt: "Bright cabin bedroom with a double bed, timber floor and a small table with cane chairs by the window",
    description:
      "Cabin bedroom with a sage-green quilt and terracotta throw, timber floor, cane chairs and a small round table by the window, soft daylight.",
  },
  {
    filename: "camp-kitchen.jpg",
    src: "/images/park/camp-kitchen.jpg",
    alt: "Holiday park reception counter and camp kitchen with timber panelling and glass doors opening to the garden",
    description:
      "Reception and camp kitchen counter with timber panelling, terracotta tiled floor and glass doors to the garden; notice board with photos and blank papers.",
  },
  {
    filename: "bbq-shelter.jpg",
    src: "/images/park/bbq-shelter.jpg",
    alt: "Covered timber BBQ shelter with picnic tables and a stainless steel barbecue under gum trees",
    description:
      "Timber-framed BBQ shelter with a corrugated roof, picnic tables and a stainless steel barbecue, surrounded by gum trees.",
  },
  {
    filename: "playground.jpg",
    src: "/images/park/playground.jpg",
    alt: "Children's playground with slides, swings and a timber climbing tower on sand among gum trees",
    description:
      "Playground with timber posts, a green-roofed tower, terracotta slides and swings on sand, with lawn and gum trees around.",
  },
  {
    filename: "jumping-pillow.jpg",
    src: "/images/park/jumping-pillow.jpg",
    alt: "Inflatable jumping pillow in terracotta and sage green under sand-coloured shade sails at a holiday park",
    description:
      "Empty inflatable jumping pillow in terracotta and sage green under sand-coloured shade sails, with palms, a fence and cabins behind, in golden-hour light.",
  },
  {
    filename: "kitchen-dining.jpg",
    src: "/images/park/kitchen-dining.jpg",
    alt: "Open-sided camp kitchen and dining area with long timber tables, benches and glass-door fridges",
    description:
      "Open camp kitchen pavilion with white rafters, sage-green cabinets, terracotta feature wall, glass-door fridges and timber tables with benches.",
  },
  {
    filename: "cabin-exterior.jpg",
    src: "/images/park/cabin-exterior.jpg",
    alt: "Row of sage-green holiday cabins with timber verandas along a curving park road",
    description:
      "Row of sage-green cabins with dark roofs and timber verandas along a curving concrete road, in soft late-day light.",
  },
]

/** Desktop grid: large left + six right tiles (last shows See all overlay). */
export const parkGalleryGrid = {
  hero: parkPhotos[0],
  tiles: parkPhotos.slice(1, 7),
} as const
