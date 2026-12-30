import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BriefcaseBusiness } from "lucide-react";
import Footer from "../../../../components/Footer";
import Navbar from "../../../../components/Navbar";
import { teamMembers } from "../../../../data/team-members";
import ProfileMessageForm from "./ProfileMessageForm";

type MemberPageProps = {
  params: Promise<{ nom: string }>;
};

export function generateStaticParams() {
  return teamMembers.map((member) => ({ nom: member.slug }));
}

export async function generateMetadata({
  params,
}: MemberPageProps): Promise<Metadata> {
  const { nom } = await params;
  const member = teamMembers.find((item) => item.slug === nom);

  if (!member) {
    return { title: "Profil introuvable | PAPO" };
  }

  return {
    title: `${member.name} | Notre équipe PAPO`,
    description: `Découvrez le profil de ${member.name}, ${member.role} chez PAPO.`,
  };
}

export default async function TeamMemberPage({ params }: MemberPageProps) {
  const { nom } = await params;
  const member = teamMembers.find((item) => item.slug === nom);

  if (!member) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-white/10 pt-28 sm:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(138,232,86,0.2),transparent_35%),linear-gradient(110deg,rgba(242,136,55,0.4),rgba(7,10,20,0.2)_70%)]"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
            <Link
              href="/apropos/notreeffectif"
              className="inline-flex items-center gap-2 text-sm text-gray-300 transition hover:text-[var(--papo-green)]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Retour à notre effectif
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-gray-400">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <span aria-hidden="true">/</span>
              <Link href="/apropos/notreeffectif" className="hover:text-white">Notre effectif</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--papo-green)]">{member.name}</span>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Détails du Profil
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <article className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl sm:grid-cols-[200px_minmax(0,1fr)] sm:p-7">
              <div className="relative h-56 overflow-hidden rounded-xl sm:h-56">
                <Image
                  src={member.image}
                  alt={`Portrait de ${member.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-xl font-bold">{member.name}</h2>
                <p className="mt-1 inline-flex rounded-full bg-[var(--papo-green)] px-3 py-1 text-xs font-semibold text-[var(--papo-background)]">
                  {member.role}
                </p>
                <h3 className="mt-4 text-[11px] font-bold uppercase tracking-wide text-gray-300">Biographie</h3>
                <p className="mt-2 text-sm leading-6 text-gray-300">{member.bio}</p>
                <dl className="mt-5 grid gap-2 border-t border-white/10 pt-4 text-sm sm:grid-cols-[110px_minmax(0,1fr)]">
                  <dt className="font-semibold text-gray-200">Expérience</dt>
                  <dd className="text-gray-400">{member.experience}</dd>
                  <dt className="font-semibold text-gray-200">E-mail</dt>
                  <dd>
                    <a href={`mailto:${member.email}`} className="text-gray-400 transition hover:text-[var(--papo-green)]">
                      {member.email}
                    </a>
                  </dd>
                </dl>
              </div>
          </article>

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(310px,0.8fr)]">
            <section>
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--papo-green)]/10 text-[var(--papo-green)]">
                  <BriefcaseBusiness size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="mt-4 text-2xl font-bold">Compétences &amp; Savoir-faire</h2>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Découvrez l’éventail de savoir-faire techniques et stratégiques mis en œuvre pour accompagner vos projets avec exigence et impact.
                  </p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-2xl font-bold">{member.stats[0]}</p>
                  <p className="mt-1 text-xs text-gray-400">Projets accompagnés</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-2xl font-bold">{member.stats[1]}</p>
                  <p className="mt-1 text-xs text-gray-400">Clients satisfaits</p>
                </div>
              </div>
              <ul className="mt-6 space-y-4">
                {member.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                      <span>{skill.name}</span>
                      <span className="text-[var(--papo-green-hover)]">{skill.proficiency}%</span>
                    </div>
                    <div
                      className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={skill.proficiency}
                    >
                      <div
                        className="h-full rounded-full bg-[var(--papo-green)]"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <aside className="h-fit rounded-2xl border border-[var(--papo-green)]/10 bg-[var(--papo-palette-073b2c)] p-5 shadow-xl sm:p-6">
              <div className="text-center">
                <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--papo-green-hover)]">
                  Envoyer un message
                </p>
                <h2 className="mt-3 text-2xl font-bold">Entrer en contact</h2>
              </div>
              <ProfileMessageForm memberName={member.name} email={member.email} />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
