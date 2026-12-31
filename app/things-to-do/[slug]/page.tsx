import { notFound } from "next/navigation"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld"
import { activities, activityBySlug } from "@/lib/content"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return activities.map((activity) => ({ slug: activity.slug }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const activity = activityBySlug(slug)
    if (!activity) return {}
    return {
      title: activity.name,
      description: activity.description,
      alternates: { canonical: `/things-to-do/${activity.slug}` },
    }
  })
}

export default async function ActivityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const activity = activityBySlug(slug)
  if (!activity) notFound()

  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Things to do", path: "/things-to-do" },
          { name: activity.name, path: `/things-to-do/${activity.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: activity.name,
          description: activity.description,
          url: `${site.domain}/things-to-do/${activity.slug}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Rainbow Beach",
            addressRegion: "QLD",
            addressCountry: "AU",
          },
        }}
      />
      <SiteHeader current="/things-to-do" />
      <PageHero title={activity.name} subtitle={activity.blurb} image={activity.imageSrc} alt={activity.imageAlt} />
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <a href="/things-to-do" className="text-rose-500 hover:text-rose-600 font-medium">
            ← All things to do
          </a>
          {activity.sections.map((section) => (
            <div key={section.heading} className="mt-10">
              <h2 className="text-2xl text-rose-500 font-light mb-4 border-l-4 border-rose-500 pl-3">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-gray-700 mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
