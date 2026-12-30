"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer"
import {
  Asterisk,
  Check,
  Rocket,
  Star,
  Briefcase,
  Code2,
  Server,
  GraduationCap,
  Smartphone,
  MessageSquare,
  User,
  Globe,
  Crosshair,
  Eye,
  Target,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Zap,
  BookOpen,
  UserCheck,
  Users,
} from "lucide-react";
import { poles } from "../data/poles";
import { talents } from "../data/talent";
import Image from "next/image";
import Link from "next/link";

const testimonialCompanyIcons = [
  "/images/temoignages/afriland.jpg",
  "/images/temoignages/njoyaglobal.jpg",
  "/images/temoignages/fintech.jpg",
];

export default function Home() {
  const [ouvert, setOuvert] = useState<number | null>(null);
  const basculer = (index: number) => {
    setOuvert(ouvert === index ? null : index);
  };
  const [indexActif, setIndexActif] = useState(0);
  const [enPause, setEnPause] = useState(false);

  const totalSlides = 4;
  const [testimonialAvatars, setTestimonialAvatars] = useState(() =>
    talents.slice(0, totalSlides).map(({ avatar }) => avatar),
  );
  const [upowaIcon, setUpowaIcon] = useState(testimonialCompanyIcons[0]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setTestimonialAvatars(
        Array.from(
          { length: totalSlides },
          () => talents[Math.floor(Math.random() * talents.length)].avatar,
        ),
      );
      setUpowaIcon(
        testimonialCompanyIcons[
          Math.floor(Math.random() * testimonialCompanyIcons.length)
        ],
      );
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [totalSlides]);

  useEffect(() => {
    if (enPause) return;
    const timer = setInterval(() => {
      setIndexActif((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [enPause]);

  const precedent = () => {
    setIndexActif((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const suivant = () => {
    setIndexActif((prev) => (prev + 1) % totalSlides);
  };

  return (
    <div className="">
      <Navbar />
      <HeroSection />
      <section id="ecosystem" className="w-full scroll-mt-16 bg-[var(--papo-background)] py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-6">
            <Asterisk className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5]" />
            <span className="text-xs font-semibold text-gray-200">
              Notre écosystème
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <h2 className="text-3xl text-white sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] max-w-lg">
              Quatre pôles, une synergie gagnante
            </h2>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed max-w-md lg:pb-1">
              Chaque pôle intervient à une étape clé de votre parcours, en
              synergie avec les autres, pour vous offrir un accompagnement
              complet.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {poles.map(
              ({
                id,
                href,
                titre,
                description,
                icon: Icon,
                iconStyle,
                cardBg,
                titleColor,
                descColor,
                btnBg,
              }) => (
                <div key={id} className="flex flex-col">
                  {/* Carte principale */}
                  <div
                    className={`${cardBg} rounded-[28px] p-7 sm:p-8 flex-1 flex flex-col min-h-85 transition-transform duration-300 hover:-translate-y-1`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${iconStyle}`}
                    >
                      <Icon className="w-6 h-6 stroke-2" />
                    </div>

                    <h3
                      className={`text-xl font-bold leading-snug mb-4 ${titleColor}`}
                    >
                      {titre}
                    </h3>

                    <p className={`text-[13.5px] leading-relaxed ${descColor}`}>
                      {description}
                    </p>
                  </div>

                  {/* Bouton pilule détaché */}
                  <div className="mt-3.5">
                    <Link
                      href={href}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${btnBg}`}
                    >
                      <span>En savoir plus</span>
                      <span aria-hidden="true" className="text-sm leading-none">
                        »
                      </span>
                    </Link>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-palette-0b0f1c)] py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-0.5 bg-[var(--papo-orange)] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                Le problème réel
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.15] mb-5">
              90 % des startups échouent par manque d&apos;exécution, pas d&apos;idées.
            </h2>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed mb-8 max-w-xl">
              Le marché africain ne pardonne pas l&apos;amateurisme. Les bonnes idées
              restent bloquées faute d&apos;un partenaire technique et stratégique
              fiable.
            </p>

            <div className="flex flex-col gap-3.5">
              <div className="relative overflow-hidden bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl p-4 sm:p-5 pl-6 transition-colors hover:border-white/20">
                <span
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--papo-orange)]"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white mb-1">
                      Je ne sais pas par où commencer
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
                      Notre incubateur vous guide de l’idée au MVP en 6 étapes
                      claires.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl p-4 sm:p-5 pl-6 transition-colors hover:border-white/20">
                <span
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--papo-orange)]"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white mb-1">
                      Je ne trouve pas les bons développeurs
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
                      Accès à notre réseau de 45+ experts locaux évalués et
                      certifiés.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl p-4 sm:p-5 pl-6 transition-colors hover:border-white/20">
                <span
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--papo-orange)]"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white mb-1">
                      Mon site plante sous la charge
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
                      Infrastructure cloud haute disponibilité, uptime 99.9%
                      certifié.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4 lg:mt-16">
            <div className="relative overflow-hidden bg-[var(--papo-surface-raised)] border border-white/10 rounded-2xl p-7 sm:p-9">
              <div
                className="w-32 h-32 rounded-full bg-[var(--papo-green)]/15 absolute -bottom-8 -right-6 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <span className="block text-4xl sm:text-5xl font-extrabold text-[var(--papo-green)] tracking-tight mb-3">
                  70%
                </span>
                <p className="text-sm sm:text-[15px] text-gray-300 leading-relaxed max-w-md">
                  des startups africaines échouent dans les 3 premières années,
                  faute d&apos;accompagnement stratégique et technique adapté.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 border-t-2 border-t-[var(--papo-green)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5">
                <span className="block text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                  80%
                </span>
                <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
                  de nos projets incubés lancés avec succès
                </p>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5">
                <span className="block text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                  12
                </span>
                <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed">
                  semaines en moyenne de l’idée au MVP
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-background)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="w-full h-64 sm:h-72 rounded-3xl overflow-hidden border border-white/10 bg-[var(--papo-surface-raised)]">
              <Image
                src="/images/firstlanding.jpg"
                alt="Technologie et intelligence artificielle PAPO"
                className="w-full h-full object-cover"
               width={800} height={600} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[var(--papo-green)] rounded-3xl p-7 min-h-52.5 flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-[var(--papo-background)]/80 flex items-center justify-center mb-3">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                  1 950+
                </span>
                <p className="text-xs sm:text-[13px] font-semibold text-[var(--papo-background)]/80 leading-snug">
                  Projets livrés
                  <br />
                  avec succès
                </p>
              </div>

              <div className="w-full h-52 sm:h-auto min-h-52.5 rounded-3xl overflow-hidden border border-white/10 bg-[var(--papo-surface-raised)]">
                <Image
                  src="/images/secondlanding.jpg"
                  alt="Innovation Hub PAPO"
                  className="w-full h-full object-cover"
                 width={800} height={600} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-6">
                <Asterisk className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5]" />
                <span className="text-xs font-semibold text-gray-200">
                  Notre identité
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] mb-5">
                PAPO, votre partenaire de bout en bout.
              </h2>

              <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed mb-8 max-w-xl">
                Pas une agence comme les autres. Un partenaire stratégique et
                opérationnel qui reste à vos côtés — de la première idée
                jusqu’aux résultats mesurables.
              </p>

              <div className="flex flex-wrap items-center gap-6 mb-10">
                <Link
                  href="/apropos/quisommesnous"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white/5 border border-[var(--papo-orange)] ring-1 ring-[var(--papo-orange)] text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <span>En savoir plus</span>
                  <span className="w-7 h-7 rounded-full bg-[var(--papo-orange)] text-white flex items-center justify-center font-bold text-sm">
                    »
                  </span>
                </Link>

                <div className="flex items-center gap-3">
                  <Image
                    src="/images/notreeffectifs/aboubakar-nkouandou.webp"
                    alt="NKouandou Aboubakar"
                    className="w-11 h-11 rounded-full object-cover border border-white/20 bg-[var(--papo-surface-raised)]"
                   width={800} height={600} />
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">
                      NKouandou Aboubakar
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">CEO - PAPO</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-[20px] p-6 flex flex-col justify-center">
                <div className="flex items-center gap-1 mb-2.5">
                  <Star className="w-4 h-4 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                  <Star className="w-4 h-4 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                  <Star className="w-4 h-4 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                  <Star className="w-4 h-4 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                  <Star className="w-4 h-4 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                </div>
                <div className="flex items-baseline gap-1.5 mb-1.5">
                  <span className="text-3xl font-extrabold text-white tracking-tight">
                    4.9
                  </span>
                  <span className="text-sm font-medium text-gray-400">
                    / 5.0
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-medium">
                  Note moyenne clients
                </p>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-[20px] p-6 flex flex-col justify-between">
                <h3 className="text-sm font-bold text-white mb-4">
                  Expertises clés
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-200">
                    Cloud
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-200">
                    DevOps
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-200">
                    Data &amp; BI
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-200">
                    Mobile
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-200">
                    Cybersécurité
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-200">
                    IA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-palette-0b0f1c)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-6">
                <Asterisk className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5]" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-200">
                  Nos services
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] max-w-lg">
                Les meilleurs conseillers en affaires modernes
              </h2>
            </div>

            <div className="lg:pb-1">
              <Link
                href="/apropos/nosrealisations"
                className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white/5 ring-2 ring-[var(--papo-orange)] text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <span>Voir tous les services</span>
                <span className="w-7 h-7 rounded-full bg-[var(--papo-orange)] text-[var(--papo-ink)] flex items-center justify-center font-bold text-sm">
                  »
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 flex-1 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5 text-[var(--papo-green)] stroke-2" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      Conseil IT &amp;
                      <br />
                      Stratégie Digitale
                    </h3>
                  </div>

                  <ul className="space-y-3 mb-7">
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Audit et roadmap technologique</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Transformation digitale des processus métiers</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <Link
                    href="/poles/pole1"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-[var(--papo-green)] hover:text-[var(--papo-ink)] hover:border-[var(--papo-green)] transition-colors"
                  >
                    <span>En savoir plus</span>
                    <span aria-hidden="true">»</span>
                  </Link>
                </div>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 flex-1 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                      <Code2 className="w-5 h-5 text-[var(--papo-orange)] stroke-2" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      Développement
                      <br />
                      &amp; Intégration
                    </h3>
                  </div>

                  <ul className="space-y-3 mb-7">
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Applications web et mobiles sur mesure</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>APIs, interconnexions et automatisation</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <Link
                    href="/poles/pole2#process-sourcing-title"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-[var(--papo-green)] hover:text-[var(--papo-ink)] hover:border-[var(--papo-green)] transition-colors"
                  >
                    <span>En savoir plus</span>
                    <span aria-hidden="true">»</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-[28px] overflow-hidden border border-white/10 bg-[var(--papo-surface-raised)] flex flex-col min-h-105">
              <div className="relative flex-1 min-h-70 overflow-hidden">
                <Image
                  src="/images/herosections/vision.jpeg"
                  alt="Innovation Hub Advanced Incubation Lab"
                  className="w-full h-full object-cover"
                 width={800} height={600} />
              </div>
              <div className="bg-[var(--papo-green)] px-6 py-7 text-center">
                <p className="text-sm font-bold text-gray-800 mb-1">
                  Besoin de services sur mesure ?
                </p>
                <Link
                  href="/contact"
                  className="inline-block text-sm font-extrabold text-[var(--papo-orange)] underline decoration-[var(--papo-orange)] decoration-2 underline-offset-4 hover:opacity-80 transition-opacity"
                >
                  Contactez-nous
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 flex-1 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                      <Server className="w-5 h-5 text-sky-400 stroke-2" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      Infrastructure
                      <br />
                      &amp; Cloud Souverain
                    </h3>
                  </div>

                  <ul className="space-y-3 mb-7">
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Hébergement sécurisé et haute disponibilité</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Administration de systèmes et monitoring 24/7</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <Link
                    href="/poles/pole3"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-[var(--papo-green)] hover:text-[var(--papo-ink)] hover:border-[var(--papo-green)] transition-colors"
                  >
                    <span>En savoir plus</span>
                    <span aria-hidden="true">»</span>
                  </Link>
                </div>
              </div>
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 flex-1 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-[var(--papo-green)] stroke-2" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      Formation
                      <br />
                      &amp; Incubation
                    </h3>
                  </div>
                  <ul className="space-y-3 mb-7">
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Programmes de montée en compétences tech</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-300">
                      <Check className="w-4 h-4 text-[var(--papo-orange)] stroke-[2.5] mt-0.5 shrink-0" />
                      <span>Accompagnement startup et mentoring projet</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <Link
                    href="/poles/pole4"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-[var(--papo-green)] hover:text-[var(--papo-ink)] hover:border-[var(--papo-green)] transition-colors"
                  >
                    <span>En savoir plus</span>
                    <span aria-hidden="true">»</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-background)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-5 h-0.5 bg-[var(--papo-orange)] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                  6 services disponibles
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15]">
                Tout ce dont votre
                <br />
                projet <span className="text-[var(--papo-green)]">a besoin.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed max-w-md lg:pb-1">
              Combinez les services librement ou laissez notre équipe vous
              recommander la meilleure combinaison selon votre stade de
              développement.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between">
                <div className="relative h-56 sm:h-64 bg-[var(--papo-palette-0b151e)] border-b border-white/10 p-6 overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "48px 48px",
                    }}
                  />

                  <span className="relative z-10 inline-block px-3 py-1 rounded-full bg-[var(--papo-green)]/15 border border-[var(--papo-green)]/30 text-[10px] font-bold uppercase tracking-wider text-[var(--papo-green)]">
                    Service phare
                  </span>
                  <svg
                    viewBox="0 0 600 160"
                    className="w-full h-full absolute inset-0 pt-6"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 40 135 Q 160 115, 250 75 T 450 38 T 560 32"
                      stroke="var(--papo-green)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="95" cy="122" r="4" fill="var(--papo-green)" />
                    <circle cx="195" cy="96" r="4" fill="var(--papo-green)" />
                    <circle cx="310" cy="56" r="4" fill="var(--papo-green)" />
                    <circle
                      cx="445"
                      cy="38"
                      r="11"
                      stroke="var(--papo-green)"
                      strokeOpacity="0.35"
                      strokeWidth="2"
                    />
                    <circle cx="445" cy="38" r="5" fill="var(--papo-green)" />
                  </svg>
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-0.5 bg-[var(--papo-orange)]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                        Service 01
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                      Incubateur — De l&apos;Idée à la Solution
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6 max-w-2xl">
                      Accompagnement structuré en 5 phases : analyse marché,
                      stratégie, prototype, lancement et suivi de performance.
                      Idéal pour les porteurs de projets ambitieux.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-7">
                      <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-300">
                        Idéation
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-300">
                        Validation marché
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-300">
                        MVP
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-xs font-medium text-gray-300">
                        Suivi post-lancement
                      </span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                    >
                      <span>Découvrir l&apos;incubateur</span>
                      <span>→</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400">
                      Détails
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 bg-linear-to-b from-[var(--papo-palette-132a24)] to-[var(--papo-palette-0d1c1d)] border border-[var(--papo-green)]/25 rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[var(--papo-green)] mb-4">
                    • Multi-services
                  </span>

                  <h3 className="text-2xl sm:text-[28px] font-bold text-white leading-tight mb-4">
                    Votre projet
                    <br />
                    mérite mieux.
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-8">
                    Besoin d&apos;un accompagnement sur plusieurs fronts ? Notre
                    équipe vous compose un package sur mesure selon votre stade
                    et vos objectifs.
                  </p>
                </div>

                <div>
                  <Link
                    href="/apropos/nosrealisations"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--papo-green)] text-[var(--papo-ink)] text-xs sm:text-sm font-bold hover:brightness-95 transition-all"
                  >
                    <span>Voir le catalogue</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between">
                <div className="h-44 bg-[var(--papo-palette-0b151e)] border-b border-white/10 p-5 flex items-center justify-center gap-3">
                  <div className="w-24 bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl p-3 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--papo-green)]/20 text-[var(--papo-green)] flex items-center justify-center mb-2">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="w-12 h-1.5 bg-white/20 rounded mb-1.5" />
                    <div className="w-8 h-1.5 bg-white/10 rounded" />
                  </div>
                  <div className="w-24 bg-[var(--papo-surface-raised)] border border-[var(--papo-green)]/30 rounded-xl p-3 flex flex-col items-center shadow-lg">
                    <div className="w-8 h-8 rounded-full bg-[var(--papo-green)] text-[var(--papo-ink)] flex items-center justify-center mb-2">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <div className="w-12 h-1.5 bg-white/30 rounded mb-1.5" />
                    <div className="w-9 h-1.5 bg-[var(--papo-green)]/40 rounded" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-0.5 bg-[var(--papo-orange)]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                        Service 02
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      Placement de Talents IT
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                      Développeurs, designers, data scientists, managers IT.
                      Profils vérifiés, disponibles rapidement.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("te-sea:open-talent-help"))}
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                    >
                      <span>Explorer les talents</span>
                      <span>→</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400">
                      Détails
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between">
                <div className="h-44 bg-[var(--papo-palette-0b151e)] border-b border-white/10 p-5 flex items-center justify-center gap-3">
                  <div className="w-28 bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl p-3">
                    <div className="flex items-center gap-1 mb-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--papo-orange)]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--papo-green)]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    </div>
                    <div className="w-full h-1.5 bg-white/20 rounded mb-1.5" />
                    <div className="w-2/3 h-1.5 bg-white/10 rounded mb-2" />
                    <span className="inline-block px-1.5 py-0.5 rounded bg-[var(--papo-green)]/15 text-[9px] font-bold text-[var(--papo-green)]">
                      99.9% UP
                    </span>
                  </div>
                  <div className="w-20 h-20 rounded-2xl bg-[var(--papo-surface-raised)] border border-white/10 flex items-center justify-center">
                    <Globe className="w-7 h-7 text-[var(--papo-green)]" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-0.5 bg-[var(--papo-orange)]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                        Service 03
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">
                      Hébergement &amp; Apps Web
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                      Sites e-commerce, apps mobiles, infrastructure VPS cloud
                      ou serverless. 99.9% uptime garanti.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))}
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                    >
                      <span>Voir l&apos;offre</span>
                      <span>→</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400">
                      Détails
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between">
                <div className="h-44 bg-[var(--papo-palette-0b151e)] border-b border-white/10 p-5 flex flex-col items-center justify-center gap-2.5">
                  <div className="w-48 bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[var(--papo-green)]" />
                      <span className="text-[11px] font-semibold text-gray-200">
                        Mobile Money
                      </span>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-[var(--papo-green)]/20 text-[9px] font-bold text-[var(--papo-green)]">
                      200 OK
                    </span>
                  </div>

                  <div className="w-48 bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[var(--papo-orange)]" />
                      <span className="text-[11px] font-semibold text-gray-200">
                        SMS Gateway
                      </span>
                    </div>
                    <span className="text-[10px] font-medium text-gray-400">
                      Instant
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-0.5 bg-[var(--papo-orange)]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                        Service 04
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">
                      API Paiement &amp; SMS
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                      Mobile Money, Orange, Wave, carte bancaire. SMS
                      automatisés. Intégration simple, APIs documentées.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("te-sea:open-expert-help"))}
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                    >
                      <span>Tester les APIs</span>
                      <span>→</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400">
                      Détails
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-4 bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between">
                <div className="h-44 bg-[var(--papo-palette-0b151e)] border-b border-white/10 p-5 flex flex-col items-center justify-center">
                  <span className="px-3.5 py-1 rounded-full bg-[var(--papo-green)] text-[var(--papo-ink)] text-[11px] font-extrabold mb-3">
                    PAPO Academy
                  </span>
                  <div className="w-44 bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl p-3 space-y-2">
                    <div className="w-3/4 h-1.5 bg-white/25 rounded" />
                    <div className="w-1/2 h-1.5 bg-white/10 rounded" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-0.5 bg-[var(--papo-orange)]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                        Service 05
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">
                      Stages &amp; Formations
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                      Formations sur mesure, workshops intensifs et mentoring
                      individualisé. Compétences certifiées.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("te-sea:open-internship-help"))}
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                    >
                      <span>Voir les programmes</span>
                      <span>→</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400">
                      Détails
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 bg-[var(--papo-palette-0b151e)] border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col justify-between font-mono text-xs">
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--papo-green)]" />
                      </div>
                      <span className="text-[10px] text-gray-500">
                        tesea-dev — zsh
                      </span>
                    </div>

                    <div className="space-y-2 text-[11px] sm:text-xs leading-relaxed">
                      <p className="text-gray-300">
                        <span className="text-[var(--papo-orange)]">import</span> {"{ "}
                        <span className="text-white">TeSeaDev</span> {" }"}{" "}
                        <span className="text-[var(--papo-orange)]">from</span>{" "}
                        <span className="text-[var(--papo-green)]">
                          &apos;@tesea/engine&apos;
                        </span>
                      </p>
                      <p className="text-gray-300">
                        <span className="text-sky-400">const</span> client ={" "}
                        <span className="text-[var(--papo-orange)]">new</span>{" "}
                        <span className="text-white">TeSeaApp</span>({"{"}{" "}
                        scale:{" "}
                        <span className="text-[var(--papo-green)]">
                          &apos;enterprise&apos;
                        </span>{" "}
                        {"}"})
                      </p>
                      <p className="text-gray-300">
                        <span className="text-[var(--papo-orange)]">await</span>{" "}
                        client.deploy({"{"} stack:{" "}
                        <span className="text-[var(--papo-green)]">
                          &apos;sovereign&apos;
                        </span>{" "}
                        {"}"})
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-[var(--papo-green)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--papo-green)] animate-pulse" />
                    <span>Status: Deployed &amp; Production Ready</span>
                  </div>
                </div>

                <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-0.5 bg-[var(--papo-orange)]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                        Service 06
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                      Développement Sur Mesure
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-5">
                      Applications web, mobiles, APIs, backend — développées par
                      notre équipe de senior developers. Du brief au
                      déploiement.
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      <span className="px-2.5 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-[11px] font-medium text-gray-300">
                        React / Next.js
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-[11px] font-medium text-gray-300">
                        Flutter / Mobile
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-[11px] font-medium text-gray-300">
                        Node.js / Python
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[var(--papo-background)]/70 border border-white/10 text-[11px] font-medium text-gray-300">
                        Cloud &amp; APIs
                      </span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new Event("te-sea:open-project-help"),
                        )
                      }
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                    >
                      <span>Démarrer un projet</span>
                      <span>→</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400">
                      Détails
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-background)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="inline-flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-6">
                <Asterisk className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5]" />
                <span className="text-xs font-semibold text-gray-200">
                  Mission et Vision
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] mb-5">
                Notre mission, vision et valeurs
              </h2>

              <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed mb-8 max-w-lg">
                Découvrez nos stratégies innovantes qui aident les entreprises à
                améliorer leurs opérations, accroître leur rentabilité et
                atteindre une croissance à long terme dans un monde digital.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--papo-green)] text-[var(--papo-ink)] text-xs sm:text-sm font-bold hover:brightness-95 transition-all"
              >
                <span>Nous Contacter</span>
                <span aria-hidden="true" className="text-base leading-none">
                  »
                </span>
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-64 sm:h-80 lg:h-85 rounded-3xl overflow-hidden border border-white/10 bg-[var(--papo-surface-raised)]">
                <Image
                  src="/images/herosections/poles/solution-pole4.jpg"
                  alt="Infrastructure et vision industrielle PAPO"
                  className="w-full h-full object-cover"
                 width={800} height={600} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center mb-6">
                  <Crosshair className="w-6 h-6 text-[var(--papo-green)] stroke-2" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                  Entreprise — Mission
                </h3>

                <p className="text-xs sm:text-[13.5px] text-gray-400 leading-relaxed mb-7">
                  Fournir des solutions pratiques qui favorisent une croissance
                  durable.
                </p>
              </div>

              <ul className="space-y-3 pt-5 border-t border-white/10">
                <li className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-200 font-medium">
                  <Check className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0" />
                  <span>Solutions stratégiques axées client</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-200 font-medium">
                  <Check className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0" />
                  <span>Amélioration mesurable</span>
                </li>
              </ul>
            </div>

            <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6 text-[var(--papo-orange)] stroke-2" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                  Notre — Vision
                </h3>

                <p className="text-xs sm:text-[13.5px] text-gray-400 leading-relaxed mb-7">
                  Devenir un partenaire mondial de premier plan pour les
                  entreprises modernes.
                </p>
              </div>

              <ul className="space-y-3 pt-5 border-t border-white/10">
                <li className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-200 font-medium">
                  <Check className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0" />
                  <span>Leadership sur le marché</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-200 font-medium">
                  <Check className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0" />
                  <span>Excellence de classe mondiale</span>
                </li>
              </ul>
            </div>

            <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-[var(--papo-green)] stroke-2" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                  Entreprise — Valeurs
                </h3>

                <p className="text-xs sm:text-[13.5px] text-gray-400 leading-relaxed mb-7">
                  L&apos;intégrité, l&apos;innovation et l&apos;engagement
                  guident tout ce que nous faisons.
                </p>
              </div>

              <ul className="space-y-3 pt-5 border-t border-white/10">
                <li className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-200 font-medium">
                  <Check className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0" />
                  <span>Amélioration continue</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-200 font-medium">
                  <Check className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0" />
                  <span>Pratiques éthiques</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full bg-[var(--papo-background)]">
        <section className="w-full py-12 px-4 sm:px-6 lg:px-12 border-t border-b border-white/5">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500 mb-6">
              Ils nous font confiance
            </p>

            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
              <span className="text-base sm:text-lg font-bold text-gray-400 hover:text-white transition-colors select-none">
                PayAfrik
              </span>
              <span className="text-base sm:text-lg font-bold text-gray-400 hover:text-white transition-colors select-none">
                InnovTech
              </span>
              <span className="text-base sm:text-lg font-bold text-gray-400 hover:text-white transition-colors select-none">
                ShopLocal
              </span>
              <span className="text-base sm:text-lg font-bold text-gray-400 hover:text-white transition-colors select-none">
                Takymed
              </span>
            </div>
          </div>
        </section>

        <section className="w-full py-20 px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-5 h-0.5 bg-[var(--papo-orange)] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--papo-orange)]">
                  Questions fréquentes
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
                Vous avez des questions ?
              </h2>

              <p className="text-sm sm:text-[15px] text-gray-400">
                Nous répondons à vos interrogations les plus courantes.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-white/20">
                <button
                  type="button"
                  onClick={() => basculer(0)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-white pr-4">
                    Combien de temps faut-il pour lancer un MVP ?
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0 transition-transform duration-200 ${
                      ouvert === 0 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {ouvert === 0 && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5">
                    En moyenne, il faut entre 8 et 12 semaines pour passer de
                    l&apos;idée validée à un MVP fonctionnel prêt à être testé
                    par vos premiers utilisateurs.
                  </div>
                )}
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-white/20">
                <button
                  type="button"
                  onClick={() => basculer(1)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-white pr-4">
                    Quels types de profils pouvez-vous recruter ?
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0 transition-transform duration-200 ${
                      ouvert === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {ouvert === 1 && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5">
                    Nous recrutons et plaçons des développeurs fullstack,
                    mobile, designers UI/UX, ingénieurs DevOps, data scientists
                    ainsi que des chefs de projet IT.
                  </div>
                )}
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-white/20">
                <button
                  type="button"
                  onClick={() => basculer(2)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-white pr-4">
                    Proposez-vous un accompagnement post-lancement ?
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0 transition-transform duration-200 ${
                      ouvert === 2 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {ouvert === 2 && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5">
                    Oui, nous assurons la maintenance évolutive, le monitoring
                    technique 24/7, l&apos;optimisation des performances ainsi
                    que le suivi stratégique après la mise en ligne.
                  </div>
                )}
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-white/20">
                <button
                  type="button"
                  onClick={() => basculer(3)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-white pr-4">
                    Comment se déroule la première rencontre ?
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--papo-green)] stroke-[2.5] shrink-0 transition-transform duration-200 ${
                      ouvert === 3 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {ouvert === 3 && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5">
                    Il s&apos;agit d&apos;un échange stratégique gratuit de 30
                    minutes pour comprendre vos besoins, évaluer la faisabilité
                    technique et vous proposer une feuille de route claire.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-[var(--papo-palette-0b0f1c)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] max-w-md">
                Des résultats mesurables, pas des promesses.
              </h2>

              <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed max-w-md lg:pb-1">
                Nos clients ne cherchent pas un prestataire, mais un moteur de
                croissance. Voici l&apos;impact de nos dernières collaborations.
              </p>
            </div>

            <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 mb-8 overflow-hidden">
              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-[var(--papo-green)] tracking-tight mb-1.5">
                  80%
                </span>
                <p className="text-xs sm:text-[13px] text-gray-400">
                  Projets incubés lancés avec succès
                </p>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-[var(--papo-green)] tracking-tight mb-1.5">
                  150+
                </span>
                <p className="text-xs sm:text-[13px] text-gray-400">
                  Clients satisfaits en Afrique
                </p>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-[var(--papo-green)] tracking-tight mb-1.5">
                  12
                </span>
                <p className="text-xs sm:text-[13px] text-gray-400">
                  Semaines idée → MVP
                </p>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-[var(--papo-green)] tracking-tight mb-1.5">
                  99.9%
                </span>
                <p className="text-xs sm:text-[13px] text-gray-400">
                  Uptime garanti
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-52.5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)] mb-2">
                    FINTECH · DOUALA
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Startup Paiement Mobile
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                    Refonte complète + intégration MTN MoMo et Orange Money.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <span className="text-sm font-bold text-[var(--papo-green)]">
                    +400% de rétention
                  </span>
                </div>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-52.5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)] mb-2">
                    LOGISTIQUE · YAOUNDÉ
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Service de Livraison Urbaine
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                    Système de tracking temps-réel et dispatch automatisé.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <span className="text-sm font-bold text-[var(--papo-green)]">
                    -30% temps de livraison
                  </span>
                </div>
              </div>

              <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-52.5 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[var(--papo-orange)] mb-2">
                    E-COMMERCE · CAMEROUN
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Marketplace Locale
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-6">
                    Plateforme multi-vendeurs avec paiement Mobile Money
                    intégré.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <span className="text-sm font-bold text-[var(--papo-green)]">
                    +200% transactions/mois
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="w-full bg-[var(--papo-background)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-widest text-[var(--papo-green)] mb-3">
                BLOG &amp; INSIGHTS
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] mb-3">
                Dernières actualités
              </h2>

              <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed max-w-lg">
                Explorez nos annonces officielles, retours d&apos;expérience,
                dossiers techniques et opportunités d&apos;incubation.
              </p>
            </div>

            <div className="lg:pb-1">
              <Link
                href="/actualites"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs sm:text-sm font-semibold text-white hover:bg-[var(--papo-green)] hover:text-[var(--papo-ink)] hover:border-[var(--papo-green)] transition-colors"
              >
                <span>Voir tout le blog</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <article className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-full h-56 overflow-hidden bg-[var(--papo-palette-0b151e)]">
                  <Image
                    src="/images/actualités/ceremonie.webp"
                    alt="Cérémonie officielle de remise des attestations aux incubés de PAPO"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                   width={800} height={600} />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                    <span className="text-[var(--papo-orange)]">FORMATIONS</span>
                    <span className="text-gray-500">· 3 min</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-2.5">
                    Cérémonie officielle de remise des attestations aux incubés
                    de PAPO
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed line-clamp-3">
                    Une étape marquante franchie avec succès : retour en images
                    sur la cérémonie de remise des attestations aux porteurs de
                    projets ayant complété leur parcours d&apos;incubation au
                    sein de notre...
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-400">Équipe PAPO</span>
                <Link
                  href="/blog/ceremonie-officielle-remise-attestations-incubes-papo"
                  className="font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                >
                  Lire →
                </Link>
              </div>
            </article>

            <article className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-full h-56 overflow-hidden bg-[var(--papo-palette-0b151e)]">
                  <Image
                    src="/images/actualités/lancement.avif"
                    alt="Lancement des Bootcamps 2026 Fullstack et IA"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                   width={800} height={600} />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                    <span className="text-[var(--papo-orange)]">FORMATIONS</span>
                    <span className="text-gray-500">· 4 min</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-2.5">
                    Lancement des Bootcamps 2026 : Formez-vous aux métiers du
                    Fullstack et de l&apos;IA
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed line-clamp-3">
                    PAPO ouvre les inscriptions pour sa nouvelle cohorte
                    intensive de formation pratique aux technologies modernes du
                    web et de l&apos;intelligence artificielle.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-400">Samba Nkouam</span>
                <Link
                  href="/blog/lancement-bootcamps-2026-fullstack-ia"
                  className="font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                >
                  Lire →
                </Link>
              </div>
            </article>

            <article className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="w-full h-56 overflow-hidden bg-[var(--papo-palette-0b151e)]">
                  <Image
                    src="/images/actualités/incubation.avif"
                    alt="Incubation PAPO 5 nouvelles startups"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                   width={800} height={600} />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                    <span className="text-[var(--papo-orange)]">INCUBATION</span>
                    <span className="text-gray-500">· 3 min</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-2.5">
                    Incubation PAPO : 5 nouvelles startups intègrent notre
                    studio de projets
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed line-clamp-3">
                    Découvrez les 5 pépites sélectionnées pour la cohorte
                    d&apos;incubation PAPO, allant de la Fintech à
                    l&apos;AgriTech et la logistique connectée.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-400">Équipe Direction PAPO</span>
                <Link
                  href="/blog/incubation-papo-5-nouvelles-startups-studio"
                  className="font-bold text-white hover:text-[var(--papo-green)] transition-colors"
                >
                  Lire →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-palette-0b101d)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 mb-5">
              <Asterisk className="w-4 h-4 text-[var(--papo-green)] stroke-[2.5]" />
              <span className="text-xs font-semibold text-gray-200">
                Témoignages
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] mb-4">
              Ce que disent nos clients satisfaits
            </h2>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed">
              Nos clients partagent des expériences positives, soulignant notre
              expertise, nos solutions fiables et les résultats constants de
              leur expérience.
            </p>
          </div>

          <div
            className="overflow-hidden mb-10"
            onMouseEnter={() => setEnPause(true)}
            onMouseLeave={() => setEnPause(false)}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${indexActif * 100}%)` }}
            >
              <div className="w-full shrink-0 px-1">
                <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-9 max-w-3xl mx-auto flex flex-col justify-between min-h-67.5">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-serif font-black text-[var(--papo-green)] leading-none select-none">
                        “
                      </span>
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                          <Image
                            src="/images/temoignages/afriland.jpg"
                            alt="Afriland First Bank"
                            className="w-full h-full object-cover"
                           width={800} height={600} />
                        </div>
                        <span className="text-xs font-extrabold uppercase tracking-wide text-[var(--papo-orange)] leading-tight">
                          AFRILAND FIRST BANK
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                      &quot;La collaboration avec PAPO a été exemplaire. Leur
                      expertise technique et leur rigueur opérationnelle nous
                      ont permis de franchir un cap majeur.&quot;
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonialAvatars[0]}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover border border-white/15 bg-[var(--papo-background)]"
                       width={800} height={600} />
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">
                          Fetouop Aminatou
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Directeur des Opérations — Afriland
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--papo-background)]/80 border border-white/10 shrink-0">
                      <Star className="w-3.5 h-3.5 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                      <span className="text-xs font-bold text-white">5.0</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full shrink-0 px-1">
                <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-9 max-w-3xl mx-auto flex flex-col justify-between min-h-67.5">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-serif font-black text-[var(--papo-green)] leading-none select-none">
                        “
                      </span>
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                          <Image
                            src="/images/temoignages/njoyaglobal.jpg"
                            alt="Njoya Global Holdings"
                            className="w-full h-full object-cover"
                           width={800} height={600} />
                        </div>
                        <span className="text-xs font-bold text-[var(--papo-orange)] leading-tight">
                          Njoya global holdings
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                      &quot;La collaboration avec PAPO a été exemplaire. Leur
                      expertise technique et leur rigueur opérationnelle nous
                      ont permis de franchir un cap majeur.&quot;
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonialAvatars[1]}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover border border-white/15 bg-[var(--papo-background)]"
                       width={800} height={600} />
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">
                          Njoya
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Directeur des Opérations — Njoya Global
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--papo-background)]/80 border border-white/10 shrink-0">
                      <Star className="w-3.5 h-3.5 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                      <span className="text-xs font-bold text-white">5.0</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full shrink-0 px-1">
                <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-9 max-w-3xl mx-auto flex flex-col justify-between min-h-67.5">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-serif font-black text-[var(--papo-green)] leading-none select-none">
                        “
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                          <Image
                            src={upowaIcon}
                            alt="Upowa"
                            className="w-full h-full object-cover"
                           width={800} height={600} />
                        </div>
                        <span className="text-sm font-extrabold tracking-tight text-sky-400">
                          upowa
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                      &quot;Travailler avec PAPO a été une expérience
                      formidable. L&apos;équipe est réactive, professionnelle et
                      les résultats parlent d&apos;eux-mêmes. Je recommande
                      vivement.&quot;
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonialAvatars[2]}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover border border-white/15 bg-[var(--papo-background)]"
                       width={800} height={600} />
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">
                          nsangou oudou
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">DG upowa</p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--papo-background)]/80 border border-white/10 shrink-0">
                      <Star className="w-3.5 h-3.5 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                      <span className="text-xs font-bold text-white">4.8</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full shrink-0 px-1">
                <div className="bg-[var(--papo-surface-raised)] border border-white/10 rounded-3xl p-7 sm:p-9 max-w-3xl mx-auto flex flex-col justify-between min-h-67.5">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-serif font-black text-[var(--papo-green)] leading-none select-none">
                        “
                      </span>
                      <div className="flex items-center gap-2.5">
                        <Image
                          src="/images/temoignages/fintech.jpg"
                          alt="PayAfrik Fintech"
                          className="w-9 h-9 rounded-lg object-cover border border-white/10 bg-white/5"
                          width={800}
                          height={600}
                        />
                        <span className="text-xs font-extrabold uppercase tracking-wide text-[var(--papo-orange)] leading-tight">
                          PAYAFRIK FINTECH
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                      &quot;Grâce à l&apos;équipe PAPO, nous avons déployé
                      notre passerelle Mobile Money en un temps record avec une
                      disponibilité irréprochable.&quot;
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonialAvatars[3]}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover border border-white/15 bg-[var(--papo-background)]"
                        width={800}
                        height={600}
                      />
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">
                          Kamga Michel
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          CTO — PayAfrik
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--papo-background)]/80 border border-white/10 shrink-0">
                      <Star className="w-3.5 h-3.5 text-[var(--papo-orange)] fill-[var(--papo-orange)]" />
                      <span className="text-xs font-bold text-white">5.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIndexActif(0)}
                aria-label="Témoignage 1"
                className={`h-2 rounded-full transition-all ${
                  indexActif === 0
                    ? "w-7 bg-[var(--papo-green)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
              <button
                type="button"
                onClick={() => setIndexActif(1)}
                aria-label="Témoignage 2"
                className={`h-2 rounded-full transition-all ${
                  indexActif === 1
                    ? "w-7 bg-[var(--papo-green)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
              <button
                type="button"
                onClick={() => setIndexActif(2)}
                aria-label="Témoignage 3"
                className={`h-2 rounded-full transition-all ${
                  indexActif === 2
                    ? "w-7 bg-[var(--papo-green)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
              <button
                type="button"
                onClick={() => setIndexActif(3)}
                aria-label="Témoignage 4"
                className={`h-2 rounded-full transition-all ${
                  indexActif === 3
                    ? "w-7 bg-[var(--papo-green)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={precedent}
                aria-label="Témoignage précédent"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 stroke-2" />
              </button>

              <button
                type="button"
                onClick={suivant}
                aria-label="Témoignage suivant"
                className="w-10 h-10 rounded-full bg-[var(--papo-green)] text-[var(--papo-ink)] flex items-center justify-center hover:brightness-95 transition-all"
              >
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[var(--papo-background)] py-20 px-4 sm:px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-0.5 bg-[var(--papo-green)] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--papo-green)]">
                Commençons maintenant
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15] mb-5 max-w-lg">
              Votre projet mérite un vrai partenaire.
            </h2>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed mb-8 max-w-lg">
              Parlez-nous de votre idée en 5 minutes. Notre équipe vous répond
              sous 48h avec une première analyse gratuite et sans engagement.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("te-sea:open-expert-help"))}
                className="px-6 py-3 rounded-full bg-[var(--papo-green)] text-[var(--papo-ink)] text-xs sm:text-sm font-bold hover:brightness-95 transition-all"
              >
                Réserver un appel gratuit
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))}
                className="px-6 py-3 rounded-full bg-white/5 border border-white/15 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Soumettre un projet
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-4">
              Accès direct aux formulaires &amp; services
            </span>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("te-sea:open-project-help"))}
                className="group bg-[var(--papo-surface-raised)] border border-white/10 hover:border-[var(--papo-green)]/40 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5 text-[var(--papo-green)] stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white group-hover:text-[var(--papo-green)] transition-colors">
                      Lancer un Projet / Devis
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Estimation et étude personnalisée sous 24h
                    </p>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:text-[var(--papo-green)] group-hover:translate-x-1 transition-all text-sm font-bold shrink-0">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("te-sea:open-training-help"))}
                className="group bg-[var(--papo-surface-raised)] border border-white/10 hover:border-[var(--papo-orange)]/40 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-[var(--papo-orange)] stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white group-hover:text-[var(--papo-orange)] transition-colors">
                      Inscription Formation &amp; Bootcamp
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Cursus certifiants de 1 à 6 mois avec paiement en ligne
                    </p>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:text-[var(--papo-orange)] group-hover:translate-x-1 transition-all text-sm font-bold shrink-0">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("te-sea:open-internship-help"))}
                className="group bg-[var(--papo-surface-raised)] border border-white/10 hover:border-[var(--papo-green)]/40 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5 text-[var(--papo-green)] stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white group-hover:text-[var(--papo-green)] transition-colors">
                      Candidature de Stage Professionnel
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Immersion pratique sur projets réels
                    </p>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:text-[var(--papo-green)] group-hover:translate-x-1 transition-all text-sm font-bold shrink-0">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("te-sea:open-talent-help"))}
                className="group bg-[var(--papo-surface-raised)] border border-white/10 hover:border-sky-400/40 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--papo-background)]/80 border border-white/5 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-sky-400 stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white group-hover:text-sky-400 transition-colors">
                      Recruter un Profil / Talent Tech
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Placement de développeurs, data analysts &amp; chefs de
                      projet
                    </p>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:text-sky-400 group-hover:translate-x-1 transition-all text-sm font-bold shrink-0">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}
