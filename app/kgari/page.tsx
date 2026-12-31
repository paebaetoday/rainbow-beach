import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const title = "K'gari (Fraser Island) trips from Rainbow Beach"
const description =
  "Plan K'gari / Fraser Island day trips and barge access from Rainbow Beach and Inskip."

export const metadata = {
  title,
  description,
  alternates: { canonical: "/kgari" },
}

export default function KgariPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "K'gari", path: "/kgari" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          url: `${site.domain}/kgari`,
          author: { "@type": "Organization", name: site.name },
        }}
      />
      <SiteHeader current="/kgari" />
      <PageHero title="K'gari trips" subtitle="Barge access, day tours and self-drive considerations from the Rainbow Beach side." image={images.kgari.src} alt={images.kgari.alt} />
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-gray-700 space-y-4">
          <p>
            K&apos;gari (Fraser Island) is a World Heritage island with beach highways, freshwater lakes and rainforest pockets. From Rainbow Beach you are positioned for barge access via the Inskip side and for town-based day tours — confirm operators and timetables locally.
          </p>
          <h2 className="text-2xl text-rose-500 font-light border-l-4 border-rose-500 pl-3 pt-4">Choose an approach</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Guided day tours if you want highlights without 4WD responsibility.</li>
            <li>Self-drive only with a capable vehicle, permits, recovery gear and tide literacy.</li>
            <li>Multi-day island stays if you want slower lake and beach time.</li>
          </ul>
          <h2 className="text-2xl text-rose-500 font-light border-l-4 border-rose-500 pl-3 pt-4">Where to base</h2>
          <p>
            <a href="/accommodation/holiday-parks" className="text-rose-500 hover:text-rose-600">
              Holiday parks
            </a>{" "}
            and{" "}
            <a href="/accommodation/hostels" className="text-rose-500 hover:text-rose-600">
              hostels
            </a>{" "}
            in Rainbow Beach suit early starts.{" "}
            <a href="/things-to-do/inskip-point" className="text-rose-500 hover:text-rose-600">
              Inskip Point
            </a>{" "}
            camping is closer to some barge queues but needs its own permit plan.
          </p>
          <a href="/guides/kgari-day-trip-from-rainbow-beach" className="inline-block bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors mt-4">
            Read the day-trip guide
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
