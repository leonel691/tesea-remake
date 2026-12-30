import EntrepriseSubpageLayout from "../../../components/EntrepriseSubpageLayout";

const partnershipPrinciples = [
  {
    title: "Collaboration durable",
    description: "Construire des relations de travail qui s’inscrivent dans la durée.",
  },
  {
    title: "Objectifs partagés",
    description: "Faire converger les expertises autour des besoins des organisations.",
  },
  {
    title: "Impact concret",
    description: "Avancer ensemble de la réflexion à la mise en œuvre.",
  },
];

export default function PartenariatsPage() {
  return (
    <EntrepriseSubpageLayout
      title="Partenariats"
      description="Collaboration durable avec nos partenaires."
      ctaLabel="Devenir partenaire"
      ctaHref="/apropos/quisommesnous#ecosystem"
    >
      <section className="px-4 py-16 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--papo-orange)]">Collaborer avec PAPO</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Des collaborations construites dans la durée.
            </h2>
            <p className="mt-4 text-sm leading-6 text-gray-400 sm:text-base">
              PAPO travaille avec ses partenaires pour accompagner les
              organisations et les talents selon leurs besoins, de la réflexion
              à la mise en œuvre.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {partnershipPrinciples.map(({ title, description }) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-[var(--papo-surface-raised)] p-6">
                <span aria-hidden="true" className="mb-5 block h-1 w-10 rounded-full bg-[var(--papo-green)]" />
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </EntrepriseSubpageLayout>
  );
}
