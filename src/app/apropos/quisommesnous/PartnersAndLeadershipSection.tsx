"use client";

import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    name: "AWS Cloud & Infrastructure",
    category: "Cloud & DevOps",
    description:
      "Hébergement souverain, clusters Kubernetes haute disponibilité et crédits d'accélération cloud pour nos projets incubés.",
    websiteUrl: "https://aws.amazon.com",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  {
    name: "GitHub Enterprise & Security",
    category: "Ingénierie Logicielle",
    description:
      "Environnements CI/CD automatisés, revues de code rigoureuses et sécurité applicative de pointe.",
    websiteUrl: "https://github.com",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    name: "HubTech Africa Network",
    category: "Réseau d'Incubation",
    description:
      "Synergie panafricaine pour le rayonnement, le co-financement et le passage à l'échelle des pépites technologiques.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
      </svg>
    ),
  },
  {
    name: "Alliance Bancaire & FinTech",
    category: "FinTech & Paiements",
    description:
      "Passerelles de paiement sécurisées, intégrations d'API financières et conformité réglementaire bancaire.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    name: "Écoles d'Ingénieurs & Pôles R&D",
    category: "Académique & Recherche",
    description:
      "Pépinière de talents tech d'élite, stages d'insertion professionnelle et co-développement de projets R&D.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    name: "OpenAI Developer Network",
    category: "Data & IA Générative",
    description:
      "Accès privilégié aux modèles LLM et vision pour concevoir les architectures IA intelligentes du Pôle 01.",
    websiteUrl: "https://openai.com",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 2a4 4 0 0 1 4 4v2h2a4 4 0 0 1 0 8h-2v2a4 4 0 0 1-8 0v-2H6a4 4 0 0 1 0-8h2V6a4 4 0 0 1 4-4Z" />
      </svg>
    ),
  },
];

export const PartnersAndLeadershipSection = () => {
  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section id="ecosystem" aria-labelledby="partners-section-title" className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute top-1/3 left-1/2 h-80 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>ÉCOSYSTÈME</span>
            </div>

            <h2 id="partners-section-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Nos Partenaires &amp; Réseau d&apos;Excellence
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Nous ne sommes pas de simples prestataires, mais un prolongement
              de vos équipes techniques pour garantir un succès à long terme.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {partners.map((partner) => (
              <article key={partner.name} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-xl transition hover:border-[var(--papo-orange)]/40 hover:bg-white/4">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                      {partner.icon}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/3 px-3 py-1 text-[11px] font-medium text-gray-300">
                      {partner.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-white sm:text-lg">{partner.name}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-gray-400 sm:text-sm">{partner.description}</p>
                </div>

                {partner.websiteUrl && (
                  <div className="mt-5 pt-2">
                    <Link href={partner.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--papo-orange)] transition hover:text-[var(--papo-orange-hover)]">
                      <span>Visiter le site</span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-linear-to-r from-[var(--papo-surface)] via-[var(--papo-palette-131a33)] to-[var(--papo-surface)] p-7 shadow-2xl sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
                <span>ALLIANCE &amp; CROISSANCE</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Vous avez un projet d&apos;envergure ?
              </h3>
              <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">
                Rejoignez notre réseau d&apos;entreprises partenaires,
                bénéficiez de notre vivier de talents certifiés et accélérez vos
                projets technologiques.
              </p>
            </div>
            <button type="button" onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">
              <span>DEVENONS PARTENAIRES</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="leadership-section-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span>LEADERSHIP &amp; VISION</span>
            </div>
            <h2 id="leadership-section-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              L&apos;équipe fondatrice et directrice
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Une équipe guidée par la conviction que la technologie doit être
              un moteur d&apos;autonomie et d&apos;excellence collective.
            </p>
          </div>

          <article className="mt-14 rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 shadow-2xl sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col items-center text-center lg:col-span-4">
                <div className="relative">
                  <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-[var(--papo-orange)] bg-white/4 p-1 shadow-lg sm:h-36 sm:w-36">
                    <Image
                      src="/images/notreeffectifs/aboubakar-nkouandou.webp"
                      alt="NKouandou Aboubakar - CEO & Fondateur de PAPO"
                      width={288}
                      height={288}
                      sizes="144px"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                  <span aria-hidden="true" className="absolute right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--papo-background)] bg-[var(--papo-orange)] text-[var(--papo-background)] shadow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">NKouandou Aboubakar</h3>
                <span className="mt-2 inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                  CEO &amp; FONDATEUR
                </span>
                <p className="mt-2.5 text-xs text-gray-400">
                  Direction Générale &amp; Stratégie d&apos;Innovation
                </p>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-[var(--papo-orange)]/40">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-sm leading-relaxed text-gray-200 sm:text-base">
                  Ingénieur de formation et entrepreneur engagé, Kouandou
                  Aboubakar conçoit des solutions numériques robustes, éthiques
                  et scalables. Avant de fonder PAPO, il a orchestré de
                  multiples architectures visant l&apos;autonomie technologique et
                  la souveraineté des données.
                </p>
                <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
                  Sous sa direction, PAPO s&apos;affirme comme un pôle de
                  référence alliant ingénierie logicielle d&apos;élite,
                  formation tech et accompagnement opérationnel des startups.
                </p>
                <blockquote className="mt-4 rounded-r-2xl border-l-4 border-[var(--papo-orange)] bg-white/3 py-3.5 pr-4 pl-5 text-xs font-semibold leading-relaxed text-white italic sm:text-sm">
                  « Nous ne nous contentons pas de coder. Nous concevons des
                  écosystèmes complets qui génèrent une valeur durable et
                  redonnent aux entreprises le contrôle de leur souveraineté
                  numérique. »
                </blockquote>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default PartnersAndLeadershipSection;
