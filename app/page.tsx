import { bakeryConfig } from "@/data/bakery";
import { buildBakeryJsonLd } from "@/lib/seo";
import { AboutRitual } from "@/sections/about-ritual";
import { AnnouncementBanner } from "@/sections/announcement-banner";
import { CateringShowcase } from "@/sections/catering-showcase";
import { DailyCounter } from "@/sections/daily-counter";
import { FaqSection } from "@/sections/faq-section";
import { Footer } from "@/sections/footer";
import { HeroSection } from "@/sections/hero-section";
import { MobileActionRibbon } from "@/sections/mobile-action-ribbon";
import { SiteHeader } from "@/sections/site-header";
import { StatusModule } from "@/sections/status-module";
import { Testimonials } from "@/sections/testimonials";

export default function Home() {
  const jsonLd = buildBakeryJsonLd(bakeryConfig);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnnouncementBanner config={bakeryConfig} />
      <SiteHeader config={bakeryConfig} />
      <main>
        <HeroSection config={bakeryConfig} />
        <StatusModule config={bakeryConfig} />
        <DailyCounter config={bakeryConfig} />
        <CateringShowcase config={bakeryConfig} />
        <AboutRitual config={bakeryConfig} />
        <Testimonials config={bakeryConfig} />
        <FaqSection config={bakeryConfig} />
      </main>
      <Footer config={bakeryConfig} />
      <MobileActionRibbon config={bakeryConfig} />
    </>
  );
}
