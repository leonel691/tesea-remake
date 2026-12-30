import Footer from "../../../components/Footer";
import Navbar from "../../../components/Navbar";
import ConsultantsSection from "./ConsultantsSection";
import JoinTeamSection from "./JoinTeamSection";
import TeamHero from "./TeamHero";

export default function NotreEffectifPage() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <TeamHero />
        <ConsultantsSection />
        <JoinTeamSection />
      </main>
      <Footer />
    </div>
  );
}
