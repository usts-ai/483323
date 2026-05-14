import { SiteHeader } from "../components/SiteHeader";
import { HeroSection } from "../components/HeroSection";
import { KpiStrip } from "../components/KpiStrip";
import { DashboardPreview } from "../components/DashboardPreview";
import { ImmersionSection } from "../components/ImmersionSection";
import { ApiShowcase } from "../components/ApiShowcase";
import { ContactBand } from "../components/ContactBand";
import { SiteFooter } from "../components/SiteFooter";

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#0f1412] text-white antialiased">
      <SiteHeader />
      <main>
        <HeroSection />
        <KpiStrip />
        <DashboardPreview />
        <ImmersionSection />
        <ApiShowcase />
        <ContactBand />
      </main>
      <SiteFooter />
    </div>
  );
}
