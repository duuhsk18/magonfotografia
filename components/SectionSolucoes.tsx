"use client";

import { ArrowRight } from "lucide-react";

type Solucao = {
  title: string;
  description: string;
  icon: string;
};

const solucoes: Solucao[] = [
  {
    title: "Conteúdo para redes",
    description: "Reels, carrosséis e posts que viram conversa.",
    icon: "📱",
  },
  {
    title: "Vídeos institucionais",
    description: "Sua marca contada em filme, com tom e verdade.",
    icon: "🎬",
  },
  {
    title: "Eventos & Aftermovies",
    description: "Cobertura completa do antes, durante e depois.",
    icon: "🎉",
  },
  {
    title: "Fotografia",
    description: "Retratos, produto e lifestyle com luz natural.",
    icon: "📷",
  },
  {
    title: "Drone",
    description: "Imagens aéreas que dão escala e perspectiva.",
    icon: "🚁",
  },
  {
    title: "Direção & Produção",
    description: "Do roteiro à entrega final, com a mão na massa.",
    icon: "🎯",
  },
];

const WHATSAPP_URL =
  "https://wa.me/5516999942889?text=Quero%20entender%20o%20que%20faz%20sentido%20pro%20meu%20projeto.";

export function SectionSolucoes() {
  return (
    <section id="solucoes" className="relative w-full bg-charcoal py-[12vh]">
      <div className="px-6 md:px-12">
        <div className="mb-12 max-w-3xl">
          <p className="micro-label mb-4 text-muted-foreground">[ O que a gente faz ]</p>
          <h2 className="font-display text-[10vw] leading-[0.9] text-cream md:text-[5vw]">
            O que a gente faz.
          </h2>
          <p className="mt-4 max-w-2xl font-serif text-lg italic text-cream/70 md:text-xl">
            Cada projeto começa entendendo a sua marca, antes de qualquer clipe. Aí a gente
            decide o que faz sentido, escolhe o formato e entrega.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solucoes.map((solucao) => (
            <article
              key={solucao.title}
              className="group rounded-2xl bg-white/5 p-6 transition-transform duration-300 hover:translate-y-1"
            >
              <div className="mb-4 text-4xl" aria-hidden="true">
                {solucao.icon}
              </div>
              <h3 className="font-display text-2xl leading-tight text-cream md:text-3xl">
                {solucao.title}
              </h3>
              <p className="mt-2 font-serif text-base italic text-cream/70">
                {solucao.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center md:justify-start">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            data-cursor-text="Falar no WhatsApp"
            className="focus-ring group inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            Quero entender o que faz sentido pra mim
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default SectionSolucoes;
