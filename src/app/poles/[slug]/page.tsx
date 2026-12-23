import { notFound } from "next/navigation";
import MenuLandingPage from "../../../components/MenuLandingPage";
import { polesPages } from "../../../data/onglets";

export function generateStaticParams() {
  return polesPages.map((page) => ({
    slug: page.href.split("/").at(-1),
  }));
}

export default async function PolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = polesPages.find((item) => item.href.endsWith(`/${slug}`));

  if (!page) notFound();

  return (
    <MenuLandingPage
      page={page}
      section="Pôles d’expertise"
      relatedPages={polesPages.filter((item) => item.id !== page.id)}
    />
  );
}
