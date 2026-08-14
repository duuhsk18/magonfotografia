import type { Metadata } from "next";
import Link from "next/link";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { services } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Serviços | Magon Fotografia",
  description:
    "Serviços da Magon Fotografia: fotografia, filmes e vídeos, cobertura de eventos, conteúdo para marcas, retratos e direção visual em São Carlos e região.",
};

export default function ServicosPage() {
  return (
    <>
      <SmoothScroll />
      <SiteNav />
      <main className="min-h-screen bg-charcoal text-cream">
        <section className="flex min-h-[70svh] flex-col justify-end px-6 pb-[8vh] pt-32 md:px-12">
          <p className="micro-label mb-8 text-muted-foreground">[ O que fazemos ]</p>
          <h1 className="font-display text-[20vw] leading-[0.8] text-warm-white md:text-[13vw]">
            Serviços
          </h1>
          <p className="mt-8 max-w-2xl font-serif text-2xl italic leading-snug text-cream/70 md:text-3xl">
            Fotografia e audiovisual com direção — do evento à marca, do retrato ao conceito.
          </p>
        </section>

        <section className="px-6 pb-[10vh] md:px-12">
          {services.map((service, i) => (
            <Link
              key={service.slug}
              href={`/servicos/${service.slug}`}
              data-cursor
              data-cursor-text="Ver serviço"
              className="focus-ring group flex items-baseline justify-between gap-6 border-t border-border py-7 transition"
            >
              <div className="flex items-baseline gap-5">
                <span className="micro-label text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-[9vw] leading-none text-cream transition group-hover:text-warm-white md:text-[4.5vw]">
                  {service.title}
                </h2>
              </div>
              <span className="hidden max-w-xs text-right font-serif text-lg italic text-cream/55 md:block">
                {service.description}
              </span>
            </Link>
          ))}
          <div className="border-t border-border" />
        </section>

        <section className="border-t border-border px-6 py-[12vh] md:px-12">
          <p className="micro-label mb-6 text-muted-foreground">[ Vamos criar juntos ]</p>
          <h2 className="max-w-4xl font-display text-[12vw] leading-[0.84] text-cream md:text-[6vw]">
            Tem um projeto em mente?
          </h2>
          <Link
            href="/#contato"
            className="focus-ring mt-10 inline-flex border border-cream px-7 py-4 text-base font-medium text-warm-white transition hover:bg-cream hover:text-charcoal"
          >
            Falar com a Magon →
          </Link>
        </section>

        <Footer />
      </main>
    </>
  );
}
