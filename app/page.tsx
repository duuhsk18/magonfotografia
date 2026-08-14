import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteNav } from "@/components/site-nav";
import { Preloader } from "@/components/preloader";
import { EventBanner } from "@/components/event-banner";
import { Hero } from "@/components/hero";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { Manifesto } from "@/components/manifesto";
import { FeaturedWorks } from "@/components/featured-works";
import { VisualRange } from "@/components/visual-range";
import { Marquee } from "@/components/marquee";
import { Services } from "@/components/services";
import { GalleryAccess } from "@/components/gallery-access";
import { DirectedBy } from "@/components/directed-by";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <ScrollProgress />
      <SiteNav />
      <main className="w-full bg-charcoal">
        <Hero />
        <EventBanner />
        <PortfolioShowcase />
        <Manifesto />
        <FeaturedWorks />
        <VisualRange />
        <Marquee />
        <Services />
        <GalleryAccess />
        <DirectedBy />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
