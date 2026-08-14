import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { listAlbums } from "@/lib/server/portfolio-store";

export const metadata: Metadata = {
  title: "Coberturas | Magon Fotografia",
  description:
    "Últimas coberturas da Magon Fotografia — raves, eventos, festas e ações cobertas em São Carlos e região.",
};

export const revalidate = 10;

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  } catch {
    return "";
  }
}

export default async function CoberturasPage() {
  const albums = await listAlbums();
  // Filter out 'CONNECTIOHM 2026' from the main list
  const hiddenAlbumSlugs = new Set(['connectiohm-2026']);
  const visibleAlbums = albums.filter((a) => !hiddenAlbumSlugs.has(a.slug));
  const hiddenAlbums = albums.filter((a) => hiddenAlbumSlugs.has(a.slug));

  return (
    <>
      <SmoothScroll />
      <SiteNav />
      <main className="min-h-screen bg-charcoal text-cream">
        <section className="flex min-h-[70svh] flex-col justify-end px-6 pb-[8vh] pt-32 md:px-12">
          <p className="micro-label mb-8 text-muted-foreground">[ Últimas coberturas ]</p>
          <h1 className="font-display text-[20vw] leading-[0.8] text-warm-white md:text-[13vw]">
            Coberturas
          </h1>
          <p className="mt-8 max-w-2xl font-serif text-2xl italic leading-snug text-cream/70 md:text-3xl">
            Raves, festas e eventos — as coberturas mais recentes, sempre no topo.
          </p>
        </section>

        {visibleAlbums.length === 0 && hiddenAlbums.length === 0 ? (
          <section className="border-t border-border px-6 py-[14vh] md:px-12">
            <p className="max-w-xl font-serif text-2xl italic text-cream/60 md:text-3xl">
              As coberturas mais recentes aparecem aqui assim que são publicadas.
            </p>
            <Link
              href="/portfolio"
              className="focus-ring mt-8 inline-flex border border-border px-6 py-4 text-base font-medium text-cream transition hover:border-cream"
            >
              Ver portfólio →
            </Link>
          </section>
        ) : (
          <section className="grid gap-4 border-t border-border px-6 py-[8vh] md:grid-cols-2 md:px-12 lg:grid-cols-3">
            {visibleAlbums.map((album, index) => (
              <Link
                key={album.slug}
                href={`/coberturas/${album.slug}`}
                data-cursor
                data-cursor-text="Abrir cobertura"
                className="focus-ring group relative min-h-[58vh] overflow-hidden bg-charcoal-soft"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <Image
                  src={album.cover}
                  alt={`${album.title} — Magon Fotografia`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  style={{ objectPosition: "center 20%" }}
                  priority={index < 2}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="micro-label text-cream/60">{formatDate(album.createdAt)}</span>
                    <span className="micro-label text-cream/60">{album.count} fotos</span>
                  </div>
                  <h2 className="font-display text-[9vw] leading-[0.9] text-warm-white md:text-[3vw]">
                    {album.title}
                  </h2>
                  {album.note ? (
                    <p className="mt-2 line-clamp-2 text-sm text-cream/65">{album.note}</p>
                  ) : null}
                </div>
              </Link>
            ))}
            {/* Hidden albums shown as "em breve" */}
            {hiddenAlbums.map((album) => (
              <div
                key={album.slug}
                className="focus-ring group relative min-h-[58vh] overflow-hidden bg-charcoal-soft"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <Image
                  src={album.cover}
                  alt={`${album.title} — Magon Fotografia`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-20"
                  style={{ objectPosition: "center 20%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="micro-label mb-4 text-cream/50">EM BREVE</p>
                    <h3 className="font-display text-3xl text-warm-white md:text-2xl">{album.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        <section className="border-t border-border px-6 py-[12vh] md:px-12">
          <p className="micro-label mb-6 text-muted-foreground">[ Vamos criar juntos ]</p>
          <h2 className="max-w-4xl font-display text-[12vw] leading-[0.84] text-cream md:text-[6vw]">
            Quer sua festa coberta assim?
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
