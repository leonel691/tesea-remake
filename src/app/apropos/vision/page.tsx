import EntrepriseSubpageLayout from "../../../components/EntrepriseSubpageLayout";

const visionPillars = [
  {
    title: "Innovation responsable",
    description: "Mettre l’innovation au service des besoins réels des organisations.",
  },
  {
    title: "Partenaire des organisations",
    description: "Accompagner les entreprises modernes dans leur évolution.",
  },
  {
    title: "Croissance durable",
    description: "Privilégier des solutions pratiques qui soutiennent une progression durable.",
  },
];

export default function VisionPage() {
  return (
    <EntrepriseSubpageLayout
      title="Vision"
      description="Innovation responsable au service des organisations."
      ctaLabel="Découvrir notre philosophie"
      ctaHref="/apropos/quisommesnous#philosophie"
    >
      <section className="px-4 py-16 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--papo-orange)]">Notre ambition</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Devenir un partenaire mondial de premier plan pour les entreprises modernes.
            </h2>
            <p className="mt-4 text-sm leading-6 text-gray-400 sm:text-base">
              Notre vision associe innovation responsable, accompagnement des
              organisations et recherche d’une croissance durable.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {visionPillars.map(({ title, description }, index) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-[var(--papo-surface-raised)] p-6">
                <span className="text-sm font-bold text-[var(--papo-green)]">0{index + 1}</span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </EntrepriseSubpageLayout>
  );
}
