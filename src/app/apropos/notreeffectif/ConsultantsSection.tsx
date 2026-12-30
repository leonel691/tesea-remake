"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, User as UserIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { teamMembers } from "../../../data/team-members";

export const ConsultantsSection = () => {
  return (
    <section
      aria-labelledby="consultants-section-title"
      className="relative w-full overflow-hidden bg-[var(--papo-background)] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--papo-green)]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-1.5 text-xs font-medium text-gray-300 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-green)]" />
            <span>Découvrez notre équipe</span>
          </div>

          <h2
            id="consultants-section-title"
            className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Rencontrez nos consultants{" "}
            <span className="text-[var(--papo-green)]">experts</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Notre équipe réunit les meilleurs profils tech pour accompagner vos
            projets de A à Z.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
          {teamMembers.map((member) => (
            <div key={member.slug} className="group relative">
              <article
                className={`relative flex flex-col h-full rounded-3xl border p-1 shadow-xl transition duration-300 ${
                  member.isTechLead
                    ? "border-[var(--papo-green)] bg-[var(--papo-background)]/60"
                    : "border-white/10 bg-white/2"
                } group-hover:${
                  member.isTechLead
                    ? "border-[var(--papo-green)]/60 bg-[var(--papo-background)]/80"
                    : "border-[var(--papo-orange)]/50 bg-white/5"
                }`}
              >
                <div className="relative h-60 overflow-hidden rounded-3xl">
                  {member.image ? (
                    <Image
                      fill
                      src={member.image}
                      alt={member.name}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center rounded-3xl bg-[var(--papo-surface-raised)]">
                      <UserIcon className="h-16 w-16 text-gray-500" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                  />
                  {/* Flèche de redirection bio (top-right) */}
                  <Link
                    href={`/apropos/notreeffectif/${member.slug}`}
                    className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--papo-green)]"
                    aria-label={`Voir le profil de ${member.name}`}
                  >
                    <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--papo-orange)] text-[var(--papo-background)] opacity-0 shadow-lg transition hover:bg-[var(--papo-orange-hover)] group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                  <div className="absolute inset-x-0 bottom-4 z-30 flex justify-center gap-3 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                    <Link
                      href={
                        member.github ||
                        `https://github.com/search?q=${encodeURIComponent(member.slug)}&type=users`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Rechercher ${member.name} sur GitHub`}
                      title="Rechercher sur GitHub"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[var(--papo-surface-raised)]/90 text-white transition-colors hover:border-[var(--papo-orange)] hover:bg-[var(--papo-orange)]"
                    >
                      <FaGithub className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={
                        member.linkedin ||
                        `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(member.name)}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Rechercher ${member.name} sur LinkedIn`}
                      title="Rechercher sur LinkedIn"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[var(--papo-surface-raised)]/90 text-white transition-colors hover:border-[var(--papo-orange)] hover:bg-[var(--papo-orange)]"
                    >
                      <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`mailto:${member.email || `${member.slug}@te-sea.com`}`}
                      aria-label={`E-mail de ${member.name}`}
                      title="Envoyer un e-mail"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[var(--papo-surface-raised)]/90 text-white transition-colors hover:border-[var(--papo-orange)] hover:bg-[var(--papo-orange)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="flex flex-1 flex-col items-center justify-between p-6 pt-4">
                  <div className="text-center">
                    <Link
                      href={`/apropos/notreeffectif/${member.slug}`}
                      className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--papo-green)]"
                    >
                      <h3 className="text-lg font-bold text-white leading-tight">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--papo-green)] font-medium">
                        {member.role}
                      </p>
                    </Link>
                  </div>
                </div>

            </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultantsSection;
