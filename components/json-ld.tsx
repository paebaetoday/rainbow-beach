import { site } from "@/lib/site"

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function HomeJsonLd() {
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: `${site.domain}/`,
          description: site.description,
          inLanguage: "en-AU",
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.domain,
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.domain,
          description: site.disclaimer,
          logo: `${site.domain}/images/logo.png`,
        },
        {
          "@context": "https://schema.org",
          "@type": "Place",
          name: "Rainbow Beach",
          description: "Coastal town on Queensland's Fraser Coast, known for coloured sand cliffs, Carlo Sand Blow and access to K'gari.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Rainbow Beach",
            addressRegion: "QLD",
            addressCountry: "AU",
          },
        },
      ]}
    />
  )
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${site.domain}${item.path}`,
        })),
      }}
    />
  )
}
