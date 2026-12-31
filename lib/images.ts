/** Site photography from public/images (Higgsfield set + logo). */

export type SiteImage = {
  src: string
  alt: string
  width: number
  height: number
}

export const images = {
  homeHero: {
    src: "/images/home-hero.jpg",
    alt: "Coloured sand cliffs rising above the long sandy beach at Rainbow Beach, Queensland, in golden evening light",
    width: 2000,
    height: 1125,
  },
  accommodationHero: {
    src: "/images/accommodation-hero.jpg",
    alt: "Tents and plain caravans set on grass beneath shady trees at a relaxed coastal campground near the beach",
    width: 2000,
    height: 1125,
  },
  holidayParks: {
    src: "/images/holiday-parks.jpg",
    alt: "Timber holiday cabins with small verandahs nestled among gum trees near the Queensland coast",
    width: 2000,
    height: 1125,
  },
  camping: {
    src: "/images/camping.jpg",
    alt: "A 4WD and tent set up for beach camping beside coastal dunes in the Great Sandy region",
    width: 2000,
    height: 1125,
  },
  hostels: {
    src: "/images/hostels.jpg",
    alt: "Young travellers relaxing on a laid-back backpacker hostel deck with surfboards leaning against the railing",
    width: 2000,
    height: 1125,
  },
  beachfront: {
    src: "/images/beachfront.jpg",
    alt: "View from a beachfront apartment balcony across the sand and ocean at Rainbow Beach",
    width: 2000,
    height: 1125,
  },
  thingsToDoHero: {
    src: "/images/things-to-do-hero.jpg",
    alt: "Carlo Sand Blow, a vast white sand dune overlooking the ocean and the small town of Rainbow Beach",
    width: 2000,
    height: 1125,
  },
  kgari: {
    src: "/images/kgari.jpg",
    alt: "Clear turquoise water and a curved white sand shore at Lake McKenzie on K'gari, bordered by native forest",
    width: 2000,
    height: 1125,
  },
  beachDriving: {
    src: "/images/beach-driving.jpg",
    alt: "A 4WD driving along the hard wet sand at low tide near Rainbow Beach, heading toward Double Island Point",
    width: 2000,
    height: 1125,
  },
  gettingThere: {
    src: "/images/getting-there.jpg",
    alt: "A quiet scenic road winding through coastal eucalypt forest toward Rainbow Beach",
    width: 2000,
    height: 1125,
  },
  dolphins: {
    src: "/images/dolphins.jpg",
    alt: "Wild bottlenose dolphins swimming through clear shallow water at Tin Can Bay at sunrise",
    width: 2000,
    height: 1125,
  },
  fishing: {
    src: "/images/fishing.jpg",
    alt: "A lone angler surf fishing from the beach at Rainbow Beach as the sun rises over the ocean",
    width: 2000,
    height: 1125,
  },
  og: {
    src: "/images/og-image.jpg",
    alt: "Sweeping view over the coastline, sand dunes and coloured cliffs of Rainbow Beach, Queensland",
    width: 1200,
    height: 630,
  },
} as const satisfies Record<string, SiteImage>

export const stayImages = {
  "holiday-parks": images.holidayParks,
  camping: images.camping,
  hostels: images.hostels,
  beachfront: images.beachfront,
} as const

export const activityImages: Record<string, SiteImage> = {
  "carlo-sandblow": images.thingsToDoHero,
  "coloured-sands": images.homeHero,
  "double-island-point": images.beachDriving,
  "inskip-point": images.camping,
  "tin-can-bay-dolphins": images.dolphins,
  fishing: images.fishing,
}
