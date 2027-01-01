"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/lib/site"

export default function SiteHeader({ current }: { current?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center gap-4">
        <a href="/" className="flex items-center shrink-0">
          {/* SVG wordmark — prefer over raster for crisp edges */}
          <img
            src="/images/logo-horizontal.svg"
            alt="Rainbow Beach Stays"
            width={153}
            height={48}
            className="h-8 w-auto sm:h-9 md:h-11 lg:h-12"
          />
        </a>

        <nav className="hidden lg:flex flex-wrap justify-end gap-x-6 gap-y-2 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-rose-500 ${
                current === link.href ? "text-rose-500 font-medium" : "text-gray-800"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-3">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-sm text-gray-800 hover:bg-rose-50 hover:text-rose-500"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
