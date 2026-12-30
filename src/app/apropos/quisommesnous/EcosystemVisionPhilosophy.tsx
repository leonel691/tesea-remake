"use client";

import Link from "next/link";

const features = [
  {
    title: "Gestion & Déploiement Simplifié",
    description:
      "Concentrez-vous sur vos talents. Nos infrastructures automatisées gèrent la complexité technique, les conteneurs et les pipelines CI/CD.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 13v8" />
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="m8 17 4-4 4 4" />
      </svg>
    ),
  },
  {
    title: "Synergie des 4 Pôles d'Expertise",
    description:
      "Une force de frappe complète : conseil stratégique, développement sur mesure, hébergement souverain, formation et incubation.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    title: "Écosystème & Réseau Partenaire",
    description:
      "Nos incubés et partenaires collaborent au sein d'un réseau dynamique, favorisant les opportunités d'affaires croisées.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8" />
      </svg>
    ),
  },
  {
    title: "Garantie de Délai & Qualité SLA",
    description:
      "Livrables encadrés par des revues de code rigoureuses, une disponibilité garantie de 99.9% et des jalons sans retards.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export const EcosystemVisionPhilosophy = () => {
  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section
        aria-labelledby="ecosystem-features-title"
        className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute top-24 left-1/4 h-80 w-80 rounded-full bg-[var(--papo-orange)]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>PILIERS TECHNOLOGIQUES</span>
            </div>

            <h2 id="ecosystem-features-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-tight">
              Les fonctionnalités essentielles d&apos;un écosystème d&apos;élite
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Toutes les briques indispensables d&apos;une plateforme d&apos;incubation
              et d&apos;ingénierie moderne, pensée pour sécuriser et accélérer vos projets.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article key={feature.title} className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/3 p-6 text-center shadow-xl transition hover:border-[var(--papo-orange)]/40 hover:bg-white/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-base font-bold leading-snug text-white">{feature.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-gray-400">{feature.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 items-center gap-12 rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                </svg>
                <span>VISION &amp; ÉVOLUTION</span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Et ce n&apos;est que le début de l&apos;aventure !
              </h3>
              <p className="text-sm font-semibold leading-relaxed text-gray-200 sm:text-base">
                La plateforme PAPO s&apos;étoffe continuellement au rythme des besoins de ses partenaires.
              </p>
              <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
                De nouvelles briques cloud natives, des pipelines d&apos;IA générative et des programmes d&apos;incubation immersifs enrichissent régulièrement notre offre.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="button" onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))} className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-6 py-3 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">
                  <span>DÉMARRER UN PROJET</span><span aria-hidden="true">→</span>
                </button>
                <Link href="#why-choose-title" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 transition hover:text-[var(--papo-orange)] sm:text-sm">
                  <span>Découvrez nos garanties</span><span aria-hidden="true">↓</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[var(--papo-background)] p-4">
                <svg aria-hidden="true" viewBox="0 0 460 230" fill="none" className="h-auto w-full">
                  <rect x="40" y="20" width="90" height="55" rx="8" fill="var(--papo-palette-131b33)" stroke="var(--papo-white)" strokeOpacity="0.12" />
                  <rect x="52" y="34" width="40" height="6" rx="3" fill="var(--papo-orange)" />
                  <rect x="52" y="46" width="62" height="5" rx="2.5" fill="var(--papo-palette-475569)" />
                  <rect x="52" y="56" width="50" height="5" rx="2.5" fill="var(--papo-palette-475569)" />
                  <rect x="330" y="20" width="90" height="55" rx="8" fill="var(--papo-palette-131b33)" stroke="var(--papo-white)" strokeOpacity="0.12" />
                  <circle cx="350" cy="47" r="12" fill="var(--papo-orange)" fillOpacity="0.25" />
                  <path d="M346 47l3 3 6-6" stroke="var(--papo-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="370" y="39" width="38" height="6" rx="3" fill="var(--papo-palette-94a3b8)" />
                  <rect x="370" y="51" width="28" height="5" rx="2.5" fill="var(--papo-palette-475569)" />
                  <circle cx="110" cy="105" r="14" fill="var(--papo-palette-fdba74)" />
                  <path d="M96 102c2-12 24-12 28 0-6-4-22-4-28 0z" fill="var(--papo-palette-1e293b)" />
                  <path d="M84 195c0-32 12-56 26-56s26 24 26 56H84z" fill="var(--papo-palette-38bdf8)" />
                  <circle cx="195" cy="92" r="15" fill="var(--papo-palette-d97706)" />
                  <circle cx="195" cy="80" r="8" fill="var(--papo-palette-0f172a)" />
                  <path d="M166 195c0-38 13-68 29-68s29 30 29 68h-58z" fill="var(--papo-palette-10b981)" />
                  <circle cx="275" cy="96" r="14" fill="var(--papo-palette-fdba74)" />
                  <path d="M261 93c3-11 25-11 28 0" stroke="var(--papo-palette-7c2d12)" strokeWidth="5" strokeLinecap="round" />
                  <path d="M248 195c0-34 12-62 27-62s27 28 27 62h-54z" fill="var(--papo-orange)" />
                  <circle cx="355" cy="90" r="15" fill="var(--papo-palette-92400e)" />
                  <path d="M340 87c2-12 28-12 30 0z" fill="var(--papo-palette-0f172a)" />
                  <path d="M326 195c0-38 13-68 29-68s29 30 29 68h-58z" fill="var(--papo-palette-3b82f6)" />
                  <line x1="30" y1="195" x2="430" y2="195" stroke="var(--papo-white)" strokeOpacity="0.15" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="philosophie" aria-labelledby="philosophy-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-green)]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-green)]/30 bg-[var(--papo-green)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-green)] uppercase">
              <span>NOTRE PHILOSOPHIE</span>
            </div>
            <h2 id="philosophy-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Une pensée,{" "}
              <span className="text-[var(--papo-green)]">deux engagements.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              La technologie n&apos;a de valeur que si elle sert une vision claire : autonomie, impact et transmission.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {[
              {
                title: "Notre Conviction",
                icon: "conviction",
                lead: "La souveraineté numérique n'est pas un luxe : c'est une nécessité stratégique pour toute organisation qui veut durer.",
                description: "Nous défendons une informatique claire, modulaire et éco-conçue, où chaque ligne de code, chaque choix d'architecture, chaque déploiement répond à un objectif mesurable : rendre aux créateurs la pleine maîtrise de leurs outils.",
                points: ["Indépendance technologique et réversibilité garantie", "Clarté d'architecture, performance mesurable", "Logiciel sobre, durable, conçu pour évoluer"],
              },
              {
                title: "Notre Manifeste",
                icon: "manifest",
                lead: "Nous croyons qu'un écosystème d'incubation doit être un lieu d'élévation, pas de dépendance.",
                description: "PAPO forme, outille et accompagne les équipes qui construisent les produits de demain — sans verrou, sans boîte noire, sans dette cachée. Notre rôle : transmettre les bons réflexes et laisser chaque équipe autonome.",
                points: ["Accompagner sans remplacer, former sans asservir", "Construire avec, pas pour : la co-création est notre méthode", "Documenter, transmettre, rendre l'autonomie à l'équipe"],
              },
            ].map((card) => (
              <article key={card.title} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 shadow-xl transition hover:border-[var(--papo-green)]/40 sm:p-9">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--papo-green)]/15 text-[var(--papo-green)]">
                      {card.icon === "conviction" ? (
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                          <circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                        </svg>
                      ) : (
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4" />
                        </svg>
                      )}
                    </span>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">{card.title}</h3>
                  </div>
                  <p className="mt-6 text-sm font-semibold leading-relaxed text-gray-100 sm:text-base">{card.lead}</p>
                  <p className="mt-4 text-xs leading-relaxed text-gray-400 sm:text-sm">{card.description}</p>
                </div>
                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-xs font-medium text-gray-200 sm:text-sm">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0 text-[var(--papo-green)]">
                        <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EcosystemVisionPhilosophy;
