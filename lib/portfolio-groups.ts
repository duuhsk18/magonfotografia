/**
 * Portfolio groups shown as carousels on /portfolio.
 *
 * Each group blends a curated static "seed" (photos already in the repo, listed
 * by gallery slug) with photos added later through the admin panel (stored in R2).
 * Kept import-light on purpose so the admin client bundle can use it without
 * pulling in the large portfolio-data.ts.
 */

export interface PortfolioGroup {
  key: string;
  index: string;
  title: string;
  meta: string;
  href: string;
  seedSlugs: string[];
  seedLimit: number;
  portrait?: boolean;
  featured?: boolean;
  objectPosition?: string;
}

export const portfolioGroups: PortfolioGroup[] = [
  {
    key: "eventos-eletronicos",
    index: "01",
    title: "Eventos Eletrônicos",
    meta: "Rave · Club · Pista",
    href: "/galerias/cobertura-eventos-rave",
    seedSlugs: ["cobertura-eventos-rave", "cobertura-eventos-bares-e-clubs"],
    seedLimit: 18,
    featured: true,
    objectPosition: "center 40%",
  },
  {
    key: "coberturas-cultura",
    index: "02",
    title: "Coberturas & Cultura",
    meta: "Eventos · Cultura · Processo",
    href: "/galerias/cobertura-eventos-workshop-joseph-pura-arte-tatto",
    seedSlugs: ["cobertura-eventos-workshop-joseph-pura-arte-tatto"],
    seedLimit: 16,
    objectPosition: "center 38%",
  },
  {
    key: "automotivo-marcas",
    index: "03",
    title: "Automotivo & Marcas",
    meta: "Exposições · Detalhe · Marca",
    href: "/galerias/cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo",
    seedSlugs: [
      "cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo",
      "cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo-insta",
    ],
    seedLimit: 16,
    objectPosition: "center 44%",
  },
  {
    key: "retratos",
    index: "04",
    title: "Retratos",
    meta: "Direção · Presença · Editorial",
    href: "/galerias/retratos-stephanie-lima-ufscar",
    seedSlugs: [
      "retratos-stephanie-lima-ufscar",
      "retratos-livia-lima-estacao",
      "retratos-adriele-fernandes-estacao-rodoviaria",
      "retratos-giovana-profit-ufscar-sul",
    ],
    seedLimit: 18,
    portrait: true,
    objectPosition: "center 20%",
  },
  {
    key: "cidade-em-foco",
    index: "05",
    title: "Cidade em Foco",
    meta: "Técnica · Longa exposição · Perspectiva",
    href: "/galerias/cidade-em-foco",
    seedSlugs: ["cidade-em-foco"],
    seedLimit: 9,
    objectPosition: "center 50%",
  },
];

export const PORTFOLIO_GROUP_KEYS = portfolioGroups.map((group) => group.key);

export function getPortfolioGroup(key: string): PortfolioGroup | undefined {
  return portfolioGroups.find((group) => group.key === key);
}
