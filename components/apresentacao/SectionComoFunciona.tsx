import React from "react";

/**
 * SectionComoFunciona — fluxo de contratação em 5 passos.
 *
 * Estrutura:
 *   - micro-label "Processo"
 *   - H2 "Como funciona."
 *   - Sub "Sem mistério, sem enrolação. Cinco passos, datas claras..."
 *   - Timeline 5 passos:
 *       1. Briefing — Conversa inicial — 1 dia útil
 *       2. Proposta sob medida — Pacote, escopo, cronograma — até 3 dias
 *       3. Direção & produção — Roteiro, planejamento — 1-3 semanas
 *       4. Captação — Dia de gravar — definido na proposta
 *       5. Entrega + suporte — Edição, aprovação, arquivos — definido na proposta
 *   - Layout: vertical (mobile) / horizontal com linha conectora (lg+)
 *   - CTA final "Começar pelo passo 1" -> WhatsApp pré-formatado
 */

interface Step {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  timeline: string;
}

const STEPS: ReadonlyArray<Step> = [
  {
    number: "01",
    title: "Briefing",
    subtitle: "Conversa inicial",
    description:
      "A gente entende o que você precisa, o tom da marca e o resultado esperado.",
    timeline: "1 dia útil",
  },
  {
    number: "02",
    title: "Proposta sob medida",
    subtitle: "Pacote, escopo, cronograma",
    description:
      "Você recebe uma proposta clara com o que está incluso, prazos e investimento.",
    timeline: "até 3 dias",
  },
  {
    number: "03",
    title: "Direção & produção",
    subtitle: "Roteiro, planejamento",
    description:
      "A gente desenha o roteiro, escolhe locações e alinha cada detalhe antes da câmera.",
    timeline: "1-3 semanas",
  },
  {
    number: "04",
    title: "Captação",
    subtitle: "Dia de gravar",
    description:
      "Produção no campo — direção, foto, vídeo e drone, tudo no mesmo dia quando faz sentido.",
    timeline: "definido na proposta",
  },
  {
    number: "05",
    title: "Entrega + suporte",
    subtitle: "Edição, aprovação, arquivos",
    description:
      "Curadoria, edição e entrega organizada por uso. Suporte próximo durante a publicação.",
    timeline: "definido na proposta",
  },
];

const WHATSAPP_PRIMEIRO_PASSO =
  "https://wa.me/5516999942889?text=Quero%20come%C3%A7ar%20pelo%20passo%201";

export function SectionComoFunciona(): React.JSX.Element {
  return (
    <section
      id="comofunciona"
      className="relative w-full bg-charcoal px-6 py-24 text-cream md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <div className="mb-16 max-w-3xl md:mb-20">
          <p className="micro-label text-cream/60">Processo</p>
          <h2 className="mt-5 font-sans text-5xl font-semibold leading-[1.02] tracking-tight text-cream md:text-7xl">
            Como funciona.
          </h2>
          <p className="mt-6 max-w-2xl font-sans text-base font-normal leading-relaxed text-cream/70 md:text-lg">
            Sem mistério, sem enrolação. Cinco passos, datas claras e zero
            surpresa no fim.
          </p>
        </div>

        {/* Timeline — mobile: vertical / desktop: grid com linha conectora */}
        <ol className="relative flex flex-col gap-10 lg:grid lg:grid-cols-5 lg:gap-4">
          {/* Linha conectora horizontal (desktop only) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-cream/20 lg:block"
          />

          {STEPS.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col gap-4 lg:pt-16"
            >
              {/* Número em círculo */}
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/40 bg-charcoal font-sans text-sm font-medium tabular-nums text-cream"
              >
                {step.number}
              </span>

              {/* Texto */}
              <div className="flex flex-col gap-2">
                <h3 className="font-sans text-xl font-semibold leading-tight text-cream md:text-2xl">
                  {step.title}
                </h3>
                <p className="font-sans text-sm font-medium text-cream/60">
                  {step.subtitle}
                </p>
                <p className="mt-1 font-sans text-sm font-normal leading-relaxed text-cream/70">
                  {step.description}
                </p>
              </div>

              {/* Linha de tempo */}
              <p className="mt-auto pt-2 font-sans text-xs uppercase tracking-[0.18em] text-cream/50">
                {step.timeline}
              </p>
            </li>
          ))}
        </ol>

        {/* CTA */}
        <div className="mt-20 flex flex-col items-start gap-4 md:mt-24">
          <a
            href={WHATSAPP_PRIMEIRO_PASSO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-cream px-9 py-5 font-sans text-lg font-medium text-charcoal shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors hover:bg-warm-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            Começar pelo passo 1
          </a>
          <p className="font-sans text-xs uppercase tracking-[0.22em] text-cream/50">
            Resposta em até 1 dia útil
          </p>
        </div>
      </div>
    </section>
  );
}
