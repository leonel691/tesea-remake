"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, User as UserIcon } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import Image from "next/image";

const teamMembers = [
  {
    slug: "aboubakar-nkouandou",
    name: "Aboubakar NKOUANDOU",
    role: "Tech Lead / Lead Developer",
    image: "/public/images/equipes/anoubakar-nkouandou.webp",
    socials: {
      linkedin: "https://linkedin.com/in/alexdiallo",
      github: "https://github.com/alexdiallo",
      mail: "mailto:aboubakar-nkouandou@te-sea.com",
    },
    isTechLead: true,
  },
  {
    slug: "yan-gongang",
    name: "YAN GONGANG",
    role: "Fullstack Developer",
    image: "/images/yan-gongang.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:yan-gongang@te-sea.com",
    },
  },
  {
    slug: "harlette-denebeye",
    name: "Harlette DENEBEYE",
    role: "AI Specialist & Data Scientist",
    image: "/images/harlette-denebeye.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:harlette-denebeye@te-sea.com",
    },
  },
  {
    slug: "pafing-djine",
    name: "Pafing DJINE",
    role: "Senior Fullstack Developer",
    image: "/images/pafing-djine.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:pafing-djine@te-sea.com",
    },
  },
  {
    slug: "vianney-kengne",
    name: "Vianney KENGNE",
    role: "Frontend Engineer",
    image: "/images/vianney-kengne.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:vianney-kengne@te-sea.com",
    },
  },
  {
    slug: "ruxel-djeutchou",
    name: "Ruxel DJEUTCHOU",
    role: "Fullstack Developer",
    image: "/images/ruxel-djeutchou.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:ruxel-djeutchou@te-sea.com",
    },
  },
  {
    slug: "rachelle-momo",
    name: "Rachelle MOMO",
    role: "Brand Designer",
    image: "/images/rachelle-momo.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:rachelle-momo@te-sea.com",
    },
  },
  {
    slug: "ravel-nghomsi",
    name: "Ravel NGHOMSI",
    role: "DevOps & Cloud Engineer",
    image: "/images/ravel-nghomsi.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:ravel-nghomsi@te-sea.com",
    },
  },
    {
    slug: "roslyne-chella",
    name: "Roslyne CHELLA",
    role: "Mobile App Developer",
    image: "/images/roslyne-chella.jpg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      mail: "mailto:roslyne-chella@te-sea.com",
    },
  }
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
  <Link
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-[#F28837] hover:border-[#F28837] transition-colors"
    aria-label={label}
  >
    <Icon className="h-4 w-4" aria-hidden="true" />
  </Link>
);

export const ConsultantsSection = () => {
  return (
    <section
      aria-labelledby="consultants-section-title"
      className="relative w-full overflow-hidden bg-[#070a14] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8AE856]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-1.5 text-xs font-medium text-gray-300 shadow-sm">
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
            Notre équipe réunit les meilleurs profils tech pour accompagner vos
            projets de A à Z.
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
                    : "border-white/10 bg-white/2"
                } group-hover:${
                  member.isTechLead
                    ? "border-[#8AE856]/60 bg-[#070a14]/80"
                    : "border-[#F28837]/50 bg-white/5"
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
                    <div className="h-full w-full flex items-center justify-center rounded-3xl bg-[#101C2C]">
                      <UserIcon className="h-16 w-16 text-gray-500" />
                    </div>
                  )}
                  <div
                    className={`absolute inset-0 ${
                      member.isTechLead ? "bg-[#8AE856]/20" : "bg-black/30"
                    }`}
                  />
                  {/* Flèche de redirection bio (top-right) */}
                  <Link
                    href={`/equipe/${member.slug}`}
                    className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F28837] text-[#070a14] shadow-lg transition-colors hover:bg-[#ff9b50] opacity-0 group-hover:opacity-100"
                    aria-label={`Voir la bio de ${member.name}`}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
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
                <div className="absolute inset-x-0 bottom-24 rounded-3xl p-3 bg-linear-to-t from-[#070a14] via-[#070a14]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-3">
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
