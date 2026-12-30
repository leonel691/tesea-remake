"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Rocket } from "lucide-react";
import HeroBackgroundImage from "../../../components/HeroBackgroundImage";

const coreServices = [
  {
    title: "Développement Web & Mobile",
    description:
      "Du MVP à la plateforme d'entreprise. Applications sur-mesure, réactives, sécurisées et adaptées à vos enjeux métiers.",
    image: "/images/devmobile.jpg",
    featured: false,
  },
  {
    title: "TMA & Maintenance Évolutive",
    description:
      "Monitoring proactif, SLA < 2h, engagement 99.9% d'uptime. Vos systèmes restent performants et toujours en ligne.",
    image: "/images/maintenance.jpg",
    featured: true,
  },
  {
    title: "Formation & Orientation Tech",
    description:
      "Bootcamps, montée en compétences et parcours certifiants pour vos collaborateurs et équipes d'ingénierie.",
    image: "/images/herosections/poles/talent-pole2.jpg",
    featured: false,
  },
];

const engineeringDomains = [
  {
    title: "Ingénierie Frontend",
    description:
      "React, Next.js, Vue — interfaces ultra-rapides, accessibles et au pixel-près.",
    tags: ["React", "Next.js", "Tailwind"],
    image: "/images/frontend.jpg",
    icon: "</>",
  },
  {
    title: "Développement Mobile",
    description:
      "Applications multiplateformes iOS et Android avec Flutter et React Native.",
    tags: ["Flutter", "React Native"],
    image: "/images/devmobile.jpg",
    icon: "📱",
  },
  {
    title: "Backend & Architectures APIs",
    description:
      "Architectures évolutives Node.js, Python et PostgreSQL avec APIs REST & GraphQL.",
    tags: ["Node.js", "Python", "PostgreSQL"],
    image: "/images/backend.png",
    icon: "⚙",
  },
  {
    title: "Cloud & Infrastructure DevOps",
    description:
      "Conteneurisation Docker, pipelines CI/CD et déploiements cloud AWS & OVH sécurisés.",
    tags: ["Docker", "AWS", "CI/CD"],
    image: "/images/devops&cloud.jpg",
    icon: "☁",
  },
];

const strategicPillars = [
  {
    title: "Logiciel Sur-Mesure",
    description:
      "Systèmes construits sur la logique métier spécifique de votre entreprise.",
  },
  {
    title: "Sécurité & Conformité",
    description:
      "HTTPS, RBAC, chiffrement des données et audits automatisés.",
  },
  {
    title: "Livraison Continue",
    description:
      "Pipelines CI/CD pour des déploiements hebdomadaires sans interruption.",
  },
  {
    title: "Analytics & BI",
    description:
      "Tableaux de bord et pipelines de données pour piloter vos décisions.",
  },
];

const radarTechs = [
  "React",
  "Flutter",
  "Node.js",
  "Python",
  "AWS",
  "PostgreSQL",
  "Docker",
  "Next.js",
];

const pole04Faqs = [
  {
    question: "Quelles sont les technologies maîtrisées par vos équipes ?",
    answer:
      "Notre stack principale inclut React, Next.js, Flutter, Node.js, Python, PostgreSQL, Docker et AWS. Nous sélectionnons les outils les plus adaptés à vos contraintes de performance et de scalabilité.",
  },
  {
    question: "Quel est le délai typique pour la livraison d'une application ?",
    answer:
      "Selon la complexité fonctionnelle, un premier MVP opérationnel est livré en 4 à 8 semaines, tandis qu'une plateforme d'entreprise complète se déploie par jalons hebdomadaires sur 2 à 4 mois.",
  },
  {
    question: "Comment garantissez-vous la qualité et le suivi après livraison ?",
    answer:
      "Chaque projet intègre des revues de code systématiques, des tests automatisés CI/CD et un contrat de Tierce Maintenance Applicative (TMA) avec monitoring 24/7 et SLA garanti.",
  },
  {
    question: "Pouvez-vous collaborer en renfort de notre équipe technique interne ?",
    answer:
      "Oui, nos ingénieurs seniors et développeurs s'intègrent directement à vos rituels agiles, vos dépôts Git et vos outils de gestion pour accélérer votre vélocité.",
  },
];

const budgets = ["< 500k FCFA", "500k - 2M FCFA", "2M+ FCFA"];

function Select({
  id,
  label,
  value,
  options,
  onChange,
  align = "left",
}: {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const selected = options.find((option) => option.value === value);

  return (
    <div ref={ref} className="relative">
      <label
        htmlFor={`${id}-trigger`}
        className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase"
      >
        {label}
      </label>
      <button
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="mt-0.5 flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[var(--papo-surface)] px-3 py-2 text-left text-xs font-semibold text-white outline-none transition focus:border-[var(--papo-orange)]"
      >
        <span className="truncate">{selected?.label ?? value}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M5 7.5 10 12.5 15 7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div
          role="listbox"
          aria-label={label}
          className={`absolute z-30 mt-1.5 w-max max-w-[18rem] overflow-hidden rounded-xl border border-white/10 bg-[var(--papo-surface-raised)] p-1.5 shadow-xl shadow-black/40 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((option) => {
            const isActive = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]"
                    : "text-gray-200 hover:bg-white/10"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Pole4Content() {
  const [heroServiceType, setHeroServiceType] = useState(
    "Développement Web & Mobile"
  );
  const [heroEstimatedDelay, setHeroEstimatedDelay] = useState("1 à 2 mois");
  const [heroEstimatedBudget, setHeroEstimatedBudget] = useState(
    "500k - 2M FCFA"
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("Développement Web Sur-Mesure");
  const [estimatedDelay, setEstimatedDelay] = useState("1 à 2 mois");
  const [selectedBudget, setSelectedBudget] = useState("500k - 2M FCFA");
  const [paymentMethod, setPaymentMethod] = useState<"mtn" | "orange">("mtn");
  const [paymentPhone, setPaymentPhone] = useState("");

  return (
    <div className="w-full bg-[var(--papo-background)] text-white">
      <section
        aria-labelledby="pole04-hero-title"
        className="relative border-b border-white/10 pt-20 pb-16 sm:pt-24 sm:pb-20"
      >
        <HeroBackgroundImage
          src="/images/herosections/poles/solution-pole4.jpg"
          alt="Pôle 4 PAPO : développement et solutions logicielles"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-4 py-1 text-[10px] font-extrabold tracking-[0.18em] text-[var(--papo-background)] uppercase">
              ⚡ PÔLE 04 — DÉVELOPPEMENT &amp; SOLUTIONS
            </span>

            <h1
              id="pole04-hero-title"
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]"
            >
              Votre Partenaire{" "}
              <span className="text-[var(--papo-orange)]">Développement</span> de Confiance
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
              Du MVP aux plateformes d&apos;entreprise sur-mesure — nous
              concevons, développons et maintenons des logiciels performants.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
<Link 
                href="#devis-projet"
                className="inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-gray-100"
              >
                <span>Lancer un Projet</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--papo-orange)] text-[var(--papo-background)]">
                  »
                </span>
              </Link>

<Link 
                href="#demo-apps"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-xs font-semibold text-white transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[10px]">
                  ▶
                </span>
                <span>Voir la Démo</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-medium text-gray-300">
              <span className="rounded-full border border-white/10 bg-[var(--papo-surface)]/80 px-3 py-1">
                ✓ Web &amp; Mobile
              </span>
              <span className="rounded-full border border-white/10 bg-[var(--papo-surface)]/80 px-3 py-1">
                ✓ TMA 24/7
              </span>
              <span className="rounded-full border border-white/10 bg-[var(--papo-surface)]/80 px-3 py-1">
                ✓ Uptime 99.9%
              </span>
              <span className="rounded-full border border-white/10 bg-[var(--papo-surface)]/80 px-3 py-1">
                ✓ SLA &lt; 2h
              </span>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-white/15 bg-[var(--papo-surface)]/95 p-3 shadow-2xl overflow-visible sm:rounded-full sm:p-2.5">
            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12 sm:gap-2">
              <div className="px-4 py-1 sm:col-span-3">
                <Select
                  id="type"
                  label="Type de Service"
                  value={heroServiceType}
                  onChange={setHeroServiceType}
                  options={[
                    { value: "Développement Web & Mobile", label: "Développement Web & Mobile" },
                    { value: "TMA & Maintenance", label: "TMA & Maintenance" },
                    { value: "API & Cloud DevOps", label: "API & Cloud DevOps" },
                  ]}
                />
              </div>

              <div className="border-t border-white/10 px-4 py-1 sm:col-span-3 sm:border-t-0 sm:border-l">
                <Select
                  id="delay"
                  label="Délai Estimé"
                  value={heroEstimatedDelay}
                  onChange={setHeroEstimatedDelay}
                  options={[
                    { value: "Moins d'1 mois (MVP)", label: "Moins d'1 mois (MVP)" },
                    { value: "1 à 2 mois", label: "1 à 2 mois" },
                    { value: "3 mois et plus", label: "3 mois et plus" },
                  ]}
                />
              </div>

              <div className="border-t border-white/10 px-4 py-1 sm:col-span-3 sm:border-t-0 sm:border-l">
                <Select
                  id="budget"
                  label="Budget Estimé"
                  value={heroEstimatedBudget}
                  onChange={setHeroEstimatedBudget}
                  align="right"
                  options={[
                    { value: "< 500k FCFA", label: "< 500k FCFA" },
                    { value: "500k - 2M FCFA", label: "500k - 2M FCFA" },
                    { value: "2M+ FCFA", label: "2M+ FCFA" },
                  ]}
                />
              </div>

              <div className="sm:col-span-3">
                <Link
                  href="#devis-projet"
                  onClick={() => {
                    setServiceType(heroServiceType);
                    setEstimatedDelay(heroEstimatedDelay);
                    setSelectedBudget(heroEstimatedBudget);
                  }}
                  className="flex w-full items-center justify-center rounded-full bg-[var(--papo-orange)] px-5 py-3 text-xs font-bold text-[var(--papo-background)] transition hover:bg-[var(--papo-orange-hover)]"
                >
                  Obtenir un Devis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="what-we-build-title" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--papo-orange)]">
                <span>✦ Nos Services Clés</span>
              </div>
              <h2
                id="what-we-build-title"
                className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight"
              >
                Ce Que Nous Concevons <br className="hidden sm:inline" />
                Pour Votre Entreprise
              </h2>
            </div>

            <Link
              href="#domaines-expertise"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] py-2 pr-2 pl-5 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[var(--papo-orange)]"
            >
              <span>Tout Découvrir</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--papo-orange)] text-[var(--papo-background)] transition group-hover:translate-x-0.5">
                »
              </span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {coreServices.map((service) =>
              service.featured ? (
  <article
                  key={service.title}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--papo-orange)] text-[var(--papo-background)] shadow-2xl"
                >
                  <div className="relative overflow-hidden h-44">
                    <Image
                      fill
                      src={service.image}
                      alt={service.title}
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-lg font-extrabold text-[var(--papo-background)]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--papo-background)]/85 sm:text-sm">
                        {service.description}
                      </p>
                    </div>

      <Link 
                      href="#devis-projet"
                      aria-label={`En savoir plus sur ${service.title}`}
                      className="mt-5 inline-flex items-center text-base font-extrabold text-[var(--papo-background)] transition hover:translate-x-1"
                    >
                      →
                    </Link>
                  </div>
                </article>
              ) : (
  <article
                  key={service.title}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[var(--papo-surface)] shadow-xl transition hover:border-[var(--papo-orange)]/40"
                >
                  <div className="p-6">
                    <div className="flex justify-end">
                      <span className="h-6 w-6 rounded-full border border-white/10 bg-white/[0.03]" />
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                      {service.description}
                    </p>
                  </div>

                  <div className="px-4 pb-4 relative h-40">
                    <Image
                      fill
                      src={service.image}
                      alt={service.title}
                      className="rounded-2xl object-cover"
                    />
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section
        id="domaines-expertise"
        aria-labelledby="engineering-domains-title"
        className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-wider text-[var(--papo-orange)]">
              ✦ Domaines d&apos;Expertise
            </span>

            <h2
              id="engineering-domains-title"
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight"
            >
              L&apos;Excellence Technique <br className="hidden sm:inline" />
              de nos Pôles d&apos;Ingénierie
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Des interfaces utilisateurs modernes aux architectures cloud
              hautement disponibles — une maîtrise complète de la chaîne
              logicielle.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringDomains.map((domain) => (
<article
                key={domain.title}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-background)] p-4 shadow-xl transition hover:border-[var(--papo-orange)]/40"
              >
                <div>
                  <div className="relative overflow-hidden rounded-2xl h-36">
                    <Image
                      fill
                      src={domain.image}
                      alt={domain.title}
                      className="object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--papo-orange)] text-xs font-extrabold text-[var(--papo-background)] shadow">
                      {domain.icon}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">
                    {domain.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-gray-400">
                    {domain.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                  {domain.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="#devis-projet"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] py-2 pr-2 pl-6 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[var(--papo-orange)]"
            >
              <span>En Savoir Plus</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--papo-orange)] text-[var(--papo-background)] transition group-hover:translate-x-0.5">
                »
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="strategic-engineering-title" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-8 shadow-2xl sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[10px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                  ✦ Piliers de Nos Solutions
                </span>

                <h2
                  id="strategic-engineering-title"
                  className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl lg:leading-tight"
                >
                  Une ingénierie stratégique qui{" "}
                  <span className="text-[var(--papo-orange)]">accélère le succès</span> des
                  organisations.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {strategicPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-[var(--papo-background)] p-5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--papo-orange)]/15 text-xs font-extrabold text-[var(--papo-orange)]">
                      ✓
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 text-center sm:grid-cols-4">
              <div>
                <p className="text-3xl font-extrabold text-[var(--papo-orange)] sm:text-4xl">
                  99%
                </p>
                <p className="mt-1 text-xs text-gray-400">Satisfaction Clients</p>
              </div>

              <div>
                <p className="text-3xl font-extrabold text-[var(--papo-orange)] sm:text-4xl">
                  150+
                </p>
                <p className="mt-1 text-xs text-gray-400">Projets Déployés</p>
              </div>

              <div>
                <p className="text-3xl font-extrabold text-[var(--papo-orange)] sm:text-4xl">
                  24/7
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Support &amp; Supervision
                </p>
              </div>

              <div>
                <p className="text-3xl font-extrabold text-[var(--papo-orange)] sm:text-4xl">
                  10M+
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Lignes de Code Livrées
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="demo-apps"
        aria-labelledby="demo-apps-title"
        className="pb-20 sm:pb-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[var(--papo-surface)] shadow-2xl h-72 sm:h-96">
              <iframe
                src="https://www.youtube-nocookie.com/embed/eFfVT_0YNgc"
                title="Démonstration des applications PAPO"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />

            <div className="pointer-events-none absolute top-6 left-6 z-10 rounded-xl bg-[var(--papo-background)]/80 p-3 sm:top-8 sm:left-8">
              <p className="text-xs font-medium text-gray-300">
                Démonstration Produit
              </p>
              <h2
                id="demo-apps-title"
                className="mt-1 text-xl font-bold text-white sm:text-2xl"
              >
                Aperçu de nos Applications
              </h2>
            </div>

            <div className="absolute right-6 bottom-6 z-10 sm:right-8 sm:bottom-8">
<Link
                href="https://www.youtube.com/watch?v=eFfVT_0YNgc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-orange)] px-5 py-2.5 text-xs font-extrabold text-[var(--papo-background)] shadow-lg transition hover:bg-[var(--papo-orange-hover)]"
              >
                <span aria-hidden="true">▶</span>
                <span>Regarder sur YouTube</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="radar-faq-title"
        className="border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 text-center shadow-2xl sm:p-9 lg:col-span-5">
              <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[10px] font-bold tracking-wider text-[var(--papo-orange)] uppercase">
                Matrice de Compétences
              </span>

              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                Cartographie Tech Full-Stack
              </h3>

              <div className="my-6 flex justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 260"
                  className="h-60 w-full max-w-[290px]"
                >
                  <polygon
                    points="150,35 235,84 235,182 150,231 65,182 65,84"
                    fill="none"
                    stroke="var(--papo-white)"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />
                  <polygon
                    points="150,65 209,99 209,167 150,201 91,167 91,99"
                    fill="none"
                    stroke="var(--papo-white)"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />
                  <polygon
                    points="150,95 183,114 183,152 150,171 117,152 117,114"
                    fill="none"
                    stroke="var(--papo-white)"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />

                  <line
                    x1="150"
                    y1="35"
                    x2="150"
                    y2="231"
                    stroke="var(--papo-white)"
                    strokeOpacity="0.1"
                  />
                  <line
                    x1="65"
                    y1="84"
                    x2="235"
                    y2="182"
                    stroke="var(--papo-white)"
                    strokeOpacity="0.1"
                  />
                  <line
                    x1="235"
                    y1="84"
                    x2="65"
                    y2="182"
                    stroke="var(--papo-white)"
                    strokeOpacity="0.1"
                  />

                  <polygon
                    points="150,45 224,90 218,173 150,218 82,173 78,92"
                    fill="var(--papo-orange)"
                    fillOpacity="0.22"
                    stroke="var(--papo-orange)"
                    strokeWidth="2"
                  />

                  <circle cx="150" cy="45" r="4" fill="var(--papo-orange)" />
                  <circle cx="224" cy="90" r="4" fill="var(--papo-orange)" />
                  <circle cx="218" cy="173" r="4" fill="var(--papo-orange)" />
                  <circle cx="150" cy="218" r="4" fill="var(--papo-orange)" />
                  <circle cx="82" cy="173" r="4" fill="var(--papo-orange)" />
                  <circle cx="78" cy="92" r="4" fill="var(--papo-orange)" />

                  <text
                    x="150"
                    y="22"
                    textAnchor="middle"
                    fill="var(--papo-light-text)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Frontend
                  </text>
                  <text
                    x="246"
                    y="84"
                    textAnchor="start"
                    fill="var(--papo-light-text)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Backend
                  </text>
                  <text
                    x="246"
                    y="188"
                    textAnchor="start"
                    fill="var(--papo-light-text)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Mobile
                  </text>
                  <text
                    x="150"
                    y="250"
                    textAnchor="middle"
                    fill="var(--papo-light-text)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    DevOps
                  </text>
                  <text
                    x="54"
                    y="188"
                    textAnchor="end"
                    fill="var(--papo-light-text)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Sécurité
                  </text>
                  <text
                    x="54"
                    y="84"
                    textAnchor="end"
                    fill="var(--papo-light-text)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    UX/UI
                  </text>
                </svg>
              </div>

              <div className="flex flex-wrap justify-center gap-2 border-t border-white/10 pt-5">
                {radarTechs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--papo-orange)]">
                <span>✦ Foire Aux Questions</span>
              </div>

              <h2
                id="radar-faq-title"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight"
              >
                Questions Fréquemment <br className="hidden sm:inline" />
                Posées
              </h2>

              <div className="space-y-3.5 pt-2">
                {pole04Faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className={`overflow-hidden rounded-2xl border transition ${
                        isOpen
                          ? "border-[var(--papo-orange)]/50 bg-[var(--papo-background)]"
                          : "border-white/10 bg-[var(--papo-background)]/70 hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-xs font-bold text-white sm:text-sm">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition ${
                            isOpen
                              ? "bg-[var(--papo-orange)] text-[var(--papo-background)]"
                              : "border border-white/15 bg-white/[0.04] text-gray-300"
                          }`}
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/10 px-5 pt-3 pb-4 text-xs leading-relaxed text-gray-300">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
  <Link 
                  href="#devis-projet"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-[var(--papo-background)] py-2 pr-2 pl-6 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[var(--papo-orange)]"
                >
                  <span>Lancer Votre Projet</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--papo-orange)] text-[var(--papo-background)] transition group-hover:translate-x-0.5">
                    »
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-8 shadow-xl sm:p-10 lg:col-span-6">
              <div>
                <div
                  aria-label="5 étoiles sur 5"
                  className="text-sm tracking-widest text-[var(--papo-orange)]"
                >
                  ★★★★★
                </div>

                <blockquote className="mt-5 text-base font-bold leading-relaxed text-white sm:text-lg">
                  &laquo; PAPO a livré notre solution sur-mesure en 8 semaines
                  — avec une qualité de code irréprochable et un
                  accompagnement au quotidien. &raquo;
                </blockquote>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--papo-orange)] text-xs font-extrabold text-[var(--papo-background)]">
                    AD
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">Amara Diallo</p>
                    <p className="text-xs text-gray-400">
                      Directeur Général — Afrolaunch
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[var(--papo-orange)]/15 px-3 py-1 text-[11px] font-bold text-[var(--papo-orange)]">
                  Client Vérifié
                </span>
              </div>
            </article>

            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--papo-orange)] p-8 text-[var(--papo-background)] shadow-2xl sm:p-10 lg:col-span-6">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--papo-background)]/10">
                  <Rocket aria-hidden="true" className="h-5 w-5 text-[var(--papo-background)]" />
                </span>

                <h3 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl lg:leading-tight">
                  Prêt à concrétiser votre prochain projet ?
                </h3>

                <p className="mt-3 max-w-md text-xs font-medium leading-relaxed text-[var(--papo-background)]/85 sm:text-sm">
                  Rejoignez les dizaines d&apos;organisations qui s&apos;appuient
                  sur l&apos;ingénierie PAPO pour bâtir leurs solutions
                  numériques.
                </p>
              </div>

              <div className="mt-8">
  <Link 
                  href="#devis-projet"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--papo-background)] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--papo-palette-131a33)]"
                >
                  <span>Démarrer Maintenant</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="devis-projet"
        aria-labelledby="quote-form-title"
        className="scroll-mt-20 border-t border-white/10 bg-[var(--papo-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="rounded-3xl border border-white/10 bg-[var(--papo-background)] p-7 shadow-2xl sm:p-10 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-3.5 py-1 text-[11px] font-semibold text-[var(--papo-orange)]">
                <span>✈ Demande de Devis</span>
              </span>

              <h2
                id="quote-form-title"
                className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Concevons Votre Projet
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                Décrivez vos besoins, notre équipe vous répond avec une
                estimation détaillée sous 24h.
              </p>

              <form className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-gray-300">
                    Prénom &amp; Nom <span className="text-[var(--papo-orange)]">*</span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Amara Diallo"
                      required
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--papo-surface)] px-4 py-2.5 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)] sm:text-sm"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-gray-300">
                    Adresse Email <span className="text-[var(--papo-orange)]">*</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@entreprise.com"
                      required
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--papo-surface)] px-4 py-2.5 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)] sm:text-sm"
                    />
                  </label>
                </div>

                <label className="block text-xs font-semibold text-gray-300">
                  Numéro de Téléphone <span className="text-[var(--papo-orange)]">*</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    required
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--papo-surface)] px-4 py-2.5 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)] sm:text-sm"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-300">
                  Type de Prestation
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--papo-surface)] px-4 py-2.5 text-xs text-white outline-none transition focus:border-[var(--papo-orange)] sm:text-sm"
                  >
                    <option value="Développement Web & Mobile">
                      Développement Web &amp; Mobile
                    </option>
                    <option value="TMA & Maintenance">
                      TMA &amp; Maintenance
                    </option>
                    <option value="API & Cloud DevOps">
                      API &amp; Cloud DevOps
                    </option>
                    <option value="Développement Web Sur-Mesure">
                      Développement Web Sur-Mesure
                    </option>
                    <option value="Application Mobile iOS & Android">
                      Application Mobile iOS &amp; Android
                    </option>
                    <option value="TMA & Maintenance Évolutive">
                      TMA &amp; Maintenance Évolutive
                    </option>
                    <option value="Architecture Cloud & DevOps">
                      Architecture Cloud &amp; DevOps
                    </option>
                  </select>
                </label>

                <label className="block text-xs font-semibold text-gray-300">
                  Délai estimé
                  <select
                    value={estimatedDelay}
                    onChange={(e) => setEstimatedDelay(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--papo-surface)] px-4 py-2.5 text-xs text-white outline-none transition focus:border-[var(--papo-orange)] sm:text-sm"
                  >
                    <option value="Moins d'1 mois (MVP)">
                      Moins d&apos;1 mois (MVP)
                    </option>
                    <option value="1 à 2 mois">1 à 2 mois</option>
                    <option value="3 mois et plus">3 mois et plus</option>
                  </select>
                </label>

                <div>
                  <span className="block text-xs font-semibold text-gray-300">
                    Fourchette Budgétaire
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2.5">
                    {budgets.map((budget) => {
                      const isSelected = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setSelectedBudget(budget)}
                          className={`rounded-xl border px-3 py-2 text-[11px] font-bold transition ${
                            isSelected
                              ? "border-[var(--papo-orange)] bg-[var(--papo-orange)] text-[var(--papo-background)]"
                              : "border-white/10 bg-[var(--papo-surface)] text-gray-300 hover:border-white/25"
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-white">
                      Frais d&apos;étude &amp; cadrage projet
                    </p>
                    <p className="text-[11px] text-gray-300">
                      Tarif synchronisé avec l&apos;administration
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[var(--papo-orange)]">
                    1000 XAF
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-gray-300">
                    Mode de Paiement <span className="text-[var(--papo-orange)]">*</span>
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("mtn")}
                      className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                        paymentMethod === "mtn"
                          ? "border-[var(--papo-orange)] bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]"
                          : "border-white/10 bg-[var(--papo-surface)] text-gray-300 hover:border-white/25"
                      }`}
                    >
                      MTN Mobile Money
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("orange")}
                      className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                        paymentMethod === "orange"
                          ? "border-[var(--papo-orange)] bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]"
                          : "border-white/10 bg-[var(--papo-surface)] text-gray-300 hover:border-white/25"
                      }`}
                    >
                      Orange Money
                    </button>
                  </div>
                </div>

                <label className="block text-xs font-semibold text-gray-300">
                  Numéro de téléphone de paiement{" "}
                  <span className="text-[var(--papo-orange)]">*</span>
                  <input
                    type="tel"
                    value={paymentPhone}
                    onChange={(e) => setPaymentPhone(e.target.value)}
                    placeholder="6XX XXX XXX"
                    required
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[var(--papo-surface)] px-4 py-2.5 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)] sm:text-sm"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--papo-orange)] px-6 py-3.5 text-xs font-extrabold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)]"
                >
                  <span>Payer 1000 XAF &amp; Envoyer</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[var(--papo-background)] p-2.5 shadow-2xl h-72 sm:h-96">
                <Image
                  fill
                  src="/images/herosections/vision.jpeg"
                  alt="Architecture logicielle sur-mesure PAPO"
                  className="rounded-2xl object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[var(--papo-background)] px-4 py-3 shadow-lg">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--papo-orange)]/15 text-xs font-extrabold text-[var(--papo-orange)]">
                    ✓
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Demande Traitée
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Réponse garantie sous 24h
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
    <Link 
                    href="/poles/pole2"
                    className="rounded-full border border-white/10 bg-[var(--papo-background)] px-4 py-2 text-xs font-semibold text-gray-300 transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]"
                  >
                    Pôle 02 — Talents
                  </Link>
    <Link 
                    href="/poles/pole3"
                    className="rounded-full border border-white/10 bg-[var(--papo-background)] px-4 py-2 text-xs font-semibold text-gray-300 transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)]"
                  >
                    Pôle 03 — Incubation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}