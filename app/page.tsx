import Image from "next/image"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import AffiliateCta from "@/components/affiliate-cta"
import ParkPhotoGallery from "@/components/park-photo-gallery"
import { HomeJsonLd } from "@/components/json-ld"
import { affiliateDisclosure } from "@/lib/affiliate"
import { activities, guides, stayCategories } from "@/lib/content"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const homeTitle = "Rainbow Beach Holiday Park Accommodation & Caravan Sites QLD"
const homeDescription =
  "Pull up the van at Rainbow Beach. Powered caravan sites, beachside camping and cabins near the coloured sands, Carlo Sand Blow and the K'gari ferry."

export function generateMetadata() {
  return {
    title: { absolute: homeTitle },
    description: homeDescription,
    alternates: { canonical: "/" },
    openGraph: {
      title: homeTitle,
      description: homeDescription,
      images: [{ url: images.og.src, width: images.og.width, height: images.og.height, alt: images.og.alt }],
    },
    twitter: {
      title: homeTitle,
      description: homeDescription,
      images: [images.og.src],
    },
  }
}

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <HomeJsonLd />
      <SiteHeader current="/" />

      <section className="mt-[72px] bg-gradient-to-b from-rose-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-4 pt-8 pb-6 md:pt-10 md:pb-8">
          <p className="text-rose-500 tracking-[0.2em] uppercase text-sm mb-3">{site.name}</p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 font-bold max-w-5xl leading-snug md:leading-tight text-balance">
            Rainbow Beach Caravan Parks, Camping &amp; Holiday Park Accommodation, Queensland
          </h1>
          <p className="mt-3 text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl font-medium text-balance">
            A newcomer&apos;s guide to staying near the coloured sands
          </p>
          <p className="mt-3 text-base md:text-lg text-gray-600 max-w-2xl">
            Holiday parks, camping, hostels and beach stays — plus practical guides for K&apos;gari, 4WD beaches and weekends on the Fraser Coast.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <AffiliateCta label="Find a stay" variant="primary" />
            <a
              href="/things-to-do"
              className="border border-rose-500 text-rose-500 hover:bg-rose-50 py-2.5 px-6 rounded transition-colors"
            >
              Things to do
            </a>
          </div>
          <p className="mt-3 text-xs text-gray-500 max-w-md">{affiliateDisclosure}</p>

          <div className="mt-8">
            <ParkPhotoGallery />
          </div>
        </div>
      </section>

      <section className="w-full h-[320px] relative">
        <Image src={images.thingsToDoHero.src} alt={images.thingsToDoHero.alt} fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" aria-hidden />
        <div className="absolute inset-0 flex flex-col justify-center">
          <div className="max-w-6xl mx-auto w-full px-8 md:px-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85),0_1px_3px_rgba(0,0,0,0.9)]">
              First-timers guide to a Rainbow Beach weekend
            </h2>
            <a href="/guides/rainbow-beach-weekend" className="bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors w-fit shadow-lg">
              Read The Guide
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/2">
              <div className="relative h-96 lg:h-full overflow-hidden rounded-lg min-h-[320px]">
                <Image
                  src={images.og.src}
                  alt={images.og.alt}
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="border-3 border-[rgba(228,78,115,0.15)] rounded-lg p-8">
                <h2 className="text-2xl text-rose-500 font-light mb-2">Plan your trip with</h2>
                <h3 className="text-3xl text-gray-800 font-medium mb-6">{site.name}</h3>
                <p className="text-gray-600 mb-6">
                  Practical, independent notes for backpackers, families and caravanners sharing Rainbow Beach — from Carlo Sand Blow to Inskip Point and K&apos;gari day trips.
                </p>
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="text-xl text-rose-500 font-medium mb-4 border-l-4 border-rose-500 pl-3">Why use this guide?</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li>Clear stay categories without fake park bookings</li>
                    <li>Things to do with tide and permit sense checks</li>
                    <li>K&apos;gari and 4WD notes written for real trips</li>
                    <li>No invented prices, phone numbers or reviews</li>
                  </ul>
                  <a href="/about-us" className="inline-block bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors mt-6">
                    About us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl text-rose-500 font-light mb-8 border-l-4 border-rose-500 pl-3">Where to stay</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stayCategories.map((category) => (
              <a key={category.slug} href={`/accommodation/${category.slug}`} className="relative h-44 rounded-lg overflow-hidden group block">
                <Image src={category.imageSrc} alt={category.imageAlt} fill className="object-cover transition-transform group-hover:scale-110" sizes="(max-width: 768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-3 text-white">
                  <div className="font-medium">{category.name}</div>
                  <div className="text-xs text-white/85">{category.blurb}</div>
                </div>
              </a>
            ))}
          </div>
          <AffiliateCta label="Check prices on Trip.com" showDisclosure className="mt-8" />
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl text-rose-500 font-light mb-8 border-l-4 border-rose-500 pl-3">Things to do</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {activities.map((activity) => (
              <a key={activity.slug} href={`/things-to-do/${activity.slug}`} className="relative h-40 rounded-lg overflow-hidden group block">
                <Image src={activity.imageSrc} alt={activity.imageAlt} fill className="object-cover transition-transform group-hover:scale-110" sizes="(max-width: 768px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-3 text-white font-medium">{activity.name}</div>
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/kgari" className="bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors">
              K&apos;gari trips
            </a>
            <a href="/beach-driving" className="border border-rose-500 text-rose-500 hover:bg-rose-50 py-2 px-6 rounded transition-colors">
              Beach driving
            </a>
            <a href="/getting-there" className="border border-gray-300 text-gray-700 hover:bg-gray-50 py-2 px-6 rounded transition-colors">
              Getting there
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="lg:w-2/3">
              <h2 className="text-2xl text-rose-500 font-light mb-2 border-l-4 border-rose-500 pl-3">Latest guides</h2>
              <p className="text-gray-700 mb-6">
                Weekend plans, packing lists, permits and 4WD basics — written for travellers who want useful detail without brochure fluff.
              </p>
              <ul className="space-y-3">
                {guides.slice(0, 4).map((guide) => (
                  <li key={guide.slug}>
                    <a href={`/guides/${guide.slug}`} className="text-gray-800 hover:text-rose-500 font-medium">
                      {guide.title}
                    </a>
                  </li>
                ))}
              </ul>
              <a href="/guides" className="inline-block bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors mt-6">
                All guides
              </a>
            </div>
            <div className="lg:w-1/3 w-full">
              <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-md">
                <Image src={images.gettingThere.src} alt={images.gettingThere.alt} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 100vw, 33vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
