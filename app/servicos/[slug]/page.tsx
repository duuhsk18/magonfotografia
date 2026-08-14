import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { servicePages, getServicePage } from "@/lib/services-data";
import { services } from "@/lib/projects";

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return { title: "Serviço | Magon Fotografia" };
  return {
    title: `${page.title} | Magon Fotografia`,
    description: page.tagline,
  };
}

export default async function ServicoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const index = services.findIndex((s) => s.slug === slug);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <SmoothScroll />
      <SiteNav />
      <main className="min-h-screen bg-charcoal text-cream">
        <section className="flex min-h-[80svh] flex-col justify-end px-6 pb-[8vh] pt-32 md:px-12">
          <Link href="/servicos" className="focus-ring micro-label mb-8 text-muted-foreground hover:text-cream">
            ← Serviços
          </Link>
          <h1 className="font-display text-[16vw] leading-[0.82] text-warm-white md:text-[9vw]">
            {page.title}
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-2xl italic leading-snug text-cream/75 md:text-4xl">
            {page.tagline}
          </p>
        </section>

        <section className="grid gap-8 border-t border-border px-6 py-[10vh] md:grid-cols-12 md:px-12">
          <div className="md:col-span-5">
            <p className="micro-label text-muted-foreground">[ Sobre o serviço ]</p>
          </div>
          <div className="space-y-6 md:col-span-7">
            {page.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-lg leading-relaxed text-cream/80 md:text-xl">
                {paragraph}
              </p>
            ))}
            <Link
              href={page.relatedHref}
              className="focus-ring mt-4 inline-flex items-center gap-3 border border-border px-6 py-4 text-base font-medium text-cream transition hover:border-cream"
            >
              {page.relatedLabel} →
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 px-6 pb-[10vh] md:grid-cols-3 md:px-12">
          {page.photos.map((src, i) => (
            <div
              key={src}
              className={`relative overflow-hidden bg-charcoal-soft ${
                i % 5 === 0 ? "col-span-2 aspect-[16/10] md:col-span-2" : "aspect-[3/4]"
              }`}
            >
              <Image
                src={src}
                alt={`${page.title} — Magon Fotografia`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          ))}
        </section>

        <section className="border-t border-border px-6 py-[12vh] md:px-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="micro-label mb-6 text-muted-foreground">[ Vamos criar juntos ]</p>
              <h2 className="max-w-3xl font-display text-[11vw] leading-[0.84] text-cream md:text-[5vw]">
                Bora tirar do papel?
              </h2>
              <Link
                href="/#contato"
                className="focus-ring mt-8 inline-flex border border-cream px-7 py-4 text-base font-medium text-warm-white transition hover:bg-cream hover:text-charcoal"
              >
                Falar com a Magon →
              </Link>
            </div>
            <Link href={`/servicos/${next.slug}`} className="focus-ring group block md:text-right">
              <span className="micro-label text-muted-foreground">Próximo serviço</span>
              <p className="font-display text-[9vw] leading-[0.9] text-cream transition group-hover:text-warm-white md:text-[3vw]">
                {next.title} →
              </p>
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
