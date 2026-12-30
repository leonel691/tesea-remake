"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroBackgroundImage from "../../../components/HeroBackgroundImage";

const methodologyPhases = [
  {
    id: "phase-1",
    tabNumber: "01. Idéation & Cadrage",
    tabBadge: "Architecture",
    phaseLabel: "PHASE 01 • CADRAGE STRATÉGIQUE",
    durationLabel: "Durée : 1 à 2 semaines",
    title: "Idéation & cadrage stratégique",
    description:
      "Nous ne laissons rien au hasard. Nous vous aidons à clarifier votre vision, valider votre marché et structurer votre modèle économique pour maximiser vos chances de succès.",
    bullets: [
      "Ateliers de design thinking",
      "Étude de marché et personas",
      "Business Model Canvas & stratégie de lancement",
      "Roadmap produit et MVP",
    ],
    ctaLabel: "DÉMARRER LE CADRAGE →",
    footerNote: "Audit & session de découverte offerts",
    image: "/images/herosections/vision.jpeg",
    imageTag: "LIVRABLES & ROADMAP",
    imageTitle: "Dossier d'Architecture & Spécifications",
    imageSubtitle:
      "Modélisation complète du backlog, des flux de données et des prototypes Figma.",
  },
  {
    id: "phase-2",
    tabNumber: "02. Prototypage MVP",
    tabBadge: "Sprint Agile",
    phaseLabel: "PHASE 02 • DÉVELOPPEMENT MVP",
    durationLabel: "Durée : 4 à 8 semaines",
    title: "Prototypage rapide & MVP",
    description:
      "Nous passons rapidement à l'action : création d'un prototype fonctionnel, tests utilisateurs, itérations et validation terrain pour réduire les risques et accélérer l'apprentissage.",
    bullets: [
      "Création de maquettes interactives",
      "Développement de MVP en 4-8 semaines",
      "Tests utilisateurs & feedback loop",
      "Itérations agiles basées sur données",
    ],
    ctaLabel: "LANCER MON PROTOTYPE MVP →",
    footerNote: "Architecture Clean Code & Scalable",
    image: "/images/herosections/actualité.jpg",
    imageTag: "SPRINT AGILE & DÉMOS HEBDOMADAIRES",
    imageTitle: "Produit Testable & Feedback Loop",
    imageSubtitle:
      "Validation en situation réelle avec vos premiers utilisateurs cibles.",
  },
  {
    id: "phase-3",
    tabNumber: "03. Cloud & Scaling",
    tabBadge: "High Availability",
    phaseLabel: "PHASE 03 • CLOUD & HIGH AVAILABILITY",
    durationLabel: "SLA : 99.9% Uptime",
    title: "Hébergement & scaling sécurisé",
    description:
      "Votre projet mérite une infrastructure robuste. Nous vous accompagnons dans le choix de l'hébergement (cloud, VPS, serverless) et assurons la maintenance, la sécurité et la montée en charge.",
    bullets: [
      "Hébergement cloud (AWS, OVH, DigitalOcean)",
      "Optimisation des performances (CDN, caching)",
      "Sécurité (SSL, WAF, sauvegardes automatisées)",
      "Support technique et monitoring 24/7",
    ],
    ctaLabel: "DÉPLOYER SUR CLOUD SOUVERAIN →",
    footerNote: "Sauvegardes chiffrées & Monitoring 24/7",
    image: "/images/herosections/poles/incubation-pole3.jpg",
    imageTag: "SECOPS & INFRASTRUCTURE HAUTE DISPONIBILITÉ",
    imageTitle: "Cloud Souverain & Scalabilité",
    imageSubtitle:
      "Architecture conteneurisée prête à absorber une forte croissance de trafic.",
  },
];

const stackPillars = [
  {
    title: "Architecture Web & Mobile Moderne",
    description:
      "Développement modulaire sur mesure avec React, TypeScript, Next.js, Flutter et Node.js pour des interfaces ultra-rapides.",
    tags: ["React / TS", "Flutter Mobile", "Next.js", "TailwindCSS"],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: "Cloud Souverain & CI/CD DevOps",
    description:
      "Infrastructures conteneurisées Docker / Kubernetes, déploiement continu et environnements isolés sécurisés.",
    tags: ["Docker & K8s", "CI/CD Pipelines", "AWS / OVH", "Micro-services"],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  {
    title: "Bases de Données & IA Intégrée",
    description:
      "Modélisation SQL/NoSQL performante, pipelines de données en temps réel et intégration d'agents intelligents.",
    tags: ["PostgreSQL", "Redis Cache", "Azure OpenAI", "Vector Search"],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    title: "Fintech & Sécurité Applicative",
    description:
      "Connecteurs natifs Mobile Money (Orange, MTN), passerelles bancaires et conformité RGPD / chiffrement de bout en bout.",
    tags: ["Mobile Money", "Stripe / Cards", "SSL & WAF", "SecOps 24/7"],
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const timelineSteps = [
  {
    number: "01",
    duration: "SEMAINES 1 - 2",
    title: "Cadrage & Design Thinking",
    description:
      "Clarification de la vision, étude des personas, modélisation du business model et spécifications UX/UI complètes.",
    objective: "Roadmap & Specs",
  },
  {
    number: "02",
    duration: "SEMAINES 3 - 6",
    title: "Développement du MVP",
    description:
      "Construction rapide du cœur fonctionnel en architecture moderne et clean code (React, Node, Python, Flutter).",
    objective: "Fullstack Sprints",
  },
  {
    number: "03",
    duration: "SEMAINES 7 - 8",
    title: "Tests Utilisateurs & Intégrations",
    description:
      "Intégration des passerelles de paiement (Mobile Money, Carte), tests de charge et boucles de feedback utilisateurs.",
    objective: "Validation Terrain",
  },
  {
    number: "04",
    duration: "POST-LANCEMENT",
    title: "Déploiement Cloud & Scaling",
    description:
      "Mise en production haute disponibilité, monitoring 24/7, optimisation continue et accompagnement à la croissance.",
    objective: "High Availability",
  },
];

const caseStudies = [
  {
    category: "E-COMMERCE & MOBILE MONEY",
    impact: "Impact : +200% de transactions en 6 mois",
    quote:
      "De l'idée au MVP en 10 semaines : plateforme multi-vendeurs avec paiement Mobile Money intégré.",
    author: "Samba N.",
    role: "CTO PayExpress",
    tag: "Marketplace locale",
  },
  {
    category: "LOGISTIQUE & FLEET MANAGEMENT",
    impact: "Impact : -30% de délais de livraison",
    quote:
      "Prototypage d'une application de suivi de livraison temps réel pour 50 livreurs.",
    author: "Marie-Noëlle K.",
    role: "Fondatrice FleetGo",
    tag: "Logistique urbaine",
  },
  {
    category: "SAAS B2B & DATA GOVERNANCE",
    impact: "Impact : 10 000 utilisateurs en 3 mois",
    quote:
      "Solution d'épargne mobile hébergée sur infrastructure cloud scalable.",
    author: "Marc A.",
    role: "Lead Architect Agrikub",
    tag: "Fintech inclusive",
  },
];

const studioFaqs = [
  {
    question: "Combien coûte l'accompagnement d'incubation chez PAPO ?",
    answer:
      "Nos formules d'incubation sont modulaires et transparentes. Nous proposons des packs adaptés (Pack Idéation, Pack Prototypage MVP, Pack Hébergement & Scaling) avec tarification claire dès le cadrage initial.",
  },
  {
    question: "Qui est propriétaire du code source et de la propriété intellectuelle ?",
    answer:
      "Vous restez 100% propriétaire de votre code source, de vos maquettes, de vos bases de données et de votre propriété intellectuelle dès la livraison de chaque jalon.",
  },
  {
    question: "Quels sont les délais moyens pour obtenir un MVP fonctionnel ?",
    answer:
      "En moyenne, nos équipes livrent une première version testable et déployée en production sous 4 à 8 semaines selon la complexité fonctionnelle du produit.",
  },
  {
    question: "Puis-je rejoindre l'incubateur même si je n'ai qu'une idée ?",
    answer:
      "Oui, tout à fait. Notre Phase 01 (Idéation & Cadrage) est précisément conçue pour structurer votre idée, valider le marché et rédiger le dossier d'architecture avant le développement.",
  },
];

const toolsAndMethods = [
  "Design Thinking",
  "Lean Startup",
  "Business Model Canvas",
  "Prototypage rapide",
  "Mentorat",
];

const otherPoles = [
  { label: "Pôle 01 : Data Analytics & AI", href: "/poles/pole1" },
  { label: "Pôle 02 : Direction Talents & Placement", href: "/poles/pole2" },
  { label: "Pôle 04 : Solutions Web & Mobile", href: "/poles/pole4" },
];

export default function Pole3Content() {
  const [activePhaseId, setActivePhaseId] = useState("phase-1");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activePhase =
    methodologyPhases.find((p) => p.id === activePhaseId) ||
    methodologyPhases[0];

  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section
        aria-labelledby="studio-hero-title"
        className="relative overflow-hidden border-b border-white/10 py-20 text-center sm:py-24 lg:py-28"
      >
        <HeroBackgroundImage
          src="/images/herosections/poles/incubation-pole3.jpg"
          alt="Pôle 3 PAPO : incubation et accompagnement"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
            PÔLE 03 • STUDIO INCUBATION &amp; ACCÉLÉRATION SOFTWARE
          </span>

          <h1
            id="studio-hero-title"
            className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]"
          >
            Transformer les idées en{" "}
            <span className="text-[var(--papo-orange)]">produits concrets</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Accompagnement complet de l&apos;idée au marché : cadrage
            stratégique, prototypage rapide, hébergement robuste et mise en
            relation avec notre écosystème.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("te-sea:open-project-help"))
              }
              className="inline-flex items-center justify-center rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]"
            >
              DÉMARRER MON PROJET
            </button>

<Link 
              href="/apropos/lesincubes"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]"
            >
              <span>Découvrir nos incubés</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 text-left md:grid-cols-3">
<article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                    TAUX D&apos;ACCÉLÉRATION
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--papo-orange)]/15 text-xs text-[var(--papo-orange)]">
                    ✓
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 64 64"
                      className="h-16 w-16 -rotate-90"
                    >
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke="var(--papo-palette-1e293b)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke="var(--papo-orange)"
                        strokeWidth="6"
                        strokeDasharray="137 164"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xs font-extrabold text-white">
                      84%
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">
                      MVP Fonctionnel
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-gray-400">
                      Livré en moins de 8 semaines avec validation utilisateurs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                <span className="text-gray-400">Standard Agile PAPO</span>
                <span className="font-bold text-[var(--papo-orange)]">100% Cadré</span>
              </div>
            </article>

<article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                    DÉLAI MOYEN
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--papo-orange)]/15 text-xs text-[var(--papo-orange)]">
                    ⚡
                  </span>
                </div>

                <p className="mt-4 text-3xl font-extrabold tracking-tight text-white">
                  <span className="text-[var(--papo-orange)]">4 à 8</span>{" "}
                  <span className="text-lg font-bold">semaines</span>
                </p>

                <p className="mt-2 text-xs leading-relaxed text-gray-400">
                  De l&apos;atelier d&apos;idéation jusqu&apos;au premier
                  déploiement en production sur Cloud sécurisé.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                <span className="text-gray-400">Prototypage &amp; Sprints</span>
                <span className="font-bold text-[var(--papo-orange)]">Zéro Retard</span>
              </div>
            </article>

<article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-sky-400 uppercase">
                    DISPONIBILITÉ CLOUD
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/15 text-xs text-sky-400">
                    ☁
                  </span>
                </div>

                <p className="mt-4 text-3xl font-extrabold tracking-tight text-sky-400">
                  99.9%
                </p>

                <p className="mt-2 text-xs leading-relaxed text-gray-400">
                  Infrastructure souveraine, redondance haute disponibilité et
                  monitoring 24/7.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                <span className="text-gray-400">Souveraineté Data</span>
                <span className="font-bold text-sky-400">100% Sécurisé</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="methodology-tabs-title"
        className="relative overflow-hidden py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>MÉTHODOLOGIE &amp; ÉTAPES CLÉS</span>
            </div>

            <h2
              id="methodology-tabs-title"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight"
            >
              De l&apos;Idée Initiale au Produit Scalable
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Un accompagnement d&apos;ingénierie logicielle structuré en 3
              piliers complémentaires pour valider, construire et déployer
              votre produit sans friction.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Phases de développement"
              className="inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-[var(--papo-surface)] p-2 shadow-xl"
            >
              {methodologyPhases.map((phase) => {
                const isActive = phase.id === activePhaseId;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs font-bold transition sm:px-5 sm:py-3 sm:text-sm ${
                      isActive
                        ? "bg-[var(--papo-orange)] text-[var(--papo-background)] shadow-md"
                        : "text-gray-300 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span>{phase.tabNumber}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? "bg-[var(--papo-background)] text-[var(--papo-orange)]"
                          : "border border-white/10 bg-white/[0.04] text-gray-400"
                      }`}
                    >
                      {phase.tabBadge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-2xl sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[10px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                  {activePhase.phaseLabel}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-gray-300">
                  {activePhase.durationLabel}
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {activePhase.title}
              </h3>

              <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">
                {activePhase.description}
              </p>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                {activePhase.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[var(--papo-background)] p-3.5 text-xs font-medium text-gray-200"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)] text-[10px] font-extrabold text-[var(--papo-background)]">
                      ✓
                    </span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3">
    <Link 
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--papo-orange)] px-6 py-3 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]"
                >
                  {activePhase.ctaLabel}
                </Link>
                <span className="text-xs font-medium text-gray-400">
                  {activePhase.footerNote}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[var(--papo-background)]">
                <picture>
                  <Image
                    fill
                    src={activePhase.image}
                    alt={activePhase.imageTitle}
                    className="object-cover opacity-75"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[var(--papo-background)] via-[var(--papo-background)]/50 to-transparent"
                />
                <div className="absolute right-0 bottom-0 left-0 p-6">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
                    {activePhase.imageTag}
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-white sm:text-xl">
                    {activePhase.imageTitle}
                  </h4>
                  <p className="mt-1 text-xs text-gray-300">
                    {activePhase.imageSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="stack-section-title"
        className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>STANDARD D&apos;INGÉNIERIE PAPO</span>
            </div>

            <h2
              id="stack-section-title"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Une Stack Robuste Conçue pour Durer
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Nous appliquons les meilleures pratiques industrielles :
              modularité, sécurité native, performance et souveraineté des
              données.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stackPillars.map((item) => (
  <article
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-xl transition hover:border-[var(--papo-orange)]/40"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                    {item.icon}
                  </span>

                  <h3 className="mt-5 text-base font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="calendar-section-title"
        className="border-t border-white/10 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>WORKFLOW &amp; JALONS</span>
            </div>

            <h2
              id="calendar-section-title"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Un Calendrier Clair et Maîtrisé
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              De l&apos;audit de départ au scaling opérationnel, visualisez
              exactement la progression de votre projet semaine après semaine.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {timelineSteps.map((step) => (
  <article
                key={step.number}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 shadow-xl transition hover:border-[var(--papo-orange)]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--papo-orange)] text-xs font-extrabold text-[var(--papo-background)]">
                      {step.number}
                    </span>
                    <span className="rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold leading-snug text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-gray-400">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px]">
                  <span className="text-gray-400">Objectif :</span>
                  <span className="font-bold text-white">{step.objective}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="case-studies-title"
        className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>CAS RÉELS &amp; RETOURS D&apos;EXPÉRIENCE</span>
            </div>

            <h2
              id="case-studies-title"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Ils ont transformé leur idée avec nous
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Des projets concrets, du cadrage au lancement.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {caseStudies.map((study) => (
  <article
                key={study.author}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 shadow-xl transition hover:border-[var(--papo-orange)]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold tracking-wider text-gray-300 uppercase">
                      {study.category}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--papo-orange)]/15 text-xs text-[var(--papo-orange)]">
                      ★
                    </span>
                  </div>

                  <div className="mt-4 inline-block rounded-lg border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3 py-1 text-xs font-semibold text-[var(--papo-orange)]">
                    {study.impact}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-gray-200 italic sm:text-sm">
                    &laquo; {study.quote} &raquo;
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-2 border-t border-white/10 pt-4">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {study.author}
                    </p>
                    <p className="text-xs text-gray-400">{study.role}</p>
                  </div>
                  <span className="text-[11px] font-medium text-gray-400">
                    {study.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
<Link 
              href="/apropos/nosrealisations"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]"
            >
              <span>DÉCOUVRIR L&apos;ENSEMBLE DE NOS STARTUPS INCUBÉES</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="studio-faq-title"
        className="border-t border-white/10 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
              <span>QUESTIONS FRÉQUENTES</span>
            </div>

            <h2
              id="studio-faq-title"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Tout ce que vous devez savoir
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Des réponses directes et sans détour pour aborder sereinement le
              lancement de votre projet.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {studioFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? "border-[var(--papo-orange)]/50 bg-[var(--papo-surface)]"
                      : "border-white/10 bg-[var(--papo-surface)]/70 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-bold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                        isOpen
                          ? "bg-[var(--papo-orange)] text-[var(--papo-background)]"
                          : "border border-white/10 bg-white/[0.04] text-gray-300"
                      }`}
                    >
                      {isOpen ? "▲" : "▼"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-6 py-4 text-xs leading-relaxed text-gray-300 sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="studio-final-cta-title"
        className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--papo-orange)]/30 bg-gradient-to-br from-[var(--papo-palette-131a33)] via-[var(--papo-surface)] to-[var(--papo-background)] p-8 shadow-2xl sm:p-12 lg:col-span-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--papo-orange)]/15 blur-3xl"
              />

              <div className="relative z-10 space-y-5">
                <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
                  STUDIO D&apos;INCUBATION PAPO
                </span>

                <h2
                  id="studio-final-cta-title"
                  className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight"
                >
                  Prêt à concrétiser votre idée ?
                </h2>

                <p className="max-w-lg text-sm leading-relaxed text-gray-300 sm:text-base">
                  Soumettre votre projet dès aujourd&apos;hui et bénéficiez
                  d&apos;un premier accompagnement gratuit.
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-gray-200">
                  <span className="flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-[10px] font-bold text-[var(--papo-orange)]">
                      ✓
                    </span>
                    Accord de Confidentialité (NDA)
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-[10px] font-bold text-[var(--papo-orange)]">
                      ✓
                    </span>
                    100% Propriétaire de votre Code
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event("te-sea:open-project-help"))
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]"
                >
                  <span>SOUMETTRE UN PROJET</span>
                  <span aria-hidden="true">→</span>
                </button>

    <Link 
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]"
                >
                  Prendre un rendez-vous
                </Link>
              </div>
            </div>

<aside className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 shadow-xl lg:col-span-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
                  <span>OUTILS &amp; MÉTHODES</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {toolsAndMethods.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-gray-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase">
                  AUTRES PÔLES
                </p>

                <ul className="mt-4 space-y-2.5">
                  {otherPoles.map((pole) => (
                    <li key={pole.label}>
          <Link 
                        href={pole.href}
                        className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-gray-200 transition hover:border-[var(--papo-orange)]/40 hover:text-white"
                      >
                        <span>{pole.label}</span>
                        <span
                          aria-hidden="true"
                          className="text-[var(--papo-orange)] transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}