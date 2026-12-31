import Image from "next/image"

export default function PageHero({
  title,
  subtitle,
  image,
  alt,
}: {
  title: string
  subtitle?: string
  image: string
  alt: string
}) {
  return (
    <div className="relative w-full h-[300px] md:h-[360px] mt-[72px]">
      <Image src={image} alt={alt} fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" aria-hidden />
      <div className="absolute inset-0">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex flex-col justify-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4 [text-shadow:0_2px_14px_rgba(0,0,0,0.85),0_1px_3px_rgba(0,0,0,0.9)]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xl text-white font-light [text-shadow:0_2px_10px_rgba(0,0,0,0.8),0_1px_2px_rgba(0,0,0,0.85)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
