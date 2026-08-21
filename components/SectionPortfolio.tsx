"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

type PortfolioItem = {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

// Dados temporários — pega as 6 primeiras do portfolio-manifest.json (público).
const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: "Cobertura — Rave MG",
    src: "/portfolio/eventos-rave-mg-3648.webp",
    alt: "Cobertura de evento — Magon Fotografia",
    width: 1900,
    height: 1267,
  },
  {
    title: "Retratos — Lívia",
    src: "/portfolio/retratos-livia-mg-8880.webp",
    alt: "Ensaio retrato — Magon Fotografia",
    width: 1267,
    height: 1900,
  },
  {
    title: "Retratos — Stephanie",
    src: "/portfolio/retratos-stephanie-img-8267.webp",
    alt: "Ensaio retrato — Magon Fotografia",
    width: 1267,
    height: 1900,
  },
  {
    title: "Retratos — Adriele",
    src: "/portfolio/retratos-adriele-026.webp",
    alt: "Ensaio retrato — Magon Fotografia",
    width: 1900,
    height: 1267,
  },
  {
    title: "Retratos — Giovana",
    src: "/portfolio/retratos-giovana-mg-3063x.webp",
    alt: "Ensaio retrato — Magon Fotografia",
    width: 1900,
    height: 1267,
  },
  {
    title: "Cobertura — Rave MG backstage",
    src: "/portfolio/eventos-rave-mg-9285.webp",
    alt: "Cobertura de evento — Magon Fotografia",
    width: 1267,
    height: 1900,
  },
];

const WHATSAPP_URL =
  "https://wa.me/5516999942889?text=Vi%20o%20portf%C3%B3lio%20e%20quero%20um%20projeto%20parecido.";

export function SectionPortfolio() {
  return (
    <section id="portfolio" className="relative w-full bg-charcoal py-[12vh]">
      <div className="px-6 md:px-12">
        <div className="mb-12 max-w-3xl">
          <p className="micro-label mb-4 text-muted-foreground">[ Trabalhos recentes ]</p>
          <h2 className="font-display text-[10vw] leading-[0.9] text-cream md:text-[5vw]">
            Trabalhos recentes.
          </h2>
          <p className="mt-4 max-w-2xl font-serif text-lg italic text-cream/70 md:text-xl">
            Cases reais, clientes reais. Cada trabalho aqui nasceu de uma conversa antes de virar
            câmera.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-lg border border-border"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-charcoal-soft">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-4 left-4 right-4">
                  <h3 className="font-display text-2xl leading-tight text-cream drop-shadow-md md:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center md:justify-start">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            data-cursor-text="Falar no WhatsApp"
            className="focus-ring group inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            Quero um projeto parecido
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default SectionPortfolio;
