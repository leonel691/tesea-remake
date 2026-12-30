"use client";

import Image from "next/image";
import Link from "next/link";
import HeroBackgroundImage from "../../../components/HeroBackgroundImage";

const teseaPillars = [
  {
    badge: "TECHNOLOGIE & DATA (T)",
    title: "L'Innovation Technologique & Souveraine",
    description:
      "Développer des infrastructures numériques robustes et adaptées : Cloud souverain, IA appliquée, traitement de données locales et solutions conçues pour le terrain (Mobile Money, mode offline-first, faible bande passante).",
    points: [
      "Infrastructures résilientes & souveraineté des données",
      "IA appliquée & modèles décisionnels prédictifs",
      "Digitalisation des filières stratégiques (Agri, FinTech, Santé)",
    ],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M15 2v2M9 2v2M20 15h2M20 9h2M15 20v2M9 20v2M2 15h2M2 9h2" />
      </svg>
    ),
  },
  {
    badge: "ENTREPRENEURIAT & MODÈLES (E)",
    title: "L'Innovation Entrepreneuriale & Rentabilité",
    description:
      "Transformer une ambition en une entreprise viable et scalable. Nous accompagnons les fondateurs sur la modélisation économique, le prototypage agile, le go-to-market et la création d'emplois qualifiés et pérennes.",
    points: [
      "Accélération agile et passage de l'idée au MVP en 8 à 12 semaines",
      "Modèles d'affaires scalables adaptés au pouvoir d'achat local",
      "Création de valeur locale et rétention des talents sur le continent",
    ],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
  },
  {
    badge: "SYNERGIE ÉCONOMIQUE (SE)",
    title: "L'Innovation par la Synergie & les Réseaux",
    description:
      "Fédérer les forces vives du continent et de la diaspora : connecter les startups aux entreprises établies, aux investisseurs, aux institutions et aux mentors pour briser les silos et bâtir des chaînes de valeur interconnectées.",
    points: [
      "Ponts stratégiques entre startups, PME et grands groupes",
      "Mobilisation de la diaspora et transfert d'expertise de pointe",
      "Co-financement, mutualisation de ressources et partenariats B2B",
    ],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
      </svg>
    ),
  },
  {
    badge: "IMPACT PANAFRICAIN (A)",
    title: "L'Innovation d'Impact & la Transformation Durable",
    description:
      "Résoudre les défis majeurs de nos sociétés par l'action collective : inclusion financière, modernisation agricole, sécurisation logistique et démocratisation du savoir pour une croissance inclusive.",
    points: [
      "Inclusion financière et bancarisation par les technologies mobiles",
      "Traçabilité agroalimentaire et soutien à la souveraineté alimentaire",
      "Bâtir des champions technologiques et économiques africains",
    ],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
      </svg>
    ),
  },
];

const manifestoItems = [
  {
    number: "01.",
    title: "Utilité Réelle & Terrain",
    description:
      "Chaque projet doit résoudre un problème économique concret et mesurable, sans artifice.",
  },
  {
    number: "02.",
    title: "Synergie Panafricaine",
    description:
      "Collaborer au-delà des frontières pour créer des chaînes de valeur régionales solides et intégrées.",
  },
  {
    number: "03.",
    title: "Rigueur d'Exécution",
    description:
      "Allier la vision stratégique à une exécution technique, juridique et financière irréprochable.",
  },
  {
    number: "04.",
    title: "Impact Intergénérationnel",
    description:
      "Bâtir des actifs économiques et numériques durables qui profitent aux générations futures.",
  },
];

const processSteps = [
  {
    number: "01.",
    title: "Connect your business",
    description:
      "Share goals and align needs for effective team member collaboration.",
    bullets: ["Initial consultation", "Requirement gathering"],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    number: "02.",
    title: "Plan strategic solutions",
    description:
      "Create tailored strategies to achieve sustainable business growth.",
    bullets: ["Current market analysis", "Custom business planning"],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    number: "03.",
    title: "Execute and optimize",
    description: "Implement solutions and improve performance continuously.",
    bullets: ["Performance tracking", "Ongoing optimization system"],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 2v4m4.2 1.8 2.9-2.9M18 12h4m-5.8 4.2 2.9 2.9M12 18v4m-7.1-2.9 2.9-2.9M2 12h4M4.9 4.9l2.9 2.9" />
      </svg>
    ),
  },
];

const talentCards = [
  {
    title: "Logiciel Sur-Mesure",
    description:
      "Développement : React, Node.js, Python, Flutter. Des développeurs fullstack, front, et back expérimentés pour vos projets.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "UI/UX Design",
    description:
      "Design UI/UX : Figma, Prototypage, Design Systems. Des designers créatifs pour concevoir des expériences utilisateurs mémorables.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="m12 19 7-7 3 3-7 7-3-3zm6-6-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    title: "Data & API",
    description:
      "Data & DevOps : SQL, Power BI, CI/CD. Des experts pour orchestrer, sécuriser et valoriser vos infrastructures de données.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
];

const forceCards = [
  {
    title: "Matching Chirurgical",
    description:
      "Nous identifions les talents dont le savoir-être (soft skills) correspond parfaitement à l'ADN de votre équipe.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Montée en Compétences",
    description:
      "Formations continues, bootcamps et certifications régulières pour nos experts afin de rester à la pointe technologique.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: "Suivi et Rétention",
    description:
      "Un accompagnement RH mensuel avec chaque consultant pour s'assurer de sa satisfaction et maximiser sa rétention.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" />
      </svg>
    ),
  },
];

const bastionPillars = [
  {
    badge: "DevOps",
    title: "Intégrez une communauté engagée (et protégée)",
    description:
      "Ici, nous cultivons une approche intégrative de l'IT, fondée sur la complémentarité des profils. PAPO ouvre un espace protégé pour l'autonomie et la synergie technique.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    badge: "Performance",
    title: "Développez vos équipes de façon démocratique",
    description:
      "Toutes les pratiques légales et innovantes sont bienvenues ici. L'intelligence collective est le moteur de notre incubateur : ce sont nos experts qui vous mettent en lumière.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    badge: "Gouvernance",
    title: "Bénéficiez d'un soutien managérial sans équivalent",
    description:
      "Réservé aux bâtisseurs, PAPO vous offre un suivi RH continu en partenariat exclusif avec vos managers pour garantir la rétention de vos talents.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export default function Pole1Content() {
  const openProjectPanel = () =>
    window.dispatchEvent(new Event("te-sea:open-project-help"));

  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section
        aria-labelledby="innovation-hero-title"
        className="relative overflow-hidden border-b border-white/10 py-20 text-center sm:py-24 lg:py-28"
      >
        <HeroBackgroundImage
          src="/images/herosections/poles/innovation-pole1.jpg"
          alt="Pôle 1 PAPO : innovation et solutions informatiques"
        />
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-160 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 id="innovation-hero-title" className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">
            Innovation et solution informatique
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Ce pôle pilote les solutions informatiques responsables et
            innovantes. Il transforme l&apos;information en décisions fiables
            et en opportunités concrètes pour nos clients.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="#sourcing-pole-title" className="inline-flex items-center justify-center rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">
              Découvrir le pôle
            </Link>
            <button type="button" onClick={openProjectPanel} className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/4 px-7 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]">
              Soumettre un projet
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-gray-300">
            {["Analytics Data-Driven", "APIs High Performance", "Business Intelligence 360°"].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/4 px-3.5 py-1">
                ✓ {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="holistic-innovation-title" className="relative overflow-hidden py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              T.E.-S.E.A. • L&apos;Innovation Holistique
            </span>
            <h2 id="holistic-innovation-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
              L&apos;Innovation selon PAPO : Technologie, Entrepreneuriat
              &amp; Synergie Économique
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
              Chez PAPO, l&apos;innovation ne se résume pas à écrire du code.
              C&apos;est l&apos;art d&apos;allier l&apos;excellence technologique,
              la culture entrepreneuriale et la synergie de nos écosystèmes
              pour bâtir une Afrique prospère, autonome et connectée.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {teseaPillars.map((pillar) => (
              <article key={pillar.badge} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 shadow-xl transition hover:border-[var(--papo-orange)]/40">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[10px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                      {pillar.badge}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-gray-300 sm:text-sm">{pillar.description}</p>
                </div>
                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs font-medium text-gray-200 sm:text-sm">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--papo-orange)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[var(--papo-green)]/40 bg-linear-to-br from-[var(--papo-palette-102018)] via-[var(--papo-palette-162819)] to-[var(--papo-surface)] p-7 shadow-2xl sm:p-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[var(--papo-green)] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-green)]" />
                <span>Notre Manifeste : L&apos;Innovation par l&apos;Action &amp; la Synergie</span>
              </div>
              <blockquote className="mt-4 text-base font-semibold leading-relaxed text-white italic sm:text-lg">
                &laquo; L&apos;Afrique n&apos;a pas besoin de copier des modèles
                importés : elle a l&apos;opportunité d&apos;inventer des solutions
                technologiques et entrepreneuriales inédites, nées de ses propres
                besoins et portées par sa propre jeunesse. &raquo;
              </blockquote>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {manifestoItems.map((item) => (
                <div key={item.number} className="rounded-2xl border border-[var(--papo-green)]/20 bg-[var(--papo-palette-0a140c)]/90 p-5">
                  <p className="text-xs font-bold text-white">
                    <span className="text-[var(--papo-green)]">{item.number}</span> {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="process" aria-labelledby="process-section-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              Easy Process
            </span>
            <h2 id="process-section-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              03 Steps — Process
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              We provide expert business &amp; data consulting services to help
              companies grow, optimize operations achieve sustainable success.
            </p>
          </div>
          <div className="relative mt-14">
            <div aria-hidden="true" className="mx-auto mb-6 hidden max-w-3xl items-center justify-between px-12 lg:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--papo-orange)]" />
              <span className="h-px flex-1 border-t border-dashed border-white/20" />
              <span className="rounded-full border border-white/10 bg-[var(--papo-background)] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase">Process Connection</span>
              <span className="h-px flex-1 border-t border-dashed border-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--papo-orange)]" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {processSteps.map((step) => (
                <article key={step.number} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 shadow-xl transition hover:border-[var(--papo-orange)]/40">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-[var(--papo-orange)]">{step.number}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">{step.icon}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-gray-400 sm:text-sm">{step.description}</p>
                  </div>
                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs font-medium text-gray-200">
                    {step.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sourcing-pole-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-background)] py-20 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -left-24 h-80 w-80 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase sm:text-sm">
              Il y a les plateformes de freelances que vous connaissez déjà
            </p>
            <h2 id="sourcing-pole-title" className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:leading-snug">
              Et il y a PAPO Incubator : <span className="text-[var(--papo-orange)]">Le premier pôle de Sourcing</span> qui s&apos;engage sur la qualité et le <span className="text-[var(--papo-orange)]">suivi de vos talents</span>
            </h2>
          </div>
          <div className="mt-14 space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col justify-between rounded-3xl bg-[var(--papo-orange)] p-6 text-[var(--papo-background)] shadow-xl">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight">Nos Talents ?</h3>
                  <p className="mt-2 text-xs font-semibold text-[var(--papo-background)]/85">Les profils tech essentiels :</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--papo-background)] text-sm font-bold text-[var(--papo-orange)]">→</span>
                </div>
              </div>
              {talentCards.map((card) => (
                <article key={card.title} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-lg transition hover:border-[var(--papo-orange)]/40">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">{card.icon}</span>
                    <h4 className="mt-4 text-base font-bold text-white">{card.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col justify-between rounded-3xl border border-[var(--papo-orange)]/40 bg-linear-to-br from-[var(--papo-orange)]/25 via-[var(--papo-palette-131a33)] to-[var(--papo-surface)] p-6 text-white shadow-xl">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-white">Notre force majeure ?</h3>
                  <p className="mt-2 text-xs font-medium text-gray-300">L&apos;accompagnement post-sourcing :</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--papo-orange)] text-sm font-bold text-[var(--papo-background)]">→</span>
                </div>
              </div>
              {forceCards.map((card) => (
                <article key={card.title} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-lg transition hover:border-[var(--papo-orange)]/40">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">{card.icon}</span>
                    <h4 className="mt-4 text-base font-bold text-white">{card.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="bastion-section-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase sm:text-sm">
              Vous connaissez déjà les plateformes de freelances génériques ?
            </p>
            <h2 id="bastion-section-title" className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:leading-snug">
              PAPO Incubator se dresse en véritable <span className="text-[var(--papo-orange)]">bastion de la croissance pérenne</span>, et voit bien plus loin !
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {bastionPillars.map((item) => (
              <article key={item.badge} className="flex flex-col items-center rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 text-center shadow-xl transition hover:border-[var(--papo-orange)]/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">{item.icon}</span>
                <span className="mt-4 inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3 py-0.5 text-[11px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">{item.badge}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-white">{item.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-gray-400 sm:text-sm">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-linear-to-br from-[var(--papo-background)] via-[var(--papo-palette-121933)] to-[var(--papo-background)] p-7 shadow-2xl sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:leading-tight">
                Devenez partenaire à part entière de l&apos;incubateur PAPO :
              </h3>
              <ul className="space-y-3 text-xs leading-relaxed text-gray-300 sm:text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-xs font-bold text-[var(--papo-orange)]">✓</span>
                  <span>Accédez à un vivier exclusif d&apos;experts certifiés en résonance avec vos valeurs techniques.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-xs font-bold text-[var(--papo-orange)]">✓</span>
                  <span>Rejoignez un réseau de solidarité avec d&apos;autres DSI et professionnels de l&apos;IT.</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link href="/contact" className="inline-flex items-center gap-2.5 rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">
                  <span>Être rappelé</span><span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[var(--papo-background)] p-2 shadow-xl">
                <Image
                  fill
                  src="/images/herosections/partenariat.jpg"
                  alt="Partenariat avec PAPO"
                  className="rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
