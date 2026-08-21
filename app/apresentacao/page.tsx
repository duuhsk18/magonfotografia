import type { Metadata } from "next";
import { IdeasPage } from "@/components/apresentacao/IdeasPage";

export const metadata: Metadata = {
  title: "Ideias para sua marca • Magon Fotografia e Vídeo — São Carlos",
  description:
    "Você cuida do negócio. A gente cuida do que ele mostra. Ideias de conteúdo audiovisual para marcas que precisam ser vistas.",
  openGraph: {
    title: "Ideias para sua marca • Magon Fotografia e Vídeo — São Carlos",
    description:
      "Você cuida do negócio. A gente cuida do que ele mostra. Ideias de conteúdo audiovisual para marcas que precisam ser vistas.",
    images: ["/og/rodeio-fest-2026.jpg"],
    type: "website",
    url: "https://www.magonfotografia.com.br/apresentacao",
  },
  alternates: {
    canonical: "https://www.magonfotografia.com.br/apresentacao",
  },
};

export default function ApresentacaoPage() {
  return <IdeasPage />;
}
