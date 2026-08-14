/**
 * Long-form content for each service page (/servicos/[slug]).
 * Keyed by the service slug in lib/projects.ts.
 */

export interface ServicePage {
  slug: string;
  title: string;
  tagline: string;
  paragraphs: string[];
  photos: string[];
  relatedHref: string;
  relatedLabel: string;
}

export const servicePages: Record<string, ServicePage> = {
  fotografia: {
    slug: "fotografia",
    title: "Fotografia",
    tagline: "Imagem autoral com direção de luz e presença.",
    paragraphs: [
      "Fotografia não é só registrar — é decidir o que merece virar memória. Direção de luz, timing e enquadramento a serviço de uma imagem que continua viva depois do momento.",
      "De ensaio a cobertura, cada quadro carrega intenção: o que contar, o que revelar, o que deixar no escuro.",
    ],
    photos: [
      "/portfolio/full/retratos-stephanie-lima-ufscar/010-img-8196.webp",
      "/portfolio/full/retratos-livia-lima-estacao/004-mg-8884.webp",
      "/portfolio/full/cobertura-eventos-rave/003-mg-3648.webp",
      "/portfolio/full/cidade-em-foco/005-eduardo-0270.webp",
      "/portfolio/full/retratos-giovana-profit-ufscar-sul/001-mg-3063x.webp",
      "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/012-mg-4936.webp",
    ],
    relatedHref: "/portfolio",
    relatedLabel: "Ver portfólio",
  },
  "filmes-e-videos": {
    slug: "filmes-e-videos",
    title: "Filmes e Vídeos",
    tagline: "Narrativa em movimento com linguagem de cinema.",
    paragraphs: [
      "O vídeo capta o que a foto não alcança: o ritmo, o som, a energia que só existe em movimento. Direção, captação e edição pensadas como cinema — não como registro solto.",
      "De aftermovie de evento a peça de marca, a história vem antes da câmera. Depois é luz, movimento e corte no tempo certo.",
    ],
    photos: [
      "/portfolio/full/cobertura-eventos-rave/008-mg-9235.webp",
      "/portfolio/full/cobertura-eventos-rave/006-mg-9231-2.webp",
      "/portfolio/full/cobertura-eventos-rave/001-mg-3645.webp",
      "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/035-mg-4998.webp",
      "/portfolio/full/cobertura-eventos-rave/003-mg-3648.webp",
      "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/050-mg-5044.webp",
    ],
    relatedHref: "/coberturas",
    relatedLabel: "Ver coberturas",
  },
  "cobertura-de-eventos": {
    slug: "cobertura-de-eventos",
    title: "Cobertura de Eventos",
    tagline: "Registro cinematográfico de acontecimentos.",
    paragraphs: [
      "Rave, festa, feira, workshop: cada evento tem uma energia própria e um pico que não se repete. Estar no lugar certo, na hora certa, com o olhar certo — é isso que separa cobertura de álbum de celular.",
      "Entrego atmosfera, público e os momentos que definem a noite, tratados como narrativa visual pronta pra virar conteúdo e memória.",
    ],
    photos: [
      "/portfolio/full/cobertura-eventos-rave/003-mg-3648.webp",
      "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/008-mg-4920.webp",
      "/portfolio/full/cobertura-eventos-rave/008-mg-9235.webp",
      "/portfolio/full/cobertura-eventos-workshop-joseph-pura-arte-tatto/012-mg-4936.webp",
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/010-mg-2067.webp",
      "/portfolio/full/cobertura-eventos-rave/006-mg-9231-2.webp",
    ],
    relatedHref: "/coberturas",
    relatedLabel: "Ver coberturas",
  },
  "conteudo-para-marcas": {
    slug: "conteudo-para-marcas",
    title: "Conteúdo para Marcas",
    tagline: "Material visual estratégico e consistente.",
    paragraphs: [
      "Marca é percepção — e percepção se constrói com imagem. Conteúdo visual pensado pra posicionar, gerar desejo e manter consistência no feed, na campanha e no ponto de venda.",
      "Da exposição ao produto, cada peça é um capítulo da história da marca: direção de arte, captação e entrega prontas pra usar.",
    ],
    photos: [
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/055-mg-2168-aprimorado-nr.webp",
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/010-mg-2067.webp",
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/001-mg-2042.webp",
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/090-mg-2257.webp",
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/012-mg-2070.webp",
      "/portfolio/full/cidade-em-foco/007-eduardo-0334.webp",
    ],
    relatedHref: "/portfolio",
    relatedLabel: "Ver portfólio",
  },
  retratos: {
    slug: "retratos",
    title: "Retratos",
    tagline: "Essência e caráter capturados em quadro.",
    paragraphs: [
      "Um bom retrato revela algo que a pessoa não sabia que mostrava. Direção de presença e luz pra construir força, verdade e o silêncio entre as palavras.",
      "Editorial, artista ou pessoal — a proposta é a mesma: sair do quadro com uma imagem que é a pessoa, não uma pose.",
    ],
    photos: [
      "/portfolio/full/retratos-livia-lima-estacao/004-mg-8884.webp",
      "/portfolio/full/retratos-stephanie-lima-ufscar/025-img-8267.webp",
      "/portfolio/full/retratos-giovana-profit-ufscar-sul/001-mg-3063x.webp",
      "/portfolio/full/retratos-adriele-fernandes-estacao-rodoviaria/005-062.webp",
      "/portfolio/full/retratos-livia-lima-estacao/001-mg-8880.webp",
      "/portfolio/full/retratos-adriele-fernandes-estacao-rodoviaria/010-094.webp",
    ],
    relatedHref: "/galerias/retratos-stephanie-lima-ufscar",
    relatedLabel: "Ver galeria de retratos",
  },
  "direcao-visual": {
    slug: "direcao-visual",
    title: "Direção Visual",
    tagline: "Conceito, estética e narrativa do começo ao fim.",
    paragraphs: [
      "Antes do clique existe a decisão: que história, que estética, que sensação. Direção visual é conduzir isso do conceito à entrega — referências, paleta, luz e ritmo alinhados a um objetivo.",
      "Pra quem quer mais do que fotos bonitas: quer um conjunto que diz a mesma coisa e constrói uma marca.",
    ],
    photos: [
      "/portfolio/full/cidade-em-foco/001-eduardo-06.webp",
      "/portfolio/full/cidade-em-foco/009-eduardo-171.webp",
      "/portfolio/full/cidade-em-foco/005-eduardo-0270.webp",
      "/portfolio/full/cobertura-eventos-rave/003-mg-3648.webp",
      "/portfolio/full/retratos-stephanie-lima-ufscar/010-img-8196.webp",
      "/portfolio/full/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo/055-mg-2168-aprimorado-nr.webp",
    ],
    relatedHref: "/portfolio",
    relatedLabel: "Ver portfólio",
  },
};

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages[slug];
}
