import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const title = "Rainbow Beach 4WD and beach driving guide"
const description = "Practical 4WD beach driving advice for Rainbow Beach and Cooloola: tyres, tides and permits."

export const metadata = {
  title,
  description,
  alternates: { canonical: "/beach-driving" },
}

export default function BeachDrivingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Beach driving", path: "/beach-driving" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          url: `${site.domain}/beach-driving`,
          author: { "@type": "Organization", name: site.name },
        }}
      />
      <SiteHeader current="/beach-driving" />
      <PageHero title="Beach driving" subtitle="Soft sand, rising tides and park alerts decide more trips than wishful thinking." image={images.beachDriving.src} alt={images.beachDriving.alt} />
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-gray-700 space-y-4">
          <p>
            Beach driving near Rainbow Beach — including runs toward{" "}
            <a href="/things-to-do/double-island-point" className="text-rose-500 hover:text-rose-600">
              Double Island Point
            </a>{" "}
            — is a highlight when you are prepared.
          </p>
          <h2 className="text-2xl text-rose-500 font-light border-l-4 border-rose-500 pl-3 pt-4">Non-negotiables</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>A genuine high-clearance 4WD in good mechanical order.</li>
            <li>Current recreation-area rules and alerts from official Queensland sources.</li>
            <li>A tide plan you checked twice, plus a turnaround time.</li>
            <li>Tyre pressure drops for sand, and a compressor to reinflate before sealed roads.</li>
            <li>Recovery basics: shovel, rated straps, water, spare phone power.</li>
          </ol>
          <a href="/guides/4wd-beach-driving-basics" className="inline-block bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors mt-4">
            Read the full 4WD basics guide
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
