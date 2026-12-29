import EntrepriseSubpageLayout from "../../../components/EntrepriseSubpageLayout";
import TalentsSection from "./TalentsSection";

export default function LesIncubesPage() {
  return (
    <EntrepriseSubpageLayout
      title="Les incubés"
      description="Découvrez les talents et compétences formés."
      ctaLabel="Découvrir nos formations"
      ctaHref="/contact"
    >
      <TalentsSection />
    </EntrepriseSubpageLayout>
  );
}
