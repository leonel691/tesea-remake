"use client";

import Link from "next/link";
import {
  ExternalLink,
  Mail,
  User as UserIcon,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const teamMembers = [
  {
    slug: "alex-diallo",
    name: "Alex Diallo",
    role: "Tech Lead",
    image: "/images/team/alex.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/alexdiallo",
      github: "https://github.com/alexdiallo",
      mail: "mailto:alex@te-sea.sn",
    },
    isTechLead: true,
  },
  {
    slug: "samba-ndiaye",
    name: "Samba Ndiaye",
    role: "Développeur Fullstack",
    image: "/images/team/samba.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/sambandiaye",
      github: "https://github.com/sambandiaye",
      mail: "mailto:samba@te-sea.sn",
    },
  },
  {
    slug: "marie-kone",
    name: "Marie Kone",
    role: "Lead Frontend",
    image: "/images/team/marie.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/mariekone",
      github: "https://github.com/mariekone",
      mail: "mailto:marie@te-sea.sn",
    },
  },
  {
    slug: "ibrahima-toure",
    name: "Ibrahima Touré",
    role: "Développeur Backend",
    image: "/images/team/ibrahima.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/ibrahimatoure",
      github: "https://github.com/ibrahimatoure",
      mail: "mailto:ibrahima@te-sea.sn",
    },
  },
  {
    slug: "fatou-diop",
    name: "Fatou Diop",
    role: "Designer UX/UI",
    image: "/images/team/fatou.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/fatoudiop",
      github: "https://github.com/fatoudiop",
      mail: "mailto:fatou@te-sea.sn",
    },
  },
  {
    slug: "cheikh-ba",
    name: "Cheikh Ba",
    role: "DevOps Engineer",
    image: "/images/team/cheikh.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/cheikhba",
      github: "https://github.com/cheikhba",
      mail: "mailto:cheikh@te-sea.sn",
    },
  },
  {
    slug: "ame-diallo",
    name: "Aïme Diallo",
    role: "Ingénieur Mobile",
    image: "/images/team/aime.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/aimediallo",
      github: "https://github.com/aimediallo",
      mail: "mailto:aime@te-sea.sn",
    },
  },
  {
    slug: "papa-sow",
    name: "Papa Sow",
    role: "Data Engineer",
    image: "/images/team/papa.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/papasow",
      github: "https://github.com/papasow",
      mail: "mailto:papa@te-sea.sn",
    },
  },
  {
    slug: "ndeye-fall",
    name: "Ndeye Fall",
    role: "QA & Testeuse",
    image: "/images/team/ndeye.jpg",
    socials: {
      linkedin: "https://linkedin.com/in/ndeyefall",
      github: "https://github.com/ndeyefall",
      mail: "mailto:ndeye@te-sea.sn",
    },
  },
];

const SocialLink = ({
  href,
  label,
  icon: Icon,
  external,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  external?: boolean;
}) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-[#F28837] hover:border-[#F28837] transition-colors"
    aria-label={label}
  >
    <Icon className="h-4 w-4" aria-hidden="true" />
  </a>
);

export const ConsultantsSection = () => {
  return (
    <section
      aria-labelledby="consultants-section-title"
      className="relative w-full overflow-hidden bg-[#070a14] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8AE856]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-gray-300 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8AE856]" />
            <span>Découvrez notre équipe</span>
          </div>

          <h2
            id="consultants-section-title"
            className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Rencontrez nos consultants{" "}
            <span className="text-[#8AE856]">experts</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Notre équipe réunit les meilleurs profils tech pour accompagner
            vos projets de A à Z.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
          {teamMembers.map((member) => (
            <Link
              key={member.slug}
              href={`/equipe/${member.slug}`}
              className="group relative"
            >
              <article
                className={`relative flex flex-col h-full rounded-3xl border p-1 shadow-xl transition duration-300 ${
                  member.isTechLead
                    ? "border-[#8AE856] bg-[#070a14]/60"
                    : "border-white/10 bg-white/[0.02]"
                } group-hover:${
                  member.isTechLead
                    ? "border-[#8AE856]/60 bg-[#070a14]/80"
                    : "border-[#F28837]/50 bg-white/[0.05]"
                }`}
              >
                <div className="relative h-60 overflow-hidden rounded-3xl">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center rounded-3xl bg-[#101C2C]">
                      <UserIcon className="h-16 w-16 text-gray-500" />
                    </div>
                  )}
                  <div
                    className={`absolute inset-0 ${
                      member.isTechLead
                        ? "bg-[#8AE856]/20"
                        : "bg-black/30"
                    }`} />
                  {/* Flèche de redirection bio (top-right) */}
                  <a
                    href={`/equipe/${member.slug}`}
                    className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F28837] text-[#070a14] shadow-lg transition-colors hover:bg-[#ff9b50] opacity-0 group-hover:opacity-100"
                    aria-label={`Voir la bio de ${member.name}`}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex-1 flex flex-col items-center justify-between p-6 pt-4">
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#8AE856] font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Icônes sociales au survol (bas de carte) */}
                <div className="absolute inset-x-0 bottom-22 rounded-3xl p-3 bg-gradient-to-t from-[#070a14] via-[#070a14]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-3">
                  <SocialLink
                    href={member.socials.linkedin}
                    label="LinkedIn"
                    external
                    icon={FaLinkedin}
                  />
                  <SocialLink
                    href={member.socials.github}
                    label="GitHub"
                    external
                    icon={FaGithub}
                  />
                  <SocialLink
                    href={member.socials.mail}
                    label="Email"
                    icon={Mail}
                  />
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultantsSection;
