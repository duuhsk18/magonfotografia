"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const WHATSAPP =
  "https://wa.me/5516999942889?text=Quero%20um%20plano%20a%C3%A9reo%20da%20minha%20marca";

// Curated frames em 3x2. Mix de cidade / eventos / automotriz — tudo que justifica "plano aéreo".
const frames: { src: string; alt: string; span?: string }[] = [
  {
    src: "/portfolio/full/cidade-em-foco/001-eduardo-06.webp",
    alt: "Vista aérea urbana — Cidade em Foco",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/001-mg-2042.webp",
    alt: "Expocar — exposição de carros vista do alto",
  },
  {
    src: "/portfolio/full/cobertura-eventos-rave/008-mg-9235.webp",
    alt: "Cobertura de rave — plano aéreo da pista",
  },
  {
    src: "/portfolio/full/cidade-em-foco/005-eduardo-0270.webp",
    alt: "Plano aberto de São Carlos",
  },
  {
    src: "/portfolio/full/cobertura-eventos-bares-e-clubs/001-mg-1449.webp",
    alt: "Cobertura em bar e club",
  },
  {
    src: "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/050-mg-2160.webp",
    alt: "Detalhe aéreo de carros no Expocar",
  },
  {
    src: "/portfolio/full/cidade-em-foco/009-eduardo-171.webp",
    alt: "Plano aéreo da cidade ao entardecer",
  },
];

export function SectionDrone() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Lazy play: Next/Image já cuida do lazy das fotos; aqui só liberamos o vídeo
  // quando ele entra na viewport (autoplay exige gesto em vários browsers, mas
  // muted + playsinline + intersection garante o play sem fricção).
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.play().catch(() => {
              /* autoplay bloqueado — poster segue visível */
            });
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="drone"
      className="relative w-full overflow-hidden bg-charcoal-soft px-6 py-[14vh] md:px-12"
    >
      <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="micro-label mb-6 text-muted-foreground">[ Drone · 4K ]</p>
          <h2 className="font-display text-[12vw] leading-[0.84] text-cream md:text-[6vw]">
            Sua marca
            <br />
            <span className="text-outline">de outro ângulo.</span>
          </h2>
        </div>
        <p className="max-w-md font-serif text-2xl italic leading-snug text-cream/70 md:text-3xl">
          Plano aberto que mostra o que ninguém vê de dentro. Drone em 4K,
          dirigindo o olhar pra onde a sua marca realmente acontece.
        </p>
      </div>

      {/* Hero reel: vídeo autoplay muted loop, com poster fallback */}
      <div className="relative mb-10 w-full overflow-hidden bg-charcoal md:mb-14">
        <video
          ref={videoRef}
          className="aspect-video w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/portfolio/full/cidade-em-foco/001-eduardo-06.webp"
          aria-label="Plano aéreo em 4K — Magon Fotografia"
        >
          <source
            src="/videos/directed/rodeio-fest-2026-directed-web.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
        <p className="absolute bottom-4 left-4 micro-label text-cream/80 md:bottom-6 md:left-6">
          Drone · 4K · 2026
        </p>
      </div>

      {/* Galeria 3x2 assimétrica */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {frames.map((frame) => (
          <div
            key={frame.src}
            className={`group relative aspect-video overflow-hidden bg-charcoal ${
              frame.span ?? ""
            }`}
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 flex flex-col items-start gap-4 md:mt-16 md:flex-row md:items-center md:justify-between">
        <p className="max-w-lg font-serif text-xl italic leading-snug text-cream/70 md:text-2xl">
          Quer ver a sua marca de cima? A gente decola em 48h.
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          data-cursor-text="Falar no WhatsApp"
          className="focus-ring group inline-flex items-center gap-3 bg-cream px-8 py-5 text-base font-medium tracking-wide text-charcoal transition-colors duration-300 hover:bg-warm-white"
        >
          <span>Quero um plano aéreo da minha marca</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}