import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"
import { images } from "@/lib/images"
import { site } from "@/lib/site"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} | Rainbow Beach accommodation and travel guide`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  robots: { index: true, follow: true },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_AU",
    url: site.domain,
    title: `${site.name} | Rainbow Beach accommodation and travel guide`,
    description: site.description,
    images: [
      {
        url: images.og.src,
        width: images.og.width,
        height: images.og.height,
        alt: images.og.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Rainbow Beach accommodation and travel guide`,
    description: site.description,
    images: [images.og.src],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
