import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import EvolutionTimeline from "./EvolutionTimeline";
import EcosystemVisionPhilosophy from "./EcosystemVisionPhilosophy";
import ImpactStatsSection from "./ImpactStatsSection";
import MissionVisionValuesSection from "./MissionVisionValuesSection";
import PartnersAndLeadershipSection from "./PartnersAndLeadershipSection";
import TeSeaHero from "./TeSeaHero";
import WhyChooseAndCtaSection from "./WhyChooseAndCtaSection";

export default function QuiSommesNousPage() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <TeSeaHero />
        <ImpactStatsSection />
        <EvolutionTimeline />
        <EcosystemVisionPhilosophy />
        <MissionVisionValuesSection />
        <PartnersAndLeadershipSection />
        <WhyChooseAndCtaSection />
      </main>
      <Footer />
    </div>
  );
}
