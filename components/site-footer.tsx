import CurrentYear from "@/components/current-year"
import { affiliateDisclosure } from "@/lib/affiliate"
import { site } from "@/lib/site"

export default function SiteFooter() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between mb-12 gap-10">
          <div className="mb-2 md:mb-0">
            <a href="/" className="inline-block mb-4">
              <img
                src="/images/logo-horizontal.svg"
                alt="Rainbow Beach Stays"
                width={140}
                height={44}
                className="h-8 w-auto sm:h-9"
              />
            </a>
            <p className="text-gray-600 max-w-md text-sm">{site.description}</p>
            <p className="text-gray-500 max-w-md text-xs mt-3">{affiliateDisclosure}</p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-gray-800 font-medium mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/" className="text-gray-600 hover:text-rose-500">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/accommodation" className="text-gray-600 hover:text-rose-500">
                    Accommodation
                  </a>
                </li>
                <li>
                  <a href="/things-to-do" className="text-gray-600 hover:text-rose-500">
                    Things to do
                  </a>
                </li>
                <li>
                  <a href="/guides" className="text-gray-600 hover:text-rose-500">
                    Guides
                  </a>
                </li>
                <li>
                  <a href="/about-us" className="text-gray-600 hover:text-rose-500">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact-us" className="text-gray-600 hover:text-rose-500">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-800 font-medium mb-4">Plan your trip</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/kgari" className="text-gray-600 hover:text-rose-500">
                    K&apos;gari trips
                  </a>
                </li>
                <li>
                  <a href="/beach-driving" className="text-gray-600 hover:text-rose-500">
                    Beach driving
                  </a>
                </li>
                <li>
                  <a href="/getting-there" className="text-gray-600 hover:text-rose-500">
                    Getting there
                  </a>
                </li>
                <li>
                  <a href="/accommodation/holiday-parks" className="text-gray-600 hover:text-rose-500">
                    Holiday parks
                  </a>
                </li>
                <li>
                  <a href="/accommodation/camping" className="text-gray-600 hover:text-rose-500">
                    Camping
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-xs text-gray-500 space-y-3">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
            <p>© <CurrentYear /> {site.name.toUpperCase()}</p>
            <span className="hidden sm:inline text-gray-300" aria-hidden>
              ·
            </span>
            <p className="inline-flex items-center gap-2">
              <img
                src="/images/au-flag.svg"
                alt="Australian flag"
                width={24}
                height={12}
                className="h-3 w-6 shrink-0 rounded-[1px] shadow-sm ring-1 ring-black/10"
              />
              <span>Proudly Australian</span>
            </p>
          </div>
          <p className="text-center">{site.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
