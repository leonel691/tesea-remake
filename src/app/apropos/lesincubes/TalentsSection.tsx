"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import { talents, type Talent } from "../../../data/talent";

type TalentFilter = Talent["category"] | "Tous les talents";

const filterTabs: TalentFilter[] = [
  "Tous les talents",
  "Stagiaires",
  "Formations",
  "Développeurs",
  "Designers & UX",
];

function TalentAvatar({
  avatar,
  name,
}: {
  avatar: string;
  name: string;
}) {
  const [src, setSrc] = useState(avatar);

  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[var(--papo-orange)]/15">
      <Image
        src={src}
        alt={name}
        fill
        sizes="48px"
        className="object-cover"
        onError={() => setSrc("/images/talents/avatar-placeholder.svg")}
      />
    </div>
  );
}

export const TalentsSection = () => {
  const [activeTab, setActiveTab] =
    useState<TalentFilter>("Tous les talents");
  const [searchQuery, setSearchQuery] = useState("");
  const query = searchQuery.trim().toLowerCase();

  const filteredTalents = talents.filter((talent) => {
    const matchesTab =
      activeTab === "Tous les talents" || talent.category === activeTab;
    const matchesSearch =
      query === "" ||
      talent.name.toLowerCase().includes(query) ||
      talent.role.toLowerCase().includes(query) ||
      talent.city.toLowerCase().includes(query) ||
      talent.skills.some((skill) => skill.toLowerCase().includes(query));

    return matchesTab && matchesSearch;
  });

  return (
    <section id="talents" className="w-full bg-[var(--papo-background)] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[var(--papo-orange)] uppercase">
            ÉCOSYSTÈME &amp; TALENTS FORMÉS
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Les incubés &amp; talents PAPO
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
            Des profils techniques d&apos;excellence accompagnés, formés et
            montés en compétences au sein de nos pôles.
          </p>
        </header>

        <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filtrer les talents"
            className="flex flex-wrap items-center gap-2"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? "bg-[var(--papo-orange)] text-[var(--papo-background)]"
                      : "border border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="talent-search" className="sr-only">
              Rechercher par nom, rôle, ville ou compétence
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400"
            />
            <input
              id="talent-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Rechercher par nom, rôle, compétence..."
              className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pr-4 pl-10 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)] sm:text-sm"
            />
          </div>
        </div>

        {filteredTalents.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTalents.map((talent) => (
              <article
                key={talent.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <TalentAvatar avatar={talent.avatar} name={talent.name} />

                      <div className="min-w-0">
                        <h3 className="text-base leading-snug font-bold text-white">
                          {talent.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-gray-300">
                          {talent.role}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-gray-400">
                          <MapPin
                            aria-hidden="true"
                            className="h-3 w-3 text-[var(--papo-orange)]"
                          />
                          <span>{talent.city}</span>
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-2.5 py-1 text-[10px] font-semibold text-[var(--papo-orange)]">
                      {talent.pole}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-medium">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                        talent.status === "Disponible"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-sky-500/15 text-sky-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          talent.status === "Disponible"
                            ? "bg-emerald-400"
                            : "bg-sky-400"
                        }`}
                      />
                      {talent.status}
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-gray-300">
                      {talent.experience}
                    </span>

                    {talent.extraStat && (
                      <span className="rounded-full border border-[var(--papo-orange)]/30 bg-[var(--papo-orange)]/10 px-2.5 py-1 font-semibold text-[var(--papo-orange)]">
                        {talent.extraStat}
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-4 rounded-2xl border border-white/5 bg-[var(--papo-background)]/80 p-4 text-xs leading-relaxed text-gray-300 italic">
                    « {talent.testimonial} »
                  </blockquote>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {talent.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-gray-200"
                      >
                        {skill}
                      </span>
                    ))}
                    {talent.extraSkillsCount && (
                      <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-semibold text-[var(--papo-orange)]">
                        +{talent.extraSkillsCount}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-end gap-2">
                    <Link
                      href={
                        talent.linkedinUrl !== "#"
                          ? talent.linkedinUrl
                          : `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(talent.name)}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn de ${talent.name}`}
                      title={`Rechercher ${talent.name} sur LinkedIn`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition hover:border-white/25 hover:text-white"
                    >
                      <span aria-hidden="true" className="text-xs font-bold">
                        in
                      </span>
                    </Link>
                    <Link
                      href={
                        talent.githubUrl !== "#"
                          ? talent.githubUrl
                          : `https://github.com/search?q=${encodeURIComponent(talent.name)}&type=users`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub de ${talent.name}`}
                      title={`Rechercher ${talent.name} sur GitHub`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition hover:border-white/25 hover:text-white"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    </Link>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300">
                      <span className="h-2 w-2 rounded-full bg-[var(--papo-orange)]" />
                      Certifié PAPO
                    </span>

                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("te-sea:open-talent-help"))}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--papo-orange)] px-4 py-2 text-xs font-semibold text-[var(--papo-background)] transition hover:bg-[var(--papo-orange-hover)]"
                    >
                      <span>Demander ce profil</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p
            role="status"
            className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-gray-300"
          >
            Aucun talent ne correspond à votre recherche.
          </p>
        )}

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("te-sea:open-training-help"))}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--papo-orange)] px-7 py-3.5 text-xs font-bold tracking-wider text-[var(--papo-background)] uppercase transition hover:bg-[var(--papo-orange-hover)] sm:text-sm"
          >
            <span>POSTULER POUR UN STAGE OU UNE FORMATION</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("te-sea:open-talent-help"))}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[var(--papo-orange)] hover:text-[var(--papo-orange)] sm:text-sm"
          >
            <Users aria-hidden="true" className="h-4 w-4 text-[var(--papo-orange)]" />
            <span>RECRUTER UN TALENT INCUBÉ</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TalentsSection;
