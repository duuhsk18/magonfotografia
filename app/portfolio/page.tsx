import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PortfolioCarousel, type CarouselPhoto } from "@/components/portfolio-carousel";
import { portfolioGroups } from "@/lib/portfolio-groups";
import { portfolioGalleries } from "@/lib/portfolio-data";
import { listPortfolioPhotos } from "@/lib/server/portfolio-store";

export const metadata: Metadata = {
  title: "Portfólio | Magon Fotografia",
  description:
    "Portfólio da Magon Fotografia — cobertura de eventos eletrônicos (rave e club), coberturas culturais, automotivo, retratos e fotografia autoral em São Carlos e região.",
};

// Revalidate often so photos added in the admin panel appear quickly.
export const revalidate = 10;

const MAX_PER_CAROUSEL = 40;

const bySlug = Object.fromEntries(portfolioGalleries.map((gallery) => [gallery.slug, gallery]));

function seedPhotos(slugs: string[], limit: number): CarouselPhoto[] {
  const out: CarouselPhoto[] = [];
  for (const slug of slugs) {
    const gallery = bySlug[slug];
    if (!gallery) continue;
    for (const photo of gallery.photos) {
      out.push({ src: photo.src, alt: photo.alt });
    }
  }
  return out.slice(0, limit);
}

export default async function PortfolioPage() {
  const blocks = await Promise.all(
    portfolioGroups.map(async (group) => {
      const seed = seedPhotos(group.seedSlugs, group.seedLimit);
      const stored = await listPortfolioPhotos(group.key);
      const added: CarouselPhoto[] = stored.map((p) => ({
        src: p.src,
        alt: p.alt,
        title: p.title,
        note: p.note,
      }));
      // Admin-added photos lead, curated seed follows.
      const photos = [...added, ...seed].slice(0, MAX_PER_CAROUSEL);
      return { group, photos };
    }),
  );

  return (
    <>
      <SmoothScroll />
      <main className="min-h-screen bg-charcoal text-cream">
        <div className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-12">
          <Link href="/" className="focus-ring micro-label text-cream mix-blend-difference">
            ← Início
          </Link>
          <Link href="/" className="focus-ring font-display text-xl text-cream mix-blend-difference">
            MAGON
          </Link>
          <span className="micro-label text-cream mix-blend-difference">Portfólio</span>
        </div>

        <section className="flex min-h-[86svh] flex-col justify-end px-6 pb-[10vh] pt-32 md:px-12">
          <p className="micro-label mb-8 text-muted-foreground">[ Melhores trabalhos ]</p>
          <h1 className="font-display text-[20vw] leading-[0.8] text-warm-white md:text-[13vw]">
            Portfólio
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="max-w-2xl font-serif text-2xl italic leading-snug text-cream/75 md:col-span-8 md:text-4xl">
              A pista é a minha praia. Rave, club e a energia da noite abrem o portfólio — e a
              mesma direção de luz e movimento atravessa cultura, automotivo, retrato e cidade.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-4 md:justify-end">
              <span className="micro-label text-cream/60">Eventos · Rave · Club</span>
              <span className="micro-label text-cream/60">Fotografia & Audiovisual</span>
              <span className="micro-label text-cream/60">São Carlos — SP</span>
            </div>
          </div>
        </section>

        {blocks.map(({ group, photos }) => (
          <PortfolioCarousel
            key={group.key}
            index={group.index}
            title={group.title}
            meta={group.meta}
            href={group.href}
            photos={photos}
            portrait={group.portrait}
            featured={group.featured}
            objectPosition={group.objectPosition}
          />
        ))}

        <section className="border-t border-border px-6 py-[14vh] md:px-12">
          <p className="micro-label mb-6 text-muted-foreground">[ Vamos criar juntos ]</p>
          <h2 className="max-w-4xl font-display text-[12vw] leading-[0.84] text-cream md:text-[6vw]">
            Tem um evento pra registrar?
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#contato"
              className="focus-ring border border-cream px-7 py-4 text-base font-medium text-warm-white transition hover:bg-cream hover:text-charcoal"
            >
              Falar com a Magon →
            </Link>
            <Link
              href="/#galerias"
              className="focus-ring border border-border px-7 py-4 text-base font-medium text-cream transition hover:border-cream"
            >
              Ver arquivo completo
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
