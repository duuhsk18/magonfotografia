"use client";

import { useMemo, useState } from "react";

const WHATSAPP =
  "https://wa.me/5516999942889?text=Quero%20um%20ensaio%20fotogr%C3%A1fico%20dirigido";

type SubCategory =
  | "Pessoas"
  | "Ambientes"
  | "Eventos"
  | "Produtos"
  | "Detalhes"
  | "Bastidores";

interface PhotoItem {
  src: string;
  alt: string;
  category: SubCategory;
}

// 18 imagens reais do acervo `public/portfolio/full`, cada uma etiquetada
// na sub-categoria que faz sentido editorial pro chip filter.
const photos: PhotoItem[] = [
  // Pessoas (retratos dirigidos)
  { src: "/portfolio/full/retratos-adriele-fernandes-estacao-rodoviaria/001-019.webp", alt: "Adriele — retrato dirigido na estação rodoviária", category: "Pessoas" },
  { src: "/portfolio/full/retratos-adriele-fernandes-estacao-rodoviaria/008-080.webp", alt: "Adriele — retrato em luz natural", category: "Pessoas" },
  { src: "/portfolio/full/retratos-livia-lima-estacao/004-mg-8884.webp", alt: "Livia Lima — retrato na estação", category: "Pessoas" },
  { src: "/portfolio/full/retratos-livia-lima-estacao/015-mg-8899.webp", alt: "Livia Lima — retrato em movimento", category: "Pessoas" },
  { src: "/portfolio/full/retratos-stephanie-lima-ufscar/001-img-8164.webp", alt: "Stephanie — retrato na UFSCar", category: "Pessoas" },
  { src: "/portfolio/full/retratos-stephanie-lima-ufscar/025-img-8267.webp", alt: "Stephanie — retrato em ambiente acadêmico", category: "Pessoas" },
  { src: "/portfolio/full/retratos-giovana-profit-ufscar-sul/001-mg-3063x.webp", alt: "Giovana — retrato na Profit UFSCar Sul", category: "Pessoas" },

  // Ambientes (cidade, locais)
  { src: "/portfolio/full/cidade-em-foco/001-eduardo-06.webp", alt: "Vista urbana de São Carlos — Cidade em Foco", category: "Ambientes" },
  { src: "/portfolio/full/cidade-em-foco/007-eduardo-0334.webp", alt: "Plano aberto da cidade ao entardecer", category: "Ambientes" },

  // Eventos (cobertura)
  { src: "/portfolio/full/cobertura-eventos-rave/008-mg-9235.webp", alt: "Cobertura de rave — pista em movimento", category: "Eventos" },
  { src: "/portfolio/full/cobertura-eventos-rave/014-mg-9283.webp", alt: "Cobertura de rave — público e luz", category: "Eventos" },
  { src: "/portfolio/full/cobertura-eventos-bares-e-clubs/001-mg-1449.webp", alt: "Cobertura em bar — público em noite", category: "Eventos" },
  { src: "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/005-mg-4908.webp", alt: "Workshop Joseph Pura Arte Tattoo", category: "Eventos" },

  // Produtos (autos no Expocar como "produto em cena")
  { src: "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/001-mg-2042.webp", alt: "Expocar — carro em destaque", category: "Produtos" },
  { src: "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/055-mg-2168-aprimorado-nr.webp", alt: "Expocar — detalhe de carro exposto", category: "Produtos" },

  // Detalhes (close-ups, fragmentos)
  { src: "/portfolio/full/retratos-stephanie-lima-ufscar/038-img-8298.webp", alt: "Detalhe de retrato — Stephanie", category: "Detalhes" },
  { src: "/portfolio/full/retratos-livia-lima-estacao/019-mg-8911.webp", alt: "Detalhe de retrato — Livia", category: "Detalhes" },

  // Bastidores (imagens com pegada de making-of)
  { src: "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/065-img-5024.webp", alt: "Bastidores — workshop de tatuagem", category: "Bastidores" },
];

const categories: SubCategory[] = [
  "Pessoas",
  "Ambientes",
  "Eventos",
  "Produtos",
  "Detalhes",
  "Bastidores",
];

export function SectionFotografia() {
  const [active, setActive] = useState<SubCategory | "Todas">("Todas");

  const visible = useMemo(
    () => (active === "Todas" ? photos : photos.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section
      id="fotografia"
      className="relative w-full overflow-hidden bg-charcoal px-6 py-[14vh] md:px-12"
    >
      <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="micro-label mb-6 text-muted-foreground">[ Fotografia dirigida ]</p>
          <h2 className="font-display text-[12vw] leading-[0.84] text-cream md:text-[6vw]">
            Imagens que
            <br />
            <span className="text-outline">representam sua marca.</span>
          </h2>
        </div>
        <p className="max-w-md font-serif text-2xl italic leading-snug text-cream/70 md:text-3xl">
          Pessoas, ambientes, eventos, produtos. Cada ensaio começa num briefing
          e termina no arquivo da sua marca — não num feed esquecido.
        </p>
      </div>

      {/* Chips de sub-categoria */}
      <div className="mb-8 flex flex-wrap gap-2 md:mb-12">
        {(["Todas", ...categories] as const).map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              data-cursor
              data-cursor-text={cat}
              aria-pressed={isActive}
              className={`focus-ring micro-label border px-4 py-2 transition-colors duration-300 ${
                isActive
                  ? "border-cream bg-cream text-charcoal"
                  : "border-border text-cream/70 hover:border-cream hover:text-cream"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Galeria masonry */}
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {visible.map((photo) => (
          <div
            key={photo.src}
            className="group mb-3 break-inside-avoid overflow-hidden bg-charcoal-soft md:mb-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="aspect-auto h-auto w-full opacity-85 transition duration-700 group-hover:opacity-100"
            />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 flex flex-col items-start gap-4 md:mt-16 md:flex-row md:items-center md:justify-between">
        <p className="max-w-lg font-serif text-xl italic leading-snug text-cream/70 md:text-2xl">
          Sua marca tem mais história do que o Instagram mostra. Vamos contar.
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          data-cursor-text="Falar no WhatsApp"
          className="focus-ring group inline-flex items-center gap-3 bg-cream px-8 py-5 text-base font-medium tracking-wide text-charcoal transition-colors duration-300 hover:bg-warm-white"
        >
          <span>Quero um ensaio pra minha marca</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}