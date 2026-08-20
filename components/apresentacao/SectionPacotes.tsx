import React from "react";

/**
 * SectionPacotes — três caminhos comerciais sem preço fixo.
 *
 * Estrutura:
 *   - H2 "Três caminhos. Sem preço fixo, sob medida." + sub.
 *   - Grid lg:grid-cols-3 com 3 cards (PRESENÇA / AUTORIDADE / EXPERIÊNCIA):
 *       - Nome do pacote (uppercase, small, tracking-widest).
 *       - Frase-âncora (text-2xl).
 *       - Lista de entregáveis (5 / 7 / 8 bullets).
 *   - CTA único no fim (WhatsApp com mensagem pré-formatada).
 *
 * Cards: border border-white/10, rounded-3xl, p-8.
 * Sem preço — preço é definido em conversa sob medida.
 */
export function SectionPacotes(): React.JSX.Element {
  const whatsappPropostaUrl =
    "https://wa.me/5516999942889?text=Quero%20solicitar%20uma%20proposta%20da%20Magon";

  const pacotes: ReadonlyArray<{
    id: string;
    nome: string;
    fraseAncora: string;
    entregaveis: ReadonlyArray<string>;
  }> = [
    {
      id: "presenca",
      nome: "PRESENÇA",
      fraseAncora: "Pra marcar presença com imagem profissional.",
      entregaveis: [
        "Ensaio fotográfico (até 2h)",
        "20 fotos tratadas em alta resolução",
        "1 foto de capa pra rede social",
        "Direção de poses e enquadramento",
        "Entrega em até 5 dias úteis",
      ],
    },
    {
      id: "autoridade",
      nome: "AUTORIDADE",
      fraseAncora: "Pra construir marca visual com consistência.",
      entregaveis: [
        "Direção visual + briefing de marca",
        "Ensaio completo (meio período)",
        "60 fotos tratadas em alta resolução",
        "Banco organizado por uso (perfil, feed, site, anúncios)",
        "Reel curto de 30s (9:16)",
        "Slideshow simples pra projeção",
        "Entrega em até 7 dias úteis",
      ],
    },
    {
      id: "experiencia",
      nome: "EXPERIÊNCIA",
      fraseAncora: "Pra cobertura completa, com edição cinematográfica.",
      entregaveis: [
        "Cobertura completa do evento/projeto",
        "Drone + fotografia + direção",
        "200+ fotos tratadas em alta resolução",
        "Reel editado de 60-90s (9:16)",
        "Slideshow premium pra projeção",
        "Edição de cor e som cinematográfica",
        "Legendas prontas pra postagem",
        "Entrega em até 10 dias úteis",
      ],
    },
  ];

  return (
    <section
      id="pacotes"
      className="relative w-full bg-charcoal-soft px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="micro-label text-cream/60">Pacotes</span>
          <h2 className="mt-4 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-cream md:text-6xl">
            Três caminhos. Sem preço fixo, sob medida.
          </h2>
          <p className="mt-6 max-w-2xl font-sans text-base font-normal leading-relaxed text-cream/70 md:text-lg">
            Cada marca é diferente. Cada evento tem um tamanho, um público e
            um objetivo — então o pacote certo é construído na conversa, não
            numa tabela.
          </p>
        </div>

        {/* Grid 3 colunas */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pacotes.map((pacote) => (
            <article
              key={pacote.id}
              className="flex flex-col rounded-3xl border border-white/10 bg-charcoal p-8 transition-colors hover:border-white/20"
            >
              <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-cream/60">
                {pacote.nome}
              </span>

              <h3 className="mt-6 font-sans text-2xl font-semibold leading-tight tracking-tight text-cream">
                {pacote.fraseAncora}
              </h3>

              <ul className="mt-8 flex flex-col gap-3">
                {pacote.entregaveis.map((entregavel) => (
                  <li
                    key={entregavel}
                    className="flex items-start gap-3 font-sans text-sm font-normal leading-relaxed text-cream/75"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-cream/60"
                    />
                    <span>{entregavel}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* CTA único */}
        <div className="mt-16">
          <a
            href={whatsappPropostaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-cream/80 bg-cream/5 px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-base"
          >
            Solicitar uma proposta
          </a>
        </div>
      </div>
    </section>
  );
}
