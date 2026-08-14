import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Directed by Magon — Direção Criativa & Audiovisual",
  description:
    "Direção de fotografia e audiovisual por Eduardo Magon. Cobertura de eventos, aftermovies e produção cinematográfica em São Carlos e região.",
  openGraph: {
    title: "Directed by Magon",
    description: "Direção criativa, aftermovies e cobertura audiovisual.",
    type: "website",
    locale: "pt_BR",
    siteName: "Magon Fotografia",
  },
  robots: { index: true, follow: true },
};

const WORKS = [
  {
    title: "São Carlos Rodeio Fest 2026",
    tag: "Cobertura · Aftermovie",
    date: "Agosto 2026",
    status: "Em produção",
    video: "/videos/directed/rodeio-fest-2026-directed-web.mp4",
  },
];

const INSTAGRAM = "https://instagram.com/directedbymagon";
const WHATSAPP =
  "https://wa.me/5516999942889?text=Ol%C3%A1!%20Vi%20o%20trabalho%20da%20Directed%20by%20Magon%20e%20quero%20conversar%20sobre%20um%20projeto.";

export default function DirectedPage() {
  return (
    <main className="min-h-screen select-none bg-[#0a0a0a] text-[#e8e2d4]">
      {/* ============ HERO — VIDEO BACKGROUND ============ */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          poster="/videos/directed/logo-directed.png"
        >
          <source src="/videos/directed/rodeio-fest-2026-directed-web.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
          {/* Logo */}
          <Image
            src="/videos/directed/logo-directed.png"
            alt="Directed by Magon"
            width={180}
            height={180}
            className="h-28 w-28 opacity-90 md:h-40 md:w-40"
            priority
          />

          <h1 className="font-display text-[12vw] uppercase leading-[0.82] tracking-tight md:text-[7vw]">
            Directed
            <br />
            <span className="text-[#c9a94e]">by Magon</span>
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-[#e8e2d4]/70 md:text-xl">
            Direção criativa e audiovisual. Aftermovies, coberturas e produção
            cinematográfica de eventos.
          </p>

          <div className="mt-4 flex gap-4">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#e8e2d4]/20 px-6 py-3 text-sm font-medium text-[#e8e2d4] backdrop-blur-sm transition-colors hover:border-[#c9a94e] hover:text-[#c9a94e]"
            >
              @directedbymagon
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#c9a94e] px-6 py-3 text-sm font-bold text-[#0a0a0a] transition-transform hover:scale-105"
            >
              Contratar
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="h-6 w-6 text-[#e8e2d4]/40"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ============ SHOWREEL ============ */}
      <section className="border-t border-[#1a1a1a] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#c9a94e]">
            Último trabalho
          </p>
          <h2 className="font-display text-5xl uppercase leading-[0.85] md:text-7xl">
            Showreel
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e8e2d4]/60">
            Uma amostra do olhar e da direção — cortes do Rodeio Fest 2026, montaria,
            palco e energia da noite.
          </p>

          {/* Video player */}
          <div className="mt-12 overflow-hidden rounded-lg border border-[#1a1a1a] bg-[#111]">
            <video
              controls
              playsInline
              className="aspect-video w-full"
              poster="/videos/directed/logo-directed.png"
            >
              <source src="/videos/directed/rodeio-fest-2026-directed-reel.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ============ TRABALHOS ============ */}
      <section className="border-t border-[#1a1a1a] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#e8e2d4]/40">
            Produções
          </p>
          <h2 className="font-display text-5xl uppercase leading-[0.85] md:text-7xl">
            Trabalhos
          </h2>

          <div className="mt-12 space-y-6">
            {WORKS.map((work) => (
              <div
                key={work.title}
                className="group relative overflow-hidden rounded-lg border border-[#1a1a1a] bg-[#0f0f0f] p-6 transition-colors hover:border-[#c9a94e]/30 md:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-2xl font-medium text-[#e8e2d4] md:text-3xl">
                      {work.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-3">
                      <span className="text-sm text-[#e8e2d4]/50">{work.tag}</span>
                      <span className="text-sm text-[#e8e2d4]/50">·</span>
                      <span className="text-sm text-[#e8e2d4]/50">{work.date}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a94e]/30 bg-[#c9a94e]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#c9a94e]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c9a94e]" />
                    {work.status}
                  </span>
                </div>
              </div>
            ))}

            {/* Placeholder para Yggdrasil */}
            <div className="relative overflow-hidden rounded-lg border border-[#1a1a1a] bg-[#0f0f0f] p-6 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-2xl font-medium text-[#e8e2d4] md:text-3xl">
                    Yggdrasil 2026
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <span className="text-sm text-[#e8e2d4]/50">Aftermovie · Rave</span>
                    <span className="text-sm text-[#e8e2d4]/50">·</span>
                    <span className="text-sm text-[#e8e2d4]/50">2026</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e8e2d4]/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#e8e2d4]/50">
                  Em breve
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SOBRE / MANIFESTO ============ */}
      <section className="border-t border-[#1a1a1a] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.3em] text-[#c9a94e]">
            Manifesto
          </p>
          <p className="font-display text-3xl uppercase leading-[0.9] md:text-5xl">
            Não entrego arquivo.
            <br />
            <span className="text-[#c9a94e]">Entrego memória.</span>
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#e8e2d4]/60">
            A câmera vai onde o olho não volta. O evento acontece uma vez — o vídeo faz ele existir
            pra sempre. Directed by Magon é a assinatura de quem não registra só o que aconteceu,
            mas constrói a maneira como será lembrado.
          </p>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="border-t border-[#1a1a1a] px-6 py-24 md:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <h2 className="font-display text-4xl uppercase leading-[0.85] md:text-6xl">
            Tem um evento?
          </h2>
          <p className="max-w-md text-lg text-[#e8e2d4]/60">
            Aftermovie, cobertura audiovisual ou direção criativa. Fale comigo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#c9a94e] px-8 py-4 text-base font-bold text-[#0a0a0a] transition-transform hover:scale-105"
            >
              Falar no WhatsApp →
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#e8e2d4]/20 px-8 py-4 text-base font-medium text-[#e8e2d4] transition-colors hover:border-[#c9a94e]"
            >
              @directedbymagon
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-[#1a1a1a] px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-[#e8e2d4]/30">
            © 2026 Directed by Magon. Uma marca do ecossistema Magon.
          </p>
          <Link href="/" className="text-xs text-[#e8e2d4]/30 transition-colors hover:text-[#e8e2d4]/60">
            ← magonfotografia.com.br
          </Link>
        </div>
      </footer>
    </main>
  );
}
