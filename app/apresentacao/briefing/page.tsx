import type { Metadata } from "next";
import { BriefingForm } from "@/components/apresentacao/BriefingForm";

export const metadata: Metadata = {
  title: "Briefing rápido • Magon Fotografia e Vídeo",
  description: "Responda em 5 minutos e eu já chego com ideias prontas pra sua marca.",
  robots: { index: false, follow: false },
};

export default function BriefingPage() {
  return <BriefingForm />;
}
