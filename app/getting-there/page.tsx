import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const title = "Getting to Rainbow Beach, Queensland"
const description = "How to reach Rainbow Beach by road, plus arrival tips for first-time visitors."

export const metadata = {
  title,
  description,
  alternates: { canonical: "/getting-there" },
}

export default function GettingTherePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Getting there", path: "/getting-there" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          url: `${site.domain}/getting-there`,
          author: { "@type": "Organization", name: site.name },
        }}
      />
      <SiteHeader current="/getting-there" />
      <PageHero title="Getting there" subtitle="Plan fuel, daylight and grocery stops before the last coastal stretch." image={images.gettingThere.src} alt={images.gettingThere.alt} />
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-gray-700 space-y-4">
          <p>Most visitors arrive by road. Coach and tour transfers exist seasonally, but self-drive remains the flexible default for families and caravans.</p>
          <h2 className="text-2xl text-rose-500 font-light border-l-4 border-rose-500 pl-3 pt-4">Road sense</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Allow buffer for caravan speeds, fuel stops and holiday traffic.</li>
            <li>Stock groceries and ice if you are heading straight into camping with limited shop hours.</li>
            <li>If you plan same-day beach driving, arrive with daylight left for tyre work and a recce.</li>
          </ul>
          <p>
            Orient yourself with the town foreshore, then decide whether day one is a{" "}
            <a href="/things-to-do/carlo-sandblow" className="text-rose-500 hover:text-rose-600">
              Carlo Sand Blow
            </a>{" "}
            walk or a quiet settle-in at your{" "}
            <a href="/accommodation" className="text-rose-500 hover:text-rose-600">
              stay
            </a>
            .
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
