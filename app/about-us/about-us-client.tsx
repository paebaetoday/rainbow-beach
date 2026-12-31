"use client"

import Image from "next/image"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

export default function AboutUsClient() {
  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader current="/about-us" />

      <div className="relative w-full h-[400px] mt-[72px]">
        <Image src={images.og.src} alt={images.og.alt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white">About Us</h1>
        </div>
      </div>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-start mb-6">
                <div className="w-1 h-10 bg-rose-500 mr-4" />
                <h2 className="text-3xl font-semibold text-gray-700">Independent Rainbow Beach guidance</h2>
              </div>
              <div className="space-y-6 text-gray-600">
                <p>{site.disclaimer}</p>
                <p>
                  {site.name} helps travellers compare stay styles and plan practical days around Rainbow Beach — holiday parks, camping, hostels, beachfront cabins, sandblow walks, beach driving and K&apos;gari trips.
                </p>
                <p>
                  The domain rainbowbeachholidaypark.com.au previously pointed at a holiday park that still trades today as BIG4 Rainbow Beach. This site does not claim to be that park, does not reuse its branding, and does not offer fake bookings for it. A factual mention among other stay options is fine; official details belong on their website.
                </p>
                <p>We do not invent prices, phone numbers, star ratings or live availability.</p>
                <a href="/contact-us" className="inline-block bg-rose-500 hover:bg-rose-600 text-white py-2 px-6 rounded transition-colors">
                  Contact Us
                </a>
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image src={images.homeHero.src} alt={images.homeHero.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6" />
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
