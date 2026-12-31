import { activityImages, images, stayImages } from "@/lib/images"

export type StayCategory = {
  slug: string
  name: string
  blurb: string
  description: string
  imageSrc: string
  imageAlt: string
  points: string[]
  listings: { name: string; area: string; note: string; tags: string[]; url?: string }[]
}

export type Activity = {
  slug: string
  name: string
  blurb: string
  description: string
  imageSrc: string
  imageAlt: string
  sections: { heading: string; body: string[] }[]
}

export type GuidePost = {
  slug: string
  kicker: string
  title: string
  metaTitle: string
  description: string
  excerpt: string
  imageSrc: string
  imageAlt: string
  updated: string
  readMinutes: number
  intro: string[]
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[]
}

export const stayCategories: StayCategory[] = [
  {
    slug: "holiday-parks",
    name: "Holiday parks",
    blurb: "Cabins, powered sites and family bases",
    description: "Holiday parks around Rainbow Beach with cabins, powered sites and easy access to town and beach.",
    imageSrc: stayImages["holiday-parks"].src,
    imageAlt: stayImages["holiday-parks"].alt,
    points: [
      "Expect a mix of cabins, villas and powered or unpowered sites.",
      "Book early for school holidays and long weekends.",
      "Confirm pet rules, generator hours and check-in times with the park.",
      "BIG4 Rainbow Beach (formerly Rainbow Beach Holiday Park) at Carlo Road is still trading — book via their official site. This guide is not affiliated with them.",
    ],
    listings: [
      {
        name: "BIG4 Rainbow Beach",
        area: "308 Carlo Road, Rainbow Beach",
        note: "Long-running holiday park on Carlo Road, now operating as BIG4 Rainbow Beach. Check current facilities and rates on their official website.",
        tags: ["Families", "Caravans", "Cabins"],
        url: "https://www.big4rainbowbeach.com.au/",
      },
      {
        name: "Town-side parks & stays",
        area: "Rainbow Beach township",
        note: "Smaller parks and cabin clusters closer to shops and beach access. Compare walkability versus quiet nights.",
        tags: ["Walkable", "Short stays"],
      },
    ],
  },
  {
    slug: "camping",
    name: "Camping & caravans",
    blurb: "Powered sites through to Inskip bush camps",
    description: "Camping and caravan options near Rainbow Beach, including Inskip Peninsula permit camping.",
    imageSrc: stayImages.camping.src,
    imageAlt: stayImages.camping.alt,
    points: [
      "Holiday-park sites usually mean showers, laundry and dump points.",
      "Inskip Peninsula camping needs a Queensland Parks permit.",
      "Bring shade, drinking water and insect protection.",
      "Beach access and camping rules change with tides and conditions.",
    ],
    listings: [
      {
        name: "Park-based powered sites",
        area: "Rainbow Beach",
        note: "Powered slabs and grass sites inside holiday parks suit vans and camper trailers that want amenities on tap.",
        tags: ["Powered", "Amenities"],
      },
      {
        name: "Inskip Point camping",
        area: "Inskip Peninsula",
        note: "Popular for K'gari barge access and fishing. Facilities are limited; permits required. Confirm current dog and fire rules with Queensland Parks.",
        tags: ["Bush camping", "Fishing"],
      },
    ],
  },
  {
    slug: "hostels",
    name: "Hostels",
    blurb: "Backpacker beds on the east-coast loop",
    description: "Budget dorms and shared stays for backpackers staging K'gari trips and beach days.",
    imageSrc: stayImages.hostels.src,
    imageAlt: stayImages.hostels.alt,
    points: [
      "Ask about tour desk partnerships for K'gari day trips.",
      "Dorms fill before long weekends and peak winter backpacker season.",
      "Lockers, kitchens and laundry matter more than décor when you are sandy every day.",
    ],
    listings: [
      {
        name: "Rainbow Beach backpacker stays",
        area: "Town centre",
        note: "Look for dorms and private rooms near cafés and tour pick-ups. Verify current operators before booking.",
        tags: ["Dorms", "Tour hub"],
      },
    ],
  },
  {
    slug: "beachfront",
    name: "Beachfront stays",
    blurb: "Cabins and holiday houses near the sand",
    description: "Self-contained cabins and beach-close stays for couples and families.",
    imageSrc: stayImages.beachfront.src,
    imageAlt: stayImages.beachfront.alt,
    points: [
      "Beachfront can mean ocean views or a short stroll — read listings carefully.",
      "Self-contained stays help with early beach starts and sandy kids.",
      "Check parking for 4WDs if you plan beach driving from your door.",
    ],
    listings: [
      {
        name: "Cabins & villas",
        area: "Rainbow Beach & surrounds",
        note: "Self-contained cabins suit families and couples. Inventory changes by season — confirm linen and bedding with the operator.",
        tags: ["Self-contained", "Families"],
      },
    ],
  },
]

export const activities: Activity[] = [
  {
    slug: "carlo-sandblow",
    name: "Carlo Sand Blow",
    blurb: "Giant dune views behind town",
    description: "How to visit Carlo Sand Blow — walks, heat tips and footwear.",
    imageSrc: activityImages["carlo-sandblow"].src,
    imageAlt: activityImages["carlo-sandblow"].alt,
    sections: [
      {
        heading: "What to expect",
        body: [
          "Carlo Sand Blow is the huge parabolic dune rising behind Rainbow Beach, with wide views across the township and Cooloola coast.",
          "Surfaces are soft and reflective — bring sun protection even on cooler days. Follow signed tracks and temporary closures.",
        ],
      },
      {
        heading: "Practical tips",
        body: [
          "Wear closed shoes you do not mind filling with sand. Morning and late afternoon light is kinder for photos and heat.",
          "Carry water. There is little shade on the open sand.",
        ],
      },
    ],
  },
  {
    slug: "coloured-sands",
    name: "Coloured Sands",
    blurb: "Namesake mineral cliffs",
    description: "Guide to the Coloured Sands cliffs north of Rainbow Beach.",
    imageSrc: activityImages["coloured-sands"].src,
    imageAlt: activityImages["coloured-sands"].alt,
    sections: [
      {
        heading: "Getting there",
        body: [
          "Many visitors reach the cliffs via beach (often 4WD) or organised tours. Soft sand, tides and weather decide whether a trip is sensible.",
          "Do not dig into or climb fragile cliff faces. Stay clear of undercut sections.",
        ],
      },
    ],
  },
  {
    slug: "double-island-point",
    name: "Double Island Point",
    blurb: "Headland beach run",
    description: "Beach driving and walk notes for Double Island Point.",
    imageSrc: activityImages["double-island-point"].src,
    imageAlt: activityImages["double-island-point"].alt,
    sections: [
      {
        heading: "Tide and vehicle sense",
        body: [
          "Beach driving here needs a high-clearance 4WD, lowered tyre pressures and a solid tide plan.",
          "Confirm current permit and access rules for Cooloola Recreation Area before you leave town.",
        ],
      },
    ],
  },
  {
    slug: "inskip-point",
    name: "Inskip Point",
    blurb: "Camping, fishing and barges",
    description: "Inskip Point near Rainbow Beach — camping, fishing and K'gari barge access.",
    imageSrc: activityImages["inskip-point"].src,
    imageAlt: activityImages["inskip-point"].alt,
    sections: [
      {
        heading: "Why people go",
        body: [
          "Anglers like the inlet and beaches; campers use designated areas with Queensland Parks permits; travellers queue here for barge connections toward K'gari.",
          "Facilities are limited compared with town holiday parks. Bring water and rubbish bags.",
        ],
      },
    ],
  },
  {
    slug: "tin-can-bay-dolphins",
    name: "Tin Can Bay dolphins",
    blurb: "Nearby inlet wildlife stop",
    description: "How Tin Can Bay dolphin experiences fit a Rainbow Beach trip.",
    imageSrc: activityImages["tin-can-bay-dolphins"].src,
    imageAlt: activityImages["tin-can-bay-dolphins"].alt,
    sections: [
      {
        heading: "Visit thoughtfully",
        body: [
          "Follow on-site guidance about feeding, touching and crowd behaviour. Schedules can change — confirm locally on the day.",
          "Combine with a Rainbow Beach base if you want beach time and inlet time in one trip.",
        ],
      },
    ],
  },
  {
    slug: "fishing",
    name: "Fishing",
    blurb: "Beach and inlet casts",
    description: "Fishing around Rainbow Beach — licences, safety and seasonal sense.",
    imageSrc: activityImages.fishing.src,
    imageAlt: activityImages.fishing.alt,
    sections: [
      {
        heading: "Before you cast",
        body: [
          "Check current licences, bag limits and closures with official Queensland sources.",
          "Night fishing and soft-sand launches need extra care — tell someone your plan and watch tides.",
        ],
      },
    ],
  },
]

export const guideAuthor = {
  slug: "jordan-hale",
  name: "Jordan Hale",
  role: "Coastal Guide Editor",
  photo: "author",
  bio: [
    "G'day — I'm Jordan, Coastal Guide Editor at Rainbow Beach Stays. I write practical notes for families, caravanners and backpackers sharing the same stretch of sand.",
    "Golden rule: check the tide chart twice, pack more water than pride, and never dig into the Coloured Sands cliffs.",
  ],
}

export const guides: GuidePost[] = [
  {
    slug: "rainbow-beach-weekend",
    kicker: "Itinerary",
    title: "A weekend in Rainbow Beach: sandblow, beach and Tin Can Bay",
    metaTitle: "Rainbow Beach Weekend Guide | Rainbow Beach Stays",
    description: "A practical weekend plan for Rainbow Beach without invented prices.",
    excerpt: "Two days is enough for the sandblow, a beach session and a short run to Tin Can Bay.",
    imageSrc: images.thingsToDoHero.src,
    imageAlt: images.thingsToDoHero.alt,
    updated: "31 December 2026",
    readMinutes: 9,
    intro: [
      "Rainbow Beach rewards a short break as much as a long caravan stay. Sequence sandblow walks when the light is soft, beach time when the wind behaves, and Tin Can Bay when you want a quieter inlet hour.",
      "This plan assumes you already have a bed booked. We do not list live rates here.",
    ],
    sections: [
      {
        heading: "Saturday: Carlo Sand Blow and the beach",
        paragraphs: [
          "Start with Carlo Sand Blow while the sand is cooler. Closed shoes, water and sunscreen matter more than fancy camera gear.",
          "Spend the middle of the day swimming or beach-walking near town.",
        ],
      },
      {
        heading: "Sunday: Tin Can Bay or Inskip",
        paragraphs: [
          "Drive to Tin Can Bay for the dolphin precinct if that is on your list — follow staff instructions.",
          "Alternatively head toward Inskip for fishing views and barge atmosphere. Camping there needs its own permit plan.",
        ],
      },
    ],
  },
  {
    slug: "4wd-beach-driving-basics",
    kicker: "4WD",
    title: "Rainbow Beach 4WD basics: tyres, tides and common mistakes",
    metaTitle: "Rainbow Beach 4WD Guide | Rainbow Beach Stays",
    description: "Beach driving near Rainbow Beach: tyre pressures, tide windows and recovery etiquette.",
    excerpt: "Most beach recoveries start with tyres that were never dropped and a tide chart that was never checked twice.",
    imageSrc: images.beachDriving.src,
    imageAlt: images.beachDriving.alt,
    updated: "31 December 2026",
    readMinutes: 11,
    intro: [
      "Beach driving around Rainbow Beach, Double Island Point and Cooloola is brilliant when you are prepared — and expensive when you are not.",
    ],
    sections: [
      {
        heading: "Before you leave town",
        paragraphs: ["Do the boring work in the car park, not on the beach."],
        bullets: [
          "Confirm permits and park alerts for Cooloola / Great Sandy recreation areas.",
          "Check tides twice.",
          "Drop tyre pressures for sand; reinflate before highway speeds.",
          "Pack shovel, compressor, rated straps, water and phone power.",
          "Tell someone your plan and expected return time.",
        ],
      },
    ],
  },
  {
    slug: "kgari-day-trip-from-rainbow-beach",
    kicker: "K'gari",
    title: "K'gari (Fraser Island) day trips from Rainbow Beach",
    metaTitle: "K'gari Day Trip from Rainbow Beach | Rainbow Beach Stays",
    description: "How Rainbow Beach works as a base for K'gari day trips and barge access.",
    excerpt: "Rainbow Beach is a strong Fraser Coast base if your K'gari plan involves barge access or a tour desk in town.",
    imageSrc: images.kgari.src,
    imageAlt: images.kgari.alt,
    updated: "31 December 2026",
    readMinutes: 10,
    intro: [
      "K'gari sits just offshore from the Rainbow Beach / Inskip side of the Fraser Coast. Day trips and longer self-drives both start with a clear plan for barges, permits and driving skill.",
    ],
    sections: [
      {
        heading: "Tour vs self-drive",
        paragraphs: [
          "Guided day tours suit travellers without 4WD experience. Self-drive suits confident drivers with the right vehicle, permits and recovery kit.",
        ],
      },
    ],
  },
  {
    slug: "family-camping-checklist",
    kicker: "Families",
    title: "Family camping checklist for Rainbow Beach",
    metaTitle: "Family Camping Rainbow Beach | Rainbow Beach Stays",
    description: "What families forget when camping or cabin-staying at Rainbow Beach.",
    excerpt: "Kids remember the beach. Parents remember whether anyone packed the dustpan for the tent floor.",
    imageSrc: images.camping.src,
    imageAlt: images.camping.alt,
    updated: "31 December 2026",
    readMinutes: 8,
    intro: ["Rainbow Beach is a classic family coastal break: short walks, big sand, fish and chips, and early nights."],
    sections: [
      {
        heading: "Pack for sand and sun",
        paragraphs: ["Assume everything will get gritty."],
        bullets: [
          "Shade that stays up in sea breeze",
          "Sunscreen and long-sleeve rashies",
          "Dustpan/brush for tent or cabin floors",
          "Headlamps for toilet runs",
          "Rainy-day bag: cards, downloaded shows, towels",
        ],
      },
    ],
  },
  {
    slug: "permits-and-park-alerts",
    kicker: "Planning",
    title: "Permits, park alerts and official sources for Rainbow Beach",
    metaTitle: "Rainbow Beach Permits & Park Alerts | Rainbow Beach Stays",
    description: "Where to check Queensland Parks permits and beach driving access for Rainbow Beach, Cooloola and Inskip.",
    excerpt: "Screenshot the alert page before you lose reception on the beach track.",
    imageSrc: images.gettingThere.src,
    imageAlt: images.gettingThere.alt,
    updated: "31 December 2026",
    readMinutes: 7,
    intro: [
      "Most Rainbow Beach headaches are paperwork or conditions problems, not a lack of scenery. Use official sources for permits and closures.",
    ],
    sections: [
      {
        heading: "What usually needs a check",
        paragraphs: ["Not every activity needs a paid permit — but beach camping and many recreation-area activities do."],
        bullets: [
          "Cooloola / Great Sandy recreation area access and camping",
          "Inskip Peninsula camping rules",
          "Vehicle access conditions after storms",
          "Queensland recreational fishing licences and closures",
        ],
      },
    ],
  },
  {
    slug: "what-to-pack-rainbow-beach",
    kicker: "Packing",
    title: "What to pack for Rainbow Beach (without overpacking)",
    metaTitle: "What to Pack for Rainbow Beach | Rainbow Beach Stays",
    description: "A packing list for Rainbow Beach trips covering beach days, sandblow walks and 4WD extras.",
    excerpt: "If it cannot survive sand, salt or a ute tray, leave it at home.",
    imageSrc: images.beachfront.src,
    imageAlt: images.beachfront.alt,
    updated: "31 December 2026",
    readMinutes: 6,
    intro: ["Rainbow Beach packing is mostly about sun, sand and options for wind."],
    sections: [
      {
        heading: "Everyone",
        paragraphs: ["Shared basics for hostels, cabins and vans."],
        bullets: [
          "Closed shoes for the sandblow",
          "Reusable water bottles",
          "Light long sleeves and a warm evening layer",
          "Dry bag or zip pouches for phones",
        ],
      },
    ],
  },
]

export function stayBySlug(slug: string) {
  return stayCategories.find((item) => item.slug === slug)
}

export function activityBySlug(slug: string) {
  return activities.find((item) => item.slug === slug)
}

export function guideBySlug(slug: string) {
  return guides.find((item) => item.slug === slug)
}
