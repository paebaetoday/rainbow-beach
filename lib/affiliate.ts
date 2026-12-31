/** Trip.com partner booking link — single source for all stay CTAs. */
export const tripAffiliateUrl = "https://www.trip.com/t/eFr1azSymX2" as const

export const affiliateDisclosure =
  "We may earn a commission when you book through our links, at no extra cost to you." as const

/** Standard attributes for outbound affiliate booking links. */
export const affiliateLinkProps = {
  href: tripAffiliateUrl,
  target: "_blank",
  rel: "sponsored noopener noreferrer",
} as const
