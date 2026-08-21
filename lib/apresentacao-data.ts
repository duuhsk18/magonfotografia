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
export const MANIFESTO = `Toda marca tem algo para mostrar.

Um espaço. Uma história. Pessoas. Produtos. Experiências que precisam ser vistas.

Nosso trabalho é transformar tudo isso em imagens que fazem a sua marca ser percebida da maneira certa — com direção, qualidade e intenção.

Não produzimos apenas vídeos ou tiramos fotos.

Criamos a forma como sua marca será vista pelo mundo.`;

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
    tagline: "Tem marca, quer aparecer com regularidade.",
    deliverables: [
      "Captação audiovisual",
      "Reels editados",
      "Fotografias tratadas",
      "Edição completa",
      "Conteúdo pronto pra redes",
    ],
  },
  {
    id: "autoridade",
    name: "AUTORIDADE",
    tagline: "Tem marca, quer ser visto como referência.",
    deliverables: [
      "Planejamento + briefing de marca",
      "Captação profissional",
      "Reels + vídeo institucional",
      "Fotografia dirigida",
      "Drone quando necessário",
      "Edição completa com direção de cor",
      "Entregáveis pra site, redes e apresentações",
    ],
  },
  {
    id: "experiencia",
    name: "EXPERIÊNCIA",
    tagline: "Tem marca, quer contar uma história maior.",
    deliverables: [
      "Direção criativa + roteiro",
      "Planejamento de produção",
      "Captação completa (câmera + drone)",
      "Fotografia do evento/projeto",
      "Vídeo institucional ou comercial",
      "Aftermovie cinematográfico",
      "Conteúdos derivados pra todas as plataformas",
      "Suporte pós-entrega",
    ],
  },
];
