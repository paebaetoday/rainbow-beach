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
          "@type": "TravelAgency",
          name: site.name,
          url: site.domain,
          description: site.description,
          disambiguatingDescription: site.disclaimer,
          areaServed: {
            "@type": "Place",
            name: "Rainbow Beach",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Rainbow Beach",
              addressRegion: "QLD",
              addressCountry: "AU",
            },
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
