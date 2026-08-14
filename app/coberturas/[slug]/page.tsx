import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { getAlbum } from "@/lib/server/portfolio-store";
import { getPortfolioGroup } from "@/lib/portfolio-groups";

export const revalidate = 10;

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return "";
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const album = await getAlbum(slug);
  if (!album) return { title: "Cobertura | Magon Fotografia" };
  return {
    title: `${album.title} | Magon Fotografia`,
    description: album.note ?? `Cobertura ${album.title} pela Magon Fotografia.`,
  };
}

// Slugs marked as "em breve" — not public yet
const HIDDEN_ALBUM_SLUGS = new Set(['connectiohm-2026'])

export default async function CoberturaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const album = await getAlbum(slug);
  if (!album) notFound();

  // Show "em breve" placeholder instead of the full gallery
  if (HIDDEN_ALBUM_SLUGS.has(slug)) {
    return (
      <>
        <SmoothScroll />
        <SiteNav />
        <main className="min-h-screen bg-charcoal text-cream">
          <section className="flex min-h-[80svh] flex-col items-center justify-center px-6 text-center">
            <p className="micro-label mb-6 text-cream/50">EM BREVE</p>
            <h1 className="font-display text-[12vw] leading-[0.82] text-warm-white md:text-[7vw]">
              {album.title}
            </h1>
            <p className="mt-8 max-w-lg font-serif text-xl italic text-cream/60 md:text-2xl">
              A cobertura completa está sendo preparada. Volte em breve.
            </p>
            <Link
              href="/coberturas"
              className="focus-ring mt-12 inline-flex border border-border px-6 py-4 text-base font-medium text-cream transition hover:border-cream"
            >
              ← Ver outras coberturas
            </Link>
          </section>
          <Footer />
        </main>
      </>
    );
  }

  const category = getPortfolioGroup(album.group)?.title;

  return (
    <>
      <SmoothScroll />
      <SiteNav />
      <main className="min-h-screen bg-charcoal text-cream">
        <section className="flex min-h-[70svh] flex-col justify-end px-6 pb-[8vh] pt-32 md:px-12">
          <Link href="/coberturas" className="focus-ring micro-label mb-8 text-muted-foreground hover:text-cream">
            ← Coberturas
          </Link>
          <h1 className="font-display text-[15vw] leading-[0.82] text-warm-white md:text-[9vw]">
            {album.title}
          </h1>
          {album.note ? (
            <p className="mt-6 max-w-3xl font-serif text-2xl italic leading-snug text-cream/75 md:text-4xl">
              {album.note}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            {category ? <span className="micro-label text-cream/60">{category}</span> : null}
            <span className="micro-label text-cream/60">{album.count} fotos</span>
            <span className="micro-label text-cream/60">{formatDate(album.createdAt)}</span>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 border-t border-border px-6 py-[8vh] md:grid-cols-3 md:px-12">
          {album.photos.map((photo, i) => (
            <div
              key={photo.id}
              className={`relative overflow-hidden bg-charcoal-soft ${
                i % 5 === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[3/4]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i % 5 === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                className="object-cover transition duration-700 hover:scale-105"
                style={{ objectPosition: photo.focalPoint ?? "center 25%" }}
                priority={i === 0}
              />
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-6 border-t border-border px-6 py-[12vh] md:flex-row md:items-end md:justify-between md:px-12">
          <div>
            <p className="micro-label mb-6 text-muted-foreground">[ Vamos criar juntos ]</p>
            <h2 className="max-w-3xl font-display text-[11vw] leading-[0.84] text-cream md:text-[5vw]">
              Bora cobrir a sua?
            </h2>
            <Link
              href="/#contato"
              className="focus-ring mt-8 inline-flex border border-cream px-7 py-4 text-base font-medium text-warm-white transition hover:bg-cream hover:text-charcoal"
            >
              Falar com a Magon →
            </Link>
          </div>
          <Link
            href="/coberturas"
            className="focus-ring micro-label border border-border px-6 py-4 text-cream transition hover:border-cream"
          >
            ← Todas as coberturas
          </Link>
        </section>

        <Footer />
      </main>
    </>
  );
}
