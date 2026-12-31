export const site = {
  name: "Rainbow Beach Stays",
  domain: "https://www.rainbowbeachholidaypark.com.au",
  description:
    "Independent guide to Rainbow Beach accommodation, holiday parks, camping, hostels, K'gari trips and 4WD beach driving.",
  disclaimer: "An independent guide to Rainbow Beach, not affiliated with any holiday park.",
} as const

export const navLinks = [
  { href: "/accommodation", label: "Stay" },
  { href: "/things-to-do", label: "Things to do" },
  { href: "/kgari", label: "K'gari" },
  { href: "/beach-driving", label: "Beach driving" },
  { href: "/guides", label: "Guides" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
] as const
