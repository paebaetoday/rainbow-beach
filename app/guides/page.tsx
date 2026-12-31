import Image from "next/image"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld"
import { guideAuthor, guides } from "@/lib/content"
import { site } from "@/lib/site"

export const metadata = {
  title: "Guides & inspiration",
  description: "Practical Rainbow Beach guides: weekends, 4WD, K'gari, family camping and permits.",
  alternates: { canonical: "/guides" },
}

export default function GuidesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Rainbow Beach guides",
          itemListElement: guides.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${site.domain}/guides/${guide.slug}`,
            name: guide.title,
          })),
        }}
      />
      <SiteHeader current="/guides" />
      <PageHero title="Guides" subtitle="Practical notes for stays, beach driving, K'gari trips and family weekends." image="/photos/guide-weekend.webp" alt="" />
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <a href={`/guides/${guideAuthor.slug}`} className="flex flex-col sm:flex-row gap-5 rounded-xl border border-gray-100 p-6 bg-white shadow-sm mb-10">
            <div className="relative h-28 w-28 rounded-full overflow-hidden shrink-0">
              <Image src={`/photos/${guideAuthor.photo}.webp`} alt={guideAuthor.name} fill className="object-cover" />
            </div>
            <div>
              <p className="text-rose-500 text-sm font-medium uppercase tracking-wide">Editor</p>
              <h2 className="text-2xl font-semibold text-gray-800">{guideAuthor.name}</h2>
              <p className="text-gray-600 mt-1">{guideAuthor.role}</p>
              <p className="text-gray-600 mt-3">{guideAuthor.bio[0]}</p>
            </div>
          </a>
          <div className="grid md:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <a key={guide.slug} href={`/guides/${guide.slug}`} className="rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <Image src={`/photos/${guide.photo}.webp`} alt="" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-rose-500 text-xs font-bold uppercase tracking-wide">{guide.kicker}</p>
                  <h3 className="text-xl font-semibold text-gray-800 mt-2">{guide.title}</h3>
                  <p className="text-gray-600 mt-3 text-sm">{guide.excerpt}</p>
                  <p className="text-gray-500 text-xs mt-4">
                    {guide.readMinutes} min · Updated {guide.updated}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
