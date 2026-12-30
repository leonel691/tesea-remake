"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BrainCircuit,
  ChartColumnIncreasing,
  ChartNoAxesCombined,
  ClipboardList,
  CloudCog,
  Handshake,
  SearchCheck,
  UserRoundCheck,
  UsersRound,
  Workflow,
} from "lucide-react";
import HeroBackgroundImage from "../../../components/HeroBackgroundImage";

const horizonsCards = [
  {
    title: "Tech & IT",
    description:
      "Développement, Data, DevOps et Sécurité. Les piliers techniques pour bâtir et scaler vos produits numériques avec robustesse.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Création & Design",
    description:
      "UX/UI Design, Graphisme, Direction Artistique. Des créatifs passionnés pour sublimer vos expériences utilisateurs.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="m12 19 7-7 3 3-7 7-3-3zm6-6-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    title: "Business & Management",
    description:
      "Marketing Digital, Vente, Gestion de Projet, et Support. Des profils orientés stratégie, ROI et satisfaction client.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 20V10m6 10V4M6 20v-4" />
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const processSteps = [
  {
    number: "01",
    title: "Expression du besoin",
    description:
      "Vous nous détaillez le profil recherché, vos enjeux et votre culture d'entreprise.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Matching sur-mesure",
    description:
      "Nous identifions les meilleurs talents dans notre vivier exclusif en moins de 72h.",
    icon: SearchCheck,
  },
  {
    number: "03",
    title: "Entretiens & Sélection",
    description:
      "Vous rencontrez une sélection de candidats qualifiés et validez le profil final.",
    icon: UsersRound,
  },
  {
    number: "04",
    title: "Onboarding & Suivi",
    description:
      "Le talent intègre votre équipe. Nous assurons un suivi mensuel pour garantir le succès.",
    icon: UserRoundCheck,
  },
];

const toolsCards = [
  {
    title: "Data & Analytics",
    description:
      "Architecture de données, Data Warehouses, SQL et Power BI pour valoriser vos informations.",
    icon: ChartColumnIncreasing,
  },
  {
    title: "IA & Machine Learning",
    description:
      "Automatisation, modèles prédictifs et intégration de services cognitifs dans vos processus.",
    icon: BrainCircuit,
  },
  {
    title: "DevOps & CI/CD",
    description:
      "Déploiement continu, monitoring (Application Insights), et orchestration cloud robuste.",
    icon: Workflow,
  },
  {
    title: "Web & Cloud Apps",
    description:
      "Développement sur-mesure d'applications scalables et sécurisées hébergées dans le cloud.",
    icon: CloudCog,
  },
];

const bastionItems = [
  {
    title: "Intégrez une communauté engagée (et protégée)",
    description:
      "Ici, nous cultivons une approche intégrative de l'IT, fondée sur la complémentarité des profils. PAPO ouvre un espace protégé pour l'autonomie et la synergie technique.",
    icon: UsersRound,
  },
  {
    title: "Développez vos équipes de façon démocratique",
    description:
      "Toutes les pratiques légales et innovantes sont bienvenues ici. L'intelligence collective est le moteur de notre incubateur : ce sont nos experts qui vous mettent en lumière.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Bénéficiez d'un soutien managérial sans équivalent",
    description:
      "Réservé aux bâtisseurs, PAPO vous offre un suivi RH continu en partenariat exclusif avec vos managers pour garantir la rétention de vos talents.",
    icon: Handshake,
  },
];

const testimonials = [
  {
    initials: "SL",
    name: "Sarah L.",
    role: "Développeuse Full-stack — Fintech Solutions",
    quote:
      "PAPO m'a accompagné dans ma reconversion vers le développement web. Aujourd'hui je suis full-stack dans une startup innovante.",
  },
  {
    initials: "MB",
    name: "Marc B.",
    role: "Directeur Data — HealthTech Hub",
    quote:
      "Nous avons recruté deux data analysts en moins de 3 semaines grâce au matching précis de PAPO. Un gain de temps énorme.",
  },
  {
    initials: "EK",
    name: "Emilie K.",
    role: "Lead Developer — Logistics Digital",
    quote:
      "La formation sur React a boosté notre équipe. Les formateurs sont des experts et les ateliers étaient très concrets.",
  },
];

const faqs = [
  {
    question: "Combien de temps prend un recrutement ?",
    answer:
      "Grâce à notre vivier actif et nos processus optimisés, nous vous présentons une présélection de profils très qualifiés en moins de 72 heures.",
  },
  {
    question: "Que se passe-t-il si le talent ne s'intègre pas bien ?",
    answer:
      "La réussite de votre projet est notre priorité. Si un talent ne convient pas, nous nous engageons à trouver un remplaçant rapidement, sans frais supplémentaires, grâce à notre garantie de matching.",
  },
  {
    question: "Les talents sont-ils limités à la tech ?",
    answer:
      "Non, absolument pas. Nous couvrons l'ensemble des besoins d'une entreprise moderne : Design, Marketing, Ventes, Gestion de Projet, Support, en plus de nos experts Tech.",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

function ImageFrame({
  alt,
  src = "/announcement-visual.svg",
  objectFit = "contain",
}: {
  alt: string;
  src?: string;
  objectFit?: "cover" | "contain";
}) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[var(--papo-background)] p-2">
      <Image
        fill
        src={src}
        alt={alt}
        className={`rounded-xl ${objectFit === "cover" ? "object-cover" : "object-contain"}`}
      />
    </div>
  );
}

export default function Pole2Content() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const openTalentPanel = () =>
    window.dispatchEvent(new Event("te-sea:open-talent-help"));

  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section
        aria-labelledby="sourcing-hero-title"
        className="relative overflow-hidden border-b border-white/10 py-20 text-center sm:py-24 lg:py-28"
      >
        <HeroBackgroundImage
          src="/images/herosections/poles/talent-pole2.jpg"
          alt="Pôle 2 PAPO : talents et sourcing"
        />
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-160 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/10 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
            Incubation &amp; Sourcing IT
          </span>
          <h1 id="sourcing-hero-title" className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">
            Révéler les talents, <span className="text-[var(--papo-orange)]">créer les opportunités</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Nous identifions, développons et plaçons les meilleurs profils techniques et fonctionnels au sein des entreprises. Une approche humaine et data-driven pour un impact durable.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={openTalentPanel} className="inline-flex items-center justify-center rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">
              Demander des talents
            </button>
            <Link href="#reseau-talents" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/4 px-7 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]">
              Explorer le réseau
            </Link>
          </div>
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[var(--papo-surface)] px-5 py-4">
              <p className="text-base font-extrabold text-white">Vivier <span className="text-[var(--papo-orange)]">500+ Experts</span></p>
              <p className="mt-1 text-xs text-gray-400">Sourcing sur-mesure</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[var(--papo-surface)] px-5 py-4">
              <p className="text-base font-extrabold text-white">Recruitment Express <span className="text-[var(--papo-orange)]">-40%</span></p>
              <p className="mt-1 text-xs text-gray-400">sur vos délais</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[var(--papo-surface)] px-5 py-4">
              <p className="text-base font-extrabold text-white">Rétention Élevée <span className="text-[var(--papo-orange)]">85%</span></p>
              <p className="mt-1 text-xs text-gray-400">sur le long terme</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="qualified-experts-title" className="relative overflow-hidden py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 shadow-2xl sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 id="qualified-experts-title" className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl lg:leading-tight">
                Des experts qualifiés, quel que soit votre besoin
              </h2>
              <p className="text-sm font-semibold leading-relaxed text-gray-200 sm:text-base">
                Parce qu&apos;une entreprise a besoin d&apos;une multitude de compétences pour grandir, nous ne nous limitons pas à la tech.
              </p>
              <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
                Notre réseau englobe des professionnels de tous les horizons, rigoureusement évalués sur leurs compétences techniques (hard skills) et leur savoir-être (soft skills).
              </p>
            </div>
            <div className="lg:col-span-6">
              <ImageFrame
                src="/images/herosections/notreeffectif.jpg"
                objectFit="cover"
                alt="Équipe et talents PAPO"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 shadow-lg">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">Sourcing Ciblé &amp; Multidimensionnel</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                Nous identifions les perles rares qui ne se trouvent pas toujours sur les plateformes classiques. Nous cherchons des talents dont la vision s&apos;aligne avec la culture de votre entreprise.
              </p>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 shadow-lg">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">Évaluation Rigoureuse (Hard &amp; Soft Skills)</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                Au-delà du CV, chaque candidat passe par des tests techniques éprouvés et des entretiens approfondis avec nos experts RH pour valider sa capacité d&apos;adaptation et son esprit d&apos;équipe.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="reseau-talents" aria-labelledby="sourcing-network-title" className="relative overflow-hidden border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase sm:text-sm">Il y a les plateformes de freelances que vous connaissez déjà</p>
            <h2 id="sourcing-network-title" className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:leading-snug">
              Et il y a PAPO Incubator : <span className="text-[var(--papo-orange)]">Le premier pôle de Sourcing</span> qui s&apos;engage sur la qualité et le <span className="text-[var(--papo-orange)]">suivi de vos talents</span>
            </h2>
          </div>

          <div className="mt-14 space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col justify-between rounded-3xl bg-[var(--papo-orange)] p-6 text-[var(--papo-background)] shadow-xl">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight">De tous horizons</h3>
                  <p className="mt-2 text-xs font-semibold text-[var(--papo-background)]/85">Des profils experts pour chaque besoin :</p>
                </div>
                <div className="mt-6 flex justify-end"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--papo-background)] text-sm font-bold text-[var(--papo-orange)]"><ArrowIcon /></span></div>
              </div>
              {horizonsCards.map((card) => (
                <article key={card.title} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-lg transition hover:border-[var(--papo-orange)]/40">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">{card.icon}</span>
                    <h3 className="mt-4 text-base font-bold text-white">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col justify-between rounded-3xl border border-[var(--papo-orange)]/40 bg-linear-to-br from-[var(--papo-orange)]/25 via-[var(--papo-palette-131a33)] to-[var(--papo-background)] p-6 text-white shadow-xl">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-white">Notre force majeure ?</h3>
                  <p className="mt-2 text-xs font-medium text-gray-300">L&apos;accompagnement post-sourcing :</p>
                </div>
                <div className="mt-6 flex justify-end"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--papo-orange)] text-sm font-bold text-[var(--papo-background)]"><ArrowIcon /></span></div>
              </div>
              {forceCards.map((card) => (
                <article key={card.title} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-lg transition hover:border-[var(--papo-orange)]/40">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">{card.icon}</span>
                    <h3 className="mt-4 text-base font-bold text-white">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="careers-strategy-title" className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" /><span>Le talent au cœur de notre stratégie</span>
              </div>
              <h2 id="careers-strategy-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight">Nous ne plaçons pas des CV, nous bâtissons des carrières</h2>
              <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                Chaque talent est unique. Nous prenons le temps de comprendre ses aspirations, ses compétences et sa personnalité pour le connecter à l&apos;entreprise qui lui correspond vraiment.
              </p>
              <ul className="space-y-3 pt-1 text-xs font-medium text-gray-200 sm:text-sm">
                {[
                  "Évaluation approfondie des soft skills et hard skills",
                  "Coaching personnalisé pour chaque candidat",
                  "Accompagnement tout au long du parcours professionnel",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-xs font-bold text-[var(--papo-orange)]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-6 py-3 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">
                  <span>Rejoindre notre vivier</span><ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-2.5 shadow-2xl">
                <ImageFrame
                  src="/images/herosections/poles/talent-pole2.jpg"
                  objectFit="cover"
                  alt="Talent au cœur de la stratégie PAPO"
                />
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[var(--papo-background)] p-4">
                    <p className="text-xs font-bold text-white">Réseau d&apos;experts</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-gray-400">Matching humains &amp; technologiques sur-mesure</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--papo-orange)]/30 bg-[var(--papo-background)] p-4">
                    <p className="text-xs font-extrabold text-[var(--papo-orange)]">100% Profils Évalués</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-gray-400">Soft skills &amp; tests techniques validés</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-sourcing-title" className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">Processus Simple &amp; Rapide</span>
            <h2 id="process-sourcing-title" className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Comment fonctionne notre accompagnement ?</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">Une démarche transparente, de l&apos;expression de votre besoin jusqu&apos;à l&apos;intégration finale.</p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const StepIcon = step.icon;

              return (
                <article key={step.number} className="relative min-h-56 overflow-hidden rounded-3xl border border-white/10 bg-[var(--papo-background)] p-6 shadow-xl transition hover:border-[var(--papo-orange)]/40">
                  <span aria-hidden="true" className="pointer-events-none absolute -top-3 right-4 text-8xl font-black leading-none tracking-tighter text-[var(--papo-orange)]/10">
                    {step.number}
                  </span>
                  <div className="relative z-10">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                      <StepIcon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-white">{step.title}</h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-gray-400 sm:text-sm">{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="tools-mastery-title" className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="tools-mastery-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Des experts qui maîtrisent les meilleurs outils</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">Notre vivier regroupe des talents certifiés sur les écosystèmes les plus performants du marché.</p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {toolsCards.map((tool) => {
              const ToolIcon = tool.icon;

              return (
                <article key={tool.title} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-6 text-center shadow-lg transition hover:border-[var(--papo-orange)]/40">
                  <div>
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]">
                      <ToolIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-white">{tool.title}</h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-gray-400">{tool.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="bastion-sourcing-title" className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase sm:text-sm">Vous connaissez déjà les plateformes de freelances génériques ?</p>
            <h2 id="bastion-sourcing-title" className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:leading-snug">
              PAPO Incubator se dresse en véritable <span className="text-[var(--papo-orange)]">bastion de la croissance pérenne</span>, et voit bien plus loin !
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
            {bastionItems.map((item) => {
              const ItemIcon = item.icon;

              return (
                <article key={item.title} className="space-y-4">
                  <ItemIcon aria-hidden="true" className="h-9 w-9 text-[var(--papo-orange)]" strokeWidth={1.6} />
                  <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{item.title}</h3>
                  <p className="text-sm leading-7 text-gray-300">{item.description}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:leading-tight">Devenez partenaire à part entière de l&apos;incubateur PAPO :</h3>
              <ul className="space-y-3 text-xs leading-relaxed text-gray-300 sm:text-sm">
                <li className="flex items-start gap-3"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-xs font-bold text-[var(--papo-orange)]">✓</span><span>Accédez à un vivier exclusif d&apos;experts certifiés en résonance avec vos valeurs techniques.</span></li>
                <li className="flex items-start gap-3"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)]/20 text-xs font-bold text-[var(--papo-orange)]">✓</span><span>Rejoignez un réseau de solidarité avec d&apos;autres DSI et professionnels de l&apos;IT.</span></li>
              </ul>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-6 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]"><span>PAPO Collaboration</span><ArrowIcon /></Link>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-6 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]"><span>Être rappelé par un expert</span></Link>
              </div>
            </div>
            <div className="relative lg:col-span-5">
              <Image
                fill
                src="/announcement-visual.svg"
                alt="Illustration du partenariat avec l'incubateur PAPO"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="testimonials-sourcing-title" className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="testimonials-sourcing-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Ils témoignent</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">Ce que nos talents et entreprises partenaires disent de nous.</p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {testimonials.map((item) => (
              <article key={item.name} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-7 shadow-xl transition hover:border-[var(--papo-orange)]/40">
                <div>
                  <div aria-label="Note de 5 sur 5" className="text-sm tracking-widest text-[var(--papo-orange)]">★★★★★</div>
                  <p className="mt-4 text-xs leading-relaxed text-gray-300 italic sm:text-sm">&laquo; {item.quote} &raquo;</p>
                </div>
                <div className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)] text-xs font-extrabold text-[var(--papo-background)]">{item.initials}</span>
                  <div><p className="text-sm font-bold text-white">{item.name}</p><p className="text-xs text-gray-400">{item.role}</p></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-sourcing-title" className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 id="faq-sourcing-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Questions Fréquentes</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">Tout ce que vous devez savoir sur notre service de Sourcing.</p>
          </div>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const answerId = `sourcing-faq-answer-${idx}`;
              return (
                <div key={faq.question} className="overflow-hidden rounded-2xl border border-white/10 bg-[var(--papo-background)] transition hover:border-white/20">
                  <button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenFaqIndex(isOpen ? null : idx)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                    <span className="text-sm font-bold text-white sm:text-base"><span className="mr-2 text-[var(--papo-orange)]">Q.</span>{faq.question}</span>
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/4 text-sm font-bold text-[var(--papo-orange)]">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && <div id={answerId} className="border-t border-white/10 px-6 py-4 text-xs leading-relaxed text-gray-300 sm:text-sm">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-sourcing-title" className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--papo-orange)]/30 bg-linear-to-br from-[var(--papo-surface)] via-[var(--papo-palette-131a33)] to-[var(--papo-background)] px-6 py-14 text-center shadow-2xl sm:px-12 sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-orange)]/15 blur-3xl" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">Recrutement &amp; Placement IT</span>
              <h2 id="cta-sourcing-title" className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">Prêt à recruter ou à développer vos talents ?</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">Parlons de vos besoins. Notre équipe vous répond sous 24h avec une première analyse gratuite.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button type="button" onClick={openTalentPanel} className="inline-flex items-center justify-center rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]">Soumettre une demande</button>
                <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/4 px-7 py-3.5 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]">Déposer une candidature</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
