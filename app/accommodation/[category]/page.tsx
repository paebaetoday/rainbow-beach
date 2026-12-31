import { notFound } from "next/navigation"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd } from "@/components/json-ld"
import { stayBySlug, stayCategories } from "@/lib/content"

export function generateStaticParams() {
  return stayCategories.map((category) => ({ category: category.slug }))
}

export function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  return params.then(({ category }) => {
    const item = stayBySlug(category)
    if (!item) return {}
    return {
      title: item.name,
      description: item.description,
      alternates: { canonical: `/accommodation/${item.slug}` },
    }
  })
}

export default async function StayCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const item = stayBySlug(category)
  if (!item) notFound()

  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Accommodation", path: "/accommodation" },
          { name: item.name, path: `/accommodation/${item.slug}` },
        ]}
      />
      <SiteHeader current="/accommodation" />
      <PageHero title={item.name} subtitle={item.blurb} image={`/photos/${item.photo}.webp`} alt="" />
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-start mb-6">
              <div className="w-1 h-10 bg-rose-500 mr-4" />
              <h2 className="text-3xl font-semibold text-gray-700">What to know</h2>
            </div>
            <p className="text-gray-600 mb-6">{item.description}</p>
            <ul className="space-y-3 text-gray-600 list-disc pl-5">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a href="/accommodation" className="inline-block mt-8 text-rose-500 hover:text-rose-600 font-medium">
              ← All accommodation
            </a>
          </div>
          <div className="space-y-4">
            {item.listings.map((listing) => (
              <article key={listing.name} className="rounded-xl border border-gray-100 p-6 shadow-sm bg-white">
                <h3 className="text-xl font-semibold text-gray-800">{listing.name}</h3>
                <p className="text-rose-500 text-sm font-medium mt-1">{listing.area}</p>
                <p className="text-gray-600 mt-3">{listing.note}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {listing.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-rose-50 text-rose-600 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                {listing.url && (
                  <a href={listing.url} rel="noopener noreferrer" className="inline-block mt-4 text-sm text-rose-500 hover:text-rose-600">
                    Official website
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
