import Image from "next/image"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd } from "@/components/json-ld"
import { stayCategories } from "@/lib/content"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

export const metadata = {
  title: "Accommodation in Rainbow Beach",
  description: "Holiday parks, camping, hostels and beachfront cabins around Rainbow Beach, Queensland.",
  alternates: { canonical: "/accommodation" },
  openGraph: {
    images: [{ url: images.accommodationHero.src, alt: images.accommodationHero.alt }],
  },
}

export default function AccommodationPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Accommodation", path: "/accommodation" },
        ]}
      />
      <SiteHeader current="/accommodation" />
      <PageHero
        title="Accommodation"
        subtitle="Pick a stay style first — parks, camping, hostels or beachfront cabins."
        image={images.accommodationHero.src}
        alt={images.accommodationHero.alt}
      />
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-gray-600 mb-10 max-w-3xl">
            {site.name} is an independent guide. We do not take bookings or invent prices. When you are ready to book, use the operator&apos;s official site.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {stayCategories.map((category) => (
              <a
                key={category.slug}
                href={`/accommodation/${category.slug}`}
                className="group rounded-xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow bg-white"
              >
                <div className="relative h-48">
                  <Image src={category.imageSrc} alt={category.imageAlt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <div className="p-6">
                  <div className="w-16 h-1 bg-rose-500 mb-4 rounded-full" />
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">{category.name}</h2>
                  <p className="text-gray-600">{category.blurb}</p>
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
