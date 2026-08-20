import React from "react";

/**
 * SectionFinal — fechamento editorial da página /apresentacao.
 *
 * Estrutura:
 *   - Fundo contraste (charcoal-soft + textura de grão sutil pra peso visual)
 *   - H2 grande em duas linhas: "Sua marca já tem uma história." + "Nós ajudamos o mundo a enxergá-la."
 *   - Sub: "Vamos criar algo pra sua marca?"
 *   - CTA primário grande: "Falar no WhatsApp" -> WhatsApp pré-formatado
 *   - CTA secundário leve (link): "Ver o Instagram" -> @magon.fotografia
 *   - Padding generoso: py-24 md:py-40
 */

const WHATSAPP_FINAL =
  "https://wa.me/5516999942889?text=Oi%2C%20vim%20pela%20p%C3%A1gina%20de%20apresenta%C3%A7%C3%A3o%20da%20Magon%20e%20quero%20conversar";
const INSTAGRAM = "https://instagram.com/magon.fotografia";

export function SectionFinal(): React.JSX.Element {
  return (
    <section
      id="final"
      className="relative w-full overflow-hidden bg-charcoal-soft px-6 py-24 text-cream md:px-12 md:py-40"
    >
      {/* Textura/grain sutil pra peso visual (reusa utility media-grain) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 media-grain"
      />

      {/* Vignette nas bordas pra profundidade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <p className="micro-label text-cream/60">Próximo passo</p>

        {/* H2 grande em duas linhas */}
        <h2 className="mt-8 font-sans text-5xl font-semibold leading-[1.02] tracking-tight text-cream md:text-7xl">
          <span className="block">Sua marca já tem uma história.</span>
          <span className="mt-3 block text-cream/85 md:mt-4">
            Nós ajudamos o mundo a enxergá-la.
          </span>
        </h2>

        {/* Sub */}
        <p className="mx-auto mt-10 max-w-xl font-sans text-base font-normal leading-relaxed text-cream/70 md:text-xl">
          Vamos criar algo pra sua marca?
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-col items-center justify-center gap-6 md:mt-16 md:flex-row md:gap-8">
          <a
            href={WHATSAPP_FINAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-cream px-9 py-5 font-sans text-lg font-medium text-charcoal shadow-[0_12px_40px_rgba(0,0,0,0.55)] transition-colors hover:bg-warm-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            Falar no WhatsApp
          </a>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-sans text-sm font-medium uppercase tracking-[0.22em] text-cream/80 transition-colors hover:text-cream"
          >
            <span>Ver o Instagram</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>

        {/* Linha de assinatura */}
        <p className="mx-auto mt-20 max-w-md font-sans text-xs font-normal leading-relaxed text-cream/45">
          Resposta em até 1 dia útil. Conversa direta com o fotógrafo — sem
          intermediário, sem script.
        </p>
      </div>
    </section>
  );
}
