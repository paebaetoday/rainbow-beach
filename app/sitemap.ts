import type { MetadataRoute } from "next"
import { activities, guideAuthor, guides, stayCategories } from "@/lib/content"
import { site } from "@/lib/site"

const staticRoutes = [
  "",
  "/about-us",
  "/contact-us",
  "/accommodation",
  "/things-to-do",
  "/kgari",
  "/beach-driving",
  "/getting-there",
  "/guides",
  `/guides/${guideAuthor.slug}`,
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    ...staticRoutes.map((route) => ({
      url: `${site.domain}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...stayCategories.map((category) => ({
      url: `${site.domain}/accommodation/${category.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...activities.map((activity) => ({
      url: `${site.domain}/things-to-do/${activity.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...guides.map((guide) => ({
      url: `${site.domain}/guides/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
