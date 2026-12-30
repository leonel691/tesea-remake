import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const members: Record<
  string,
  { name: string; role: string; image: string; bio: string }
> = {
  "alex-diallo": {
    name: "Alex Diallo",
    role: "Tech Lead",
    image: "/images/team/alex.jpg",
    bio:
      "Architecte logiciel senior, Alex pilote l'équipe technique et définit les choix d'architecture pour garantir performance, sécurité et scalabilité.",
  },
  "samba-ndiaye": {
    name: "Samba Ndiaye",
    role: "Développeur Fullstack",
    image: "/images/team/samba.jpg",
    bio:
      "Spécialiste React et Node.js, Samba conçoit des applications web robustes et réactives adaptées aux enjeux métiers.",
  },
  "marie-kone": {
    name: "Marie Kone",
    role: "Lead Frontend",
    image: "/images/team/marie.jpg",
    bio:
      "Marie crée des interfaces utilisateur modernes, accessibles et au pixel près avec React et Next.js.",
  },
  "ibrahima-toure": {
    name: "Ibrahima Touré",
    role: "Développeur Backend",
    image: "/images/team/ibrahima.jpg",
    bio:
      "Ibrahima conçoit des architectures backend évolutives avec Node.js, Python et PostgreSQL.",
  },
  "fatou-diop": {
    name: "Fatou Diop",
    role: "Designer UX/UI",
    image: "/images/team/fatou.jpg",
    bio:
      "Fatou imagine des expériences utilisateur fluides et des interfaces visuellement engageantes.",
  },
  "cheikh-ba": {
    name: "Cheikh Ba",
    role: "DevOps Engineer",
    image: "/images/team/cheikh.jpg",
    bio:
      "Cheikh assure la conteneurisation Docker, les pipelines CI/CD et les déploiements cloud sécurisés.",
  },
  "ame-diallo": {
    name: "Aïme Diallo",
    role: "Ingénieur Mobile",
    image: "/images/team/aime.jpg",
    bio:
      "Aïme développe des applications mobiles multiplateformes avec Flutter et React Native.",
  },
  "papa-sow": {
    name: "Papa Sow",
    role: "Data Engineer",
    image: "/images/team/papa.jpg",
    bio:
      "Papa modélise les bases de données et construit des pipelines de données pour piloter les décisions business.",
  },
  "ndeye-fall": {
    name: "Ndeye Fall",
    role: "QA & Testeuse",
    image: "/images/team/ndeye.jpg",
    bio:
      "Ndeye garantit la qualité des livrables grâce à des tests rigoureux et une couverture automatisée.",
  },
};

export const metadata: Metadata = {
  title: "Biographie | Équipe PAPO",
};

export default function EquipeBioPage({ params }: { params: { slug: string } }) {
  const member = members[params.slug];

  if (!member) {
    return (
      <div className="min-h-screen bg-[var(--papo-background)] text-white flex items-center justify-center">
        <p>Membre introuvable.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <Link
          href="/apropos/notreeffectif"
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--papo-green)] mb-8 transition hover:text-white"
        >
          ← Retour à l&apos;équipe
        </Link>

        <article className="rounded-3xl border border-white/10 bg-[var(--papo-surface)] p-8 sm:p-12 shadow-2xl">
          <div className="relative h-64 sm:h-80 overflow-hidden rounded-2xl mb-6">
              {member.image ? (
                <Image
                  fill
                  src={member.image}
                  alt={member.name}
                  className="object-cover"
                />
              ) : (
              <div className="h-full w-full flex items-center justify-center rounded-2xl bg-[var(--papo-surface-raised)]">
                <span className="text-6xl">👤</span>
              </div>
            )}
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {member.name}
          </h1>
          <p className="mt-2 text-sm font-semibold text-[var(--papo-green)]">
            {member.role}
          </p>

          <p className="mt-6 text-sm leading-relaxed text-gray-300 sm:text-base">
            {member.bio}
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
