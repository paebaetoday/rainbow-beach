import Image from "next/image"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd } from "@/components/json-ld"
import { activities } from "@/lib/content"
import { images } from "@/lib/images"

export const metadata = {
  title: "Things to do in Rainbow Beach",
  description: "Carlo Sand Blow, Coloured Sands, Double Island Point, Inskip Point, fishing and Tin Can Bay dolphins.",
  alternates: { canonical: "/things-to-do" },
  openGraph: {
    images: [{ url: images.thingsToDoHero.src, alt: images.thingsToDoHero.alt }],
  },
}

export default function ThingsToDoPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Things to do", path: "/things-to-do" },
        ]}
      />
      <SiteHeader current="/things-to-do" />
      <PageHero
        title="Things to do"
        subtitle="Sandblow walks, coloured cliffs, beach runs, fishing and nearby inlet stops."
        image={images.thingsToDoHero.src}
        alt={images.thingsToDoHero.alt}
      />
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5">
          {activities.map((activity) => (
            <a key={activity.slug} href={`/things-to-do/${activity.slug}`} className="relative h-52 rounded-lg overflow-hidden group block">
              <Image src={activity.imageSrc} alt={activity.imageAlt} fill className="object-cover transition-transform group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <div className="font-medium text-lg">{activity.name}</div>
                <div className="text-sm text-white/85">{activity.blurb}</div>
              </div>
            </a>
          ))}
        </div>
        <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-4">
          <a href="/kgari" className="rounded-xl border border-gray-100 p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-rose-500 font-medium mb-2">K&apos;gari / Fraser Island</h3>
            <p className="text-gray-600 text-sm">Day trips, barge access and self-drive considerations.</p>
          </a>
          <a href="/beach-driving" className="rounded-xl border border-gray-100 p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-rose-500 font-medium mb-2">4WD beach driving</h3>
            <p className="text-gray-600 text-sm">Tyres, tides and Cooloola access sense checks.</p>
          </a>
          <a href="/getting-there" className="rounded-xl border border-gray-100 p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-rose-500 font-medium mb-2">Getting there</h3>
            <p className="text-gray-600 text-sm">Road approaches and arrival tips.</p>
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
