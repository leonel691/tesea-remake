const marqueeItems = [
  "DATA ANALYTICS & AI",
  "MARKET RESEARCH & INSIGHTS",
  "LEADERSHIP TRAINING PROGRAM",
  "INVESTMENT PLANNING",
  "BRAND DEVELOPMENT STRATEGY",
  "CLOUD INFRASTRUCTURE & DEVOPS",
  "HIGH-PERFORMANCE ENGINEERING",
  "DIGITAL TRANSFORMATION SUPPORT",
];

export const ImpactStatsSection = () => {
  return (
    <section
      aria-labelledby="impact-stats-title"
      className="w-full overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] pt-16 text-white sm:pt-20"
    >
      <h2 id="impact-stats-title" className="sr-only">
        Chiffres clés et impact de PAPO
      </h2>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-xl">
            <div>
              <div className="flex h-44 flex-col justify-center rounded-2xl border border-white/10 bg-white/3 px-5">
                <div className="flex h-9 w-full overflow-hidden rounded-full bg-white/10 text-xs font-bold">
                  <div className="flex w-[87%] items-center justify-center bg-[var(--papo-palette-1e293b)] text-white">
                    87%
                  </div>
                  <div className="flex w-[13%] items-center justify-center bg-[var(--papo-orange)] text-[var(--papo-background)]">
                    13%
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] font-bold tracking-wider uppercase">
                  <span className="text-gray-200">SATISFACTION 87%</span>
                  <span className="text-[var(--papo-orange)]">ATTENTE 13%</span>
                </div>
              </div>

              <h3 className="mt-6 text-base font-bold leading-snug text-white">
                Plus de 8 entreprises sur 10 considèrent l&apos;incubation
                PAPO déterminante pour leur accélération.
              </h3>

              <p className="mt-3 text-xs leading-relaxed text-gray-300">
                Un accompagnement agile de bout en bout qui accélère la mise en
                production en garantissant une qualité industrielle.
              </p>
            </div>

            <p className="mt-5 border-t border-white/10 pt-3 text-[11px] text-gray-500">
              Source : Baromètre Innovation &amp; Transformation PAPO (2025)
            </p>
          </article>

          <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-xl">
            <div>
              <div className="relative flex h-44 items-center justify-center rounded-2xl border border-white/10 bg-white/3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="h-32 w-32 -rotate-90"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="var(--papo-palette-1e293b)"
                    strokeWidth="16"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="var(--papo-orange)"
                    strokeWidth="16"
                    strokeDasharray="33.2 276.5"
                    strokeLinecap="butt"
                  />
                </svg>

                <span className="absolute top-3.5 rounded-md bg-[var(--papo-orange)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--papo-background)] shadow">
                  12%
                </span>

                <span className="absolute text-2xl font-extrabold tracking-tight text-white">
                  88%
                </span>
              </div>

              <h3 className="mt-6 text-base font-bold leading-snug text-white">
                88% de réduction mesurée de la dette technique et des coûts
                opérationnels.
              </h3>

              <p className="mt-3 text-xs leading-relaxed text-gray-300">
                Audit d&apos;architecture, refactorisation modulaire, CI/CD
                automatisée et surveillance proactive 24/7.
              </p>
            </div>

            <p className="mt-5 border-t border-white/10 pt-3 text-[11px] text-gray-500">
              Source : Étude d&apos;impact Logiciel PAPO 2025
            </p>
          </article>

          <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-xl">
            <div>
              <div className="flex h-44 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 72"
                  className="h-16 w-28"
                >
                  <path
                    d="M 16 62 A 44 44 0 0 1 104 62"
                    fill="none"
                    stroke="var(--papo-palette-1e293b)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 60 18 A 44 44 0 0 1 104 62"
                    fill="none"
                    stroke="var(--papo-orange)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="-mt-1 text-2xl font-extrabold tracking-tight text-white">
                  3,490+
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-gray-400">
                  Heures de R&amp;D dispensées
                </p>
              </div>

              <h3 className="mt-6 text-base font-bold leading-snug text-white">
                Un tiers des projets déploient leurs microservices en production
                en moins de 8 semaines.
              </h3>

              <p className="mt-3 text-xs leading-relaxed text-gray-300">
                Une mise en œuvre rapide grâce à des modules pré-validés et un
                encadrement tech d&apos;élite.
              </p>
            </div>

            <p className="mt-5 border-t border-white/10 pt-3 text-[11px] text-gray-500">
              Source : Référentiel Environnements Cloud PAPO 2025
            </p>
          </article>
        </div>
      </div>

      <div className="relative flex w-full overflow-hidden border-y border-white/10 bg-[var(--papo-background)] py-4">
        <div className="flex shrink-0 animate-[marquee_30s_linear_infinite] motion-reduce:animate-none items-center gap-8 pr-8">
          {marqueeItems.map((item) => (
            <div key={item} className="flex items-center gap-8">
              <span className="text-xs font-extrabold tracking-[0.18em] whitespace-nowrap text-white uppercase sm:text-sm">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="text-base font-bold text-[var(--papo-orange)]"
              >
                *
              </span>
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="flex shrink-0 animate-[marquee_30s_linear_infinite] motion-reduce:animate-none items-center gap-8 pr-8"
        >
          {marqueeItems.map((item) => (
            <div key={`${item}-clone`} className="flex items-center gap-8">
              <span className="text-xs font-extrabold tracking-[0.18em] whitespace-nowrap text-white uppercase sm:text-sm">
                {item}
              </span>
              <span className="text-base font-bold text-[var(--papo-orange)]">*</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStatsSection;
