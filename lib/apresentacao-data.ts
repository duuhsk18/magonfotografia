/**
 * Dados compartilhados da página /apresentacao.
 * Single source of truth para:
 *  - WHATSAPP (link/CTA)
 *  - MANIFESTO (texto institucional)
 *  - SECOES (ordem e ids das 10 seções)
 *  - PACKAGES (Pacotes Presença, Autoridade, Experiência)
 *
 * Mantém a página em app/apresentacao/page.tsx enxuta e desacoplada do copy.
 */

/** WhatsApp comercial da Magon Fotografia (apenas dígitos, formato wa.me). */
export const WHATSAPP = "5516999942889";

/**
 * Manifesto institucional.
 * Texto único, sem quebras desnecessárias. Usado na seção "manifesto".
 * Tom: humano, direto, prova real. Sem "produtora" (regra de posicionamento).
 */
export const MANIFESTO = `A gente não faz foto bonita por fazer. A gente faz foto que vende, que emociona, que faz a pessoa parar o scroll. Se a imagem não trabalha pelo seu negócio, ela é só decoração. Magon Fotografia é fotojornalismo aplicado a marcas, eventos e projetos que precisam de verdade visual. Direção, olhar e entrega — não pacote genérico.`;

/**
 * Ordem das seções da página /apresentacao.
 * Cada item tem um `id` que mapeia para o componente em components/apresentacao/.
 */
export const SECOES: ReadonlyArray<{ id: string }> = [
  { id: "hero" },
  { id: "manifesto" },
  { id: "6solucoes" },
  { id: "portfolio" },
  { id: "drone" },
  { id: "fotografia" },
  { id: "diferencial" },
  { id: "pacotes" },
  { id: "comofunciona" },
  { id: "final" },
];

/** Pacote comercial. */
export interface Package {
  /** Slug curto (ex.: "presenca"). */
  id: string;
  /** Nome comercial exibido (ex.: "PRESENÇA"). */
  name: string;
  /** Tagline curta de uma linha. */
  tagline: string;
  /** Lista de entregáveis (strings). */
  deliverables: string[];
  /** CTA opcional (ex.: link WhatsApp pré-formatado). */
  cta?: string;
}

/**
 * PACKAGES — três pacotes vigentes.
 *  - PRESENÇA: cobertura essencial.
 *  - AUTORIDADE: marca + direção visual.
 *  - EXPERIÊNCIA: cobertura completa + edição cinematográfica.
 *
 * Entregáveis ficam declarados como dados; o componente SectionPacotes apenas renderiza.
 */
export const PACKAGES: ReadonlyArray<Package> = [
  {
    id: "presenca",
    name: "PRESENÇA",
    tagline: "Pra quem precisa marcar presença com imagem profissional.",
    deliverables: [
      "Ensaio fotográfico (até 2h)",
      "20 fotos tratadas em alta resolução",
      "1 foto de capa pra rede social",
      "Entrega em até 5 dias úteis",
    ],
  },
  {
    id: "autoridade",
    name: "AUTORIDADE",
    tagline: "Pra quem quer construir marca visual com consistência.",
    deliverables: [
      "Direção visual + briefing de marca",
      "Ensaio completo (meio período)",
      "60 fotos tratadas em alta resolução",
      "Banco organizado por uso (perfil, feed, site, anúncios)",
      "Entrega em até 7 dias úteis",
    ],
  },
  {
    id: "experiencia",
    name: "EXPERIÊNCIA",
    tagline: "Pra quem quer cobertura completa, com edição cinematográfica.",
    deliverables: [
      "Cobertura completa do evento/projeto",
      "Drone + fotografia + direção",
      "200+ fotos tratadas em alta resolução",
      "Reel editado de 60-90s (9:16)",
      "Slideshow premium pra projeção",
      "Entrega em até 10 dias úteis",
    ],
  },
];
