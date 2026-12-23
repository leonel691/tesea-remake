import { notFound } from "next/navigation";
import MenuLandingPage from "../../../components/MenuLandingPage";
import { entreprisePages } from "../../../data/onglets";

export function generateStaticParams() {
  return entreprisePages.map((page) => ({
    slug: page.href.split("/").at(-1),
  }));
}

export default async function EntreprisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = entreprisePages.find((item) => item.href.endsWith(`/${slug}`));

  if (!page) notFound();

  return (
    <MenuLandingPage
      page={page}
      section="À propos"
      relatedPages={entreprisePages.filter((item) => item.id !== page.id).slice(0, 3)}
    />
  );
}
