import React from "react";

/**
 * SectionDiferencial — o processo da Magon, em 4 pilares.
 * Estrutura:
 *   - H2 "Não é apenas apertar rec." + sub curto.
 *   - Grid lg:grid-cols-2:
 *       Coluna 1: lista vertical de 4 pilares com border-l-2 pl-4.
 *       Coluna 2: mídia (imagem/vídeo) com proteção editorial.
 *   - CTA único (WhatsApp) ao final.
 *
 * Tom: humano, direto, prova real. Posicionamento "Magon vende audiovisual"
 * sem cair em "produtora".
 */
export function SectionDiferencial(): React.JSX.Element {
  const whatsappUrl = "https://wa.me/5516999942889";

  const pilares: ReadonlyArray<{
    titulo: string;
    descricao: string;
  }> = [
    {
      titulo: "Estratégia",
      descricao: "A gente começa perguntando.",
    },
    {
      titulo: "Direção",
      descricao: "Sabemos o que filmar e como.",
    },
    {
      titulo: "Captação",
      descricao: "Time próprio, equipamento profissional.",
    },
    {
      titulo: "Pós-produção",
      descricao: "Edição, cor, som, legendas.",
    },
  ];

  return (
    <section
      id="diferencial"
      className="relative w-full bg-charcoal px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="micro-label text-cream/60">O processo</span>
          <h2 className="mt-4 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-cream md:text-6xl">
            Não é apenas apertar rec.
          </h2>
          <p className="mt-6 max-w-2xl font-sans text-base font-normal leading-relaxed text-cream/70 md:text-lg">
            A maioria entrega vídeo. A gente entrega leitura de marca antes de
            ligar a câmera — pra que cada frame tenha motivo de existir.
          </p>
        </div>

        {/* Grid 2 colunas */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Coluna 1 — pilares */}
          <ol className="flex flex-col gap-8">
            {pilares.map((pilar, idx) => (
              <li
                key={pilar.titulo}
                className="border-l-2 border-cream/40 pl-4 transition-colors hover:border-cream"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-cream/50">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans text-2xl font-semibold tracking-tight text-cream">
                    {pilar.titulo}
                  </h3>
                </div>
                <p className="mt-2 font-sans text-base font-normal leading-relaxed text-cream/70 md:text-lg">
                  {pilar.descricao}
                </p>
              </li>
            ))}
          </ol>

          {/* Coluna 2 — mídia placeholder */}
          <div
            className="protected-container relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-espresso-soft"
            data-protected
          >
            <video
              className="protected-image h-full w-full object-cover"
              src="/videos/directed/rodeio-fest-2026-directed-web.mp4"
              poster="/media/hero-poster.png"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* CTA único */}
        <div className="mt-16">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-cream/80 bg-cream/5 px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-base"
          >
            Quero esse processo na minha marca
          </a>
        </div>
      </div>
    </section>
  );
}
