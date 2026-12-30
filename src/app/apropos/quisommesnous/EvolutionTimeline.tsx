const milestones = [
  {
    year: "2019",
    title: "La genèse",
    description:
      "Rencontre des fondateurs autour d'une conviction : l'innovation africaine mérite un cadre d'accompagnement solide et durable.",
    side: "right",
  },
  {
    year: "2020",
    title: "Les premiers pas",
    description:
      "Premiers projets pilotes et premières expérimentations terrain au service des entrepreneurs et porteurs de projets locaux.",
    side: "left",
  },
  {
    year: "2021",
    title: "Structuration",
    description:
      "Définition des quatre pôles stratégiques : innovation, placement de talents, incubation de projets et développement digital.",
    side: "right",
  },
  {
    year: "2022",
    title: "Lancement Officiel",
    description:
      "Fondation de l'agence à Yaoundé. Premier pôle dédié à l'accompagnement des startups locales.",
    side: "left",
  },
  {
    year: "2023",
    title: "Pôle Talents",
    description:
      "Déploiement du service de placement IT. Connexion des experts locaux aux besoins stratégiques mondiaux.",
    side: "right",
  },
  {
    year: "2024",
    title: "Impact Digital",
    description:
      "Cap des 100 projets livrés. Teasea devient une référence pour l'ingénierie logicielle 360°.",
    side: "left",
  },
  {
    year: "2025",
    title: "DocMaster & Apps",
    description:
      "Lancement de DocMaster pour la recherche de documents perdus. Focus sur l'UX minimaliste.",
    side: "right",
  },
  {
    year: "2026",
    title: "Vision takymed",
    description:
      "Lancement de Takymed pour la transformation SaaS et le déploiement sur Vercel.",
    side: "left",
  },
];

export const EvolutionTimeline = () => {
  return (
    <section
      aria-labelledby="evolution-title"
      className="relative w-full overflow-hidden bg-[var(--papo-background)] py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-xl -translate-x-1/2 rounded-full bg-[var(--papo-green)]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-green)]/30 bg-[var(--papo-green)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-green)] uppercase">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M12 20v-6M6 20V10M18 20V4" />
            </svg>
            <span>NOTRE PARCOURS</span>
          </div>

          <h2
            id="evolution-title"
            className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            L&apos;évolution de{" "}
            <span className="text-[var(--papo-green)]">PAPO</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            De l&apos;idée fondatrice en 2019 jusqu&apos;aux déploiements cloud
            à grande échelle en 2026, retour sur les jalons clés de
            l&apos;écosystème PAPO.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-px bg-linear-to-b from-transparent via-white/20 to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-8 lg:space-y-10">
            {milestones.map((item) => {
              const isLeft = item.side === "left";

              return (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 items-center pl-14 lg:grid-cols-12 lg:pl-0"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 left-5 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--papo-green)]/40 bg-[var(--papo-surface)] text-[10px] font-bold text-[var(--papo-green)] shadow-lg lg:left-1/2"
                  >
                    &lt; &gt;
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      isLeft
                        ? "lg:col-start-1 lg:pr-10"
                        : "lg:col-start-8 lg:pl-10"
                    }`}
                  >
                    <article className="rounded-3xl border border-white/10 bg-white/3 p-6 shadow-xl transition hover:border-[var(--papo-green)]/40 hover:bg-white/5">
                      <span className="inline-block rounded-full bg-[var(--papo-green)] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[var(--papo-background)]">
                        {item.year}
                      </span>

                      <h3 className="mt-3.5 text-lg font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm">
                        {item.description}
                      </p>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvolutionTimeline;
