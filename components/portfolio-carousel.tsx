"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export interface CarouselPhoto {
  src: string;
  alt: string;
  title?: string;
  note?: string;
  href?: string;
}

interface PortfolioCarouselProps {
  index: string;
  title: string;
  meta: string;
  href: string;
  photos: CarouselPhoto[];
  portrait?: boolean;
  featured?: boolean;
  objectPosition?: string;
}

export function PortfolioCarousel({
  index,
  title,
  meta,
  href,
  photos,
  portrait = false,
  featured = false,
  objectPosition,
}: PortfolioCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 16 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  const position = objectPosition ?? (portrait ? "center 20%" : "center 42%");

  const cardSize = featured
    ? portrait
      ? "w-[74vw] sm:w-[52vw] md:w-[30vw]"
      : "w-[86vw] sm:w-[62vw] md:w-[46vw]"
    : portrait
      ? "w-[64vw] sm:w-[40vw] md:w-[22vw]"
      : "w-[80vw] sm:w-[52vw] md:w-[34vw]";

  const aspect = portrait ? "aspect-[4/5]" : "aspect-[3/2]";

  return (
    <section className="relative w-full border-t border-border py-[9vh]">
      <div className="mb-8 flex flex-col gap-4 px-6 md:flex-row md:items-end md:justify-between md:px-12">
        <div>
          <p className="micro-label mb-4 text-muted-foreground">
            {index} · {meta}
          </p>
          <h2 className="font-display text-[13vw] leading-[0.84] text-cream md:text-[5vw]">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={href}
            className="focus-ring micro-label border border-border px-5 py-3 text-cream transition hover:border-cream"
          >
            Ver galeria →
          </Link>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Anterior"
              className="focus-ring flex h-11 w-11 items-center justify-center border border-border text-cream transition hover:border-cream"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Próxima"
              className="focus-ring flex h-11 w-11 items-center justify-center border border-border text-cream transition hover:border-cream"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 md:px-12 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <Link
            key={photo.src}
            href={photo.href ?? href}
            data-card
            data-cursor
            data-cursor-text={photo.href ? "Abrir cobertura" : "Abrir galeria"}
            className={`group relative ${cardSize} ${aspect} shrink-0 snap-start overflow-hidden bg-charcoal-soft focus-ring`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              style={{ objectPosition: position }}
              priority={featured && i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <span className="micro-label absolute left-4 top-4 text-cream/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            {photo.title ? (
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="micro-label text-cream">{photo.title}</p>
                {photo.note ? (
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-cream/65">{photo.note}</p>
                ) : null}
              </div>
            ) : (
              <span className="micro-label absolute bottom-4 left-4 text-cream/70">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
