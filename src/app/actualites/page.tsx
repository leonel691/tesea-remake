import { notFound } from "next/navigation";
import MenuLandingPage from "../../components/MenuLandingPage";
import { entreprisePages } from "../../data/onglets";

export default function ActualitesPage() {
  const actualitesPage = entreprisePages.find(
    (page) => page.id === "actualites-blog",
  );
  if (!actualitesPage) notFound();

  return (
    <MenuLandingPage
      page={actualitesPage}
      section="Actualités"
      relatedPages={entreprisePages.filter((page) => page.id !== actualitesPage.id).slice(0, 3)}
    />
  );
}
