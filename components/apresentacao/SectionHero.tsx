import React from "react";
import Image from "next/image";

/**
 * SectionHero — primeira dobra da página /apresentacao.
 *
 * Estrutura:
 *   - Vídeo de fundo em loop (public/videos/directed/) com poster fallback.
 *   - Gradient overlay preto para legibilidade do texto.
 *   - Headline H1 grande + subheadline com escopo de serviços.
 *   - CTA único (WhatsApp) com mensagem pré-formatada.
 *
 * Fonte: Space_Grotesk (weight 600) — já carregada em app/layout.tsx.
 * Tom: humano, direto, prova real (sem "produtora" no copy público).
 */
export function SectionHero(): React.JSX.Element {
  return <SectionHeroDefault />;
}

export default function SectionHeroDefault(): React.JSX.Element {
  const whatsappUrl =
    "https://wa.me/5516999942889?text=Vi%20a%20p%C3%A1gina%20de%20apresenta%C3%A7%C3%A3o%20e%20quero%20conversar";

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-charcoal"
    >
      {/* Vídeo de fundo (loop, mudo, autoplay) */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/directed/rodeio-fest-2026-directed-web.mp4"
        poster="/media/hero-poster.png"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* Fallback de imagem (caso o vídeo não carregue) — fica abaixo do vídeo no DOM */}
      <Image
        src="/media/hero-poster.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover -z-10"
        aria-hidden="true"
      />

      {/* Gradient overlay preto para legibilidade */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80"
        aria-hidden="true"
      />

      {/* Conteúdo centralizado */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="max-w-5xl font-sans text-6xl font-semibold leading-[0.95] tracking-tight text-cream md:text-8xl">
          MOSTRAMOS AO MUNDO O QUE A SUA MARCA É.
        </h1>

        <p className="mt-8 max-w-2xl font-sans text-base font-normal text-cream/80 md:text-xl">
          Captação · Direção · Edição · Fotografia · Drone
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center justify-center border border-cream/80 bg-cream/5 px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-base"
        >
          Quero apresentar minha marca
        </a>
      </div>
    </section>
  );
}
