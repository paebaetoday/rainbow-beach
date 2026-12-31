"use client"

import Image from "next/image"
import { useCallback, useEffect, useId, useState } from "react"
import { Images, X, ChevronLeft, ChevronRight } from "lucide-react"
import { parkGalleryGrid, parkPhotos, type ParkPhoto } from "@/lib/park-gallery"

export default function ParkPhotoGallery() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const titleId = useId()
  const total = parkPhotos.length

  const openAt = useCallback((i: number) => {
    setIndex(i)
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  const prev = useCallback(() => {
    setIndex((current) => (current - 1 + total) % total)
  }, [total])

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % total)
  }, [total])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowLeft") prev()
      if (event.key === "ArrowRight") next()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open, close, prev, next])

  const active: ParkPhoto = parkPhotos[index]

  return (
    <>
      {/* Desktop / tablet Airbnb-style grid */}
      <div className="hidden sm:grid grid-cols-4 grid-rows-2 gap-2 rounded-xl overflow-hidden h-[280px] md:h-[340px] lg:h-[380px]">
        <button
          type="button"
          onClick={() => openAt(0)}
          className="relative col-span-2 row-span-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
          aria-label={`View photo: ${parkGalleryGrid.hero.alt}`}
        >
          <Image
            src={parkGalleryGrid.hero.src}
            alt={parkGalleryGrid.hero.alt}
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 560px"
            className="object-cover"
          />
        </button>

        {parkGalleryGrid.tiles.map((photo, tileIndex) => {
          const photoIndex = tileIndex + 1
          const isLast = tileIndex === parkGalleryGrid.tiles.length - 1
          return (
            <button
              key={photo.filename}
              type="button"
              onClick={() => openAt(photoIndex)}
              className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
              aria-label={isLast ? `See all ${total} photos` : `View photo: ${photo.alt}`}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 25vw, 200px" className="object-cover" />
              {isLast && (
                <span className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-2 px-2">
                  <Images className="h-7 w-7" aria-hidden />
                  <span className="text-sm font-medium">See all {total} photos</span>
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Mobile: hero + horizontal strip */}
      <div className="sm:hidden space-y-2">
        <button
          type="button"
          onClick={() => openAt(0)}
          className="relative w-full aspect-[16/10] rounded-xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          aria-label={`View photo: ${parkGalleryGrid.hero.alt}`}
        >
          <Image src={parkGalleryGrid.hero.src} alt={parkGalleryGrid.hero.alt} fill priority sizes="100vw" className="object-cover" />
        </button>
        <div className="flex gap-2 overflow-x-auto pb-1 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {parkGalleryGrid.tiles.map((photo, tileIndex) => {
            const photoIndex = tileIndex + 1
            const isLast = tileIndex === parkGalleryGrid.tiles.length - 1
            return (
              <button
                key={photo.filename}
                type="button"
                onClick={() => openAt(photoIndex)}
                className="relative shrink-0 w-[42%] aspect-[4/3] rounded-lg overflow-hidden snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                aria-label={isLast ? `See all ${total} photos` : `View photo: ${photo.alt}`}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes="42vw" className="object-cover" />
                {isLast && (
                  <span className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-1 px-2">
                    <Images className="h-5 w-5" aria-hidden />
                    <span className="text-xs font-medium text-center">See all {total} photos</span>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <p id={titleId} className="text-sm font-medium">
              {index + 1} / {total}
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              aria-label="Close photo gallery"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-12 md:px-16">
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 md:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <div className="relative w-full h-full max-w-5xl max-h-[75vh]">
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={next}
              className="absolute right-2 md:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              aria-label="Next photo"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>

          <p className="text-center text-white/85 text-sm px-6 pb-6 max-w-3xl mx-auto">{active.alt}</p>
        </div>
      )}
    </>
  )
}
