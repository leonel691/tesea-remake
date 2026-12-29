import EntrepriseSubpageLayout from "../../../components/EntrepriseSubpageLayout";
import TalentsSection from "./TalentsSection";

export default function LesIncubesPage() {
  return (
    <EntrepriseSubpageLayout
      title="Les incubés"
      description="Découvrez les talents et compétences formés."
      heroImage="/images/herosections/incubé.jpg"
      heroImageAlt="Incubés et talents PAPO"
      ctaLabel="Découvrir nos formations"
      ctaHref="/contact"
    >
      <TalentsSection />
    </EntrepriseSubpageLayout>
  );
}
