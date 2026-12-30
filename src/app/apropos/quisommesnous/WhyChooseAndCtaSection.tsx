
"use client";
import Link from "next/link";

const columns = [
  {
    title: "Un Partenaire de Confiance",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    items: [
      {
        subtitle: "Expertise Technologique de Pointe",
        description: "Nos architectes seniors cumulent une solide expérience dans la conception de solutions logicielles critiques.",
      },
      {
        subtitle: "Sécurité & Données Souveraines",
        description: "Vos données sont hébergées et protégées dans des infrastructures répondant aux normes internationales strictes.",
      },
      {
        subtitle: "Performance & Scalabilité",
        description: "Du prototype MVP à l'architecture haute disponibilité, nous calibrons chaque ressource avec précision.",
      },
    ],
  },
  {
    title: "Un Support Personnalisé",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
    items: [
      {
        subtitle: "Conseiller & Lead Dédié",
        description: "Un interlocuteur unique et expérimenté vous accompagne pour garantir une coordination fluide.",
      },
      {
        subtitle: "Assistance Proactive 24/7",
        description: "Nos équipes d'ingénierie surveillent vos services continuellement et interviennent en temps réel.",
      },
      {
        subtitle: "Base de Connaissances & Docs",
        description: "Accédez à des guides de déploiement et sessions de transfert de compétences pour vos équipes.",
      },
    ],
  },
  {
    title: "Transparence & Flexibilité",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
      </svg>
    ),
    items: [
      {
        subtitle: "Engagements Clairs",
        description: "Pas de coûts cachés. Tous les tarifs, périmètres fonctionnels et délais sont détaillés avant tout lancement.",
      },
      {
        subtitle: "Garantie Opérationnelle",
        description: "Garanties claires de satisfaction, de réversibilité des données et de continuité de service.",
      },
      {
        subtitle: "Agilité & Montée en Charge",
        description: "Ajustez la puissance de vos infrastructures en totale autonomie au gré de votre croissance.",
      },
    ],
  },
];

export const WhyChooseAndCtaSection = () => {
  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section aria-labelledby="why-choose-title" className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute top-1/3 left-1/2 h-80 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[var(--papo-green)]/30 bg-[var(--papo-green)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-green)] uppercase">
              POURQUOI NOUS FAIRE CONFIANCE
            </span>

            <h2 id="why-choose-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Pourquoi choisir l&apos;écosystème PAPO ?
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Le partenaire technologique de référence des créateurs, PME
              innovantes et grandes organisations en quête d&apos;impact durable.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {columns.map((column) => (
              <article key={column.title} className="flex flex-col rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 shadow-xl transition hover:border-[var(--papo-orange)]/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                  {column.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{column.title}</h3>

                <div className="mt-6 space-y-5 divide-y divide-white/10">
                  {column.items.map((item, idx) => (
                    <div key={item.subtitle} className={idx === 0 ? "" : "pt-5"}>
                      <h4 className="text-xs font-bold text-gray-100 sm:text-sm">{item.subtitle}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-gray-400">{item.description}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[var(--papo-orange)]/30 bg-linear-to-r from-[var(--papo-surface)] via-[var(--papo-palette-131a33)] to-[var(--papo-surface)] px-6 py-5 text-center shadow-lg">
            <p className="mx-auto max-w-3xl text-xs font-semibold leading-relaxed text-gray-200 sm:text-sm">
              <span className="text-[var(--papo-orange)]">En résumé :</span> PAPO associe
              puissance d&apos;ingénierie, vision stratégique et souveraineté
              logicielle pour transformer vos ambitions en réussites durables.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="final-cta-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] py-20 text-center sm:py-24">
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
            <span>PRÊT À ACCÉLÉRER ?</span>
          </div>

          <h2 id="final-cta-title" className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
            Donnez vie à vos projets numériques dès aujourd&apos;hui
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Consultez nos experts, échangez sur vos enjeux et planifiez votre
            parcours d&apos;incubation en toute sérénité.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button type="button" onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))} className="inline-flex items-center justify-center rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)] sm:text-sm">
              DÉMARRER UN PROJET
            </button>
            <Link href="/apropos/notreeffectif" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/4 px-7 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)] sm:text-sm">
              Découvrir l&apos;équipe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyChooseAndCtaSection;
