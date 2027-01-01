import Image from "next/image"
import { notFound } from "next/navigation"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld"
import { guideAuthor, guideBySlug, guides } from "@/lib/content"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return [{ slug: guideAuthor.slug }, ...guides.map((guide) => ({ slug: guide.slug }))]
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    if (slug === guideAuthor.slug) {
      return {
        title: `${guideAuthor.name} | ${guideAuthor.role}`,
        description: guideAuthor.bio[0],
        alternates: { canonical: `/guides/${guideAuthor.slug}` },
      }
    }
    const guide = guideBySlug(slug)
    if (!guide) return {}
    return {
      title: guide.metaTitle,
      description: guide.description,
      alternates: { canonical: `/guides/${guide.slug}` },
      openGraph: { title: guide.metaTitle, description: guide.description },
    }
  })
}

export default async function GuideSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  if (slug === guideAuthor.slug) {
    return (
      <main className="min-h-screen flex flex-col">
        <BreadcrumbJsonLd
          items={[
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guideAuthor.name, path: `/guides/${guideAuthor.slug}` },
          ]}
        />
        <SiteHeader current="/guides" />
        <section className="pt-28 pb-16 px-4">
          <div className="max-w-3xl mx-auto">
            <a href="/guides" className="text-rose-500 hover:text-rose-600 font-medium">
              ← All guides
            </a>
            <div className="mt-8 flex flex-col sm:flex-row gap-6 items-start">
              <div className="relative h-40 w-40 rounded-full overflow-hidden shrink-0">
                <Image src={`/photos/${guideAuthor.photo}.webp`} alt={guideAuthor.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-rose-500 text-sm font-medium uppercase tracking-wide">Author</p>
                <h1 className="text-4xl font-bold text-gray-800 mt-2">{guideAuthor.name}</h1>
                <p className="text-gray-600 mt-2">
                  {guideAuthor.role}, {site.name}
                </p>
                {guideAuthor.bio.map((paragraph) => (
                  <p key={paragraph} className="text-gray-700 mt-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mt-12 mb-4">Guides by {guideAuthor.name}</h2>
            <ul className="space-y-3">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <a href={`/guides/${guide.slug}`} className="text-rose-500 hover:text-rose-600 font-medium">
                    {guide.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <SiteFooter />
      </main>
    )
  }

  const guide = guideBySlug(slug)
  if (!guide) notFound()

  return (
    <main className="min-h-screen flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: guide.metaTitle,
          description: guide.description,
          url: `${site.domain}/guides/${guide.slug}`,
          dateModified: guide.updated,
          author: {
            "@type": "Person",
            name: guideAuthor.name,
            url: `${site.domain}/guides/${guideAuthor.slug}`,
          },
          image: `${site.domain}${guide.imageSrc}`,
        }}
      />
      <SiteHeader current="/guides" />
      <section className="pt-28 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <a href="/guides" className="text-rose-500 hover:text-rose-600 font-medium">
            ← All guides
          </a>
          <p className="text-rose-500 text-sm font-bold uppercase tracking-wide mt-8">{guide.kicker}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3 leading-tight">{guide.title}</h1>
          <p className="text-gray-600 mt-4">
            {guide.readMinutes} min read · Updated {guide.updated}
          </p>
          <a href={`/guides/${guideAuthor.slug}`} className="inline-flex items-center gap-3 mt-6">
            <span className="relative h-12 w-12 rounded-full overflow-hidden">
              <Image src={`/photos/${guideAuthor.photo}.webp`} alt={guideAuthor.name} fill className="object-cover" />
            </span>
            <span>
              <span className="block font-semibold text-gray-800">By {guideAuthor.name}</span>
              <span className="text-sm text-gray-600">{guideAuthor.role}</span>
            </span>
          </a>
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden mt-8 mb-10">
            <Image src={guide.imageSrc} alt={guide.imageAlt} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 768px" />
          </div>
          {guide.intro.map((paragraph) => (
            <p key={paragraph} className="text-lg text-gray-700 mb-4 leading-relaxed">
              {paragraph}
            </p>
          ))}
          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-2xl text-rose-500 font-light border-l-4 border-rose-500 pl-3 mb-4">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-gray-700 mb-4 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
