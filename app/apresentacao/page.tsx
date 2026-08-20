import type { Metadata } from "next";

// Componentes de seção (10 seções)
import { SectionHero } from "@/components/apresentacao/SectionHero";
import { SectionManifesto } from "@/components/apresentacao/SectionManifesto";
import { SectionSolucoes } from "@/components/apresentacao/SectionSolucoes";
import { SectionPortfolio } from "@/components/apresentacao/SectionPortfolio";
import { SectionDrone } from "@/components/apresentacao/SectionDrone";
import { SectionFotografia } from "@/components/apresentacao/SectionFotografia";
import { SectionDiferencial } from "@/components/apresentacao/SectionDiferencial";
import { SectionPacotes } from "@/components/apresentacao/SectionPacotes";
import { SectionComoFunciona } from "@/components/apresentacao/SectionComoFunciona";
import { SectionFinal } from "@/components/apresentacao/SectionFinal";

// Dados compartilhados (IDs, manifesto, pacotes, WhatsApp)
import { SECOES } from "@/lib/apresentacao-data";

/**
 * Metadata da página Apresentação.
 * - title: Apresentação • Magon Fotografia e Vídeo — São Carlos
 * - description: Audiovisual para marcas que querem ser vistas, lembradas e reconhecidas. Captação, direção, edição, fotografia e drone.
 * - og:image: hero frame da página (rodeo-fest-2026.jpg já disponível em /public/og/)
 * - og:url: https://www.magonfotografia.com.br/apresentacao
 */
export const metadata: Metadata = {
  title: "Apresentação • Magon Fotografia e Vídeo — São Carlos",
  description:
    "Audiovisual para marcas que querem ser vistas, lembradas e reconhecidas. Captação, direção, edição, fotografia e drone.",
  openGraph: {
    title: "Apresentação • Magon Fotografia e Vídeo — São Carlos",
    description:
      "Audiovisual para marcas que querem ser vistas, lembradas e reconhecidas. Captação, direção, edição, fotografia e drone.",
    images: ["/og/rodeio-fest-2026.jpg"],
    type: "website",
    url: "https://www.magonfotografia.com.br/apresentacao",
  },
  alternates: {
    canonical: "https://www.magonfotografia.com.br/apresentacao",
  },
};

/**
 * Página /apresentacao.
 * Renderiza 10 seções em ordem, conforme array SECOES (id → componente).
 * Mantém o mapa de componentes fora do JSX para fácil reordenação.
 */
export default function ApresentacaoPage() {
  // Mapa id -> componente (single source of truth para ordem e render)
  const sectionsById: Record<string, React.ComponentType> = {
    hero: SectionHero,
    manifesto: SectionManifesto,
    "6solucoes": SectionSolucoes,
    portfolio: SectionPortfolio,
    drone: SectionDrone,
    fotografia: SectionFotografia,
    diferencial: SectionDiferencial,
    pacotes: SectionPacotes,
    comofunciona: SectionComoFunciona,
    final: SectionFinal,
  };

  return (
    <main className="w-full bg-charcoal">
      {SECOES.map(({ id }) => {
        const Component = sectionsById[id];
        if (!Component) return null;
        return <Component key={id} />;
      })}
    </main>
  );
}
